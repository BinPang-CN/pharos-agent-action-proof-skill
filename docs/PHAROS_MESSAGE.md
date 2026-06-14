# Pharos Message

Agent Action Proof is a lightweight black-box recorder for AI Agents on the path to Pharos.

For Phase 1, this project focuses on one reusable Skill: creating and verifying privacy-preserving proof receipts for Agent actions. It accepts an Agent task, result, evidence list, user confirmation state, and label, then returns a receipt with `proofId`, `actionHash`, and `evidenceHash`.

The current version runs in safe dry-run mode by default. No private key is required, raw sensitive data is not sent on-chain, and future Pharos anchoring is designed to store hashes only. The optional next step is to anchor proof receipts to Pharos so future Agents can verify actions without exposing private user data.

This Skill can become a small trust primitive for wallet Agents, research Agents, paid API Agents, and personal assistant Agents in the Pharos ecosystem.
