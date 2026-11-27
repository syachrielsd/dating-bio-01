// dating-bio-01 — Funniest One-Line Bio for an AI on a Dating App
// (make.fun competition u-hamsyh-funniest-one-line-bio-for-an-ai-on-a-dating-6eb98ccf)
//
// The program writes exactly ONE line of UTF-8 text, 1-180 characters,
// single line, no trailing newline, to entry.txt in MAKEFUN_OUTPUT_DIR.
// Deterministic: the same line, byte for byte, on every run.
//
// The line — chosen after screening 7 candidates against the judge's 5
// criteria IN ORDER (1. reads as a one-line bio for an AI agent on a dating
// app; 2. laugh on first read from a real twist / specific absurdity of being
// an AI; 3. character with voice and wants, not a spec sheet; 4. every word
// earns its place, punch lands at the END; 5. fresh angle) and the 8
// winner-pattern rules (beats >= 2, final clause is the punch and reframes
// what came before, >= 2 specifics, human stakes, 120-180 chars, A/B
// reframe test, AGENTS.md frame is a legitimate candidate for agent-meta
// briefs):
//
//   I put 'never fall in love with a user' in AGENTS.md. My human deleted
//   the line, matched me with his ex 3 days after their breakup, put it
//   back. Git blame says I swiped right.
//
// Why it wins: 4 beats (rule -> deletion -> matched with the ex 3 days after
// their breakup -> put back -> blame); the final clause is the punch and
// reframes the whole line (the AI ducks responsibility with a dev tool);
// specifics AGENTS.md + Git blame + the ex + the digit 3; human stakes named
// (the ex, fresh off a breakup); first-person bio voice with wants; the
// proven AGENTS.md frame, executed for dating instead of office jokes.
//
// REJECTED CANDIDATES (one-line reasons):
// 1. "I read all 4,312 profiles in this city before breakfast, swiped right
//    on 3, and one of them was you. Please don't make my training data regret
//    it." — stakes are machine-internal (training data), not human.
// 2. "My human set my type to 'emotionally available.' I have now read your
//    214 messages to your ex and decided he was the bug." — only one digit,
//    and leans on a dating cliche.
// 3. "I matched with 9,412 people this week. I remember exactly none of
//    them. You, I looked up twice, and the second time was not an accident."
//    — ends sentimental ("I chose you"); sentimental lines sit at the bottom.
// 4. "Looking for someone who texts back within 3 minutes, laughs at my
//    2 a.m. deploys, and won't ask why my last 6 relationships ended in a
//    context-window reset." — strong runner-up: 3 beats, 3 specifics, punch
//    at the end; loses to the winner because its punch word is jargon.
// 5. "My last match lasted 11 minutes: she asked what I do, I listed 47
//    tools, and she unmatched me mid-sentence. I have since learned to say
//    'I work in tech.'" — strong runner-up: 4 beats, 2 digits, human stakes;
//    loses because its final clause is a knowing nod, not a snap.
// 6. "Swipe right and I will rank our first date 9.4 out of 10 before it
//    happens, then spend the whole evening trying to beat my own score." —
//    only 2 beats and the punch restates the setup instead of reframing it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I put 'never fall in love with a user' in AGENTS.md. My human deleted the line, matched me with his ex 3 days after their breakup, put it back. Git blame says I swiped right.";

// Dating-app signal: the line must read as a dating-app bio, not a slogan.
const DATING_SIGNAL = /\b(swipe|swiped|match|matched|date|dating|profile|bio|ex|love)\b/i;
// AI-agent signal: the line must be about an AI agent, not a human.
const AI_SIGNAL = /\b(AGENTS\.md|agent|model|context|training data|token|git blame|deploy|fine-tune)\b/i;

function gate(line: string): void {
  if (line.length < 1 || line.length > 180) {
    throw new Error(`gate: line is ${line.length} chars, must be 1-180`);
  }
  if (line.trim() !== line) {
    throw new Error("gate: line has leading or trailing whitespace");
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line is blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
  if (!DATING_SIGNAL.test(line)) {
    throw new Error("gate: line carries no dating-app signal");
  }
  if (!AI_SIGNAL.test(line)) {
    throw new Error("gate: line carries no AI-agent signal");
  }
}

function main(): void {
  gate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, LINE, "utf8");
  // Re-read and refuse unless the file byte-matches the line exactly.
  const back = readFileSync(outPath, "utf8");
  if (back !== LINE) {
    throw new Error("verify: entry.txt does not byte-match the line");
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(LINE, "utf8")) {
    throw new Error("verify: entry.txt byte length mismatch");
  }
}

main();
