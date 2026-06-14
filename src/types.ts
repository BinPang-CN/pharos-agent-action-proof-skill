import { z } from "zod";

export const EvidenceItemSchema = z.object({
  type: z.enum(["url", "file", "tx", "note", "api", "other"]),
  value: z.string().min(1),
  hash: z.string().optional(),
});

export const ActionProofRequestSchema = z.object({
  agentId: z.string().min(1).max(120),
  task: z.string().min(1).max(4_000),
  result: z.string().min(1).max(4_000),
  evidence: z.array(EvidenceItemSchema).default([]),
  userDecision: z
    .enum(["preview_only", "confirmed", "rejected", "needs_review"])
    .default("preview_only"),
  label: z.string().min(1).max(120).default("agent-action"),
  privacyMode: z.enum(["hash_only"]).default("hash_only"),
});

export type ActionProofRequest = z.infer<typeof ActionProofRequestSchema>;

export type HexHash = `0x${string}`;

const HexHashSchema = z
  .string()
  .regex(/^0x[0-9a-fA-F]{64}$/, "Expected a 32-byte hex hash");

export const ActionProofReceiptSchema = z.object({
  schemaVersion: z.literal("0.1.0"),
  createdAt: z.string().datetime(),
  privacyMode: z.literal("hash_only"),
  agentIdHash: HexHashSchema,
  actionHash: HexHashSchema,
  evidenceHash: HexHashSchema,
  proofId: HexHashSchema,
  label: z.string().min(1).max(120),
  userDecision: z.enum([
    "preview_only",
    "confirmed",
    "rejected",
    "needs_review",
  ]),
});

export const VerifyActionProofRequestSchema = z.object({
  originalAction: ActionProofRequestSchema,
  receipt: ActionProofReceiptSchema,
});

export type ActionProofReceipt = {
  schemaVersion: "0.1.0";
  createdAt: string;
  privacyMode: "hash_only";
  agentIdHash: HexHash;
  actionHash: HexHash;
  evidenceHash: HexHash;
  proofId: HexHash;
  label: string;
  userDecision: ActionProofRequest["userDecision"];
};

export type VerifyActionProofRequest = z.infer<
  typeof VerifyActionProofRequestSchema
>;

export type ActionProofResponse = {
  ok: true;
  mode: "dry_run";
  proofId: HexHash;
  actionHash: HexHash;
  evidenceHash: HexHash;
  receipt: ActionProofReceipt;
  anchor: {
    anchored: false;
    reason: string;
    txHash: null;
  };
};

export type VerificationChecks = {
  agentIdHashMatched: boolean;
  actionHashMatched: boolean;
  evidenceHashMatched: boolean;
  proofIdMatched: boolean;
  labelMatched: boolean;
  userDecisionMatched: boolean;
};

export type VerifyActionProofResponse = {
  ok: true;
  verified: boolean;
  checks: VerificationChecks;
  message: string;
};
