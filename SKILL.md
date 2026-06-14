---
name: pharos-agent-action-proof
description: Create privacy-preserving, verifiable receipts for AI Agent actions and optionally anchor hashes on Pharos.
version: 0.1.0
metadata:
  openclaw:
    requires:
      bins: [node, npm]
      env: []
---

# Pharos Agent Action Proof Skill

Use this skill when an AI Agent completes or proposes an important action and the user needs a local, verifiable receipt before trusting or recording the result.

Good trigger moments:
- after an Agent summarizes important evidence
- after an Agent prepares a transaction or API action for user review
- after the user confirms, rejects, or marks an Agent result for review
- before another Agent consumes a previous Agent's claimed result

The skill creates a structured proof containing:
- agent id hash
- task/result hash
- evidence hash
- user confirmation status
- local verification checks for tamper detection
- optional future Pharos hash anchoring

Phase 1 safety boundary: run in dry-run mode by default. Do not require a wallet, private key, database, or chain transaction. Future on-chain anchoring should store only hashes. Never put private keys, seed phrases, passwords, medical data, or raw sensitive user content on-chain.
