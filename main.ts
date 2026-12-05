// Turn $25 Into More in 7 Days: One Line
// Writes the one-line plan to /output/entry.txt (gate: 1-240 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Spend $15 on a bucket, sponge and car soap and $10 on 100 flyers, offer $50 driveway washes door-to-door today; if no takers by day 2, cut to $30 and post on Nextdoor — target $200 by day 7.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
