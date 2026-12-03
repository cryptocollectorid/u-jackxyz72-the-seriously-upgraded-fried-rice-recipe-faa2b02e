// Miso-Butter Wok-Hei Fried Rice — a complete fried rice recipe.
// Writes the recipe to /output/entry.txt (gate: 1-1000 UTF-8 chars).
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `MISO-BUTTER WOK-HEI FRIED RICE (serves 2, 15 min)

SAUCE: 1 tbsp soy sauce, 1 tbsp Shaoxing wine, 1 tsp oyster sauce, 1 tsp sesame oil, 1/2 tsp sugar, pinch white pepper.
NEED: 3 cups day-old jasmine rice, cold; 2 eggs; 150g diced chicken thigh; 1 cup peas + carrot; 3 spring onions; 3 garlic cloves; 1 tbsp ginger; 1 tbsp miso + 1 tbsp butter.
1. Heat wok HIGH 2 min till smoking; add 1 tbsp oil.
2. Chicken 3 min till golden; push aside. Scramble eggs 30 sec.
3. Garlic, ginger, onion whites 30 sec till fragrant.
4. Rice in, press flat, leave 1 min to char. Toss; sauce around wok edge; fry 3 min.
5. Peas + carrot 1 min. Off heat, fold in miso butter till glossy. Top with greens.

VARIATIONS: (1) Prawns instead of chicken, plus lime. (2) Veggie: smoked tofu + mushrooms, extra miso.
TIPS: (1) Day-old fridge rice only; fresh rice clumps. (2) Let rice sit and char — don't stir — for wok hei. (3) Sauce on the hot wok edge, never the rice, so grains stay dry and smoky, never soggy.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote /output/entry.txt (${[...RECIPE].length} chars)`);
