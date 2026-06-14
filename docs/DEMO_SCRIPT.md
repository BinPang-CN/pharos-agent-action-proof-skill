# 60-90 Second Demo Script

## 0-10s: Problem

"AI Agents are starting to perform real tasks, but users need a simple way to verify what happened later. Agent Action Proof is a black-box recorder for Agent actions."

## 10-25s: Skill Scope

"This is a Phase 1 Skill, not a full Agent or DApp. It takes an Agent id, task, result, evidence list, user decision, and label, then creates a privacy-preserving proof receipt."

## 25-40s: Create Proof

"I start the local server with `npm run dev`, open `localhost:8787`, and use the sample request. The user decision is confirmed, and the evidence includes a URL plus a note."

Click **Create Proof**.

## 40-58s: Receipt Output

"The API returns `ok`, `mode`, `proofId`, `actionHash`, `evidenceHash`, a structured receipt, and an anchor object. The current mode is dry-run, so it is stable and does not require a wallet or private key."

## 58-72s: Verify Proof

Click **Verify Proof**.

"Now the Skill recomputes the hashes from the original action and compares them with the receipt. The result is `verified: true`, which means this local Agent action record has not been tampered with."

Click **Tamper Result & Verify**.

"For the tamper demo, the page temporarily changes only the result field and verifies again. Now the output says `Tamper detected`, `verified: false`, and shows `actionHashMatched` plus `proofIdMatched` failed."

## 72-84s: Safety Boundary

"The important safety rule is hash-only anchoring. Raw user content should stay off-chain. Future Pharos anchoring would submit only `proofId`, `actionHash`, and `evidenceHash` to the minimal registry contract."

## 84-90s: Close

"This gives Pharos Agents a reusable receipt and verification layer: small enough to integrate, clear enough to audit, and ready to extend toward on-chain anchoring later."
