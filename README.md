# Pharos Agent Action Proof Skill

Agent Action Proof is a black-box recorder for AI Agents. It turns an Agent's task, evidence, result, and user confirmation state into a privacy-preserving proof receipt, with a clear path to anchor hashes on Pharos later.

This repository is intentionally small for the Pharos Skill-to-Agent Hackathon Phase 1: it is a reusable Skill, not a full Agent and not a full DApp.

## Submission Snapshot

- **What it is:** a reusable Skill/API that creates and verifies Agent action proof receipts.
- **Why it is a Skill:** it has one narrow responsibility that other Agents can call after important proposed or completed actions.
- **How to run:** `npm install`, `npm run typecheck`, `npm run cli`, then `npm run dev`.
- **Demo flow:** open `http://localhost:8787`, click **Create Proof**, **Verify Proof**, then **Tamper Result & Verify**.
- **Safety boundary:** Phase 1 is dry-run only; future Pharos anchoring should store hashes only, never raw sensitive data.

## What It Does

- Creates a deterministic local proof receipt for an Agent action.
- Returns `proofId`, `actionHash`, and `evidenceHash`.
- Records whether the user only previewed, confirmed, rejected, or needs to review the action.
- Defaults to safe `dry_run` mode.
- Includes a minimal Solidity registry draft for future hash-only anchoring.

## Why It Matters

AI Agents can call APIs, summarize private files, make recommendations, and prepare transactions. Users need a simple way to answer:

- What did the Agent claim it did?
- What evidence did it use?
- Did the user confirm it?
- Has the proof receipt changed?
- Can the receipt be anchored without exposing private data?

Agent Action Proof answers those questions with a small receipt format that other Agents can reuse.

## Project Structure

```text
SKILL.md                         Skill metadata and usage boundary
README.md                        Hackathon project description
src/server.ts                    Express API and static demo server
src/proof.ts                     Proof receipt generator
src/hash.ts                      Stable hashing helpers
src/types.ts                     Request and response schemas
examples/action-request.json     Sample request body
examples/verify-request.json     Sample verification request body
public/index.html                Recordable web demo
contracts/ActionProofRegistry.sol Minimal hash-only Solidity draft
docs/API.md                      API reference for create and verify
docs/DEMO_SCRIPT.md              60-90 second demo script
docs/PHAROS_MESSAGE.md           Pharos submission message
docs/SUBMISSION_CHECKLIST.md     Final pre-submit checklist
```

## Quick Start

```bash
npm install
npm run typecheck
npm run cli
npm run dev
```

Open [http://localhost:8787](http://localhost:8787), edit the sample action if needed, click **Create Proof**, then click **Verify Proof**. For the recording, click **Tamper Result & Verify** to show `verified: false` when the result is changed.

## API

### `POST /v1/action-proof`

Input:

```json
{
  "agentId": "solo-hackathon-agent",
  "task": "Turn Pharos hackathon research into a Phase 1 Skill implementation plan",
  "result": "Generated the Agent Action Proof Skill scope, architecture, and submission materials",
  "evidence": [
    {
      "type": "url",
      "value": "https://www.pharos.xyz/agent-carnival"
    },
    {
      "type": "note",
      "value": "User confirmed they are participating solo and need a Phase 1 Skill"
    }
  ],
  "userDecision": "confirmed",
  "label": "pharos-phase1-planning",
  "privacyMode": "hash_only"
}
```

Output:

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

CLI:

```bash
npm run cli
```

HTTP:

```bash
curl -X POST http://localhost:8787/v1/action-proof \
  -H "Content-Type: application/json" \
  -d @examples/action-request.json
```

Health check:

```bash
curl http://localhost:8787/health
```

## Verification Flow

The dry-run verification loop proves that a receipt still matches the original Agent action record. It does not use a database, wallet, or blockchain call.

1. Create a receipt with `POST /v1/action-proof`.
2. Send the original action plus the returned receipt to `POST /v1/verify-action-proof`.
3. The API recomputes `agentIdHash`, `actionHash`, `evidenceHash`, and `proofId` with the same stable hashing logic.
4. The response returns `verified: true` only when every check matches.

The web demo also includes a **Tamper Result & Verify** button that temporarily changes the action result to `Tampered result for demo`; the verification response then shows `verified: false` with `actionHashMatched` and `proofIdMatched` failing.

Example:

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

## Safety Boundary

- Default mode is `dry_run`.
- No private key is required for the MVP.
- Do not commit `.env` or private keys.
- Do not put raw sensitive user data on-chain.
- Future on-chain anchoring should store hashes only: `proofId`, `actionHash`, and `evidenceHash`.
- The Solidity contract in `contracts/` is a minimal draft, not a deployed production contract.

## Optional Pharos Enhancement

The current version returns a local proof receipt and an `anchor.anchored=false` dry-run status. A future enhancement can deploy `ActionProofRegistry.sol` to Pharos and submit only hash fields. This keeps the Phase 1 demo stable while showing a clear path toward Pharos-native verification.

## Demo Materials

- 60-90 second video script: [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md)
- Pharos message: [docs/PHAROS_MESSAGE.md](docs/PHAROS_MESSAGE.md)
- Final checklist: [docs/SUBMISSION_CHECKLIST.md](docs/SUBMISSION_CHECKLIST.md)
