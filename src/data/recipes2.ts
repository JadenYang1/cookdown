// The bigger recipe library. Compact format: ingredients are "productId:qty[:price]" joined by "|",
// steps are [title, text, minutes?, tip?]. Diet flags: V vegetarian, GF gluten-free, P contains pork, N contains nuts.
import type { Diet, Ingredient, Recipe } from './recipes';
import type { Step } from './steps';
import type { StoreId } from './stores';

type S = [string, string, number?, string?];

const out: { recipes: Recipe[]; steps: Record<string, Step[]> } = { recipes: [], steps: {} };

function R(id: string, name: string, emoji: string, cuisine: string, minutes: number, serves: number, flags: string, store: StoreId, ings: string, steps: S[]) {
  const f = flags.split(' ');
  const diet: Diet[] = [];
  if (!f.includes('P')) diet.push('No pork');
  if (!f.includes('N')) diet.push('No nuts');
  if (f.includes('V')) diet.push('Vegetarian');
  if (f.includes('GF')) diet.push('Gluten-free');
  const ingredients: Ingredient[] = ings.split('|').map((s) => {
    const [p, qty, price] = s.split(':');
    return price ? { p, qty, price: +price } : { p, qty };
  });
  out.recipes.push({ id, name, emoji, cuisine, minutes, serves, diet, store, ingredients, steps: steps.map((s) => s[0]) });
  out.steps[id] = steps.map(([title, text, min, tip]) => ({ title, text, min, tip }));
}

// ── Thai ──
R('shrimp-pad-thai', 'Shrimp pad thai', '🍤', 'Thai', 25, 2, 'N', 'shattuck',
  'ricenoodles:8 oz|shrimp:½ lb:5|sprouts:1 bag|peanuts:¼ cup:0.9|eggs:2:1|lime:1|fishsauce:2 tbsp:0.6', [
    ['Soak the noodles', 'Cover the rice noodles with hot tap water and soak until bendy but still firm.', 10, 'They finish softening in the pan, so stop before they\'re fully soft.'],
    ['Make the sauce', 'Stir 2 tbsp fish sauce, 2 tbsp brown sugar, 1 tbsp soy sauce and the juice of half a lime.'],
    ['Cook the shrimp', 'Heat 2 tbsp oil on high. Sear the shrimp 1 min per side until pink, then push to the side.', 2],
    ['Eggs and noodles', 'Scramble 2 eggs in the empty side of the pan. Add the drained noodles and sauce; toss until glossy and tender.', 3],
    ['Finish', 'Toss in the bean sprouts for 30 seconds. Serve with crushed peanuts and lime wedges.'],
  ]);
R('thai-peanut-noodles', 'Cold peanut noodles', '🥜', 'Thai', 15, 2, 'V N', 'shattuck',
  'ricenoodles:8 oz|peanutbutter:¼ cup:1|cucumber:1|carrot:2:0.5|lime:1|soy:2 tbsp:0.4', [
    ['Cook the noodles', 'Cook rice noodles per the package, then rinse under cold water and drain well.', 6],
    ['Whisk the sauce', 'Whisk ¼ cup peanut butter, 2 tbsp soy sauce, 1 tbsp honey or sugar, the lime juice and 3 tbsp warm water until smooth.', undefined, 'Add chili crisp if you like heat.'],
    ['Prep the veg', 'Cut the cucumber and carrots into thin matchsticks.'],
    ['Toss', 'Toss noodles, veg and sauce together. Eat right away or chill for lunch tomorrow.'],
  ]);
R('tom-kha-chicken', 'Tom kha coconut soup', '🥥', 'Thai', 25, 3, 'GF', 'shattuck',
  'chickenbreast:1 lb|coconut:1 can|mushrooms:8 oz|lime:2|fishsauce:2 tbsp:0.6|ginger:1 knob', [
    ['Build the broth', 'Simmer the coconut milk with 1 cup water and 6 thin slices of ginger on medium.', 5],
    ['Add chicken and mushrooms', 'Slice the chicken thin and the mushrooms in quarters. Add to the pot and simmer gently.', 10, 'Keep it at a bare simmer so the coconut milk doesn\'t split.'],
    ['Season', 'Turn off the heat. Stir in 2 tbsp fish sauce, 1 tsp sugar and the juice of 2 limes. Taste and adjust.'],
    ['Serve', 'Ladle into bowls; top with cilantro or chili if you have it.'],
  ]);

// ── Vietnamese ──
R('pho-ga', 'Quick chicken pho', '🍜', 'Vietnamese', 35, 2, 'GF', 'shattuck',
  'chickenbreast:1 lb|ricenoodles:8 oz|broth:1 carton|ginger:1 knob|onion:1|sprouts:1 bag|lime:1|basil:1 bunch', [
    ['Char the aromatics', 'Halve the onion and a thumb of ginger. Char them cut-side down in a dry pot on high until blackened.', 5, 'Charring is the shortcut to a deep, long-simmered flavor.'],
    ['Simmer the broth', 'Add the broth, 2 cups water, 1 tbsp fish sauce, 1 tsp sugar and the whole chicken breast. Simmer gently.', 18],
    ['Noodles', 'Soak or boil the rice noodles per the package and divide into bowls.', 6],
    ['Slice and assemble', 'Pull out the chicken, slice it thin and add to the bowls. Strain the hot broth over the top.'],
    ['Garnish', 'Top with bean sprouts, basil and a squeeze of lime.'],
  ]);
R('banh-mi', 'Chicken banh mi', '🥖', 'Vietnamese', 25, 2, '', 'northside',
  'baguette:1|chicken:1 lb|carrot:2:0.5|cucumber:1|cilantro:1 bunch|chili:2:0.5', [
    ['Quick pickle', 'Cut carrots into matchsticks. Toss with ¼ cup vinegar, 1 tbsp sugar and a pinch of salt.', 10],
    ['Season the chicken', 'Toss chicken thighs with 1 tbsp soy sauce, 1 tbsp fish sauce or soy, 1 tsp sugar and minced garlic.'],
    ['Sear', 'Cook in a hot pan, 5 min per side, until charred and cooked through. Slice.', 10],
    ['Build', 'Split and warm the baguette. Spread with mayo, then layer chicken, pickled carrots, cucumber, cilantro and sliced chili.'],
  ]);
R('summer-rolls', 'Shrimp summer rolls', '🌯', 'Vietnamese', 25, 2, 'GF N', 'shattuck',
  'ricepaper:8 sheets|shrimp:½ lb:5|ricenoodles:4 oz:1.5|mint:1 bunch|cucumber:1|peanutbutter:3 tbsp:0.8', [
    ['Cook the shrimp', 'Boil the shrimp 2 min until pink, cool and slice in half lengthwise.', 2],
    ['Noodles and veg', 'Cook the noodles, rinse cold. Cut the cucumber into long sticks.', 5],
    ['Roll', 'Dip a rice paper sheet in warm water for 5 seconds. Lay shrimp, noodles, cucumber and mint near the bottom, fold in the sides and roll tight.', undefined, 'Work on a damp cutting board so the paper doesn\'t stick.'],
    ['Dipping sauce', 'Whisk 3 tbsp peanut butter, 1 tbsp hoisin or soy, lime juice and warm water until dippable.'],
  ]);
R('lemongrass-pork-bowl', 'Caramelized pork bowl', '🍚', 'Vietnamese', 25, 2, 'P', 'northside',
  'pork:1 lb|rice:2 cups:1.2|fishsauce:2 tbsp:0.6|honey:1 tbsp:0.4|cucumber:1|carrot:2:0.5', [
    ['Start the rice', 'Cook 1 cup rice with 1¼ cups water.', 15],
    ['Caramelize', 'Brown the pork on medium-high, breaking it up, until crispy at the edges.', 8],
    ['Glaze', 'Add 2 tbsp fish sauce, 1 tbsp honey and black pepper. Cook until sticky.', 2],
    ['Serve', 'Pile over rice with sliced cucumber and shredded carrot.'],
  ]);

// ── Chinese & Sichuan ──
R('egg-fried-rice', 'Egg fried rice', '🍳', 'Chinese', 15, 2, 'V', 'telegraph',
  'eggs:3:1.5|rice:2 cups:1.2|peas:1 cup:0.6|scallions:1 bunch|soy:2 tbsp:0.4', [
    ['Scramble', 'Heat 1 tbsp oil on high. Scramble 3 beaten eggs until just set, then scoop out.', 1],
    ['Fry the rice', 'Add 1 more tbsp oil, the cold rice and peas. Press and toss until the rice pops and toasts.', 4, 'Day-old rice is best; fresh rice turns mushy.'],
    ['Season', 'Add 2 tbsp soy sauce around the edge of the pan so it sizzles, then toss.'],
    ['Finish', 'Fold the eggs back in and top with scallions.'],
  ]);
R('beef-broccoli', 'Beef & broccoli', '🥦', 'Chinese', 25, 2, '', 'northside',
  'slicedbeef:1 lb|broccoli:1 head|oyster:3 tbsp:0.9|garlic:3 cloves:0.3|rice:2 cups:1.2', [
    ['Start the rice', 'Cook 1 cup rice with 1¼ cups water.', 15],
    ['Velvet the beef', 'Toss the beef with 1 tsp cornstarch and 1 tbsp soy sauce.'],
    ['Steam-fry the broccoli', 'In a hot pan with oil, add florets and 3 tbsp water; cover until bright green.', 3],
    ['Sear and sauce', 'Push broccoli aside, sear the beef on high, add garlic, 3 tbsp oyster sauce and 2 tbsp water. Toss until glossy.', 3],
  ]);
R('dumplings-bok-choy', 'Crispy dumplings & bok choy', '🥟', 'Chinese', 15, 2, 'V', 'shattuck',
  'dumplings:1 bag|bokchoy:4 heads|garlic:3 cloves:0.3|soy:2 tbsp:0.4|chilicrisp:1 tbsp:0.6', [
    ['Pan-fry', 'Lay frozen dumplings flat-side down in 1 tbsp oil on medium-high until golden on the bottom.', 3],
    ['Steam', 'Add ⅓ cup water and cover immediately. Steam until the water is gone.', 6, 'Uncover for the last minute so the bottoms re-crisp.'],
    ['Garlic bok choy', 'Halve the bok choy. Stir-fry with sliced garlic and a splash of water until just tender.', 3],
    ['Dip', 'Mix soy sauce and chili crisp for dipping.'],
  ]);
R('kung-pao-chicken', 'Kung pao chicken', '🌶️', 'Sichuan', 25, 2, 'N', 'telegraph',
  'chicken:1 lb|peanuts:⅓ cup:1|bellpepper:1|chili:3:0.5|soy:3 tbsp:0.5|rice:2 cups:1.2', [
    ['Start the rice', 'Cook 1 cup rice with 1¼ cups water.', 15],
    ['Prep', 'Cube the chicken and pepper. Mix 2 tbsp soy, 1 tbsp vinegar, 1 tbsp sugar and 1 tsp cornstarch.'],
    ['Bloom the chilies', 'Fry the dried or fresh chilies in 2 tbsp oil on medium for 30 seconds until fragrant, not burnt.'],
    ['Stir-fry', 'Turn heat to high, add chicken and cook until browned. Add pepper for 1 min.', 6],
    ['Sauce and peanuts', 'Pour in the sauce, toss until it thickens, then add peanuts.'],
  ]);
R('mapo-tofu', 'Mapo tofu', '🌶️', 'Sichuan', 20, 2, 'P', 'telegraph',
  'tofu:1 block|pork:½ lb:2.75|chilicrisp:2 tbsp:1|scallions:1 bunch|rice:2 cups:1.2', [
    ['Start the rice', 'Cook 1 cup rice with 1¼ cups water.', 15],
    ['Brown the pork', 'Fry the pork on medium-high until crumbly and browned.', 5],
    ['Build the sauce', 'Add 2 tbsp chili crisp, 1 tbsp soy and ¾ cup water. Bring to a simmer.'],
    ['Add tofu', 'Cube the tofu and slide it in. Simmer gently without stirring hard so it stays whole.', 5],
    ['Thicken', 'Stir in 1 tsp cornstarch mixed with 1 tbsp water. Top with scallions.'],
  ]);
R('dan-dan-noodles', 'Dan dan noodles', '🍜', 'Sichuan', 20, 2, 'P N', 'northside',
  'udon:2 packs|pork:½ lb:2.75|chilicrisp:2 tbsp:1|peanutbutter:2 tbsp:0.5|bokchoy:2 heads:1.25|soy:2 tbsp:0.4', [
    ['Sauce in the bowls', 'In each bowl stir 1 tbsp peanut butter, 1 tbsp chili crisp, 1 tbsp soy and 1 tsp sugar.'],
    ['Crispy pork', 'Fry the pork with 1 tsp soy until browned and crispy.', 6],
    ['Noodles and greens', 'Boil the noodles with the bok choy for the last minute.', 3],
    ['Toss', 'Add noodles and a splash of the cooking water to the bowls, top with pork and mix well.'],
  ]);
R('tomato-egg', 'Tomato & egg stir-fry', '🍅', 'Chinese', 15, 2, 'V GF', 'telegraph',
  'eggs:4:2|tomatoes:3|scallions:1 bunch|rice:2 cups:1.2', [
    ['Soft scramble', 'Beat 4 eggs with a pinch of salt. Scramble in 2 tbsp oil on medium-high until barely set; remove.', 1],
    ['Cook the tomatoes', 'Add wedges of tomato with 1 tsp sugar and a pinch of salt. Cook until saucy.', 4, 'A splash of ketchup is a common home shortcut.'],
    ['Combine', 'Return the eggs, fold gently and top with scallions. Serve over rice.'],
  ]);

// ── Korean ──
R('kimchi-jjigae', 'Kimchi stew', '🍲', 'Korean', 30, 2, 'P', 'telegraph',
  'kimchi:1 jar|tofu:1 block|pork:½ lb:2.75|gochujang:1 tbsp:0.6|scallions:1 bunch|rice:2 cups:1.2', [
    ['Fry the kimchi', 'Cook the pork and chopped kimchi in 1 tbsp oil on medium until the kimchi softens.', 5],
    ['Simmer', 'Add 2 cups water, the kimchi juice and 1 tbsp gochujang. Simmer.', 15, 'Older, sourer kimchi makes better stew.'],
    ['Tofu', 'Add tofu in big slices and simmer 5 more minutes.', 5],
    ['Serve', 'Top with scallions; serve with rice.'],
  ]);
R('gochujang-chicken', 'Gochujang chicken bowl', '🍗', 'Korean', 25, 2, '', 'telegraph',
  'chicken:1 lb|gochujang:2 tbsp:1|honey:1 tbsp:0.4|rice:2 cups:1.2|cucumber:1', [
    ['Start the rice', 'Cook 1 cup rice with 1¼ cups water.', 15],
    ['Sear', 'Season the chicken with salt; sear in a hot pan 5 min per side.', 10],
    ['Glaze', 'Mix 2 tbsp gochujang, 1 tbsp honey, 1 tbsp soy and 1 tbsp water. Pour over the chicken and toss until sticky.', 1],
    ['Serve', 'Slice and serve with rice and smashed cucumber dressed with a little vinegar and salt.'],
  ]);
R('bibimbap', 'Bibimbap', '🍲', 'Korean', 30, 2, '', 'telegraph',
  'beef:½ lb:3.5|spinach:1 bag|carrot:2:0.5|sprouts:1 bag|eggs:2:1|rice:2 cups:1.2|gochujang:2 tbsp:1', [
    ['Start the rice', 'Cook 1 cup rice with 1¼ cups water.', 15],
    ['Veg', 'Quickly blanch spinach and sprouts; squeeze dry and season with sesame oil and salt. Sauté carrot matchsticks 2 min.', 4],
    ['Beef', 'Brown the beef with 1 tbsp soy and 1 tsp sugar.', 5],
    ['Eggs', 'Fry 2 eggs sunny-side up.', 3],
    ['Assemble', 'Rice, then each topping in its own section, egg on top. Add gochujang and mix it all up at the table.'],
  ]);

// ── Japanese ──
R('chicken-katsu', 'Chicken katsu', '🍱', 'Japanese', 30, 2, '', 'shattuck',
  'chickenbreast:1 lb|panko:1 cup:1|eggs:1:0.5|cabbage:¼ head:0.6|rice:2 cups:1.2', [
    ['Start the rice', 'Cook 1 cup rice with 1¼ cups water.', 15],
    ['Butterfly and bread', 'Slice the chicken into thin cutlets. Dip in flour, beaten egg, then panko, pressing to coat.'],
    ['Fry', 'Shallow-fry in ½ inch of oil on medium-high until deep golden, 3–4 min per side.', 8, 'Rest on a rack, not a paper towel, to keep the bottom crunchy.'],
    ['Serve', 'Slice and serve with finely shredded cabbage, rice and katsu or BBQ sauce.'],
  ]);
R('miso-salmon', 'Miso-glazed salmon', '🐟', 'Japanese', 20, 2, '', 'telegraph',
  'salmon:1 fillet|miso:2 tbsp:0.9|honey:1 tbsp:0.4|rice:2 cups:1.2|broccoli:1 head', [
    ['Start the rice', 'Cook 1 cup rice with 1¼ cups water.', 15],
    ['Glaze', 'Mix 2 tbsp miso, 1 tbsp honey and 1 tsp soy. Spread over the salmon.'],
    ['Broil', 'Broil on high on a foil-lined tray until caramelized and just cooked.', 8, 'Watch closely; miso goes from golden to burnt fast.'],
    ['Serve', 'Steam the broccoli and serve with rice.'],
  ]);
R('yaki-udon', 'Yaki udon', '🍜', 'Japanese', 20, 2, '', 'northside',
  'udon:2 packs|cabbage:¼ head:0.6|carrot:1:0.3|mushrooms:4 oz:2|soy:2 tbsp:0.4|oyster:1 tbsp:0.3', [
    ['Loosen the noodles', 'Rinse the udon under hot water to separate.'],
    ['Stir-fry the veg', 'Cook sliced cabbage, carrot and mushrooms in a hot oiled pan until wilted.', 4],
    ['Noodles and sauce', 'Add udon, 2 tbsp soy, 1 tbsp oyster sauce and 1 tsp sugar. Toss until coated and hot.', 3],
  ]);
R('miso-ramen', 'Miso ramen', '🍥', 'Japanese', 20, 2, '', 'shattuck',
  'ramen:2 packs|miso:3 tbsp:1.4|broth:1 carton|eggs:2:1|scallions:1 bunch|corn:1 ear', [
    ['Jammy eggs', 'Boil eggs for exactly 6½ minutes, then into ice water and peel.', 7],
    ['Broth', 'Heat the broth. Whisk 3 tbsp miso with a ladle of broth, then stir it back in. Don\'t boil after adding miso.', 4],
    ['Noodles', 'Cook the ramen separately per the package and drain.', 3],
    ['Assemble', 'Noodles in bowls, hot broth over, halved eggs, corn and scallions on top.'],
  ]);

// ── Filipino ──
R('chicken-adobo', 'Chicken adobo', '🍗', 'Filipino', 40, 3, '', 'telegraph',
  'chicken:1½ lb:12|soy:⅓ cup:0.8|garlic:1 head|rice:2 cups:1.2', [
    ['Brown', 'Brown the chicken skin-side down in a little oil until golden.', 6],
    ['Braise', 'Add ⅓ cup soy, ⅓ cup vinegar, 10 smashed garlic cloves, 2 bay leaves and lots of black pepper. Cover and simmer.', 25, 'Don\'t stir for the first few minutes after adding vinegar; it mellows the sharpness.'],
    ['Reduce', 'Uncover and simmer until the sauce is glossy and slightly thick.', 5],
    ['Serve', 'Spoon the sauce over plenty of rice.'],
  ]);

// ── Indian ──
R('chana-masala', 'Chana masala & naan', '🫘', 'Indian', 30, 3, 'V', 'telegraph',
  'chickpeas:2 cans:3|cantomatoes:1 can|onion:1|ginger:1 knob|garam:1 tbsp:0.6|naan:4 pieces', [
    ['Onion base', 'Cook the diced onion in 2 tbsp oil on medium until golden.', 8],
    ['Spices', 'Add grated ginger, 2 cloves garlic and 1 tbsp garam masala; stir 1 minute.', 1],
    ['Simmer', 'Add crushed tomatoes and drained chickpeas. Simmer, mashing a few chickpeas to thicken.', 15],
    ['Naan', 'Warm the naan in a dry pan and serve alongside.'],
  ]);
R('red-lentil-dal', 'Coconut red lentil dal', '🍛', 'Indian', 30, 3, 'V GF', 'telegraph',
  'lentils:1 cup:1.15|coconut:1 can|tomatoes:2:2|onion:1|garam:2 tsp:0.4|spinach:1 bag', [
    ['Start', 'Soften the onion in oil, then add 2 tsp garam masala and minced garlic.', 6],
    ['Simmer lentils', 'Add rinsed lentils, coconut milk, chopped tomatoes and 2 cups water. Simmer, stirring now and then.', 20, 'Red lentils need no soaking and melt into a creamy dal.'],
    ['Greens', 'Stir in the spinach until wilted. Season well with salt and a squeeze of lemon.'],
  ]);
R('keema-matar', 'Keema matar', '🥩', 'Indian', 25, 3, '', 'telegraph',
  'beef:1 lb|peas:1 cup:0.6|onion:1|garam:1 tbsp:0.6|tomsauce:1 can|naan:4 pieces', [
    ['Brown', 'Cook the onion until soft, then brown the beef with 1 tbsp garam masala.', 8],
    ['Simmer', 'Add tomato sauce and ½ cup water; simmer.', 10],
    ['Peas', 'Stir in peas for the last 3 minutes. Serve with warm naan.', 3],
  ]);

// ── Mexican ──
R('burrito-bowl', 'Chicken burrito bowl', '🥙', 'Mexican', 30, 3, 'GF', 'telegraph',
  'chicken:1 lb|rice:2 cups:1.2|beans:1 can|corn:2 ears:2|salsa:1 jar|avocado:1', [
    ['Start the rice', 'Cook 1 cup rice with 1¼ cups water; stir in lime juice and cilantro when done.', 15],
    ['Chicken', 'Season with cumin, chili powder and salt. Sear 5 min per side and slice.', 10],
    ['Corn and beans', 'Char corn kernels in a dry pan; warm the beans with a pinch of cumin.', 4],
    ['Build', 'Rice, beans, corn, chicken, salsa and sliced avocado.'],
  ]);
R('shrimp-tacos', 'Chipotle shrimp tacos', '🌮', 'Mexican', 20, 2, 'GF', 'shattuck',
  'shrimp:1 lb|tortillas:8|cabbage:¼ head:0.6|lime:2|avocado:1|chipotle:1 tbsp:0.5', [
    ['Season', 'Toss shrimp with 1 tbsp chopped chipotle, oil and salt.'],
    ['Slaw', 'Shred the cabbage and toss with lime juice and salt.'],
    ['Sear', 'Sear the shrimp in a very hot pan, 1–2 min per side.', 3],
    ['Assemble', 'Warm tortillas; fill with slaw, shrimp and avocado.'],
  ]);
R('turkey-chili', 'Chipotle turkey chili', '🍲', 'Mexican', 40, 4, 'GF', 'shattuck',
  'turkey:1 lb|beans:2 cans:3|cantomatoes:1 can|chipotle:2 tbsp:0.8|onion:1|cumin:1 tbsp:0.4|cheese:1 bag', [
    ['Brown', 'Cook the onion until soft, then brown the turkey.', 8],
    ['Spice', 'Add 1 tbsp cumin, 2 tbsp chipotle and 2 cloves garlic; stir 1 minute.', 1],
    ['Simmer', 'Add tomatoes and beans with a cup of water. Simmer until thick.', 25],
    ['Serve', 'Top with cheese.'],
  ]);
R('veggie-enchiladas', 'Black bean enchiladas', '🫔', 'Mexican', 35, 3, 'V GF', 'shattuck',
  'tortillas:8|beans:1 can|cheese:1 bag|salsa:1 jar|zucchini:1', [
    ['Filling', 'Sauté diced zucchini 4 min, then mix with beans and half the cheese.', 4],
    ['Roll', 'Warm tortillas, fill and roll; place seam-down in a baking dish.'],
    ['Bake', 'Pour salsa over, top with remaining cheese and bake at 400°F until bubbling.', 20],
  ]);
R('chilaquiles', 'Chilaquiles', '🍳', 'Mexican', 20, 2, 'V GF', 'telegraph',
  'tortillas:8|salsa:1 jar|eggs:2:1|cheese:½ bag:2.5|cilantro:1 bunch', [
    ['Crisp the tortillas', 'Cut tortillas into wedges and fry in ¼ inch oil until crisp. Drain.', 6],
    ['Sauce', 'Simmer the salsa in a pan, then toss in the chips until just coated.', 1, 'Serve fast so the chips stay a little crunchy.'],
    ['Eggs', 'Fry 2 eggs and set on top with cheese and cilantro.', 3],
  ]);

// ── Italian ──
R('baked-gnocchi', 'Baked tomato gnocchi', '🥟', 'Italian', 30, 3, 'V', 'northside',
  'gnocchi:1 pack|cantomatoes:1 can|mozzarella:1 ball|herbs:1 bunch|garlic:3 cloves:0.3', [
    ['Sauce', 'Simmer tomatoes with sliced garlic, olive oil and salt in an oven-safe pan.', 8],
    ['Gnocchi', 'Stir in the uncooked gnocchi; simmer until soft.', 4],
    ['Bake', 'Tear mozzarella over the top and broil until bubbling and spotted.', 5],
    ['Finish', 'Top with torn basil.'],
  ]);
R('aglio-olio', 'Spaghetti aglio e olio', '🍝', 'Italian', 15, 2, 'V', 'telegraph',
  'spaghetti:½ lb:1.25|garlic:6 cloves:0.6|chili:1:0.25|parsley:1 bunch|parmesan:1 wedge:2.75', [
    ['Boil', 'Cook the spaghetti in well-salted water; save a cup of pasta water.', 9],
    ['Garlic oil', 'Gently cook thinly sliced garlic and chili in ⅓ cup olive oil on low until pale gold.', 4, 'Low heat: burnt garlic turns bitter.'],
    ['Emulsify', 'Add pasta and ½ cup pasta water; toss hard until silky. Finish with parsley and parmesan.'],
  ]);
R('sausage-pesto-pasta', 'Sausage pesto pasta', '🌭', 'Italian', 20, 3, 'N', 'telegraph',
  'sausage:1 pack|pasta:1 box|pesto:½ jar:2.5|tomatoes:2:2|parmesan:1 wedge:2.75', [
    ['Boil', 'Cook the pasta; save some water.', 11],
    ['Sausage', 'Slice and brown the sausage in a pan.', 6],
    ['Toss', 'Add pasta, pesto, chopped tomatoes and a splash of water. Toss and top with parmesan.'],
  ]);
R('caprese-sandwich', 'Caprese baguette', '🥪', 'Italian', 10, 2, 'V N', 'northside',
  'baguette:1|mozzarella:1 ball|tomatoes:2:2|herbs:1 bunch|pesto:2 tbsp:1', [
    ['Toast', 'Split the baguette and toast cut-side down in a pan.', 2],
    ['Build', 'Spread pesto, layer sliced mozzarella, tomato and basil. Season with salt, pepper and olive oil.'],
  ]);
R('minestrone', 'Minestrone', '🥣', 'Italian', 40, 4, 'V', 'northside',
  'zucchini:1|carrot:2:0.5|beans:1 can|cantomatoes:1 can|pasta:1 cup:0.8|parmesan:1 wedge:2.75', [
    ['Soffritto', 'Cook diced onion, carrot and garlic in olive oil until soft.', 8],
    ['Simmer', 'Add tomatoes, beans, diced zucchini and 4 cups water or broth. Simmer.', 15],
    ['Pasta', 'Add small pasta and cook until tender.', 10],
    ['Serve', 'Grate parmesan over each bowl.'],
  ]);

// ── Mediterranean & Middle Eastern ──
R('greek-chicken-pitas', 'Greek chicken pitas', '🥙', 'Greek', 25, 3, '', 'shattuck',
  'chickenbreast:1 lb|pita:4|cucumber:1|tomatoes:2:2|feta:1 block|lemon:1', [
    ['Marinate', 'Toss sliced chicken with lemon juice, olive oil, oregano, garlic and salt.', 10],
    ['Cook', 'Sear in a hot pan until golden.', 8],
    ['Quick salad', 'Dice cucumber and tomato; mix with crumbled feta.'],
    ['Wrap', 'Warm the pitas, fill with chicken and salad, and drizzle with yogurt or more lemon.'],
  ]);
R('shawarma-bowl', 'Chickpea shawarma bowl', '🧆', 'Middle Eastern', 30, 2, 'V', 'shattuck',
  'chickpeas:1 can|pita:2|hummus:1 tub|cucumber:1|tomatoes:2:2|cumin:2 tsp:0.3', [
    ['Roast chickpeas', 'Toss drained chickpeas with oil, cumin, paprika and salt. Roast at 425°F until crisp.', 20],
    ['Chopped salad', 'Dice cucumber and tomato with lemon and salt.'],
    ['Toast pita', 'Cut pita into wedges and toast.', 3],
    ['Build', 'Spread hummus in a bowl, top with chickpeas and salad, and serve with pita.'],
  ]);
R('shakshuka', 'Shakshuka', '🍳', 'Middle Eastern', 30, 2, 'V', 'telegraph',
  'eggs:4:2|cantomatoes:1 can|bellpepper:1|onion:1|cumin:1 tsp:0.2|feta:½ block:2.5|sourdough:½ loaf:3.25', [
    ['Base', 'Cook sliced onion and pepper in olive oil until soft and sweet.', 8],
    ['Sauce', 'Add garlic, 1 tsp cumin, paprika and the tomatoes. Simmer until thick.', 10],
    ['Eggs', 'Make 4 wells, crack in the eggs, cover and cook on low until the whites set.', 6],
    ['Serve', 'Crumble feta on top and serve with toasted sourdough.'],
  ]);
R('couscous-salad', 'Greek couscous salad', '🥗', 'Mediterranean', 15, 3, 'V', 'shattuck',
  'couscous:1 cup:1.5|cucumber:1|tomatoes:2:2|feta:1 block|olives:½ jar:2|lemon:1', [
    ['Couscous', 'Pour 1¼ cups boiling water over 1 cup couscous, cover and let stand.', 5],
    ['Chop', 'Dice cucumber and tomatoes; halve the olives.'],
    ['Dress', 'Fluff couscous, add everything with crumbled feta, lemon juice and olive oil. Season well.'],
  ]);
R('lemon-herb-fish', 'Lemon butter fish & potatoes', '🐟', 'Mediterranean', 35, 2, 'GF', 'northside',
  'whitefish:2 fillets|potato:1 lb:1.5|lemon:1|parsley:1 bunch|butter:2 tbsp:0.6|greenbeans:½ lb:1.5', [
    ['Roast potatoes', 'Halve small potatoes, toss with oil and salt, roast at 425°F.', 25],
    ['Green beans', 'Add green beans to the tray for the last 10 minutes.', 10],
    ['Fish', 'Pan-sear seasoned fish in butter, 3 min per side.', 6],
    ['Sauce', 'Off heat, add lemon juice and parsley to the butter and spoon over.'],
  ]);

// ── American ──
R('smash-burgers', 'Smash burgers', '🍔', 'American', 20, 3, '', 'telegraph',
  'beef:1 lb|buns:4|cheese:½ bag:2.5|onion:1', [
    ['Portion', 'Roll the beef into 6 loose balls. Thinly slice the onion.'],
    ['Smash', 'In a ripping-hot pan, smash each ball flat with a spatula and season.', 2, 'Use parchment between spatula and meat so it doesn\'t stick.'],
    ['Flip and cheese', 'Flip once crusty, add cheese and stack two patties.', 1],
    ['Build', 'Toast buns; add patties, onion and your sauces.'],
  ]);
R('turkey-sweet-potato', 'Turkey sweet potato skillet', '🍠', 'American', 30, 3, 'GF', 'shattuck',
  'turkey:1 lb|sweetpotato:2:3.5|kale:1 bunch|onion:1|paprika:1 tsp:0.2', [
    ['Sweet potato', 'Dice and cook in oil, covered, on medium until tender.', 10],
    ['Turkey', 'Add onion and turkey; brown with paprika, salt and pepper.', 8],
    ['Kale', 'Stir in chopped kale until wilted.', 2],
  ]);
R('bacon-mac', 'Bacon mac & cheese', '🧀', 'American', 25, 4, 'P', 'telegraph',
  'pasta:1 box|cheese:1 bag|milk:2 cups:2.75|bacon:½ pack:3.5|butter:2 tbsp:0.6', [
    ['Bacon', 'Cook chopped bacon until crisp; drain.', 6],
    ['Pasta', 'Boil the pasta until just al dente.', 10],
    ['Cheese sauce', 'Melt 2 tbsp butter, whisk in 2 tbsp flour, then 2 cups milk. Simmer until thick, then melt in the cheese.', 5],
    ['Combine', 'Fold in pasta and bacon.'],
  ]);
R('sheet-pan-sausage', 'Sheet-pan sausage & peppers', '🌭', 'American', 35, 3, 'GF', 'northside',
  'sausage:1 pack|potato:1 lb:1.5|bellpepper:2:3|onion:1|paprika:1 tsp:0.2', [
    ['Prep', 'Heat the oven to 425°F. Cut everything into chunks.'],
    ['Season', 'Toss on a sheet pan with oil, paprika, salt and pepper.'],
    ['Roast', 'Roast, tossing once halfway, until browned.', 30],
  ]);

// ── Spanish ──
R('garlic-shrimp', 'Garlic shrimp & bread', '🦐', 'Spanish', 15, 2, '', 'shattuck',
  'shrimp:1 lb|garlic:6 cloves:0.6|chili:1:0.25|parsley:1 bunch|pita:2:1.75', [
    ['Garlic oil', 'Warm ⅓ cup olive oil with sliced garlic and chili on medium-low.', 3],
    ['Shrimp', 'Add shrimp and cook, turning, until just pink.', 3],
    ['Finish', 'Add parsley, salt and lemon. Mop up the oil with bread.'],
  ]);
R('spanish-tortilla', 'Spanish potato omelet', '🥔', 'Spanish', 35, 3, 'V GF', 'telegraph',
  'eggs:6:3|potato:1 lb:1.5|onion:1', [
    ['Confit', 'Slice potatoes and onion thin. Cook gently in ½ cup olive oil until soft but not browned.', 15],
    ['Combine', 'Drain (save the oil) and mix into 6 beaten eggs with salt. Rest 5 min.', 5],
    ['Cook', 'Pour into a hot oiled pan; cook on medium-low until set at the edges.', 6],
    ['Flip', 'Flip onto a plate, slide back in and cook the other side.', 3, 'Use a plate bigger than the pan and flip in one confident move.'],
  ]);

export const MORE_RECIPES = out.recipes;
export const MORE_STEPS = out.steps;
