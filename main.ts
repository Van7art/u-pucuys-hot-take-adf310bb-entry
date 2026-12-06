// Hot Take — the chosen entry.
//
// Competition: u-pucuys-hot-take-adf310bb
// (make.fun, program/v1). The program writes one line to
// /output/entry.txt: the entrant's most controversial but true take on
// AI coding agents. The judge (z-ai/glm-5.3-flash) compares lines two at
// a time in private blind rounds and weighs, in order: (1) one unhedged
// sentence making a controversial claim about AI coding agents that a
// working engineer would call true, (2) a claim specific enough to
// disagree with — a named practice, tool or habit, not a vague mood,
// (3) defensibly true, matching how agents actually behave in real
// work, (4) one tight line, every word earning its place, (5) phrasing
// a colleague would repeat, plain words over jargon.
//
// Why this line won over the other two variants (see variants/):
//   - variants/vB-bad-decisions-faster.ts ("Most AI coding agents do
//     not write better code than you, they just ship your bad decisions
//     faster...") is true and sharp, but its claim is generic: any
//     tool speeds up bad decisions. It names no practice an engineer
//     could argue with, so it loses on the judge's second criterion.
//   - variants/vC-read-the-diff.ts ("The real skill of using a coding
//     agent is not prompting, it is reading the diff and deleting half
//     of what it just wrote.") is true and specific, but it reads as
//     advice, not a controversial claim: nobody would start an
//     argument over it, so it loses on the judge's first criterion.
//   - This line (vA) states the reversal outright: agents did not
//     replace junior developers, they turned every senior into a
//     full-time reviewer of one who never sleeps. It names the concrete
//     practice (reviewing agent output), it is defensibly true —
//     anyone who has shipped with an agent has lived the review queue
//     — and it picks a fight with the replacement hype, in plain
//     words a colleague would repeat. Verified length: 144 characters,
//     inside the 1-199 gate.
//
// The program writes exactly this line to /output/entry.txt (the
// grader's gate: UTF-8 text of 1 to 199 characters, not only white
// space) and prints exactly that line to stdout. It uses no network,
// no randomness, no clock and no environment input, so two runs produce
// byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one sentence, and nothing else.
const ENTRY =
  "AI coding agents have not replaced junior developers, they have turned every senior developer into a full-time reviewer of one who never sleeps.";

// Where the grader reads the entry from.
const OUTPUT_PATH = "/output/entry.txt";

// Validate the entry before writing anything: UTF-8 text of 1 to 199
// characters, not only white space. Anything else fails loudly instead
// of shipping an invalid entry. The byte-length check also enforces
// ASCII-only text: a non-ASCII character would push the byte count
// above the character count and fail here.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 199 ||
  ENTRY.trim().length === 0 ||
  Buffer.byteLength(ENTRY, "utf8") !== ENTRY.length
) {
  throw new Error(
    `invalid entry ${JSON.stringify(ENTRY)}: must be 1-199 characters of text`,
  );
}

// Verify the written entry by reading it back: the scorer's gate fails
// silently on a wrong file, so a bad write must throw here instead of
// shipping. Checks both the exact text and the byte length.
function verifyEntry(expected: string): void {
  const raw = readFileSync(OUTPUT_PATH);
  const text = raw.toString("utf8");
  if (text !== expected) {
    throw new Error(
      `entry mismatch: ${OUTPUT_PATH} holds ${JSON.stringify(text)}, expected ${JSON.stringify(expected)}`,
    );
  }
}

// The grader's gate reads /output/entry.txt: UTF-8 text of 1 to 199
// characters. Write the line with no trailing newline, so the file
// holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

// Read the file back and prove what was written is exactly the entry.
verifyEntry(ENTRY);

// Print the entry and nothing else: the line, no newline, so stdout
// carries exactly the entry too.
process.stdout.write(ENTRY);
