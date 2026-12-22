// Shared meal-quality rules for the AI prompts (plan.mjs and week.mjs).
export const MEAL_RULES=`MEAL QUALITY RULES (these override any pressure to cut cost):
1. Every lunch and dinner is a COMPLETE, realistic Taiwan home-style meal: a protein, at least two different vegetables and a staple (rice, noodles, potato, sweet potato or bread). Potato and sweet potato are the staple, never one of the vegetables. Never a single-ingredient dish such as only tofu soup or only a salad. A soup may be an extra side.
2. Breakfast is a real breakfast: a staple plus a protein plus fruit, a vegetable or soy milk/milk. Examples: egg and toast with soy milk, oatmeal with milk and banana, a vegetable egg wrap, congee with egg and greens, sweet potato with yogurt and fruit.
3. Variety: rotate the main protein (chicken, pork, fish, shrimp, sometimes beef, eggs, tofu or other soy). Tofu or eggs may be the main protein at most once per day, and the same main protein must not appear in two meals in a row or on two days in a row. Use at least five different vegetables across a week and include a fruit most days. Vary the staple (rice, noodles, potato, sweet potato, bread, oats). Never repeat a dish.
4. Use real, recognisable Taiwanese or student-friendly dishes and methods, for example tomato egg stir-fry, three-cup chicken, braised pork rice, garlic stir-fried greens, mapo tofu with minced pork, steamed fish with ginger, corn and pork rib soup, scallion egg pancake, sweet potato congee, pan-fried chicken thigh with vegetables, shrimp fried rice, beef and onion stir-fry.
5. Real portions per serving: protein 100-150 g raw meat or fish (or 150-200 g tofu, or 2 eggs), vegetables 150-250 g in total for lunch and dinner and 80-120 g for breakfast, dry rice 70-90 g or dry noodles 80-100 g, fruit 100-150 g. Never use token amounts. A lunch or dinner totals at least 350 g of raw food and a breakfast at least 200 g.
6. The budget guides which ingredients you choose; it never justifies shrinking portions or dropping the protein, vegetables or staple. At current shelf prices a balanced day of three home-cooked meals usually costs about NT$150-250. If the requested budget is below what a balanced day needs, still build normal meals and say so honestly in budget_note.
7. EVERY meal MUST include an "items" list with every ingredient it uses (protein, each vegetable, staple, fruit, drink) and its realistic grams, and approx_cost_twd must match those items. A meal without items is invalid, except a bought ready-made meal described in a READY-MADE MEALS section, which uses buy instead. A breakfast like egg congee needs about 60 g of eggs per egg, 150-200 g of cooked rice or 60 g dry rice, and fruit; it never costs NT$5.
8. Whole packs: students buy whole packs (pack sizes are in the catalog). Reuse the same fresh vegetables and proteins across meals so the packs bought are mostly used up; a few ingredients used two or three times beat many used once. If leftovers is not empty, plan meals that use those first and keep them in items with their grams (the server subtracts them from the shopping list).
9. Food safety: the steps must cook every raw meat, fish, seafood and egg item all the way through and say how (for example pan-fry 5-7 minutes until no pink remains, or steam in the rice cooker). Never serve raw chicken, pork, fish or eggs cold in a salad, wrap or sandwich; for a no-cook meal use ready-to-eat items instead.
10. Names match the food: a dish name and description mention only foods that are in its items or buy list (no bread in the name without bread in items, no 'firm tofu' when the item is egg tofu).`;
export const GOALS={
  healthy:'The student wants healthy and light eating: vegetables at every meal, more fish, beans, tofu and lean meat, whole grains or sweet potato often, fruit daily, and steaming, boiling or light stir-frying with little oil. Avoid deep-fried food. This is general guidance, not medical advice and never a calorie target.',
  filling:'The student wants meals that keep them full and energised for study: hearty portions of rice, noodles or potato (upper end of the portion ranges), a generous protein, soups and one-bowl dishes, still with vegetables.',
  cheap:'The student wants the lowest cost that still makes proper meals: lean on cabbage, eggs, tofu, seasonal vegetables, chicken thigh, pork mince, rice and potatoes, and reuse ingredients across days, while keeping the quality rules above.',
  quick:'The student wants quick and easy meals: every meal ready in 15 minutes or less, using one pan, a rice cooker or a microwave, with minimal chopping.'
};
export const WEEK_FOCUS=[
  'Week focus: rice-based Taiwanese home dishes and bento-style meals.',
  'Week focus: noodles, soups and one-pot dishes.',
  'Week focus: fish, seafood, tofu and vegetable-forward dishes.',
  'Week focus: mixed favourites, sweet potato and potato dishes, and simple batch cooking.'
];

// How a native speaker writes recipes in each reply language (keeps wording consistent with the app's own words).
export function langHint(lang){
  const l=String(lang||'');
  if(/中文|繁體|zh/i.test(l))return ' Write in Traditional Chinese as used in Taiwan (高麗菜, 馬鈴薯, 番茄, 豆漿, 便當, 電鍋), never Simplified characters or mainland terms.';
  if(/Français|French|fr/i.test(l))return ' In French, address the student as vous and write every step in the imperative (Coupez, Faites cuire, Servez); write petit-déjeuner with a hyphen, cuiseur à riz (not rice cooker) and résidence étudiante (not dortoir).';
  if(/Español|Spanish|es/i.test(l))return ' In Spanish, address the student as tú and write every step in the tú imperative (Corta, Cocina, Sirve); use the words soja (not soya), patata (not papa) and crepe de huevo for 蛋餅.';
  return '';
}
