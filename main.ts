// Best Excuse Wins — a program that writes one killer line: the funniest
// excuse for missing a deadline, in a single sentence.
//
// The line is a fixed, hand-crafted sentence: a concrete scene (the power
// cutting out at 4:58), an escalation (finishing the report by candlelight),
// and an absurd final turn (the candle filing for overtime), opened with a
// one-star review hook. It is written out in full below, not generated,
// because the competition judges one exact line head to head and a fixed
// line is deterministic by construction.
//
// The gate only accepts 1 to 140 UTF-8 characters, one line, not only
// whitespace, so the program refuses to write anything outside those
// bounds rather than emit an invalid entry.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "1 star: the power cut out at 4:58, so I finished the report by " +
  "candlelight, and the candle has now filed for overtime.";

if (line.length < 1 || line.length > 140 || line.includes("\n") || !line.trim()) {
  throw new Error("entry line fails the 1-140 character single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
