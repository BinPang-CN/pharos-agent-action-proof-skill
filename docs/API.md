# API Reference

Base URL for local dry-run mode:

```text
http://localhost:8787
```

## `GET /health`

Returns server status and the current safety mode.

```bash
curl http://localhost:8787/health
```

## `POST /v1/action-proof`

Creates a privacy-preserving proof receipt for an Agent action.

```bash
curl -X POST http://localhost:8787/v1/action-proof \
  -H "Content-Type: application/json" \
  -d @examples/action-request.json
```

Input fields:

- `agentId`: local Agent identifier.
- `task`: what the Agent was asked to do.
- `result`: what the Agent produced or decided.
- `evidence`: list of supporting references.
- `userDecision`: `preview_only`, `confirmed`, `rejected`, or `needs_review`.
- `label`: short human-readable receipt label.
- `privacyMode`: currently only `hash_only`.

Output fields:

- `proofId`: hash of the receipt identity fields.
- `actionHash`: hash of Agent id, task, result, and user decision.
- `evidenceHash`: hash of the evidence array.
- `receipt`: structured proof receipt.
- `anchor`: dry-run anchoring status.

## `POST /v1/verify-action-proof`

Verifies that an original action still matches a receipt. This endpoint does not use a database, wallet, private key, or chain call. It recomputes hashes with the same stable hashing logic used by `POST /v1/action-proof`.

```bash
curl -X POST http://localhost:8787/v1/verify-action-proof \
  -H "Content-Type: application/json" \
  -d @examples/verify-request.json
```

Input:

```json
{
  "originalAction": {
    "agentId": "solo-hackathon-agent",
    "task": "Turn Pharos hackathon research into a Phase 1 Skill implementation plan",
    "result": "Generated the Agent Action Proof Skill scope, architecture, and submission materials",
    "evidence": [
      {
        "type": "url",
        "value": "https://www.pharos.xyz/agent-carnival"
      }
    ],
    "userDecision": "confirmed",
    "label": "pharos-phase1-planning",
    "privacyMode": "hash_only"
  },
  "receipt": {
    "schemaVersion": "0.1.0",
    "createdAt": "2026-06-14T03:01:35.666Z",
    "privacyMode": "hash_only",
    "agentIdHash": "0x...",
    "actionHash": "0x...",
    "evidenceHash": "0x...",
    "proofId": "0x...",
    "label": "pharos-phase1-planning",
    "userDecision": "confirmed"
  }
}
```

Successful output:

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

If any field is changed, `verified` becomes `false`, the failed check is marked `false`, and the message names the failed checks.
