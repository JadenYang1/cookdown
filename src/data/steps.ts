import { MORE_STEPS } from './recipes2';

// Detailed cook-mode steps for every recipe. `min` adds a timer button to the step.
export interface Step {
  title: string;
  text: string;
  min?: number;
  tip?: string;
}

const BASE_STEPS: Record<string, Step[]> = {
  'thai-basil-chicken': [
    { title: 'Start the rice', text: 'Rinse 1 cup jasmine rice until the water runs clear. Add to a pot with 1¼ cups water, bring to a boil, then cover and cook on low.', min: 15, tip: 'Leave the lid on and let it rest 5 min after the timer.' },
    { title: 'Prep', text: 'Cut the chicken thighs into small, pea-to-dime sized pieces. Mince 4 garlic cloves. Pick about 1 packed cup of basil leaves.' },
    { title: 'Make the sauce', text: 'In a cup, stir 1 tbsp soy sauce, 1 tbsp oyster or fish sauce, 1 tsp sugar and 2 tbsp water.' },
    { title: 'Sear the chicken', text: 'Heat 1 tbsp oil in a large pan on high until it shimmers. Add the chicken in one layer and leave it alone for 2 min to brown, then stir-fry until cooked through.', min: 6, tip: 'High heat and no crowding gives you browned, not steamed, chicken.' },
    { title: 'Garlic and sauce', text: 'Push the chicken aside, add the garlic for 30 seconds, then pour in the sauce and toss until glossy.', min: 1 },
    { title: 'Basil and serve', text: 'Turn off the heat, fold in the basil until just wilted, and squeeze half a lime over. Serve on the rice.', tip: 'Top with a fried egg if you have one.' },
  ],
  'salmon-green-curry': [
    { title: 'Start the rice', text: 'Rinse 1 cup jasmine rice. Cook with 1¼ cups water: boil, then cover on low.', min: 15 },
    { title: 'Prep', text: 'Skin the salmon if needed and cut into 1-inch chunks. Season lightly with salt.' },
    { title: 'Bloom the curry paste', text: 'Heat 1 tbsp oil in a pot on medium. Add 2 tbsp green curry paste and stir until fragrant.', min: 1, tip: 'Frying the paste first is what makes the curry taste deep, not flat.' },
    { title: 'Add coconut milk', text: 'Pour in the can of coconut milk plus ¼ cup water. Bring to a gentle simmer, not a hard boil.', min: 3 },
    { title: 'Poach the salmon', text: 'Slide in the salmon and simmer gently without stirring much, so the pieces stay whole.', min: 6 },
    { title: 'Spinach and finish', text: 'Stir in the spinach until wilted. Taste: add a splash of fish sauce for salt or a squeeze of lime for brightness. Serve over rice.' },
  ],
  'beef-tacos': [
    { title: 'Prep', text: 'Finely chop the onion. Put half aside for topping. Roughly chop the cilantro.' },
    { title: 'Brown the beef', text: 'Heat a pan on medium-high. Add the beef and half the onion, breaking it up. Season with 1 tsp salt, 1 tsp cumin and 1 tsp chili powder.', min: 8, tip: 'Let it sit untouched for a minute at a time so it gets crispy edges.' },
    { title: 'Warm the tortillas', text: 'Heat a dry pan on high. Warm each tortilla 30 seconds per side until soft and spotty. Stack them in a clean towel.' },
    { title: 'Build', text: 'Spoon beef into two stacked tortillas. Top with raw onion, cilantro and salsa verde. Lime on the side.' },
  ],
  'bean-quesadillas': [
    { title: 'Make the filling', text: 'Drain and rinse the black beans. Mash half of them with a fork, then mix in the rest with ½ tsp cumin and a pinch of salt.' },
    { title: 'Fill', text: 'Spread beans over half of each tortilla, add a handful of cheese, and fold in half.' },
    { title: 'Crisp', text: 'Cook in a dry pan on medium until golden and the cheese melts, pressing with a spatula.', min: 4, tip: 'About 2 minutes per side. Medium heat melts the cheese before the outside burns.' },
    { title: 'Serve', text: 'Cut into wedges and serve with salsa verde for dipping.' },
  ],
  'kimchi-fried-rice': [
    { title: 'Prep', text: 'Chop 1 cup kimchi into small pieces and keep 2 tbsp of its juice. Slice the scallions, keeping whites and greens apart.', tip: 'Day-old cold rice fries best. Fresh rice? Spread it on a plate to cool first.' },
    { title: 'Fry the kimchi', text: 'Heat 1 tbsp oil on medium-high. Add the kimchi and scallion whites and fry until slightly caramelized.', min: 3 },
    { title: 'Add rice and gochujang', text: 'Add 2 cups cooked rice, 1 tbsp gochujang and the kimchi juice. Toss to coat, then press flat and leave it to crisp.', min: 4 },
    { title: 'Finish', text: 'Drizzle 1 tsp sesame oil, toss, and top with scallion greens.', tip: 'A fried egg on top makes it a full meal.' },
  ],
  'bulgogi-bowl': [
    { title: 'Marinate', text: 'Mix 3 tbsp soy sauce, 1 tbsp sugar, 3 minced garlic cloves and 1 tsp sesame oil. Toss with the beef.', min: 10, tip: 'Grate in a little pear or apple if you have it; it tenderizes the meat.' },
    { title: 'Start the rice', text: 'Cook 1 cup rice with 1¼ cups water.', min: 15 },
    { title: 'Sear', text: 'Heat a pan on high until very hot. Add the beef in one layer, in batches, and sear without moving.', min: 3 },
    { title: 'Serve', text: 'Pile over rice and top with sliced scallions and sesame seeds.' },
  ],
  'spinach-pasta': [
    { title: 'Boil the pasta', text: 'Bring a big pot of well-salted water to a boil. Cook the rigatoni until 1 minute short of the box time.', min: 11, tip: 'Save 1 cup of pasta water before draining. It makes the sauce silky.' },
    { title: 'Garlic oil', text: 'In a large pan, warm 3 tbsp olive oil with 4 sliced garlic cloves on medium-low until pale gold.', min: 3 },
    { title: 'Wilt the spinach', text: 'Add the spinach and a pinch of salt and chili flakes. Toss until wilted.', min: 2 },
    { title: 'Bring it together', text: 'Add the pasta and ½ cup pasta water. Toss hard over the heat with a big handful of grated parmesan until glossy.' },
  ],
  panzanella: [
    { title: 'Toast the bread', text: 'Tear the sourdough into bite-size pieces. Toss with 2 tbsp olive oil and salt. Toast in a pan or 400°F oven until golden.', min: 8 },
    { title: 'Tomatoes', text: 'Chop the tomatoes into chunks and toss with ½ tsp salt in a big bowl. Let them sit so they release juice.', min: 5 },
    { title: 'Dress', text: 'Thinly slice the onion. Add to the bowl with 3 tbsp olive oil and 1 tbsp vinegar.' },
    { title: 'Toss and rest', text: 'Add the bread and torn basil, toss, and let it soak up the juices before eating.', min: 5 },
  ],
  'teriyaki-salmon': [
    { title: 'Start the rice', text: 'Cook 1 cup rice with 1¼ cups water.', min: 15 },
    { title: 'Prep', text: 'Pat the salmon very dry and season with salt. Cut the broccoli into florets.' },
    { title: 'Sear skin-side down', text: 'Heat 1 tbsp oil on medium-high. Lay the salmon skin-side down and press for 10 seconds so it stays flat.', min: 5, tip: 'Don\'t move it. The skin releases on its own when it\'s crisp.' },
    { title: 'Flip and glaze', text: 'Flip, lower heat to medium, pour in ¼ cup teriyaki sauce and spoon it over the fish as it bubbles.', min: 2 },
    { title: 'Broccoli', text: 'Steam or microwave the broccoli with a splash of water, covered, until bright green.', min: 3 },
    { title: 'Build the bowl', text: 'Rice, broccoli, salmon, then the leftover glaze from the pan on top.' },
  ],
  oyakodon: [
    { title: 'Start the rice', text: 'Cook 1 cup rice with 1¼ cups water.', min: 15 },
    { title: 'Simmer the onion', text: 'In a small pan, combine ½ cup water, 3 tbsp soy sauce and 1 tbsp sugar. Add the sliced onion and simmer on medium.', min: 3 },
    { title: 'Cook the chicken', text: 'Add bite-size chicken pieces in one layer. Simmer, turning once.', min: 6 },
    { title: 'Add the eggs', text: 'Lightly beat 4 eggs (streaky is fine). Pour over in a circle, cover, and cook on low until just set.', min: 1, tip: 'Pull it while the top is still a little soft; it keeps cooking on the rice.' },
    { title: 'Serve', text: 'Slide everything over bowls of rice with the broth.' },
  ],
  'butter-chicken': [
    { title: 'Season the chicken', text: 'Cut the chicken into chunks. Toss with 1 tsp salt and 2 tsp garam masala.' },
    { title: 'Brown', text: 'Melt 2 tbsp butter in a pot on medium-high. Brown the chicken on all sides.', min: 5 },
    { title: 'Simmer the sauce', text: 'Add the tomato sauce and ½ cup water. Simmer, stirring now and then.', min: 15, tip: 'Add 1 tsp sugar if your tomatoes taste sharp.' },
    { title: 'Make it creamy', text: 'Stir in the cream and 1 tbsp butter. Simmer until thick enough to coat a spoon.', min: 3 },
    { title: 'Warm the naan', text: 'Heat the naan in a dry pan or oven until soft and warm. Serve to scoop up the sauce.', min: 2 },
  ],
  'palak-paneer': [
    { title: 'Wilt and blend', text: 'Wilt the spinach in a pot with a splash of water. Blend smooth with a few tbsp water.', min: 3 },
    { title: 'Brown the paneer', text: 'Cut paneer into cubes and fry in 1 tbsp oil until golden on a couple of sides. Set aside.', min: 4, tip: 'Soak fried paneer in warm salted water while you cook; it stays soft.' },
    { title: 'Onion base', text: 'In the same pan, cook the chopped onion until soft, then add 2 tsp garam masala for 30 seconds.', min: 6 },
    { title: 'Bring together', text: 'Add the spinach purée, cream and paneer. Simmer gently and season with salt.', min: 5 },
  ],
  'mushroom-pasta': [
    { title: 'Boil the pasta', text: 'Bring a big pot of salted water to a boil. Cook the rigatoni until 1 minute short of the box time.', min: 11, tip: 'Save ½ cup pasta water before draining.' },
    { title: 'Brown the mushrooms', text: 'Slice the mushrooms. Heat 2 tbsp butter or oil on medium-high and cook them in one layer, without stirring at first, until deep golden.', min: 6, tip: 'Salt them only after they brown, or they\'ll go soggy.' },
    { title: 'Garlic and flour', text: 'Add 3 minced garlic cloves for 30 seconds, then sprinkle 1 tbsp flour and stir for 1 minute.', min: 1 },
    { title: 'Make the cream sauce', text: 'Slowly whisk in 2 cups milk. Simmer on medium, stirring, until it thickens like heavy cream.', min: 4 },
    { title: 'Cheese and pasta', text: 'Off the heat, stir in a big handful of cheese until melted. Add the pasta and a splash of pasta water, then toss until glossy. Finish with black pepper.' },
  ],
  'tuna-kimchi-rice': [
    { title: 'Fry the kimchi', text: 'Chop 1 cup kimchi. Fry in 1 tbsp oil on medium-high until it starts to caramelize.', min: 3 },
    { title: 'Add the tuna', text: 'Add both cans of hot pepper tuna with their sauce and break it up with a spoon.', min: 1, tip: 'The can\'s chili sauce seasons the whole pan, so go easy on extra salt.' },
    { title: 'Fry the rice', text: 'Add 2 cups cold cooked rice. Toss, then press flat and let it crisp without stirring.', min: 4 },
    { title: 'Eggs and serve', text: 'Fry 2 eggs sunny-side up. Serve the rice topped with an egg and sliced scallions.', min: 3 },
  ],
  'tandoori-chicken': [
    { title: 'Marinate', text: 'Mix 1 cup Greek yogurt, 1 tbsp garam masala, 1 tsp salt and the juice of 1 lime. Coat the chicken thighs.', min: 10, tip: 'Overnight in the fridge is even better.' },
    { title: 'Heat the oven', text: 'Heat the oven to 450°F. Line a tray with foil.' },
    { title: 'Roast', text: 'Lay the chicken on the tray and roast until charred at the edges.', min: 20 },
    { title: 'Rest and serve', text: 'Rest 5 minutes, then serve with rice and extra lime.', min: 5 },
  ],
  'crispy-tofu': [
    { title: 'Press the tofu', text: 'Wrap the tofu in a towel and set something heavy on top.', min: 10, tip: 'Drier tofu = crispier tofu.' },
    { title: 'Start the rice', text: 'Cook 1 cup rice with 1¼ cups water.', min: 15 },
    { title: 'Fry', text: 'Cut into cubes, toss with 1 tbsp cornstarch and a pinch of salt. Fry in 2 tbsp oil on medium-high, turning, until golden on all sides.', min: 8 },
    { title: 'Glaze', text: 'Pour in ¼ cup teriyaki and toss until sticky.', min: 1 },
    { title: 'Build', text: 'Steam the broccoli, then serve tofu and broccoli over rice with scallions.' },
  ],
  'egg-rice': [
    { title: 'Whisk', text: 'Whisk 3 eggs with ¾ cup water and ½ tsp salt until smooth.' },
    { title: 'Steam', text: 'Pour into a small pot or heatproof bowl. Cover and cook on the lowest heat until puffed and just set.', min: 10, tip: 'Low heat keeps it custardy instead of rubbery.' },
    { title: 'Serve', text: 'Top with sliced scallions and a few drops of sesame oil. Serve with rice and kimchi.' },
  ],
};

export const STEPS: Record<string, Step[]> = { ...BASE_STEPS, ...MORE_STEPS };
