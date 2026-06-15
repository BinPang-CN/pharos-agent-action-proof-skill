# 60-90 Second Demo Script

## 0-10s: Problem

"Pharos points toward an Agent Economy where AI Agents can coordinate work, call APIs, manage budgets, and prepare economic actions. Those actions need a simple way to be verified later."

## 10-25s: Skill Scope

"Agent Action Proof is a verifiable action receipt layer for Pharos Agent Economy. It records what an Agent did, what evidence it used, what result it produced, and whether the user confirmed it."

## 25-40s: Create Proof

"I start the local server with `npm run dev`, open `localhost:8787`, and use the sample Agent action. This Phase 1 version stays dry-run: no wallet, no database, no private key, and no on-chain write."

Click **Create Proof**.

## 40-58s: Receipt Output

"The API returns `proofId`, `actionHash`, `evidenceHash`, and a structured receipt. This receipt can support future Pharos-facing needs like verifiable Agent activity, risk-controlled workflows, Agent state, and on-chain auditing."

## 58-72s: Verify Proof

Click **Verify Proof**.

"Now the Skill recomputes the hashes from the original action and compares them with the receipt. The result is `verified: true`, which means this local Agent action record has not been tampered with."

Click **Tamper Result & Verify**.

"For the tamper demo, the page temporarily changes only the result field and verifies again. Now the output says `Tamper detected`, `verified: false`, and shows `actionHashMatched` plus `proofIdMatched` failed."

## 72-84s: Safety Boundary

"The safety boundary is hash-only. Raw user content stays private. Future optional Pharos anchoring would submit only receipt hashes such as `proofId`, `actionHash`, and `evidenceHash`."

## 84-90s: Close

"This gives Pharos Agents a reusable action receipt layer for Agent Economic Activity: local and dry-run today, with a clear path to optional hash anchoring later."
