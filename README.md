# Pharos Agent Action Proof Skill

**A verifiable action receipt layer for Agent Economic Activity on Pharos.**

Agent Action Proof helps an AI Agent turn a task, evidence, result, and user decision into a verifiable receipt. It works like a black-box recorder for Agent actions: the Phase 1 version runs locally in dry-run mode, verifies receipt integrity, and demonstrates a clean path to future optional Pharos hash anchoring.

## What It Is

Pharos Agent Action Proof is a reusable Skill/API for recording and verifying important AI Agent actions. It creates a structured proof receipt with:

- `proofId`
- `actionHash`
- `evidenceHash`
- `agentIdHash`
- user decision status
- local tamper-detection checks

The Skill is intentionally narrow: it does not manage wallets, store data in a database, or submit transactions. Its job is to create and verify proof receipts that other Agents can use.

## Why It Matters

AI Agents increasingly summarize evidence, prepare transactions, call APIs, and make recommendations. Users need a simple way to check:

- what the Agent claimed it did
- what evidence was used
- whether the user confirmed or rejected the result
- whether the action record was changed after the receipt was created
- how the receipt could later be anchored without exposing raw private data

Agent Action Proof provides that audit layer with hash-only receipts.

## Pharos Alignment

Agent Action Proof is a verifiable action receipt layer for Agent Economic Activity. It records the action context around an Agent decision: what the Agent did, what evidence it used, what result it produced, and whether the user confirmed it.

This supports future Pharos-facing needs such as:

- Verifiable Agent Activity
- Risk-Controlled Agent Workflows
- Agent State Economy
- On-chain Auditing

The current Phase 1 version remains dry-run and hash-only. A future Pharos integration can anchor only receipt hashes on-chain while keeping raw user content private.

## Phase 1 Demo Flow

Open the local demo and run the complete verification loop:

1. **Create Proof**: generate a receipt for the sample Agent action.
2. **Verify Proof**: recompute hashes and show `verified: true`.
3. **Tamper Result & Verify**: temporarily change the action result and show `verified: false`, with `actionHashMatched` and `proofIdMatched` failing.

## How To Run

```bash
npm install
npm run typecheck
npm run cli
npm run dev
```

Then open:

```text
http://localhost:8787
```

## Current Boundary

This is a **Phase 1 dry-run version**.

- No wallet required.
- No database required.
- No private key required.
- No on-chain transaction is sent.
- Raw sensitive user data should not be put on-chain.
- Receipts are verified locally by recomputing hashes with stable serialization.

## Future Pharos Anchoring

Future Pharos anchoring is optional and hash-only. The intended on-chain payload is limited to receipt hashes such as:

- `proofId`
- `actionHash`
- `evidenceHash`

The repository includes a minimal Solidity registry reference in `contracts/` to show the anchoring direction, while the submitted Phase 1 flow remains local and dry-run.

## Project Structure

```text
SKILL.md                         Skill metadata and invocation guidance
README.md                        Hackathon submission overview
src/server.ts                    Express API and static demo server
src/proof.ts                     Proof creation and verification logic
src/hash.ts                      Stable hashing helpers
src/types.ts                     Request and response schemas
examples/action-request.json     Sample create-proof request
examples/verify-request.json     Sample verification request
public/index.html                Browser demo for recording
contracts/ActionProofRegistry.sol Hash-only anchoring reference
docs/API.md                      API reference
docs/DEMO_SCRIPT.md              60-90 second demo script
docs/PHAROS_MESSAGE.md           Submission message
docs/SUBMISSION_CHECKLIST.md     Final checklist
```

## API Overview

### `POST /v1/action-proof`

Creates a local proof receipt.

```bash
curl -X POST http://localhost:8787/v1/action-proof \
  -H "Content-Type: application/json" \
  -d @examples/action-request.json
```

Response shape:

```json
{
  "ok": true,
  "mode": "dry_run",
  "proofId": "0x...",
  "actionHash": "0x...",
  "evidenceHash": "0x...",
  "receipt": {
    "schemaVersion": "0.1.0",
    "createdAt": "2026-06-14T00:00:00.000Z",
    "privacyMode": "hash_only",
    "agentIdHash": "0x...",
    "actionHash": "0x...",
    "evidenceHash": "0x...",
    "proofId": "0x...",
    "label": "pharos-phase1-planning",
    "userDecision": "confirmed"
  },
  "anchor": {
    "anchored": false,
    "reason": "Safe dry-run mode. Future Pharos anchoring should submit only proofId/actionHash/evidenceHash.",
    "txHash": null
  }
}
```

### `POST /v1/verify-action-proof`

Verifies that an original action still matches a receipt.

```bash
curl -X POST http://localhost:8787/v1/verify-action-proof \
  -H "Content-Type: application/json" \
  -d @examples/verify-request.json
```

Successful response:

```json
{
  "ok": true,
  "verified": true,
  "checks": {
    "agentIdHashMatched": true,
    "actionHashMatched": true,
    "evidenceHashMatched": true,
    "proofIdMatched": true,
    "labelMatched": true,
    "userDecisionMatched": true
  },
  "message": "Receipt verified. The agent action record has not been tampered with."
}
```

If the original action or receipt is changed, `verified` becomes `false` and the failed checks identify what no longer matches.

## Demo Materials

- Demo script: [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md)
- API reference: [docs/API.md](docs/API.md)
- Pharos message: [docs/PHAROS_MESSAGE.md](docs/PHAROS_MESSAGE.md)
- Submission checklist: [docs/SUBMISSION_CHECKLIST.md](docs/SUBMISSION_CHECKLIST.md)
