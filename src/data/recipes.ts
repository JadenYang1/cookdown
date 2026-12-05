import type { StoreId } from './stores';

import { MORE_RECIPES } from './recipes2';

export type Cuisine = string;
export type Diet = 'Vegetarian' | 'No pork' | 'No nuts' | 'Gluten-free';

export interface Ingredient {
  /** Product id from products.ts */
  p: string;
  qty: string;
  /** Full price of the amount the kit includes. Defaults to the product's shelf price. */
  price?: number;
}

export interface Recipe {
  id: string;
  name: string;
  emoji: string;
  cuisine: Cuisine;
  minutes: number;
  serves: number;
  diet: Diet[];
  store: StoreId;
  ingredients: Ingredient[];
  steps: string[];
  /** Hidden until this product is live on Cookdown (Demo 4: delivery → auto-listing → new recipe). */
  unlockedBy?: string;
}

const ALL_OK: Diet[] = ['No pork', 'No nuts'];

const BASE_RECIPES: Recipe[] = [
  {
    id: 'thai-basil-chicken', name: 'Thai basil chicken', emoji: '🌶️', cuisine: 'Thai', minutes: 20, serves: 2,
    diet: [...ALL_OK, 'Gluten-free'], store: 'telegraph',
    ingredients: [
      { p: 'chicken', qty: '1 lb' }, { p: 'basil', qty: '1 bunch' }, { p: 'rice', qty: '2 cups', price: 1.2 },
      { p: 'garlic', qty: '4 cloves', price: 0.4 }, { p: 'lime', qty: '1' },
    ],
    steps: ['Start the rice.', 'Chop the chicken small; mince the garlic.', 'Sear chicken in a hot pan, 6 min.', 'Add garlic, a splash of water and the basil. Squeeze lime over and serve on rice.'],
  },
  {
    id: 'salmon-green-curry', name: 'Salmon green curry', emoji: '🍛', cuisine: 'Thai', minutes: 25, serves: 2,
    diet: [...ALL_OK, 'Gluten-free'], store: 'telegraph',
    ingredients: [
      { p: 'salmon', qty: '1 fillet' }, { p: 'coconut', qty: '1 can' }, { p: 'curry', qty: '2 tbsp', price: 0.9 },
      { p: 'spinach', qty: '1 bag' }, { p: 'rice', qty: '2 cups', price: 1.2 },
    ],
    steps: ['Start the rice.', 'Fry curry paste 1 min, then add coconut milk.', 'Add salmon in chunks; simmer 8 min.', 'Stir in spinach until wilted. Serve over rice.'],
  },
  {
    id: 'beef-tacos', name: 'Street beef tacos', emoji: '🌮', cuisine: 'Mexican', minutes: 20, serves: 3,
    diet: [...ALL_OK, 'Gluten-free'], store: 'telegraph',
    ingredients: [
      { p: 'beef', qty: '1 lb' }, { p: 'tortillas', qty: '12 pack' }, { p: 'onion', qty: '1' },
      { p: 'cilantro', qty: '1 bunch' }, { p: 'salsa', qty: '1 jar' },
    ],
    steps: ['Brown the beef with half the onion, 8 min.', 'Warm tortillas in a dry pan.', 'Chop the rest of the onion with cilantro.', 'Fill tortillas; top with onion, cilantro and salsa.'],
  },
  {
    id: 'bean-quesadillas', name: 'Black bean quesadillas', emoji: '🫓', cuisine: 'Mexican', minutes: 15, serves: 2,
    diet: [...ALL_OK, 'Vegetarian', 'Gluten-free'], store: 'shattuck',
    ingredients: [
      { p: 'tortillas', qty: '8' }, { p: 'cheese', qty: '1 bag' }, { p: 'beans', qty: '1 can' }, { p: 'salsa', qty: '1 jar' },
    ],
    steps: ['Mash the beans with a fork.', 'Spread beans and cheese on a tortilla; fold.', 'Crisp in a pan, 2 min per side.', 'Cut and dip in salsa.'],
  },
  {
    id: 'kimchi-fried-rice', name: 'Kimchi fried rice', emoji: '🍳', cuisine: 'Korean', minutes: 15, serves: 2,
    diet: [...ALL_OK, 'Vegetarian'], store: 'telegraph',
    ingredients: [
      { p: 'kimchi', qty: '1 jar' }, { p: 'rice', qty: '2 cups', price: 1.2 }, { p: 'gochujang', qty: '1 tbsp', price: 0.6 },
      { p: 'scallions', qty: '1 bunch' }, { p: 'sesame', qty: '1 tsp', price: 0.4 },
    ],
    steps: ['Fry chopped kimchi 3 min.', 'Add rice and gochujang; fry until crispy.', 'Finish with sesame oil and scallions.'],
  },
  {
    id: 'bulgogi-bowl', name: 'Beef bulgogi bowl', emoji: '🥩', cuisine: 'Korean', minutes: 25, serves: 2,
    diet: [...ALL_OK], store: 'northside',
    ingredients: [
      { p: 'slicedbeef', qty: '1 lb' }, { p: 'soy', qty: '3 tbsp', price: 0.5 }, { p: 'rice', qty: '2 cups', price: 1.2 },
      { p: 'scallions', qty: '1 bunch' }, { p: 'garlic', qty: '3 cloves', price: 0.3 },
    ],
    steps: ['Mix soy, garlic and a little sugar; toss with the beef.', 'Start the rice.', 'Sear beef in a very hot pan, 3 min.', 'Serve over rice with scallions.'],
  },
  {
    id: 'spinach-pasta', name: 'Garlicky spinach rigatoni', emoji: '🍝', cuisine: 'Italian', minutes: 20, serves: 2,
    diet: [...ALL_OK, 'Vegetarian'], store: 'telegraph',
    ingredients: [
      { p: 'spinach', qty: '1 bag' }, { p: 'pasta', qty: '1 box' }, { p: 'parmesan', qty: '1 wedge', price: 2.75 },
      { p: 'garlic', qty: '4 cloves', price: 0.4 },
    ],
    steps: ['Boil the rigatoni.', 'Soften garlic in olive oil.', 'Add spinach and a cup of pasta water.', 'Toss with pasta and parmesan.'],
  },
  {
    id: 'panzanella', name: 'Tomato bread salad', emoji: '🍅', cuisine: 'Italian', minutes: 15, serves: 2,
    diet: [...ALL_OK, 'Vegetarian'], store: 'northside',
    ingredients: [
      { p: 'sourdough', qty: '½ loaf', price: 3.25 }, { p: 'tomatoes', qty: '3' }, { p: 'onion', qty: '½' },
      { p: 'basil', qty: '1 bunch' },
    ],
    steps: ['Tear bread and toast until golden.', 'Chop tomatoes and slice onion thin.', 'Toss everything with oil, vinegar and salt. Rest 5 min.'],
  },
  {
    id: 'teriyaki-salmon', name: 'Teriyaki salmon bowl', emoji: '🍣', cuisine: 'Japanese', minutes: 20, serves: 2,
    diet: [...ALL_OK], store: 'telegraph',
    ingredients: [
      { p: 'salmon', qty: '1 fillet' }, { p: 'teriyaki', qty: '¼ cup', price: 0.8 }, { p: 'rice', qty: '2 cups', price: 1.2 },
      { p: 'broccoli', qty: '1 head' },
    ],
    steps: ['Start the rice.', 'Sear salmon skin-side down, 5 min; flip.', 'Glaze with teriyaki for the last minute.', 'Steam broccoli and build the bowl.'],
  },
  {
    id: 'oyakodon', name: 'Oyakodon', emoji: '🍲', cuisine: 'Japanese', minutes: 25, serves: 2,
    diet: [...ALL_OK], store: 'shattuck',
    ingredients: [
      { p: 'chicken', qty: '1 lb' }, { p: 'eggs', qty: '4', price: 2 }, { p: 'onion', qty: '1' },
      { p: 'soy', qty: '3 tbsp', price: 0.5 }, { p: 'rice', qty: '2 cups', price: 1.2 },
    ],
    steps: ['Simmer sliced onion in soy and water.', 'Add bite-size chicken; cook 6 min.', 'Pour in beaten eggs; cover 1 min.', 'Slide over rice.'],
  },
  {
    id: 'butter-chicken', name: 'Butter chicken & naan', emoji: '🍛', cuisine: 'Indian', minutes: 35, serves: 3,
    diet: [...ALL_OK], store: 'telegraph',
    ingredients: [
      { p: 'chicken', qty: '1 lb' }, { p: 'naan', qty: '4 pieces' }, { p: 'tomsauce', qty: '1 can' },
      { p: 'cream', qty: '½ cup', price: 1.75 }, { p: 'garam', qty: '2 tsp', price: 0.5 },
    ],
    steps: ['Brown chicken pieces with garam masala.', 'Add tomato sauce; simmer 15 min.', 'Stir in cream.', 'Warm the naan and serve.'],
  },
  {
    id: 'palak-paneer', name: 'Palak paneer', emoji: '🥬', cuisine: 'Indian', minutes: 30, serves: 2,
    diet: [...ALL_OK, 'Vegetarian', 'Gluten-free'], store: 'northside',
    ingredients: [
      { p: 'spinach', qty: '2 bags', price: 8.58 }, { p: 'paneer', qty: '1 block' }, { p: 'onion', qty: '1' },
      { p: 'garam', qty: '2 tsp', price: 0.5 }, { p: 'cream', qty: '¼ cup', price: 0.9 },
    ],
    steps: ['Wilt spinach, then blend smooth.', 'Fry onion and garam masala.', 'Add spinach, cream and cubed paneer; simmer 5 min.'],
  },

  // ── Unlocked by a live-scanned delivery (Demo 4) ──
  {
    id: 'mushroom-pasta', name: 'Creamy mushroom pasta', emoji: '🍄', cuisine: 'Italian', minutes: 25, serves: 3,
    diet: [...ALL_OK, 'Vegetarian'], store: 'telegraph', unlockedBy: 'milk',
    ingredients: [
      { p: 'milk', qty: '½ gallon' }, { p: 'mushrooms', qty: '8 oz' }, { p: 'cheese', qty: '1 bag' },
      { p: 'pasta', qty: '1 box' }, { p: 'garlic', qty: '3 cloves', price: 0.3 },
    ],
    steps: ['Boil the rigatoni.', 'Brown mushrooms and garlic, 6 min.', 'Add milk and a spoon of flour; simmer until creamy.', 'Toss with pasta and the cheese.'],
  },
  {
    id: 'tuna-kimchi-rice', name: 'Spicy tuna kimchi fried rice', emoji: '🍚', cuisine: 'Korean', minutes: 15, serves: 2,
    diet: [...ALL_OK], store: 'telegraph', unlockedBy: 'tuna',
    ingredients: [
      { p: 'tuna', qty: '2 cans', price: 5.98 }, { p: 'kimchi', qty: '1 jar' }, { p: 'rice', qty: '2 cups', price: 1.2 },
      { p: 'eggs', qty: '2', price: 1 }, { p: 'scallions', qty: '1 bunch' },
    ],
    steps: ['Fry kimchi', 'Add rice and tuna', 'Top with a fried egg'],
  },
  {
    id: 'tandoori-chicken', name: 'Yogurt tandoori chicken', emoji: '🍗', cuisine: 'Indian', minutes: 35, serves: 3,
    diet: [...ALL_OK, 'Gluten-free'], store: 'telegraph', unlockedBy: 'yogurt',
    ingredients: [
      { p: 'yogurt', qty: '1 cup', price: 3.15 }, { p: 'chicken', qty: '1 lb' }, { p: 'garam', qty: '1 tbsp', price: 0.6 },
      { p: 'lime', qty: '1' }, { p: 'rice', qty: '2 cups', price: 1.2 },
    ],
    steps: ['Mix yogurt, garam masala and lime.', 'Coat chicken; rest 10 min.', 'Roast at 450°F for 20 min.', 'Serve with rice.'],
  },
  {
    id: 'crispy-tofu', name: 'Crispy tofu rice bowl', emoji: '🍱', cuisine: 'Japanese', minutes: 20, serves: 2,
    diet: [...ALL_OK, 'Vegetarian'], store: 'telegraph', unlockedBy: 'tofu',
    ingredients: [
      { p: 'tofu', qty: '1 block' }, { p: 'teriyaki', qty: '¼ cup', price: 0.8 }, { p: 'rice', qty: '2 cups', price: 1.2 },
      { p: 'broccoli', qty: '1 head' }, { p: 'scallions', qty: '1 bunch' },
    ],
    steps: ['Press and cube the tofu.', 'Pan-fry until golden on all sides.', 'Toss in teriyaki.', 'Serve over rice with broccoli and scallions.'],
  },
  {
    id: 'egg-rice', name: 'Korean steamed egg & rice', emoji: '🥚', cuisine: 'Korean', minutes: 15, serves: 2,
    diet: [...ALL_OK, 'Vegetarian', 'Gluten-free'], store: 'telegraph', unlockedBy: 'eggs',
    ingredients: [
      { p: 'eggs', qty: '6', price: 3 }, { p: 'scallions', qty: '1 bunch' }, { p: 'rice', qty: '2 cups', price: 1.2 },
      { p: 'kimchi', qty: '1 jar' },
    ],
    steps: ['Whisk eggs with water and salt.', 'Steam in a covered pot, 10 min.', 'Top with scallions; serve with rice and kimchi.'],
  },
];

export const RECIPES: Recipe[] = [...BASE_RECIPES, ...MORE_RECIPES];

export const CUISINES: string[] = [...new Set(RECIPES.map((r) => r.cuisine))].sort();

/** Tinder-style taste cards for onboarding. */
export const TASTE_CARDS: { name: string; emoji: string; cuisine: Cuisine; bg: string }[] = [
  { name: 'Pad thai', emoji: '🍜', cuisine: 'Thai', bg: 'linear-gradient(160deg,#fff4d6,#ffd89b)' },
  { name: 'Chicken tinga tacos', emoji: '🌮', cuisine: 'Mexican', bg: 'linear-gradient(160deg,#ffe7d6,#ffb38a)' },
  { name: 'Bibimbap', emoji: '🍲', cuisine: 'Korean', bg: 'linear-gradient(160deg,#ffe0e0,#ff9f9f)' },
  { name: 'Spaghetti carbonara', emoji: '🍝', cuisine: 'Italian', bg: 'linear-gradient(160deg,#fff8e1,#ffe08a)' },
  { name: 'Shoyu ramen', emoji: '🍥', cuisine: 'Japanese', bg: 'linear-gradient(160deg,#e8f1ff,#a9c8ff)' },
  { name: 'Chicken tikka masala', emoji: '🍛', cuisine: 'Indian', bg: 'linear-gradient(160deg,#fff0dc,#ffc177)' },
  { name: 'Green papaya salad', emoji: '🥗', cuisine: 'Thai', bg: 'linear-gradient(160deg,#e6f9e6,#a6e3a6)' },
  { name: 'Salmon sushi bowl', emoji: '🍣', cuisine: 'Japanese', bg: 'linear-gradient(160deg,#ffe6ef,#ffb0c8)' },
];
