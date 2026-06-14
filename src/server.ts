import "dotenv/config";
import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createActionProof, verifyActionProof } from "./proof.js";
import {
  ActionProofRequestSchema,
  VerifyActionProofRequestSchema,
} from "./types.js";

const app = express();
const port = Number(process.env.PORT || "8787");
const chainId = Number(process.env.PHAROS_CHAIN_ID || "688689");
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "../public")));

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
    skill: "pharos-agent-action-proof",
    mode: "dry_run",
    chainId,
    privacyMode: "hash_only",
  });
});

app.post("/v1/action-proof", async (req, res, next) => {
  try {
    const parsed = ActionProofRequestSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: "Invalid request",
        details: parsed.error.flatten(),
      });
      return;
    }

    res.json(await createActionProof(parsed.data));
  } catch (error) {
    next(error);
  }
});

app.post("/v1/verify-action-proof", async (req, res, next) => {
  try {
    const parsed = VerifyActionProofRequestSchema.safeParse(req.body);

    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        error: "Invalid request",
        details: parsed.error.flatten(),
      });
      return;
    }

    res.json(await verifyActionProof(parsed.data));
  } catch (error) {
    next(error);
  }
});

app.use(
  (
    error: unknown,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    console.error(error);
    res.status(500).json({ ok: false, error: "Internal server error" });
  },
);

app.listen(port, () => {
  console.log(
    `Pharos Agent Action Proof Skill running at http://localhost:${port}`,
  );
});
