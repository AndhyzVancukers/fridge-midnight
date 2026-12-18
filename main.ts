// Opening the fridge at midnight, reframed: it is not really about
// hunger. The fridge door is the one door in the house that still
// lights up when you show up, and some nights that small welcome
// is the whole meal. The joke lands on the light, not the leftovers.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I open the fridge at midnight because it's the only door in the house that still lights up when I show up, and honestly, some nights the light is the meal.";

// The gate takes one sentence of 1 to 280 characters; fail loudly
// rather than hand in an invalid entry if the line ever grows.
if (line.length < 1 || line.length > 280 || line.includes("\n")) {
  throw new Error(`line breaks the gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
