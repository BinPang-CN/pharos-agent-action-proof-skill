# Paste this prompt into Codex

You are helping me submit Pharos Skill-to-Agent Hackathon Phase 1. I am a solo non-Web3 beginner. Build a small, stable, reusable Skill called `pharos-agent-action-proof`.

Goal: create privacy-preserving verifiable receipts for AI Agent actions, with optional Pharos on-chain hash anchoring.

Use this repo as starting point. First make the dry-run Skill perfect:
- `npm install`
- `npm run typecheck`
- `npm run cli`
- `npm run dev`
- web UI at http://localhost:8787

Then improve:
1. Make README hackathon-ready.
2. Add screenshots/GIF instructions.
3. Add optional on-chain anchoring using `contracts/ActionProofRegistry.sol` only if safe.
4. Never store raw sensitive content on-chain; hashes only.
5. Keep scope small. Do not build a full Agent, wallet, or DeFi app.

Acceptance criteria:
- root `SKILL.md` exists with YAML frontmatter
- API returns proofId/actionHash/evidenceHash
- local web demo works
- CLI demo works
- README explains why this is a reusable Skill for Pharos Agents
- no private key committed
