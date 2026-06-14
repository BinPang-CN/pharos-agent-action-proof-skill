import { hashObject, hashText } from "./hash.js";
import type {
  ActionProofRequest,
  ActionProofReceipt,
  ActionProofResponse,
  VerificationChecks,
  VerifyActionProofRequest,
  VerifyActionProofResponse,
} from "./types.js";

const SCHEMA_VERSION = "0.1.0";

function buildReceipt(
  input: ActionProofRequest,
  createdAt: string,
): ActionProofReceipt {
  const agentIdHash = hashText(input.agentId);
  const actionHash = hashObject({
    agentId: input.agentId,
    task: input.task,
    result: input.result,
    userDecision: input.userDecision,
  });
  const evidenceHash = hashObject(input.evidence);
  const proofId = hashObject({
    schemaVersion: SCHEMA_VERSION,
    createdAt,
    agentIdHash,
    actionHash,
    evidenceHash,
    userDecision: input.userDecision,
    label: input.label,
  });

  return {
    schemaVersion: SCHEMA_VERSION,
    createdAt,
    privacyMode: "hash_only",
    agentIdHash,
    actionHash,
    evidenceHash,
    proofId,
    label: input.label,
    userDecision: input.userDecision,
  };
}

export async function createActionProof(
  input: ActionProofRequest,
): Promise<ActionProofResponse> {
  const createdAt = new Date().toISOString();
  const receipt = buildReceipt(input, createdAt);

  return {
    ok: true,
    mode: "dry_run",
    proofId: receipt.proofId,
    actionHash: receipt.actionHash,
    evidenceHash: receipt.evidenceHash,
    receipt,
    anchor: {
      anchored: false,
      reason:
        "Safe dry-run mode. Future Pharos anchoring should submit only proofId/actionHash/evidenceHash.",
      txHash: null,
    },
  };
}

export async function verifyActionProof(
  input: VerifyActionProofRequest,
): Promise<VerifyActionProofResponse> {
  const expectedReceipt = buildReceipt(
    input.originalAction,
    input.receipt.createdAt,
  );
  const checks: VerificationChecks = {
    agentIdHashMatched:
      expectedReceipt.agentIdHash.toLowerCase() ===
      input.receipt.agentIdHash.toLowerCase(),
    actionHashMatched:
      expectedReceipt.actionHash.toLowerCase() ===
      input.receipt.actionHash.toLowerCase(),
    evidenceHashMatched:
      expectedReceipt.evidenceHash.toLowerCase() ===
      input.receipt.evidenceHash.toLowerCase(),
    proofIdMatched:
      expectedReceipt.proofId.toLowerCase() ===
      input.receipt.proofId.toLowerCase(),
    labelMatched: expectedReceipt.label === input.receipt.label,
    userDecisionMatched:
      expectedReceipt.userDecision === input.receipt.userDecision,
  };
  const failedChecks = Object.entries(checks)
    .filter(([, matched]) => !matched)
    .map(([name]) => name);
  const verified = failedChecks.length === 0;

  return {
    ok: true,
    verified,
    checks,
    message: verified
      ? "Receipt verified. The agent action record has not been tampered with."
      : `Receipt verification failed. Failed checks: ${failedChecks.join(", ")}.`,
  };
}
