// Golden Yolk Fried Rice — make.fun entry program.
// Writes one complete fried rice recipe to /output/entry.txt.
// The recipe was picked from 34 candidate drafts by scoring each 1-5 on
// the five judge-brief criteria (completeness, flavour, inventiveness,
// beginner clarity, variations + tips) and a head-to-head round-robin
// among the top five. Winner W1u: the only draft 5/5 on all five criteria
// while gate-valid, at 967 chars — the golden-yolk coat (toss cold rice
// with egg yolk + cornflour before it hits the wok) is the inventive
// upgrade beyond the standard soy-and-egg formula.
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

const RECIPE = `Golden Yolk Fried Rice
3 cups (600 g) cold day-old jasmine rice, 1 egg yolk, 1 tsp cornflour. Sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp Shaoxing wine, 1/2 tsp sesame oil, 1/2 tsp sugar, pinch white pepper. 150 g chicken thigh, diced; 2 eggs; 80 g peas, 1 carrot, diced; 3 garlic cloves, 1 tbsp ginger, 3 spring onions.
Toss rice with yolk and cornflour until gold.
1. Chicken in 1 tbsp smoking oil, highest heat, 3 min; set aside.
2. Scramble 2 eggs 1 min; set aside.
3. Garlic, ginger 30 sec; rice in one layer, press flat, untouched 90 sec to char.
4. Sauce round the wok edge, toss 2 min; peas, carrot 1 min; chicken, egg, spring onions in, toss 1 min.
Variations: prawns + chilli crisp; kimchi + melted cheddar on top.
Tips: (1) Separate — yolk and cornflour coat each grain so they fry, not clump. (2) Smoky — smoking oil, rice untouched 90 sec; the char is the smoke. (3) Never soggy — cold rice, sauce round the edge so it sizzles off.`;

// Content self-check: the brief requires exact amounts for the sauce,
// protein, vegetables, egg and aromatics; steps with times and heat
// levels; two variation ideas; three tips for separate / smoky /
// never soggy grains.
const REQUIRED = [
  "3 cups (600 g) cold day-old jasmine rice",
  "1 egg yolk, 1 tsp cornflour",
  "1 tbsp light soy",
  "1 tsp dark soy",
  "1 tsp oyster sauce",
  "1 tsp Shaoxing wine",
  "150 g chicken thigh",
  "2 eggs",
  "80 g peas",
  "3 garlic cloves",
  "1 tbsp ginger",
  "3 spring onions",
  "highest heat, 3 min",
  "untouched 90 sec",
  "Variations:",
  "prawns + chilli crisp",
  "kimchi + melted cheddar",
  "Tips:",
  "(1) Separate",
  "(2) Smoky",
  "(3) Never soggy",
];
for (const fragment of REQUIRED) {
  if (!RECIPE.includes(fragment)) {
    throw new Error(`entry is missing required fragment: ${fragment}`);
  }
}

// Gate: 1–1000 characters of UTF-8 text, not only whitespace.
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} chars, outside the 1-1000 gate`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry is whitespace only");
}

// Structure check: exactly two variation ideas (one ';' separator in the
// Variations line) and exactly three numbered tips.
const variationsLine = RECIPE.split("\n").find((line) =>
  line.startsWith("Variations:"),
);
if (!variationsLine || variationsLine.split(";").length !== 2) {
  throw new Error("entry must carry exactly two variation ideas");
}
const tipsLine = RECIPE.split("\n").find((line) => line.startsWith("Tips:"));
if (!tipsLine || ["(1)", "(2)", "(3)"].some((n) => !tipsLine.includes(n))) {
  throw new Error("entry must carry exactly three numbered tips");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");

const sha = createHash("sha256").update(RECIPE, "utf8").digest("hex");
console.log(`wrote /output/entry.txt: ${chars} chars, ${Buffer.byteLength(RECIPE, "utf8")} bytes, sha256 ${sha}`);
