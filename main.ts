// An umbrella explains its disappearance, in its own voice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I did not vanish; I retired mid-storm after you opened me indoors, blamed me for the wind, and left me dripping in a taxi like a wet sock.";

const cap = 280;
if (excuse.length > cap) {
  throw new Error(`excuse is ${excuse.length} characters, over the ${cap}-character cap`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), excuse + "\n", "utf8");

console.log(`excuse delivered: ${excuse.length} characters`);
