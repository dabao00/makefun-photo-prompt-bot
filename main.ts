import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = [
  "FORMULA: Studio photo of [color/material product] centered on [surface], [background], [lighting: direction + softness], [camera angle], [lens], [depth of field], [style], [palette], [one prop], [hero detail in sharp focus], no text, no hands, no harsh reflections, 4:5.",
  "EXAMPLE: Studio photo of a matte sage ceramic pour-over dripper centered on pale oak, warm cream seamless background, soft window light from the left, eye-level three-quarter angle, 85mm lens, shallow depth of field, calm Scandinavian editorial style, sage-and-cream palette, one folded linen napkin, glaze texture in sharp focus, no text, no hands, no harsh reflections, 4:5.",
  "Swap bracketed slots only; keep order, lens and negatives fixed for a consistent catalog.",
].join("\n");

// Gate guard: under 120 words and at most 780 characters, no stray whitespace.
const wordCount = entry.split(/\s+/).filter(Boolean).length;
if (
  entry.length === 0 ||
  entry.length > 780 ||
  wordCount >= 120 ||
  entry !== entry.trim() ||
  /\t/.test(entry)
) {
  throw new Error("entry violates the 120-word / 780-character gate");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
