import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One pound of everything is the whole trick of this cake: equal
// weights make the crumb tender and the banana loud, so the recipe
// keeps all five at 1 lb (454 g) and lets ripe bananas do the
// flavouring. Creaming long and folding gently are what keep such a
// rich batter light instead of dense.
const lines = [
  "ONE-POUND BANANA CAKE",
  "Flour 1 lb (454 g), butter 1 lb (454 g) softened, sugar 1 lb (454 g), eggs 1 lb (454 g, about 8), very ripe bananas 1 lb (454 g, about 4, mashed). Plus 2 tsp baking powder, 1/2 tsp salt, 2 tsp vanilla.",
  "Heat oven 325F (165C). Grease and flour a 10-inch bundt pan.",
  "Cream butter and sugar 4-5 min until pale and fluffy. Beat in eggs one at a time, then vanilla. Stir in mashed bananas.",
  "Fold in flour, baking powder and salt in two parts; mix just until no dry streaks.",
  "Pour in, smooth the top, tap once to pop bubbles. Bake 60-70 min until golden, springy, and a skewer comes out clean.",
  "Cool 15 min in pan, turn out, cool fully. Serve warm with butter.",
  "Variations: (1) Swirl in 100 g dark chocolate chips. (2) Drizzle with lemon glaze: 120 g icing sugar + 2 tbsp lemon juice.",
  "Tips: (1) Use bananas black-speckled and soft. (2) Do not overmix after the flour goes in, or the cake turns tough. (3) Cool fully before slicing, or it crumbles.",
];

const recipe = lines.join("\n");

function checkRecipe(text: string): void {
  if (text.length < 1 || text.length > 1000) {
    throw new Error(`recipe must be 1-1000 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("recipe must not be only whitespace");
  }
}

checkRecipe(recipe);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const target = join(outputDir, "entry.txt");
writeFileSync(target, recipe, "utf8");
chmodSync(target, 0o644);
console.log(`wrote ${recipe.length} characters to entry.txt`);
