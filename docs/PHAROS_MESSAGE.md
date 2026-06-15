# Pharos Message

Agent Action Proof is a verifiable action receipt layer for Agent Economic Activity on Pharos.

For Phase 1, this project focuses on one reusable Skill: creating and verifying privacy-preserving proof receipts for Agent actions. It records the action context around an Agent decision: what the Agent did, what evidence it used, what result it produced, and whether the user confirmed it.

The current version runs in safe dry-run mode by default. No wallet, database, private key, or on-chain write is required. It returns `proofId`, `actionHash`, and `evidenceHash`, then verifies whether a receipt has been tampered with.

This supports future Pharos-facing needs such as verifiable Agent activity, risk-controlled Agent workflows, Agent state economy, and on-chain auditing. Future optional Pharos integration can anchor only receipt hashes while keeping raw user content private.
