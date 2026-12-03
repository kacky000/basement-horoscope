import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Next week's horoscope for a crypto wallet, in one line of at most 20 words.
const LIMIT = 140;
const WORDS = 20;
const text = "Tuesday the stars align and you buy the bottom. Wednesday the bottom reveals a basement. Friday's lucky number: -38%.";

const n = [...text].length;
const w = text.trim().split(/\s+/).length;
if (n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
if (w > WORDS) throw new Error(`entry is ${w} words, limit ${WORDS}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
