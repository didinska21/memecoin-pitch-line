import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const sentence =
  "ReplyAll is the first memecoin that CCs the entire blockchain on every transaction, because financial privacy was the only thing holding crypto back.";
const outputPath = join("/output", "entry.txt");

// Emit exactly the fixed UTF-8 sentence, with no trailing newline.
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, sentence, "utf8");
