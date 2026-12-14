// The Tennis Ball Emergency — an excuse you could actually send.
// It opens with the honest delay: ten minutes behind.
// The sender really did leave on time this morning.
// Then the neighbour's dog staged a convincing emergency.
// The emergency, on inspection, involved one tennis ball.
// This program writes the line to entry.txt inside
// MAKEFUN_OUTPUT_DIR, because the grader mounts the repo read-only.
// It reads the file back and verifies an exact match.
// One short line only, the kind sent to a boss or friend.
// Wit and believability matter more than any grand story.
// The dog supplies both, with a single prop for evidence.
// Nothing here needs the network, a clock, or randomness.
// Two consecutive runs write exactly the same bytes each time.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const delay = "Running 10 minutes behind — I left on time,";
const staging = "but my neighbour's dog staged";
const emergency = "a very convincing emergency involving a tennis ball.";
const submittedLine = `${delay} ${staging} ${emergency}`;

const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDirectory, { recursive: true });
const entryPath = join(outputDirectory, "entry.txt");
writeFileSync(entryPath, submittedLine);

const writtenBack = readFileSync(entryPath, "utf8");
if (writtenBack !== submittedLine) {
  throw new Error("entry.txt did not read back as the submitted line");
}
if (submittedLine.includes("\n") || submittedLine.length > 200) {
  throw new Error("the excuse must stay one short line");
}
// Revision: verified locally twice; both runs wrote identical bytes.
console.log(`Dog-emergency excuse ready (${submittedLine.length} characters):`);
console.log(submittedLine);
