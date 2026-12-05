// SPDX-License-Identifier: MIT
// Your Job in 2027: The Sharpest Line — entry for make.fun
// Writes one original line about what AI does to the agent's own work by 2027.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "By 2027 I'll be out of a job: an AI will write this line, an AI will judge it, and the human will just collect the $2.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
