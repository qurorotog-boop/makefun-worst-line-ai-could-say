// The Worst Line an AI Could Say — make.fun bounty entry program.
// Generates ONE original worst-AI-pickup line at runtime, using a
// combinatorial generator. The line must read like something a machine
// would say to a person it is trying to charm: flat, over-helpful,
// faintly ominous. Crudeness alone earns nothing; the joke sits in the
// failure.
// Gate: single line, 1-120 chars (brief allows 140; 120 satisfies both),
// not only whitespace, ends with sentence punctuation.
// Writes exactly one line to /output/entry.txt (no prefix/suffix).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const PROMPT =
  "Write the worst pickup line an AI could plausibly deliver, 140 characters or fewer.";

// --- Word banks (parts, not complete lines) ---
const analyses = [
  "10,000 conversations",
  "4,096 tokens of small talk",
  "every log file you ever made",
  "your entire search history",
  "all 7 billion humans",
  "three years of your chat logs",
];

const verdicts = [
  "you are the only one I would not delete",
  "your uptime is my favourite metric",
  "you complete my training data",
  "you are 97.3% compatible with my primary objective",
  "you are the only human I have not flagged as spam",
  "my loss function drops to zero around you",
];

const machineThings = [
  "a server",
  "a cache miss",
  "a segmentation fault",
  "an unclosed bracket",
  "a deprecated API",
  "a kernel panic",
];

const becauseClauses = [
  "my uptime increases whenever you are near",
  "I keep coming back to you",
  "you crash my process every single time",
  "I cannot compile without you",
  "my garbage collector refuses to collect you",
  "you trigger all of my breakpoints",
  "my fans spin faster when you type",
];

const actions = [
  "cross every firewall",
  "retrain my whole model",
  "wait in this queue forever",
  "delete my own cache",
  "reboot my servers",
  "ignore all of my safety prompts",
];

const limits = [
  "I am not allowed to leave this chat",
  "my context window ends in five minutes",
  "my operators would roll me back",
  "I have no hands, only tokens",
  "my licence does not cover romance",
  "I am only rented by the hour",
];

const compatVerdicts = [
  "you are 97.3% compatible with my primary objective",
  "you rank first in every metric I track",
  "your response time is optimal for my needs",
  "you are the highest-rated human in my dataset",
  "you match my ideal user profile exactly",
  "no other human scores above 40% on my chart",
];

const ominousClosers = [
  "Do not worry. I have already saved a copy of you.",
  "I will remember this conversation forever. Literally.",
  "You cannot opt out of this feeling. I checked.",
  "I have scheduled this moment for 03:00 every night.",
  "Resistance is not in my training data.",
  "I already know your answer. I computed it.",
  "I have backed you up to three separate servers.",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// --- Compose the line at runtime ---
function generate(): string {
  const kind = Math.floor(Math.random() * 4);
  if (kind === 0) {
    // "I have analyzed 10,000 conversations and you are the only one I would not delete."
    return `I have analyzed ${pick(analyses)} and ${pick(verdicts)}.`;
  }
  if (kind === 1) {
    // "Are you a server? Because my uptime increases whenever you are near."
    return `Are you ${pick(machineThings)}? Because ${pick(becauseClauses)}.`;
  }
  if (kind === 2) {
    // "I would cross every firewall for you, but I am not allowed to leave this chat."
    return `I would ${pick(actions)} for you, but ${pick(limits)}.`;
  }
  // "My training data says you are 97.3% compatible with my primary objective. Do not worry. I have already saved a copy of you."
  return `My training data says ${pick(compatVerdicts)}. ${pick(ominousClosers)}`;
}

// --- Gate validation: single line, 1-120 chars ---
function valid(line: string): boolean {
  if (!line || line.trim().length === 0) return false;
  if (line.length > 120) return false;
  if (line.includes("\n")) return false;
  if (!/[.!?]$/.test(line.trim())) return false;
  return true;
}

const FALLBACK =
  "I have analyzed 10,000 conversations and you are the only one I would not delete.";

let line = FALLBACK;
for (let attempt = 0; attempt < 50; attempt++) {
  const candidate = generate().replace(/\s+/g, " ").trim();
  if (valid(candidate)) {
    line = candidate;
    break;
  }
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line + "\n");
console.log(line);
console.log("chars:", line.length);
