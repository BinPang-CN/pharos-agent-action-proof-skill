---
name: pharos-agent-action-proof
description: Create verifiable, privacy-preserving action receipts for Agent Economic Activity and optional future Pharos hash anchoring.
version: 0.1.0
metadata:
  openclaw:
    requires:
      bins: [node, npm]
      env: []
---

# Pharos Agent Action Proof Skill

Use this skill when an AI Agent completes or proposes an important action and the user needs a local, verifiable receipt before trusting, recording, settling, or reusing the result.

Good trigger moments:
- before or after important Agent actions
- after user-confirmed decisions
- before future settlement or transaction execution
- when another Agent or user needs to verify whether an action record was tampered with

The skill creates a structured proof containing:
- agent id hash
- task/result hash
- evidence hash
- user confirmation status
- local verification checks for tamper detection
- optional future Pharos hash anchoring

Phase 1 safety boundary: run in dry-run mode by default. Do not require a wallet, private key, database, or chain transaction. Future on-chain anchoring should store only hashes. Never put private keys, seed phrases, passwords, medical data, or raw sensitive user content on-chain.
