import fs from "node:fs";
import { createActionProof } from "./proof.js";
import { ActionProofRequestSchema } from "./types.js";

const file = process.argv[2] || "examples/action-request.json";
const rawInput = fs.readFileSync(file, "utf-8");
const input = ActionProofRequestSchema.parse(JSON.parse(rawInput));

createActionProof(input)
  .then((receipt) => {
    console.log(JSON.stringify(receipt, null, 2));
  })
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
