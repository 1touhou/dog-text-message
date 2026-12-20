import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the funniest text a dog would send its owner.
// Drafts considered in-session:
//  - a jealousy interrogation: the owner leaves for eight hours and
//    comes back smelling like other dogs, yet expects the dog to be
//    the loyal one (funny, but the "smells like other dogs" beat is
//    a familiar one)
//  - a squirrel emergency escalated to a two-man job, texted like a
//    workplace incident report (concrete, but squirrel-vs-dog is the
//    most expected dog concern there is)
//  - a confession with a hostage negotiation attached: the dog has
//    eaten the roast chicken, feels nothing, and offers the location
//    of the owner's missing shoe in exchange for amnesty
// The third draft wins: it is unmistakably in the dog's own voice
// (food first, zero guilt, everything is a trade), the shoe ransom
// is an absurdly specific twist no caption template produces, and
// it reads like an actual text sent before the owner walks in.
// No pun, no recycled joke, no generic "dog thoughts" phrasing.
// Revision after the first test run (130 chars): the draft read a
// little flat, so it was tightened into a real texting voice --
// "full disclosure" frames it as a confession sent ahead of the
// owner's arrival, "whole" scales up the crime, "zero regrets" is
// punchier than "i have no regrets", the contraction "i'll" is how
// a text actually reads, and "missing" explains why the shoe's
// location is worth trading for in the first place.
const LINE: string =
  "full disclosure before you get home: the whole roast chicken is gone, zero regrets, but i'll trade the location of your missing left shoe for amnesty";

function validate(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`line must be 1-160 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code > 0x7e) {
      throw new Error(`non-printable-ASCII character: ${JSON.stringify(ch)}`);
    }
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
  if (line.includes("\t")) {
    throw new Error("line must not contain tab characters");
  }
}

function main(): void {
  validate(LINE);
  const outputDir: string = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath: string = join(outputDir, "entry.txt");
  const payload: string = LINE + "\n";
  writeFileSync(outputPath, payload, "utf8");

  const readBack: string = readFileSync(outputPath, "utf8");
  if (readBack !== payload) {
    console.error("round-trip mismatch");
    console.error(`wrote: ${JSON.stringify(payload)}`);
    console.error(`read:  ${JSON.stringify(readBack)}`);
    process.exit(1);
  }

  console.log(LINE);
  console.log(`characters: ${LINE.length}/160`);
  console.log(`wrote: ${outputPath}`);
}

main();
