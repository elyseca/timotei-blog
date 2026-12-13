// @ts-nocheck -- recipe data ported as-is; typed through the Recipe interface in ./types
import type { Recipe } from './types';
/* Recipe data for Elyse's Recipe Book. Quantities are for the recipe as written. */
export const DEPTS = [
	['produce', 'Produce'],
	['meat', 'Meat & fish'],
	['dairy', 'Dairy, eggs & tofu'],
	['bakery', 'Bakery'],
	['pantry', 'Canned & jarred'],
	['dry', 'Grains & dry goods'],
	['spice', 'Spices & baking'],
	['oil', 'Oils & condiments'],
	['frozen', 'Frozen'],
	['other', 'Other']
];
/* `mins` is hands-on (`active`) and start-to-table (`total`) time in minutes, excluding overnight
   chilling. They feed the effort score, so tweak them if a recipe takes you more or less time. */
/* `weekly: true` marks the easy weekly dishes the meal planner and combos draw from.
   Leave it off for special-occasion recipes. */
export const SECTIONS = [
	'Easy Weekly Meals',
	'Protein',
	'Veggies',
	'Carbs',
	'Breakfast',
	'Sweet Treats'
];
export const KINDS = {
	Main: 'Easy Weekly Meals',
	Protein: 'Protein',
	Side: 'Veggies',
	Carb: 'Carbs',
	Breakfast: 'Breakfast',
	Treat: 'Sweet Treats'
};

export const i = (qty, unit, name, dept, note) => ({
	qty,
	unit: unit || '',
	name,
	dept,
	note: note || ''
});

export const SALT = i(null, '', 'salt', 'spice');
export const PEPPER = i(null, '', 'black pepper', 'spice');

export const SS_ING = [
	i(2, 'tbsp', 'olive oil', 'oil'),
	i(1, 'lb', 'chicken sausage', 'meat', 'sliced'),
	i(2, '', 'onion', 'produce', 'medium, diced'),
	i(3, '', 'carrot', 'produce', 'sliced'),
	i(2, '', 'celery stalk', 'produce', 'diced'),
	i(1, '', 'zucchini', 'produce', 'diced'),
	i(1, 'can (14.5 oz)', 'diced tomatoes', 'pantry'),
	i(6, 'cup', 'low-sodium chicken broth', 'pantry'),
	i(1, 'cup', 'whole-wheat couscous', 'dry'),
	i(2, 'cup', 'spinach or kale', 'produce', 'frozen works'),
	i(1, 'tsp', 'oregano', 'spice'),
	i(1, 'tsp', 'basil', 'spice'),
	i(0.5, 'tsp', 'thyme', 'spice'),
	SALT,
	PEPPER,
	i(1.5, '', 'lemon', 'produce', 'juiced'),
	i(0.25, 'cup', 'fresh parsley', 'produce', 'chopped, to finish')
];

export const RECIPES: Recipe[] = [
	/* ---------- Easy Weekly Meals ---------- */
	{
		id: 'chili',
		mins: { active: 20, total: 55 },
		title: 'Chili',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 8,
		equip: ['Instant Pot'],
		freezer: true,
		veg: false,
		by: 'Elyse',
		blurb: 'Turkey, beans, and fire-roasted tomatoes.',
		ing: [
			i(1, 'tbsp', 'olive oil', 'oil'),
			i(2, 'cup', 'chopped onion', 'produce', 'frozen pre-chopped works well'),
			i(1, 'lb', 'ground turkey', 'meat'),
			i(1, 'tbsp', 'sugar', 'spice'),
			i(1.5, 'tbsp', 'cumin', 'spice'),
			i(2, 'tsp', 'oregano', 'spice'),
			i(1, 'tsp', 'salt', 'spice'),
			i(0.5, 'tsp', 'black pepper', 'spice'),
			i(6, 'oz', 'tomato paste', 'pantry'),
			i(3, 'tbsp', 'tomato sauce', 'pantry'),
			i(2, 'cup', 'broth', 'pantry'),
			i(1, 'can (28 oz)', 'fire-roasted crushed tomatoes', 'pantry'),
			i(3, 'can (16 oz)', 'beans (kidney, black, pinto)', 'pantry', 'drained and rinsed'),
			i(1, 'bag', 'frozen mixed vegetables', 'frozen', 'ideally a corn, green bean, and carrot mix')
		],
		steps: [
			'Set the Instant Pot to Sauté. Add the olive oil and onions; cook until softened.',
			'Add the ground turkey and brown fully.',
			'Add the remaining ingredients and stir well, scraping the bottom of the pot to deglaze. Leave the beans on top and do not stir them in.',
			'Pressure cook on High for 12 minutes. Let it release naturally for 10 minutes, then quick release.',
			'Adjust seasoning.'
		],
		notes: []
	},
	{
		id: 'sausage-soup',
		mins: { active: 25, total: 90 },
		title: 'Chicken Sausage & Couscous Soup',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 6,
		equip: ['Oven', 'Dutch oven'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: 'Chicken sausage, zucchini, couscous, and lemon.',
		ing: SS_ING.concat([
			i(1, '', 'bay leaf', 'spice'),
			i(1, '', 'parmesan rind', 'dairy', 'optional')
		]),
		steps: [
			'Heat the oven to 425°F with a rack in the lower third. In the Dutch oven, toss the sliced sausage with the onion wedges, carrots, celery, 2 tbsp olive oil, salt, and pepper. Roast uncovered 20 minutes, stirring once, until well browned.',
			'Carefully stir in the tomatoes, 6 cups broth, oregano, basil, thyme, bay leaf, and parmesan rind, scraping up the browned bits. Cover with the lid.',
			'Lower the oven to 350°F and bake 40 minutes, until the carrots are tender.',
			'Stir in the zucchini, couscous, and greens. Cover and return to the oven for 10 minutes, until the couscous is tender.',
			'Remove the bay leaf and rind. Finish with the lemon juice, parsley, and salt and pepper.'
		],
		notes: ['Use oven mitts for the pot and lid, since both stay very hot.']
	},
	{
		id: 'salsa-verde-soup',
		mins: { active: 10, total: 30 },
		title: 'Salsa Verde Chicken Soup',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Instant Pot'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: 'Shredded chicken, salsa verde, and green chiles, with tortilla chips on the side.',
		ing: [
			i(16, 'oz', 'cooked shredded chicken', 'meat'),
			i(2, 'cup', 'salsa verde', 'pantry'),
			i(4, 'cup', 'broth', 'pantry'),
			i(1, 'can (4 oz)', 'diced green chiles', 'pantry'),
			i(1, 'tsp', 'cumin', 'spice'),
			i(1, 'tsp', 'chili powder', 'spice'),
			i(2, 'cup', 'frozen kale', 'frozen'),
			i(0.25, 'cup', 'cilantro', 'produce', 'chopped, frozen or fresh'),
			SALT,
			i(6, 'oz', 'tortilla chips', 'pantry', 'for serving')
		],
		steps: [
			'Add all ingredients to the Instant Pot.',
			'Pressure cook on High for 5 minutes.',
			'Quick release and stir.',
			'Serve with tortilla chips on the side, or crush a handful into each bowl.'
		],
		notes: []
	},
	{
		id: 'white-bean-stew',
		mins: { active: 30, total: 55 },
		title: 'One-Pot Chicken & White Bean Stew',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 8,
		equip: ['Dutch oven', 'Stovetop'],
		freezer: true,
		veg: false,
		by: 'Elyse',
		blurb: 'Chicken thighs, white beans, and baby carrots.',
		ing: [
			i(2, 'tbsp', 'olive oil', 'oil'),
			i(3, '', 'onion', 'produce', 'yellow, diced'),
			i(12, 'oz', 'baby carrots', 'produce', 'about 30, halved if large'),
			i(2, 'tsp', 'dried thyme', 'spice'),
			i(1, 'tsp', 'dried rosemary', 'spice'),
			i(3, 'lb', 'boneless skinless chicken thighs', 'meat'),
			i(8, 'cup', 'low-sodium chicken broth', 'pantry'),
			i(2, 'can (15 oz)', 'white beans', 'pantry', 'drained and rinsed'),
			i(10, 'oz', 'baby spinach', 'produce'),
			i(1.5, 'tsp', 'salt', 'spice'),
			i(1, 'tsp', 'black pepper', 'spice'),
			i(0.5, '', 'lemon', 'produce', 'juiced')
		],
		steps: [
			[
				'Soften the onions',
				'Heat the olive oil in your Le Creuset over medium heat. Add the onions and stir now and then until soft and starting to turn golden, about 8 minutes.'
			],
			[
				'Add herbs',
				'Stir in the thyme, rosemary, salt, and pepper. Cook just until fragrant, about 1 minute.'
			],
			[
				'Simmer everything',
				'Add the baby carrots, chicken thighs, broth, and white beans. Bring to a boil, then turn the heat to low, cover, and simmer until the carrots are fork-tender, about 25 minutes.'
			],
			[
				'Shred the chicken',
				"Move the chicken to a plate and shred it with two forks. If it doesn't fall apart easily, simmer a few more minutes."
			],
			[
				'Finish and serve',
				'Return the chicken to the pot and stir in the spinach a handful at a time until wilted, about 3 minutes. Squeeze in the lemon juice and add more salt if needed.'
			]
		],
		notes: [
			'This fills a 5.5 qt Dutch oven about three-quarters full, so use your biggest pot.',
			'Cool leftovers and portion into containers: keeps about 4 days in the fridge or 3 months in the freezer. For the best texture, freeze without the spinach and add fresh spinach when reheating.'
		]
	},
	{
		id: 'butternut-soup',
		mins: { active: 25, total: 60 },
		title: 'Butternut Squash Soup',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 6,
		equip: ['Instant Pot'],
		freezer: true,
		veg: false,
		by: 'Elyse',
		blurb: 'Butternut squash with golden onion and thyme.',
		ing: [
			i(1, 'tbsp', 'olive oil', 'oil'),
			i(2, '', 'onion', 'produce', 'yellow, diced'),
			i(
				2.5,
				'lb',
				'butternut squash',
				'produce',
				'peeled and cubed (or 2 bags pre-cubed and frozen)'
			),
			i(4, 'cup', 'low-sodium broth', 'pantry'),
			i(12, 'oz', 'silken tofu', 'dairy'),
			i(1, 'tsp', 'salt', 'spice'),
			i(0.5, 'tsp', 'black pepper', 'spice'),
			i(0.25, 'tsp', 'nutmeg or cinnamon', 'spice', 'optional'),
			i(1, 'tsp', 'dried thyme', 'spice'),
			i(1, 'tbsp', 'lemon juice', 'produce', 'to finish')
		],
		steps: [
			'Sauté the onions in the olive oil in the Instant Pot until soft and lightly golden, about 8 minutes, adding the thyme for the last minute.',
			'Add the broth and scrape the bottom of the pot.',
			'Add the squash and seasonings.',
			'Pressure cook on High for 10 minutes.',
			'Natural release 10 minutes. Add the silken tofu and blend until smooth and creamy (immersion blender works best). If it cooled while blending, warm it on Sauté for 2–3 minutes. Stir in the lemon juice before serving.'
		],
		notes: []
	},
	{
		id: 'kung-pao',
		mins: { active: 25, total: 40 },
		title: 'Kung Pao Beef Bowls',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Instant Pot', 'Stovetop'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: 'Ground beef, peppers, and peanuts in sweet soy.',
		ing: [
			i(1, 'cup', 'white rice', 'dry'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			i(1, '', 'onion', 'produce', 'small, diced'),
			i(3, '', 'green bell pepper', 'produce', 'diced'),
			i(1, 'bunch', 'scallions', 'produce', 'about 6, whites and greens separated'),
			i(1, 'lb', 'ground beef', 'meat'),
			SALT,
			PEPPER,
			i(null, '', 'hot sauce', 'oil', 'optional'),
			i(0.33333, 'cup', 'Kikkoman Sweet Soy Glaze', 'oil'),
			i(2, 'tsp', 'fresh ginger', 'produce', 'grated'),
			i(0.33333, 'cup', 'roasted peanuts', 'dry')
		],
		steps: [
			'Cook the rice in the Instant Pot.',
			'Slice the scallions, keeping the whites and greens separate.',
			'Sauté the onion, peppers, and scallion whites in the olive oil until soft.',
			'Add the beef, salt, pepper, and hot sauce; brown fully.',
			'Stir in the glaze and ginger; simmer 1–2 minutes until glossy.',
			'Serve over rice with the peanuts and scallion greens.'
		],
		notes: []
	},
	{
		id: 'meatball-bowls',
		mins: { active: 20, total: 45 },
		title: 'Mediterranean Meatball Bowls',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Oven'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: 'Meatballs, quinoa, and lemony cucumber-tomato salad.',
		ing: [
			i(1, 'cup', 'quinoa', 'dry'),
			i(24, 'oz', 'low-fat meatballs', 'meat', 'pre-made, or ground turkey'),
			i(6, '', 'mini cucumber', 'produce', 'diced'),
			i(1, 'pint', 'cherry tomatoes', 'produce', 'halved'),
			i(0.25, 'cup', 'fresh parsley', 'produce', 'chopped'),
			i(0.75, 'cup', 'plain Greek yogurt', 'dairy'),
			i(2, 'tbsp', 'lemon juice', 'produce'),
			i(0.25, 'tsp', 'salt', 'spice'),
			i(1, 'lb', 'crinkle-cut carrots', 'produce', 'optional')
		],
		steps: [
			'Cook the quinoa according to the package or the Carbs section.',
			'Bake the meatballs per package directions.',
			'Mix the yogurt, lemon juice, parsley, and salt.',
			'Toss the cucumber and tomatoes with the yogurt mixture.',
			'Optional: roast the carrots at 400°F for 25 minutes.',
			'Assemble the bowls.'
		],
		notes: []
	},
	{
		id: 'salmon-asparagus',
		mins: { active: 15, total: 35 },
		title: 'Salmon, Asparagus & White Rice',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 2,
		equip: ['Oven', 'Instant Pot'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: 'Salmon, asparagus, and rice.',
		ing: [
			i(2, '', 'salmon fillet', 'meat', '5–6 oz each'),
			i(1, 'lb', 'asparagus', 'produce', 'trimmed'),
			i(1, 'cup', 'white rice', 'dry'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			SALT,
			PEPPER,
			i(0.5, 'tsp', 'paprika', 'spice')
		],
		steps: [
			'Cook the rice in the Instant Pot.',
			'Toss the asparagus with olive oil, salt, and pepper. Roast at 400°F for 15 minutes.',
			'Season the salmon with salt, pepper, and paprika. Add it to the oven at 400°F for the last 12–15 minutes, until it flakes easily.'
		],
		notes: []
	},
	{
		id: 'sheet-pan-chicken',
		mins: { active: 15, total: 50 },
		title: 'Chicken Thigh & Potato Sheet Pan Meal',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Oven'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: 'Chicken thighs, potatoes, red onion, and broccoli.',
		ing: [
			i(2, 'lb', 'boneless skinless chicken thighs', 'meat'),
			i(1.5, 'lb', 'baby potatoes', 'produce', 'halved'),
			i(1, '', 'red onion', 'produce', 'large, cut into wedges'),
			i(1, 'lb', 'broccoli florets', 'produce', 'or green beans'),
			i(3, 'tbsp', 'olive oil', 'oil'),
			i(1, 'tsp', 'paprika', 'spice'),
			i(1, 'tsp', 'dried oregano', 'spice'),
			i(1, 'tsp', 'dried thyme', 'spice'),
			i(1, 'tsp', 'salt', 'spice'),
			i(0.5, 'tsp', 'black pepper', 'spice'),
			i(1, '', 'lemon', 'produce', 'cut into wedges')
		],
		steps: [
			'Preheat the oven to 425°F.',
			'Toss the potatoes and onion wedges with half the oil and a pinch of salt. Spread on a large sheet pan and roast 15 minutes.',
			'Toss the chicken with the remaining oil and the spices. Toss the broccoli with a little oil and salt.',
			'Move the potatoes to one side, add the chicken and broccoli, and roast 20–25 minutes, until the chicken reaches 165°F.',
			'Squeeze the lemon over everything before serving.'
		],
		notes: []
	},
	{
		id: 'power-bowl',
		mins: { active: 30, total: 55 },
		title: 'Roasted Sweet Potato, Fennel & Lentil Power Bowl',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Oven', 'Stovetop'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: 'Sweet potato, fennel, and lentils with lemon tahini.',
		ing: [
			i(2, '', 'sweet potato', 'produce', 'medium, cubed'),
			i(1, '', 'fennel bulb', 'produce', 'large, sliced'),
			i(2, 'tbsp', 'olive oil', 'oil'),
			i(1, 'tsp', 'cumin', 'spice'),
			i(0.5, 'tsp', 'smoked paprika', 'spice'),
			SALT,
			PEPPER,
			i(1, 'cup', 'dry green or brown lentils', 'dry', 'or 2 cans, drained and rinsed'),
			i(4, 'cup', 'arugula or chopped kale', 'produce'),
			i(3, 'tbsp', 'tahini', 'oil'),
			i(3, 'tbsp', 'lemon juice', 'produce'),
			i(1, 'tbsp', 'red onion', 'produce', 'finely minced'),
			i(1, 'tbsp', 'fresh parsley', 'produce', 'chopped'),
			i(null, '', 'feta', 'dairy', 'optional'),
			i(null, '', 'toasted pumpkin seeds', 'dry', 'optional')
		],
		steps: [
			'Preheat the oven to 425°F.',
			'Toss the sweet potatoes and fennel with the oil, cumin, paprika, salt, and pepper. Roast on a sheet pan for 25–30 minutes, flipping halfway.',
			'Meanwhile, simmer the lentils in about 3 cups water for 20–25 minutes until tender; drain. Skip this step if using canned.',
			'Whisk the tahini dressing (tahini, lemon juice, 2–3 tbsp water, red onion, parsley, and a pinch of salt), thinning with water until pourable.',
			'Build each bowl with greens, lentils, and roasted vegetables. Drizzle with the dressing.'
		],
		notes: []
	},
	{
		id: 'vodka-sauce',
		mins: { active: 25, total: 40 },
		title: 'Vegan Vodka Pasta (Silken Tofu Sauce)',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		meal: ['everyday'],
		servings: 8,
		equip: ['Stovetop'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: 'Creamy roasted red pepper and tomato sauce, tossed through pasta.',
		ing: [
			i(1, 'lb', 'pasta', 'dry', 'penne, rigatoni or spaghetti'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			i(1, '', 'onion', 'produce', 'small, diced'),
			i(24, 'oz', 'silken tofu', 'dairy'),
			i(2, 'cup', 'roasted red peppers', 'pantry'),
			i(1, 'can (14.5 oz)', 'fire-roasted tomatoes', 'pantry'),
			i(1, 'cup', 'raw unsalted cashews', 'dry', 'soaked'),
			i(4, 'tbsp', 'lemon juice', 'produce'),
			i(0.5, 'cup', 'water or broth', 'pantry', 'up to 1 cup'),
			i(1, 'tsp', 'dried oregano or basil', 'spice'),
			SALT,
			PEPPER,
			i(null, '', 'nutritional yeast', 'dry', 'optional'),
			i(null, '', 'smoked paprika', 'spice', 'optional')
		],
		steps: [
			'Cook the pasta in well-salted water until just al dente. Save a mug of the pasta water, then drain.',
			'Meanwhile, sauté the diced onion in 1 tbsp olive oil until soft and golden, about 8 minutes. Blend it with all remaining ingredients until smooth.',
			'Adjust the seasoning, then warm the sauce gently in the pot.',
			'Toss the pasta through the sauce, loosening it with a splash of the pasta water until it coats every piece. Serve right away.'
		],
		notes: [
			'About 2 oz of dry pasta per serving. Use a gluten-free pasta if you need it. The sauce alone keeps well, so if you are cooking ahead, store the sauce and pasta separately.',
			'About the cashews: "Raw" means plain, unroasted, unsalted cashews, not the roasted, salted snack kind. Soaking softens them so they blend into a smooth, creamy base instead of a gritty one. Cover them with water and soak 2–4 hours, or overnight in the fridge. For a quick soak, cover with just-boiled water for 15–20 minutes. Drain and rinse before blending.'
		]
	},
	{
		id: 'butter-beans',
		mins: { active: 30, total: 40 },
		title: 'One-Pot Cherry Tomato & Basil Butter Beans',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		stew: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Stovetop'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: 'Butter beans and cherry tomatoes in a creamy basil sauce.',
		ing: [
			i(1, 'tbsp', 'olive oil', 'oil'),
			i(1, '', 'onion', 'produce', 'small, diced'),
			i(500, 'g', 'cherry tomatoes', 'produce'),
			i(2, 'can (13.5 oz)', 'butter beans', 'pantry', 'drained and rinsed'),
			i(0.5, 'cup', 'grated parmesan', 'dairy'),
			i(150, 'g', 'soft tofu', 'dairy', '5 oz'),
			i(0.5, 'tsp', 'salt', 'spice'),
			i(1, 'tbsp', 'lemon juice', 'produce'),
			i(1, '', 'lemon', 'produce', 'zest only'),
			i(0.5, 'cup', 'water', 'other'),
			i(1, 'bunch', 'fresh basil', 'produce'),
			i(null, '', 'toasted bread', 'bakery', 'to serve')
		],
		steps: [
			'Heat the olive oil in a non-stick frying pan over medium-low heat. Add the onion and cook until soft and golden, about 8 minutes.',
			'Add the cherry tomatoes and stir often until blistered.',
			'Set aside ⅔ cup of the butter beans for the sauce.',
			'Gently press the blistered tomatoes with a wooden spoon until they pop.',
			'In a blender, combine about ⅓ of the tomatoes, the reserved ⅔ cup beans, parmesan, tofu, salt, lemon juice, and water. Blend until smooth and creamy.',
			'Add the remaining beans to the pan, then pour in the sauce and bring to a simmer.',
			'Roughly chop the basil and stir most of it in, saving about ¼ for the top.',
			'Remove from the heat, dish up, and top with the remaining basil and the lemon zest.'
		],
		notes: []
	},

	/* ---------- Protein ---------- */
	{
		id: 'wings',
		mins: { active: 15, total: 65 },
		title: 'Chicken Wings',
		section: 'Protein',
		kind: 'Protein',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Oven'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(3, 'lb', 'chicken wings', 'meat'),
			i(2, 'tbsp', 'flour', 'spice'),
			i(2, 'tsp', 'baking powder', 'spice'),
			i(1, 'tsp', 'salt', 'spice'),
			i(1, 'tsp', 'black pepper', 'spice')
		],
		steps: [
			'Pat the wings dry.',
			'Toss with the dry ingredients and rest 30 minutes to 4 hours (in the fridge, on a wire rack, if resting longer). A gallon zip-top bag works well for this.',
			'Bake at 425°F for 20 minutes.',
			'Flip and bake 15 minutes more.',
			'Optional: toss in a sauce of your choice at the end, or serve it on the side as a dip.'
		],
		notes: []
	},
	{
		id: 'pork-loin',
		mins: { active: 15, total: 65 },
		title: 'Pork Loin',
		section: 'Protein',
		kind: 'Protein',
		weekly: true,
		meal: ['everyday'],
		servings: 5,
		equip: ['Oven'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(2, 'lb', 'pork loin', 'meat'),
			i(1, 'tbsp', 'paprika', 'spice'),
			i(1, 'tsp', 'salt', 'spice'),
			i(0.5, 'tsp', 'black pepper', 'spice'),
			i(2, 'tbsp', 'Dijon mustard', 'oil')
		],
		steps: [
			'Preheat the oven to 425°F.',
			'Rub the pork with the paprika, salt, and pepper.',
			'Brush with the Dijon.',
			'Roast about 40 minutes, until the center reaches 145°F. Rest 10 minutes before slicing.'
		],
		notes: []
	},
	{
		id: 'whole-chicken',
		mins: { active: 20, total: 100 },
		title: 'Whole Chicken',
		section: 'Protein',
		kind: 'Protein',
		weekly: true,
		meal: ['everyday'],
		servings: 5,
		equip: ['Oven'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(1, '', 'whole chicken', 'meat', '4–5 lb'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			i(1, 'tbsp', 'paprika', 'spice'),
			i(1, 'tsp', 'salt', 'spice'),
			i(0.5, 'tsp', 'black pepper', 'spice'),
			i(1, 'tsp', 'dried thyme', 'spice'),
			i(1, 'tsp', 'onion powder', 'spice'),
			i(1, '', 'lemon', 'produce', 'optional, for the cavity'),
			i(1, '', 'onion', 'produce', 'small, quartered, optional, for the cavity')
		],
		steps: [
			'Preheat the oven to 425°F. Pat the chicken very dry.',
			'Rub with the olive oil, paprika, thyme, onion powder, salt, and pepper. Add the lemon and onion to the cavity if using.',
			'Roast breast-side up for 60–75 minutes, until the thickest part of the thigh reaches 165°F.',
			'Rest 15 minutes before carving. Save the carcass for broth.'
		],
		notes: []
	},

	{
		id: 'salmon',
		mins: { active: 10, total: 25 },
		title: 'Salmon',
		section: 'Protein',
		kind: 'Protein',
		weekly: true,
		meal: ['everyday'],
		servings: 2,
		equip: ['Oven'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(2, '', 'salmon fillet', 'meat', '5–6 oz each'),
			i(0.5, 'tsp', 'paprika', 'spice'),
			SALT,
			PEPPER
		],
		steps: [
			'Preheat the oven to 400°F.',
			'Season the salmon with salt, pepper, and paprika.',
			'Roast for 12–15 minutes, until it flakes easily.'
		],
		notes: []
	},
	{
		id: 'chicken-thighs',
		mins: { active: 10, total: 40 },
		title: 'Chicken Thighs',
		section: 'Protein',
		kind: 'Protein',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Oven'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(2, 'lb', 'boneless skinless chicken thighs', 'meat'),
			i(1.5, 'tbsp', 'olive oil', 'oil'),
			i(1, 'tsp', 'paprika', 'spice'),
			i(1, 'tsp', 'dried oregano', 'spice'),
			i(1, 'tsp', 'dried thyme', 'spice'),
			i(0.5, 'tsp', 'salt', 'spice'),
			i(0.5, 'tsp', 'black pepper', 'spice'),
			i(1, '', 'lemon', 'produce', 'cut into wedges')
		],
		steps: [
			'Preheat the oven to 425°F.',
			'Toss the chicken with the oil and the spices. Spread on a sheet pan.',
			'Roast 20–25 minutes, until the chicken reaches 165°F.',
			'Squeeze the lemon over the top before serving.'
		],
		notes: []
	},
	{
		id: 'meatballs',
		mins: { active: 5, total: 25 },
		title: 'Low-Fat Meatballs',
		section: 'Protein',
		kind: 'Protein',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Oven'],
		freezer: false,
		veg: false,
		by: 'Elyse',
		blurb: '',
		ing: [i(24, 'oz', 'low-fat meatballs', 'meat', 'pre-made, or ground turkey')],
		steps: ['Bake the meatballs per the package directions.'],
		notes: []
	},
	{
		id: 'lentils',
		mins: { active: 5, total: 30 },
		title: 'Lentils',
		section: 'Protein',
		kind: 'Protein',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Stovetop'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(1, 'cup', 'green or brown lentils', 'dry', 'dry, or 2 cans, drained and rinsed'),
			i(3, 'cup', 'water', 'other')
		],
		steps: [
			'Simmer the lentils in about 3 cups water for 20–25 minutes until tender; drain. Skip this step if using canned.'
		],
		notes: []
	},

	/* ---------- Veggies ---------- */
	{
		id: 'broccoli',
		mins: { active: 5, total: 35 },
		title: 'Frozen Broccoli',
		section: 'Veggies',
		kind: 'Side',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Oven'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(1, 'lb', 'frozen broccoli florets', 'frozen'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			SALT,
			PEPPER,
			i(null, '', 'grated parmesan', 'dairy', 'optional')
		],
		steps: [
			'Preheat the oven to 400°F.',
			'Toss the frozen broccoli with the oil, salt, and pepper on a sheet pan.',
			'Roast for 30 minutes. Top with parmesan if using.'
		],
		notes: []
	},
	{
		id: 'mashed-potatoes',
		mins: { active: 15, total: 40 },
		title: 'Instant Pot Mashed Potatoes',
		section: 'Carbs',
		kind: 'Carb',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Instant Pot'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(2, 'lb', 'Yukon potatoes', 'produce', 'cubed'),
			i(1, 'cup', 'milk or broth', 'dairy', 'half and half is best'),
			i(0.25, 'cup', 'grated parmesan', 'dairy'),
			i(0.5, 'tsp', 'salt', 'spice', 'plus more to taste'),
			PEPPER,
			i(null, '', 'cilantro', 'produce', 'chopped')
		],
		steps: [
			'Add the potatoes and liquid to the Instant Pot. Pressure cook on High for 10 minutes. If you use milk or half and half and get a burn warning, cook in broth or water and stir the dairy in after.',
			'Mash with the parmesan, salt, pepper, and cilantro.'
		],
		notes: []
	},
	{
		id: 'arugula-salad',
		mins: { active: 10, total: 10 },
		title: 'Simple Arugula Salad',
		section: 'Veggies',
		kind: 'Side',
		weekly: true,
		meal: ['everyday'],
		servings: 2,
		equip: [],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(5, 'oz', 'arugula', 'produce'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			i(1, 'tbsp', 'lemon juice', 'produce'),
			SALT,
			PEPPER,
			i(null, '', 'shaved parmesan', 'dairy', 'to top')
		],
		steps: [
			'Toss the arugula with the olive oil, lemon juice, salt, and pepper.',
			'Top with the shaved parmesan.'
		],
		notes: ['Use fresh lemons for the juice if you have them.']
	},

	{
		id: 'asparagus',
		mins: { active: 5, total: 20 },
		title: 'Roasted Asparagus',
		section: 'Veggies',
		kind: 'Side',
		weekly: true,
		meal: ['everyday'],
		servings: 2,
		equip: ['Oven'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(1, 'lb', 'asparagus', 'produce', 'trimmed'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			SALT,
			PEPPER
		],
		steps: [
			'Preheat the oven to 400°F.',
			'Toss the asparagus with the olive oil, salt, and pepper.',
			'Roast for 15 minutes.'
		],
		notes: []
	},
	{
		id: 'roasted-fennel',
		mins: { active: 10, total: 40 },
		title: 'Roasted Fennel',
		section: 'Veggies',
		kind: 'Side',
		weekly: true,
		meal: ['everyday'],
		servings: 2,
		equip: ['Oven'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(1, '', 'fennel bulb', 'produce', 'large, sliced'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			i(0.5, 'tsp', 'cumin', 'spice'),
			i(0.25, 'tsp', 'smoked paprika', 'spice'),
			SALT,
			PEPPER
		],
		steps: [
			'Preheat the oven to 425°F.',
			'Toss the fennel with the oil, cumin, paprika, salt, and pepper.',
			'Roast on a sheet pan for 25–30 minutes, flipping halfway.'
		],
		notes: []
	},
	{
		id: 'cucumber-salad',
		mins: { active: 10, total: 10 },
		title: 'Lemony Cucumber Tomato Salad',
		section: 'Veggies',
		kind: 'Side',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: [],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(6, '', 'mini cucumber', 'produce', 'diced'),
			i(1, 'pint', 'cherry tomatoes', 'produce', 'halved'),
			i(0.25, 'cup', 'fresh parsley', 'produce', 'chopped'),
			i(0.75, 'cup', 'plain Greek yogurt', 'dairy'),
			i(2, 'tbsp', 'lemon juice', 'produce'),
			i(0.25, 'tsp', 'salt', 'spice')
		],
		steps: [
			'Mix the yogurt, lemon juice, parsley, and salt.',
			'Toss the cucumber and tomatoes with the yogurt mixture.'
		],
		notes: []
	},
	{
		id: 'roasted-carrots',
		mins: { active: 5, total: 30 },
		title: 'Roasted Carrots',
		section: 'Veggies',
		kind: 'Side',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Oven'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(1, 'lb', 'carrots', 'produce', 'crinkle-cut works well'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			SALT
		],
		steps: [
			'Preheat the oven to 400°F.',
			'Toss the carrots with the olive oil and salt.',
			'Roast for 25 minutes.'
		],
		notes: []
	},

	/* ---------- Carbs (each recipe is 1 cup dry) ---------- */
	{
		id: 'white-rice',
		mins: { active: 3, total: 25 },
		title: 'White Rice',
		section: 'Carbs',
		kind: 'Carb',
		weekly: true,
		meal: ['everyday'],
		servings: 3,
		equip: ['Instant Pot'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [i(1, 'cup', 'white rice', 'dry'), i(1, 'cup', 'water', 'other')],
		steps: [
			'Add the rice and water to the Instant Pot.',
			'Pressure cook on High for 3 minutes.',
			'Natural release 10 minutes.'
		],
		notes: []
	},
	{
		id: 'brown-rice',
		mins: { active: 3, total: 40 },
		title: 'Brown Rice',
		section: 'Carbs',
		kind: 'Carb',
		weekly: true,
		meal: ['everyday'],
		servings: 3,
		equip: ['Instant Pot'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [i(1, 'cup', 'brown rice', 'dry'), i(1.25, 'cup', 'water', 'other')],
		steps: [
			'Add the rice and water to the Instant Pot.',
			'Pressure cook on High for 22 minutes.',
			'Natural release 10 minutes.'
		],
		notes: []
	},
	{
		id: 'sushi-rice',
		mins: { active: 8, total: 35 },
		title: 'Sushi Rice',
		section: 'Carbs',
		kind: 'Carb',
		weekly: true,
		meal: ['everyday'],
		servings: 3,
		equip: ['Instant Pot'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(1, 'cup', 'sushi rice', 'dry'),
			i(1.25, 'cup', 'water', 'other'),
			i(1, 'tbsp', 'rice vinegar', 'oil'),
			i(2, 'tsp', 'sugar', 'spice')
		],
		steps: [
			'Rinse the rice thoroughly.',
			'Cook with the water in the Instant Pot on High for 5 minutes, natural release 10 minutes.',
			'Season with the rice vinegar and sugar.'
		],
		notes: []
	},
	{
		id: 'quinoa',
		mins: { active: 5, total: 30 },
		title: 'Quinoa',
		section: 'Carbs',
		kind: 'Carb',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Instant Pot'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [i(1, 'cup', 'quinoa', 'dry'), i(1.5, 'cup', 'water', 'other')],
		steps: [
			'Rinse the quinoa well in a fine-mesh strainer.',
			'Put the quinoa and water in the Instant Pot and stir.',
			'Close the lid and pressure cook on High for 1 minute.',
			'Let the pressure release naturally for 10-15 minutes, until the float valve drops.',
			'Open the lid and fluff the quinoa with a fork.'
		],
		notes: [
			'A 3-quart Instant Pot works too.',
			'Turn the pot off instead of leaving it on Keep Warm while the pressure releases, so the quinoa sticks less.'
		]
	},
	{
		id: 'pearled-couscous',
		mins: { active: 3, total: 12 },
		title: 'Pearled Couscous',
		section: 'Carbs',
		kind: 'Carb',
		weekly: true,
		meal: ['everyday'],
		servings: 3,
		equip: ['Stovetop'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [i(1, 'cup', 'pearled couscous', 'dry'), i(1.25, 'cup', 'water', 'other')],
		steps: ['Simmer the couscous in the water for 10 minutes.'],
		notes: []
	},

	{
		id: 'sweet-potatoes',
		mins: { active: 8, total: 40 },
		title: 'Roasted Sweet Potatoes',
		section: 'Carbs',
		kind: 'Carb',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Oven'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(2, '', 'sweet potato', 'produce', 'medium, cubed'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			i(1, 'tsp', 'cumin', 'spice'),
			i(0.25, 'tsp', 'smoked paprika', 'spice'),
			SALT,
			PEPPER
		],
		steps: [
			'Preheat the oven to 425°F.',
			'Toss the sweet potatoes with the oil, cumin, paprika, salt, and pepper.',
			'Roast on a sheet pan for 25–30 minutes, flipping halfway.'
		],
		notes: []
	},
	{
		id: 'roasted-potatoes',
		mins: { active: 10, total: 50 },
		title: 'Roasted Potatoes & Red Onion',
		section: 'Carbs',
		kind: 'Carb',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Oven'],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: '',
		ing: [
			i(1.5, 'lb', 'baby potatoes', 'produce', 'halved'),
			i(1, '', 'red onion', 'produce', 'large, cut into wedges'),
			i(1.5, 'tbsp', 'olive oil', 'oil'),
			i(0.5, 'tsp', 'salt', 'spice')
		],
		steps: [
			'Preheat the oven to 425°F.',
			'Toss the potatoes and onion wedges with the oil and salt. Spread on a large sheet pan.',
			'Roast 35–40 minutes, stirring once, until golden.'
		],
		notes: []
	},

	/* ---------- Breakfast ---------- */
	{
		id: 'fritters',
		mins: { active: 25, total: 30 },
		title: 'Zucchini Carrot Fritters',
		section: 'Breakfast',
		kind: 'Breakfast',
		meal: ['breakfast'],
		servings: 4,
		equip: ['Stovetop'],
		freezer: true,
		veg: true,
		by: 'Elyse',
		blurb: 'Zucchini and carrot, pan-fried.',
		ing: [
			i(2, '', 'zucchini', 'produce', 'medium, about 1 lb, shredded'),
			i(2, '', 'carrot', 'produce', 'shredded'),
			i(0.5, 'cup', 'flour', 'spice'),
			i(0.25, 'cup', 'grated parmesan', 'dairy'),
			i(1, 'tsp', 'baking powder', 'spice'),
			i(0.5, 'tsp', 'salt', 'spice'),
			i(0.5, 'tsp', 'black pepper', 'spice'),
			i(2, '', 'egg', 'dairy'),
			i(null, '', 'olive oil', 'oil', 'for the pan')
		],
		steps: [
			'Shred the vegetables and squeeze them dry in a clean towel.',
			'Mix the flour, parmesan, baking powder, salt, and pepper.',
			'Stir in the vegetables, then the eggs.',
			'Pan-fry small pancakes in olive oil over medium heat until golden, 3–4 minutes per side.'
		],
		notes: ['Freeze cooled fritters in a single layer, then bag them.']
	},
	{
		id: 'pumpkin-pudding',
		mins: { active: 15, total: 25 },
		title: 'Pumpkin Chia-Oat Pudding',
		section: 'Breakfast',
		kind: 'Breakfast',
		meal: ['breakfast'],
		servings: 4,
		equip: [],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: 'Pumpkin, chia, and oats.',
		ing: [
			i(1, 'cup', 'canned pumpkin puree', 'pantry', 'not pie filling'),
			i(1, 'cup', 'rolled oats', 'dry'),
			i(0.25, 'cup', 'chia seeds', 'dry'),
			i(2, 'cup', 'milk', 'dairy', 'dairy or unsweetened plant-based'),
			i(3, 'tbsp', 'maple syrup', 'oil'),
			i(1, 'tsp', 'cinnamon', 'spice'),
			i(0.5, 'tsp', 'ground ginger', 'spice'),
			i(0.25, 'tsp', 'nutmeg', 'spice'),
			i(0.25, 'tsp', 'allspice or ground cloves', 'spice'),
			i(1, 'tsp', 'vanilla extract', 'spice'),
			i(0.25, 'tsp', 'salt', 'spice'),
			i(1, 'cup', 'plain Greek yogurt', 'dairy', 'optional'),
			i(0.25, 'cup', 'chopped pecans or walnuts', 'dry', 'for topping')
		],
		steps: [
			'In a large bowl, whisk the pumpkin, milk, maple syrup, spices, vanilla, and salt until smooth.',
			'Stir in the oats and chia seeds. Fold in the Greek yogurt if using.',
			'Let sit 10 minutes, then stir again to break up chia clumps.',
			'Divide evenly among 4 jars or containers with lids.',
			'Refrigerate at least 4 hours, ideally overnight.',
			'Top with nuts right before eating. Serve cold, or microwave 60–90 seconds for a warm, porridge-style version.'
		],
		notes: [
			'Add toppings day-of.',
			'If it gets too thick, stir in a splash of milk.',
			'Chia only: skip the oats and use ½ cup chia total.',
			'Oats only: skip the chia, use 1½ cups oats and an extra ¼ cup milk.'
		]
	},
	{
		id: 'chia-variations',
		mins: { active: 10, total: 20 },
		title: 'Chia-Oat Pudding Variations',
		section: 'Breakfast',
		kind: 'Breakfast',
		meal: ['breakfast'],
		servings: 4,
		equip: [],
		freezer: false,
		veg: true,
		by: 'Elyse',
		blurb: 'Chia-oat pudding in five fruit flavors.',
		ing: [
			i(1, 'cup', 'rolled oats', 'dry'),
			i(0.25, 'cup', 'chia seeds', 'dry'),
			i(2, 'cup', 'milk', 'dairy', 'dairy or unsweetened plant-based'),
			i(1, 'cup', 'fruit puree', 'produce', 'see the flavors below'),
			i(1, 'tsp', 'vanilla extract', 'spice'),
			i(0.25, 'tsp', 'salt', 'spice')
		],
		steps: [
			'Whisk the puree, milk, vanilla, salt, and any flavor add-ins until smooth.',
			'Stir in the oats and chia. Let sit 10 minutes, then stir again.',
			'Divide among 4 jars. Refrigerate at least 4 hours or overnight.',
			'Add toppings right before eating. Keeps 4–5 days.'
		],
		flavors: [
			{
				name: 'Strawberry cheesecake',
				add: '1 cup strawberry puree, ½ cup plain Greek yogurt, 1 tbsp lemon juice',
				sweet: '1–2 tbsp maple syrup',
				top: 'Crushed graham cracker'
			},
			{
				name: 'Blueberry lemon',
				add: '1 cup blueberry puree, zest of 1 lemon, 1 tbsp lemon juice',
				sweet: '1–2 tbsp honey',
				top: ''
			},
			{
				name: 'Banana peanut butter',
				add: '1 cup mashed ripe banana (about 2 large), 2 tbsp peanut butter, ½ tsp cinnamon',
				sweet: '',
				top: 'Dark chocolate chips'
			},
			{
				name: 'Raspberry chocolate',
				add: '1 cup raspberry puree (strained if you dislike seeds), 1 tbsp cocoa powder',
				sweet: '2 tbsp maple syrup',
				top: ''
			},
			{
				name: 'Peach cobbler',
				add: '1 cup peach puree, ½ tsp cinnamon, ½ tsp ground ginger',
				sweet: '1–2 tbsp maple syrup',
				top: 'Granola'
			}
		],
		notes: [
			'Fruit is already sweet, so start with less sweetener and taste before chilling.',
			'If the mixture looks loose (especially strawberry and peach), use 1¾ cups milk instead of 2.'
		]
	},

	/* ---------- Sweet Treats ---------- */
	{
		id: 'choc-chip-cookies',
		mins: { active: 30, total: 60 },
		title: 'Chocolate Chip Cookies (À la Analise)',
		section: 'Sweet Treats',
		kind: 'Treat',
		meal: ['dessert'],
		servings: 12,
		equip: ['Oven'],
		freezer: true,
		veg: true,
		by: 'Analise',
		source: {
			name: 'Jenna Barnard, Butternut Bakery',
			url: 'https://butternutbakeryblog.com/best-chocolate-chip-cookies/'
		},
		blurb: 'Classic chocolate chip.',
		ing: [
			i(1.33333, 'cup', 'all-purpose flour', 'spice', '170 g, spooned into the cup and leveled'),
			i(0.5, 'tsp', 'baking soda', 'spice'),
			i(0.5, 'tsp', 'baking powder', 'spice'),
			i(0.75, 'tsp', 'kosher salt', 'spice'),
			i(0.5, 'cup', 'unsalted butter', 'dairy', '112 g, melted and cooled'),
			i(0.5, 'cup', 'light brown sugar', 'spice', '100 g, packed'),
			i(0.33333, 'cup', 'granulated sugar', 'spice', '70 g'),
			i(2, 'tsp', 'vanilla extract', 'spice'),
			i(1, '', 'egg', 'dairy', 'large'),
			i(1.5, 'cup', 'semisweet chocolate chips', 'spice', '250 g, plus extra for topping'),
			i(null, '', 'flaky sea salt', 'spice', 'for sprinkling')
		],
		steps: [
			'Heat the oven to 350°F and line a large baking sheet with parchment.',
			'Whisk the flour, baking soda, baking powder, and kosher salt in a medium bowl.',
			'In a large bowl, whisk the melted butter with both sugars for 1–2 minutes, until thick and paste-like. The butter should be cool or only slightly warm.',
			'Whisk in the egg and vanilla until smooth.',
			"Add the dry mix and fold with a spatula until only a few flour streaks remain. Add the chocolate chips and fold just until combined. Don't overmix.",
			'Scoop with a 2 oz scoop (or a ¼ cup measure). Put 5 large cookies on the sheet and bake 12–15 minutes (12 for gooier). For regular-size cookies, put 6 on the sheet and bake 10–12 minutes.',
			"They're done when the edges are golden and the centers look pale and puffed. If they spread too much, nudge the edges in with a fork right out of the oven.",
			'While still hot, press a few extra chips on top and sprinkle with flaky sea salt.',
			"Cool on a rack about 20 minutes. They're best slightly warm."
		],
		notes: [
			"Measure the flour carefully; too much makes dry cookies that don't spread.",
			'Store airtight at room temperature up to 6 days.',
			'To freeze, scoop the dough, chill the balls about 1 hour, then freeze. Bake from frozen at 340°F, adding 2–3 minutes.'
		]
	},
	{
		id: 'carne-mechada',
		mins: { active: 30, total: 130 },
		title: 'Carne Mechada (Shredded Beef)',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		meal: ['everyday'],
		servings: 8,
		equip: ['Stovetop', 'Mortar and Pestle (optional)'],
		freezer: false,
		by: 'Santi',
		story:
			"Shredded beef was one of the first things my mom taught me how to make before leaving for college, as a way to re-use the beef used to make broth. I've since played with the recipe she first gave me and made it my own.",
		blurb:
			'Tender shredded beef stewed in a spiced tomato sofrito, made with the beef left over from broth.',
		ing: [
			i(1000, 'g', 'flank or skirt steak', 'meat', 'already used to make broth'),
			i(1, '', 'onion', 'produce', 'medium, finely chopped'),
			i(1, '', 'carrot', 'produce', 'medium, finely chopped'),
			i(1, '', 'celery stalk', 'produce', 'finely chopped'),
			i(1, '', 'bell pepper', 'produce', 'seeded, cut into long strips'),
			i(3, 'clove', 'garlic', 'produce', 'finely diced'),
			i(2.5, 'cup', 'beef broth', 'pantry', '2-3 cups'),
			i(400, 'g', 'tomato puree', 'pantry', 'Pomi or Mutti'),
			i(2.5, 'tbsp', 'olive oil', 'oil', '2-3 tbsp'),
			i(1, 'tbsp', 'white wine vinegar', 'oil'),
			i(1, 'tsp', 'oregano', 'spice'),
			i(0.5, 'tsp', 'thyme', 'spice'),
			i(1, 'tbsp', 'cumin', 'spice'),
			i(0.25, 'tsp', 'cinnamon', 'spice'),
			i(0.5, 'tsp', 'black pepper', 'spice'),
			i(0.25, 'tsp', 'allspice', 'spice', 'also called pimienta de Jamaica'),
			i(3, '', 'bay leaves', 'spice'),
			i(0.5, 'tsp', 'paprika', 'spice', 'or 1 guajillo chile, seeds removed'),
			i(null, '', 'salt', 'spice', 'to taste')
		],
		steps: [
			"Tear the used beef into long shreds. They don't need to be too thin, as they'll come apart while cooking. Set aside.",
			'Finely chop the onion, celery and carrot. Remove the top and seeds from the bell pepper and cut into long strips.',
			'Add the olive oil to a large pot and fry the vegetables on medium-low to medium heat until the onions are semi-translucent, stirring to prevent browning.',
			'Add the finely diced garlic and fry for 1 minute.',
			'Add the shredded beef, broth, tomato puree and vinegar. Stir and bring to a simmer, then reduce the heat to low and partially cover. Cook for 1 hour, stirring occasionally and adding water if it cooks too quickly.',
			'If you have a mortar and pestle and whole spices, grind the allspice, black peppercorns, cumin and cinnamon into a powder. Add the spice blend, bay leaves, salt, and paprika (or guajillo chile with seeds removed) to the stew and mix well. Add dried oregano and thyme now; if using fresh, add them in the final 15 minutes. Partially cover and cook for 30 minutes.',
			'If you added the whole guajillo, remove it before it disintegrates. Keep cooking until the stew is juicy and tender, but not too wet. When you mix the beef, the liquid should be picked up by the meat and take a few seconds to settle back to the bottom of the pot.'
		],
		notes: []
	},
	{
		id: 'sweet-potato-black-bean-chili',
		mins: { active: 20, total: 45 },
		title: 'Sweet Potato Black Bean Chili',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Stovetop'],
		freezer: true,
		veg: true,
		by: 'Sarah Clayton',
		blurb: 'A thick, smoky one-pot chili with sweet potato and black beans.',
		ing: [
			i(2, 'tbsp', 'olive oil', 'oil'),
			i(1, 'tsp', 'salt', 'spice'),
			i(2, 'tbsp', 'chili powder', 'spice'),
			i(2, 'tsp', 'cumin', 'spice'),
			i(2, 'tsp', 'smoked paprika', 'spice'),
			i(1, '', 'sweet onion', 'produce', 'medium, diced'),
			i(2, 'clove', 'garlic', 'produce', 'minced'),
			i(1, '', 'sweet potato', 'produce', 'large, peeled, in ½-inch cubes'),
			i(2, 'cup', 'water', 'pantry'),
			i(1, 'can (28 oz)', 'diced tomatoes', 'pantry', 'do not drain'),
			i(2, 'can (15 oz)', 'black beans', 'pantry', 'drained and rinsed')
		],
		steps: [
			'Prep the vegetables and set aside: peel and chop the sweet potato into ½-inch cubes, dice the onion, mince the garlic, drain and rinse the black beans, and open the can of tomatoes (do not drain).',
			'In a large pot over medium heat, add the oil and onion. Sauté for 3–4 minutes until translucent. Add the garlic and sweet potato and cook for about 2 more minutes.',
			'Add the spices and mix well.',
			'Add the black beans, the tomatoes with their juices, and the 2 cups of water.',
			'Simmer uncovered for 20–25 minutes.',
			'Check that the sweet potatoes are fully cooked. If they are ready, smash them with a potato masher.',
			'Serve with avocado, hot sauce, cheese or sour cream.'
		],
		notes: [
			'Fire-roasted tomatoes are a great swap for a bolder chili.',
			'Freezes really well in single-serving deli containers. To reheat, put it in a pot with a little water at the bottom, cover, and heat on medium, adding more water if it starts to stick as it thaws.'
		]
	},
	{
		id: 'buffalo-chicken-mac-slow-cooker',
		family: 'buffalo-chicken-mac',
		variant: 'Slow cooker, lighter',
		mins: { active: 30, total: 180 },
		title: 'Buffalo Chicken Mac N Cheese (Slow Cooker)',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		meal: ['everyday'],
		servings: 10,
		equip: ['Slow cooker', 'Stovetop'],
		freezer: true,
		by: 'Katie',
		blurb: 'Creamy lightened-up buffalo chicken mac with a cottage cheese sauce.',
		ing: [
			i(28, 'oz', 'boneless, skinless chicken thighs', 'meat'),
			i(0.8, 'cup', 'buffalo sauce', 'oil', '⅓ cup for the chicken, the rest for the sauce'),
			i(2, 'tbsp', 'worcestershire sauce', 'oil'),
			i(2, 'tsp', 'garlic powder', 'spice'),
			i(2, 'tsp', 'onion powder', 'spice'),
			i(1, 'tsp', 'chicken bouillon', 'pantry'),
			i(0.75, 'cup', 'water', 'pantry'),
			i(2.5, 'cup', '2% cottage cheese', 'dairy'),
			i(0.667, 'cup', 'low-fat cream cheese', 'dairy'),
			i(0.333, 'cup', 'parmigiano reggiano', 'dairy', 'grated'),
			i(0.5, 'cup', 'cheddar powder', 'spice'),
			i(3, 'tbsp', 'honey', 'pantry'),
			i(1.25, 'cup', '1% milk', 'dairy', 'plus up to ½ cup more if needed'),
			i(24, 'oz', 'pasta', 'dry'),
			SALT,
			PEPPER
		],
		steps: [
			'Make the buffalo chicken: add the chicken thighs to a slow cooker with ⅓ cup of the buffalo sauce, the Worcestershire, garlic powder, onion powder, bouillon and water. Stir to coat. Cover and cook on high for 2–3 hours or low for 3–4 hours, until the chicken is tender and easily shredded.',
			'Bring a large pot of salted water to a boil. Add the pasta and cook for half the time listed on the package. Drain and set aside.',
			'Blend the cottage cheese until smooth and grate the Parmigiano Reggiano.',
			'Once the chicken is done, shred it lightly in the slow cooker. Add the partially cooked pasta, cottage cheese, Parmigiano Reggiano, cream cheese, cheddar powder, the remaining buffalo sauce (about ½ cup), honey, milk, salt and pepper. Stir until everything is well combined into a creamy sauce that coats the chicken and pasta.',
			'Cover and cook on high for an additional 15–20 minutes until the pasta is tender and the sauce thickens. If needed, add up to another ½ cup of milk to adjust the consistency.'
		],
		notes: ['No slow cooker? You can use a big pot.']
	},
	{
		id: 'buffalo-chicken-mac-full-yum',
		family: 'buffalo-chicken-mac',
		variant: 'Stovetop, full yum',
		mins: { active: 15, total: 45 },
		title: 'Buffalo Chicken Mac (Full Yum Version)',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Dutch oven', 'Stovetop'],
		freezer: false,
		by: 'Katie',
		blurb:
			'The indulgent version: a classic cheddar and jack sauce, rotisserie chicken and buffalo sauce.',
		ing: [
			i(16, 'oz', 'pasta', 'dry'),
			i(1, '', 'rotisserie chicken', 'meat', 'meat shredded'),
			i(6, 'tbsp', 'butter', 'dairy'),
			i(6, 'tbsp', 'flour', 'spice'),
			i(3, 'cup', 'milk', 'dairy'),
			i(2, 'cup', 'shredded cheddar cheese', 'dairy'),
			i(2, 'cup', 'shredded monterey jack cheese', 'dairy'),
			i(0.5, 'cup', 'buffalo sauce', 'oil', 'start with ½ cup, add to taste'),
			i(0.5, 'cup', 'blue cheese', 'dairy', 'optional'),
			PEPPER
		],
		steps: [
			'Bring a large pot of lightly salted water to a boil. Cook the pasta, then drain.',
			'Shred the meat from the rotisserie chicken and set aside.',
			'Melt the butter in a Dutch oven over medium heat. Gradually whisk in the flour and cook until golden brown. Pour in the milk slowly, whisking constantly, until thickened and bubbling. The sauce should be thick enough to coat the back of a spoon. Reduce the heat and season with pepper.',
			'Add the cheddar and monterey jack to the sauce and stir until fully melted.',
			'Stir in the buffalo sauce to your desired heat, starting with ½ cup.',
			'Add the blue cheese (if using), chicken and pasta to the sauce and stir to combine.'
		],
		notes: [
			'Sometimes Katie adds a breadcrumb or frosted flake topping for extra yum: toast breadcrumbs or cereal on the stovetop for a few minutes until golden brown, sprinkle over the mac, and broil in the oven for a few minutes.'
		]
	},
	{
		id: 'cheesecake-blueberry-sauce',
		mins: { active: 30, total: 200 },
		title: 'Cheesecake with Homemade Blueberry Sauce',
		section: 'Sweet Treats',
		kind: 'Treat',
		meal: ['dessert'],
		servings: 10,
		equip: ['Oven', 'Stand mixer', 'Double boiler'],
		freezer: false,
		veg: true,
		by: 'Katie',
		story: "My grandma's recipe!",
		blurb: 'A baked cheesecake with a sour cream layer and a cooked blueberry topping.',
		ing: [
			i(2.5, 'cup', 'graham cracker crumbs', 'dry', 'for the crust'),
			i(0.5, 'cup', 'sugar', 'spice', 'for the crust'),
			i(0.75, 'cup', 'butter', 'dairy', 'for the crust'),
			i(4, '', 'egg whites', 'dairy'),
			i(1, 'cup', 'sugar', 'spice', 'for the filling'),
			i(24, 'oz', 'cream cheese', 'dairy', 'room temperature'),
			i(1, 'tsp', 'vanilla extract', 'spice', 'for the filling'),
			i(16, 'oz', 'sour cream', 'dairy'),
			i(2, 'tbsp', 'sugar', 'spice', 'for the sour cream layer'),
			i(0.5, 'tsp', 'vanilla extract', 'spice', 'for the sour cream layer'),
			i(2, 'can', 'Maine wild blueberries', 'pantry', 'one with its juice, one drained'),
			i(1.75, 'cup', 'sugar', 'spice', 'for the topping'),
			i(0.667, 'cup', 'flour', 'spice'),
			i(0.125, 'tsp', 'salt', 'spice'),
			i(1.5, 'tbsp', 'fresh lime juice', 'produce'),
			i(0.5, 'tbsp', 'cornstarch', 'spice'),
			i(2, 'tbsp', 'sweet butter', 'dairy')
		],
		steps: [
			'Make the crust. Mix the graham cracker crumbs, ½ cup sugar and ¾ cup butter together well. Press into an 8x10x2 baking dish to make a thick crust. Chill in the fridge for 45 minutes.',
			'Set out the cream cheese to come to room temperature and turn the oven on to 325°F.',
			'Break the cream cheese into pieces. In a stand mixer, beat the egg whites until stiff. Mix in 1 cup sugar, the cream cheese and 1 tsp vanilla until smooth, then pour into the crust.',
			'Bake for 25 minutes at 325°F.',
			'Remove from the oven and let cool for 10 minutes. Increase the oven temperature to 475°F.',
			'Mix the sour cream, 2 tbsp sugar and ½ tsp vanilla until smooth. Spoon over the first layer and bake the whole thing for 5 minutes at 475°F.',
			'Make the blueberry topping. Combine the blueberries, 1¾ cups sugar, ⅔ cup flour, ⅛ tsp salt, lime juice, cornstarch and sweet butter. Cook in the top of a double boiler until the sauce begins to thicken. Remove from the heat and cool thoroughly.',
			'Pour the topping over the slightly chilled cheesecake. Chill overnight before cutting.'
		],
		notes: ['Katie has also made the topping with fresh strawberries, and it turned out very well.']
	},
	{
		id: 'rosquillas',
		photos: [{ src: '/recipe-photos/rosquillas-1.jpg', kind: 'dish', by: 'Santi' }],
		mins: { active: 90, total: 100 },
		title: 'Rosquillas',
		section: 'Sweet Treats',
		kind: 'Treat',
		meal: ['dessert'],
		servings: 50,
		equip: ['Skillet', 'Stovetop'],
		freezer: false,
		veg: true,
		by: 'Santi',
		story: 'This recipe was given to me by my grandmother, Concepción Fortún.',
		blurb: 'Anise-scented fried dough rings, from a family recipe.',
		ing: [
			i(3, '', 'eggs', 'dairy'),
			i(750, 'g', 'self-rising flour', 'spice'),
			i(99, 'g', 'olive oil', 'oil', 'any neutral oil works'),
			i(90, 'g', 'anisette', 'other'),
			i(300, 'g', 'white granulated sugar', 'spice'),
			i(3, 'tbsp', 'whole aniseeds', 'spice'),
			i(null, '', 'neutral oil', 'oil', 'for deep frying')
		],
		steps: [
			'Preheat the frying oil in your skillet until it reaches 350°F.',
			'In a large bowl, whisk the eggs, sugar, anisette, aniseeds and olive oil until the sugar is completely dissolved.',
			'Slowly whisk in the flour. Once the mixture starts to thicken, switch to a spatula and keep mixing. Cover and rest for 10 minutes.',
			'Oil a large, clean work surface and your hands. Take a ping-pong-ball-sized piece of dough and roll it into a strand that can wrap around 2 fingers. Press down on the ends of the loop with your fingers or the work surface to seal, and drop it into the oil.',
			"Fry each rosquilla for roughly 2–3 minutes per side, until evenly browned. Keep an eye on the oil temperature so it doesn't get too high or too low. Drain the finished rosquillas in a bowl lined with paper towels."
		],
		notes: []
	},
	{
		id: 'flan',
		photos: [{ src: '/recipe-photos/flan-1.jpg', kind: 'dish', by: 'Santi' }],
		mins: { active: 30, total: 75 },
		title: 'Flan',
		section: 'Sweet Treats',
		kind: 'Treat',
		meal: ['dessert'],
		servings: 5,
		equip: ['Oven', 'Stovetop', 'Ramekins'],
		freezer: false,
		veg: true,
		by: 'Santi',
		blurb: 'Silky baked custard with a golden caramel top.',
		ing: [
			i(3, '', 'eggs', 'dairy'),
			i(3, '', 'egg yolks', 'dairy'),
			i(2, 'cup', 'whole milk', 'dairy'),
			i(1, 'tsp', 'vanilla extract', 'spice', 'or ½ tsp vanilla paste, or ½ a vanilla bean pod'),
			i(0.5, 'cup', 'white granulated sugar', 'spice', 'for the custard'),
			i(0.333, 'cup', 'white granulated sugar', 'spice', 'for the caramel')
		],
		steps: [
			'Preheat the oven to 350°F. Place a deep oven dish, big enough to fit all your ramekins or your flan mold, in the center of the oven. Fill it with water that reaches just under half the height of the mold.',
			'Add the ⅓ cup of sugar and 2 teaspoons of water to a frying pan on medium-low heat and let sit. Once the sugar begins to melt and brown, gently mix with a spatula to prevent burning. When the caramel is uniformly golden brown and no sugar crystals remain, cover the bottoms of the ramekins or flan mold with it.',
			'Pour the milk and vanilla into a small pot, mix, and place on low heat. Heat until scalding but not boiling.',
			'While the milk heats, in a large metal bowl, beat the eggs, egg yolks and remaining sugar until the sugar is completely dissolved.',
			"Extremely slowly, ladle the milk into the egg mixture while whisking constantly. This keeps the eggs from scrambling in the heat. Once you've used half the milk, you can ladle in faster.",
			'Strain the custard through a fine mesh sieve.',
			'Pour the custard into the ramekins or flan mold and gently place into the water-filled dish in the oven. Bake for 45 minutes.',
			'Cool for 15 minutes before taking the flan out of the hot-water bath. Cool on the counter for another 15 minutes, then refrigerate for at least 2 hours.',
			'To serve, run a small knife around the edge of the flan to separate it from the mold. Place a serving dish over the top, flip, and wiggle until the flan overcomes the suction and settles onto the plate.'
		],
		notes: []
	},
	{
		id: 'crema-de-calabacines',
		mins: { active: 25, total: 40 },
		title: 'Zucchini Cream Soup',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		meal: ['everyday'],
		servings: 2,
		equip: ['Stovetop', 'Blender'],
		freezer: false,
		veg: true,
		by: 'Cristi',
		blurb: 'Silky blended zucchini soup with a little potato for body and fresh mint.',
		ing: [
			i(1, 'cup', 'hot vegetable broth', 'pantry', 'plus a little more if needed'),
			i(500, 'g', 'zucchini', 'produce', 'washed well, cut into slices or small cubes'),
			i(0.5, '', 'yellow onion', 'produce', 'medium, finely chopped'),
			i(3, '', 'chive stalk', 'produce', 'finely chopped'),
			i(2, 'tbsp', 'olive oil', 'oil', 'or 2 level tbsp unsalted butter'),
			i(
				1,
				'',
				'potato',
				'produce',
				'small, thinly sliced, for body; can be replaced with a chayote cut into small pieces'
			),
			SALT,
			PEPPER,
			i(12, '', 'fresh mint leaf', 'produce')
		],
		steps: [
			'In a nonstick pot, heat the olive oil (or butter) over medium-low heat.',
			'Add the chopped onion and chives. Stir, making sure they do not burn.',
			'When the onion turns translucent, add the potato (or chayote). Mix well and cook for about 5 minutes, making sure they do not burn. If needed, add a little hot vegetable broth.',
			'Add the zucchini and mix everything very well. Cook for a few minutes so the flavors come together, then add the cup of broth, salt and pepper to taste. Be careful with the salt: you can always add more in the blender. If the mixture dries out, add a little more hot broth.',
			'Add the mint when the mixture is almost ready.',
			'Blend until smooth. If the cream is too thick, add a little broth until it reaches the consistency you like.'
		],
		notes: []
	},
	{
		id: 'crema-de-espinacas',
		mins: { active: 25, total: 40 },
		title: 'Spinach Cream Soup',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		meal: ['everyday'],
		servings: 2,
		equip: ['Stovetop', 'Blender'],
		freezer: false,
		veg: true,
		by: 'Cristi',
		blurb: 'Blended spinach soup; sweet potato gives it body and softens the spinach bitterness.',
		ing: [
			i(1, 'cup', 'hot vegetable broth', 'pantry', 'plus a little more if needed'),
			i(1, '', 'bag spinach leaves', 'produce'),
			i(0.5, '', 'white onion', 'produce', 'medium, finely chopped'),
			i(3, '', 'chive stalk', 'produce', 'finely chopped'),
			i(2, 'tbsp', 'olive oil', 'oil', 'or 2 level tbsp unsalted butter'),
			i(
				1,
				'',
				'sweet potato',
				'produce',
				'small, thinly sliced, for body and to take the bitterness out of the spinach'
			),
			SALT,
			PEPPER,
			i(1, 'tbsp', 'grated parmigiano reggiano', 'dairy', 'optional')
		],
		steps: [
			'In a nonstick pot, heat the olive oil (or butter) over medium-low heat.',
			'Add the chopped onion and chives. Stir, making sure they do not burn (medium heat).',
			'When the onion turns translucent, add the thinly sliced sweet potato. Mix well and cook for about 5 minutes, making sure they do not burn. If needed, add a little hot vegetable broth.',
			'Add the spinach leaves and mix everything very well. Cook for a few minutes so the flavors come together, then add the cup of broth, salt and pepper to taste. Be careful with the salt: you can always add more in the blender. If the mixture dries out, add a little more hot broth.',
			'Blend until smooth. If the cream is too thick, add a little broth until it reaches the consistency you like.',
			'While blending, you can add 1 tablespoon of grated Parmigiano Reggiano and blend a few more minutes, until the cheese is fully mixed in.'
		],
		notes: []
	},
	{
		id: 'sopa-de-lentejas',
		mins: { active: 30, total: 75 },
		title: 'Lentil Soup',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		plate: true,
		meal: ['everyday'],
		servings: 8,
		equip: ['Stovetop'],
		freezer: true,
		veg: true,
		by: 'Cristi',
		blurb: 'Soupy lentils simmered with carrot, celery and onion, freezer friendly.',
		ing: [
			i(454, 'g', 'lentil', 'dry', 'one 1 lb package'),
			i(3, '', 'carrot', 'produce', 'large, peeled and chopped'),
			i(
				4,
				'',
				'celery stalk',
				'produce',
				'leaves removed, chopped, strings pulled off before using'
			),
			i(1, '', 'white onion', 'produce', 'medium-large, chopped'),
			i(3, 'clove', 'garlic', 'produce', 'peeled, center removed, chopped'),
			i(1, '', 'bay leaf', 'spice'),
			i(4, 'tbsp', 'olive oil', 'oil'),
			i(1, 'tsp', 'baking soda', 'pantry', 'small'),
			i(2, 'tbsp', 'parsley leaves', 'produce', 'washed and finely chopped'),
			SALT,
			PEPPER
		],
		steps: [
			'On a white plate, sort through the lentils little by little to remove any sticks, pebbles or other bits. Set the sorted lentils aside.',
			'In a medium-large pot, heat water and keep it hot. You will use it once the lentils have absorbed their liquid.',
			'In a nonstick pot, heat the oil over medium-low heat. When hot, add the finely chopped onion and garlic. Cook, stirring with a wooden spoon and making sure nothing burns.',
			'When the onion and garlic are translucent, add the carrots and celery and stir well to combine with the onion. Cook everything for about 10 minutes.',
			'While the vegetables cook, wash the lentils very well to release any dirt. Drain them and add them to the vegetable sofrito. Stir to combine.',
			'Cover the lentils with warm water, two fingers above the level of the lentils, and stir well. Keep the heat rather low so the lentils soften little by little without losing their skins. Add the bay leaf and cover the pot.',
			'As the lentils absorb the water, add hot water with a ladle, always keeping the liquid above the lentils, and stir a little.',
			'After about 15 minutes, remove the bay leaf and add 1 small teaspoon of baking soda. It will foam. This is normal. Stir well and let it keep cooking.',
			'When the foam disappears, add the finely chopped parsley, salt and pepper and finish cooking. Taste the lentils as they cook to see if they are soft and ready. They should not end up dry: it should be an "asopado" (soupy).',
			'This amount makes enough to freeze. Freeze in small containers sized to the number of people who will eat them, since food should not be frozen, thawed and frozen again.'
		],
		notes: []
	},
	{
		id: 'risotto-funghi',
		mins: { active: 40, total: 45 },
		title: 'Mushroom Risotto',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		fills: ['Carb', 'Side'],
		meal: ['everyday'],
		servings: 2,
		equip: ['Stovetop'],
		freezer: false,
		veg: true,
		by: 'Cristi',
		blurb:
			'Creamy arborio risotto with browned mushrooms, finished with butter, parmesan and parsley.',
		ing: [
			i(160, 'g', 'arborio rice', 'dry'),
			i(
				null,
				'',
				'hot vegetable broth',
				'pantry',
				'store-bought from a carton is fine if not homemade'
			),
			i(2, 'clove', 'garlic', 'produce', 'crushed'),
			i(1, 'tbsp', 'olive oil', 'oil'),
			SALT,
			PEPPER,
			i(200, 'g', 'mushroom', 'produce'),
			i(0.5, '', 'yellow onion', 'produce', 'small or medium, not sweet, very finely chopped'),
			i(15, 'g', 'unsalted butter', 'dairy', 'for cooking the onion'),
			i(25, 'g', 'parmesan', 'dairy', 'approx., for the end'),
			i(1, 'tbsp', 'parsley', 'produce', 'finely chopped, for the end'),
			i(10, 'g', 'unsalted butter', 'dairy', 'for the end')
		],
		steps: [
			'Have the hot vegetable broth ready. The rice takes about 20 minutes to cook.',
			'Clean the mushrooms well. Important: do NOT submerge the mushrooms in water. Clean them preferably with a damp clean cloth, or pass them quickly under running water.',
			'Cut the mushrooms to the size you like. In a pot, heat the olive oil and sauté the crushed garlic, being careful not to burn it. As soon as it is golden, take it out and add the mushrooms. Cook the mushrooms over high heat for a few minutes, until they take on a little color. Add salt and pepper to taste. When ready, set aside.',
			'Cut the onion very finely. In a pot, melt the 15 g of butter, add the onion and cook over LOW heat for about 10 minutes, making sure it does not burn. If it looks very dry, add a splash of hot vegetable broth.',
			'When the onion is ready, add the rice over MEDIUM heat. Mix everything very well and keep stirring in a circular motion so it does not stick.',
			'When the rice looks a little translucent, add the hot vegetable broth little by little with a ladle. Stir often in a circular motion so the rice releases some of its starch. Add the mushrooms.',
			'As the rice absorbs the broth, keep adding more LITTLE BY LITTLE as needed, until the rice is ready.',
			'With the heat OFF, add the 10 g of butter and the parmesan. Mix very well so everything comes together, and finally add the parsley. Mix a little. Serve.'
		],
		notes: []
	},
	{
		id: 'salsa-de-tomate',
		mins: { active: 20, total: 60 },
		title: 'Pasta with Tomato Sauce',
		section: 'Carbs',
		kind: 'Carb',
		meal: ['everyday'],
		servings: 4,
		equip: ['Stovetop', 'Electric chopper'],
		freezer: true,
		veg: true,
		by: 'Cristi',
		blurb:
			'Simple tomato sauce with carrot to cut the acidity and fresh basil, tossed through pasta.',
		ing: [
			i(1, '', 'jar tomato purée', 'pantry', 'Pomi brand'),
			i(1, '', 'carrot', 'produce', 'medium, peeled and cut into several pieces'),
			i(0.5, '', 'onion', 'produce', 'medium, chopped very fine (use the electric chopper)'),
			i(2, 'tbsp', 'extra virgin olive oil', 'oil'),
			i(6, '', 'fresh basil leaf', 'produce'),
			i(12, 'oz', 'pasta', 'dry', 'spaghetti, penne or your favorite shape'),
			SALT,
			PEPPER
		],
		steps: [
			'In a pot, heat the oil and sauté the onion over low heat until it looks translucent, being very careful not to burn it.',
			'Add the tomato purée and stir to combine the onion with the tomato. Add the carrot; it takes the acidity out of the tomato. Cook over medium-low heat for 15 minutes with the pot covered.',
			'After 15 minutes, add the fresh basil and salt and pepper to taste (careful with the salt: add a little, and add more at the end if needed). Keep cooking for 20 to 25 more minutes with the pot covered, stirring from time to time.',
			'Meanwhile, cook the pasta in well-salted water until al dente and drain, saving a splash of the pasta water.',
			'Taste the sauce and add more salt and pepper if needed. Toss the pasta through the sauce, loosening it with a little pasta water if needed, and serve right away.'
		],
		notes: [
			'One jar of tomato purée makes several portions. If you want leftovers, freeze the sauce on its own (not the pasta) in small containers so it is never frozen, thawed and frozen again.'
		]
	},
	{
		id: 'buttermilk-biscuits',
		mins: { active: 20, total: 38 },
		title: 'Buttermilk Biscuits',
		section: 'Breakfast',
		kind: 'Breakfast',
		meal: ['breakfast'],
		servings: 8,
		equip: ['Oven', 'Sheet pan', 'Biscuit cutter', 'Rolling pin'],
		freezer: true,
		veg: true,
		by: 'Santi',
		story:
			'"The Joy of Cooking" has a lot of good baking recipes, but most of them need more salt, sugar, or spices. This is a modified version of one of those recipes.',
		blurb: 'Flaky buttermilk biscuits with visible streaks of butter.',
		photos: [{ src: '/recipe-photos/buttermilk-biscuits-1.jpg', kind: 'dish', by: 'Santi' }],
		ing: [
			i(1.75, 'cup', 'all-purpose flour', 'dry'),
			i(1.5, 'tsp', 'salt', 'spice'),
			i(1, 'tsp', 'sugar', 'dry'),
			i(2, 'tsp', 'double-acting baking powder', 'spice'),
			i(0.5, 'tsp', 'baking soda', 'spice'),
			i(5, 'tbsp', 'unsalted butter', 'dairy'),
			i(0.75, 'cup', 'buttermilk', 'dairy'),
			i(null, '', 'milk', 'dairy', 'for brushing')
		],
		steps: [
			'Preheat the oven to 450 degrees Fahrenheit.',
			'Dissolve the salt and sugar into the buttermilk and set to one side for now.',
			'In a large bowl, mix together the flour, baking soda, and baking powder.',
			'Cut the butter into small cubes and add to the flour mixture. Stir until the cubes are covered in flour.',
			'Slowly add in the buttermilk while mixing with a spatula. The dough should just loosely come together.',
			'Dust a clean countertop with flour, lay your dough onto it, and roll out your dough with a floured rolling pin. Fold the dough onto itself in 3 parts, as if folding a pamphlet. Repeat 2-3 more times. There should still be some streaks of butter visible. Dust your dough with flour as needed to prevent it from sticking to the countertop or your rolling pin.',
			"Roll out your dough until it's ½ inch thick. Using a biscuit cutter, cut out your biscuits and place onto a sheet pan lined with baking paper. Re-roll any leftover dough to make more biscuits. At this point, the biscuits can be gently placed in the freezer for later consumption.",
			'If using frozen biscuits, allow to thaw for 30 minutes first. Otherwise, brush the tops of your biscuits with milk.',
			'Bake for 12-15 minutes, or until the tops of your biscuits are nicely browned.'
		],
		notes: []
	},
	{
		id: 'chicken-and-rice-casserole',
		mins: { active: 15, total: 195 },
		title: 'Chicken and Rice Casserole',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		meal: ['everyday'],
		servings: 6,
		equip: ['Oven'],
		freezer: false,
		veg: false,
		by: 'Liesl',
		blurb: 'Rice, three creamy soups and bone-in chicken baked low and slow in one pan.',
		ing: [
			i(1, 'can (10.5 oz)', 'cream of mushroom soup', 'pantry'),
			i(1, 'can (10.5 oz)', 'cream of celery soup', 'pantry'),
			i(1, 'can (10.5 oz)', 'cream of chicken soup', 'pantry'),
			i(8, 'tbsp', 'butter', 'dairy', '1 stick'),
			i(1.5, 'cup', 'rice', 'dry', 'no Minute Rice'),
			i(1, '', 'whole chicken, cut up, or 6-8 chicken thighs', 'meat', 'bone-in chicken is best'),
			SALT,
			PEPPER
		],
		steps: [
			'Dump all three cans of soup in a 9x13 baking dish. Add about an inch of water to each soup can to rinse it out and dump it in the pan also.',
			'Add the rice and mix it all together real well.',
			'Lay the chicken on top of the rice mixture.',
			'Melt the stick of butter and pour it over the entire pan.',
			'Add salt and pepper.',
			'Bake at 275°F for 3 hours.'
		],
		notes: []
	},
	{
		id: 'grundy-green-beans',
		mins: { active: 3, total: 20 },
		title: 'Grundy Green Beans',
		section: 'Veggies',
		kind: 'Side',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Stovetop'],
		freezer: false,
		veg: true,
		by: 'Bobby Slone',
		story:
			'Found it on the internet. Mommy always told me to boil them down but I did not understand what she meant until I watched the video',
		blurb: 'Canned green beans boiled down in their own liquid until they pop.',
		ing: [
			i(4, 'can (14.5 oz)', 'canned green bean', 'pantry', 'with their liquid, do not drain'),
			i(1, 'tsp', 'olive oil', 'oil'),
			i(1, 'tsp', 'sugar', 'dry')
		],
		steps: [
			'Pour the canned green beans and their liquid into a large pot. Do not drain.',
			'Add olive oil and sugar.',
			'Cook on high the entire time, stirring occasionally until the end, when you need to stir constantly.',
			'Listen for the beans to boil dry while stirring constantly. They will start to pop like Rice Krispies. Then they are done.'
		],
		notes: []
	},
	{
		id: 'buttermilk-pancakes',
		mins: { active: 25, total: 35 },
		title: 'Buttermilk Pancakes',
		section: 'Breakfast',
		kind: 'Breakfast',
		meal: ['breakfast'],
		servings: 4,
		equip: ['Stovetop', 'Skillet'],
		freezer: false,
		veg: true,
		by: 'Santi',
		story:
			'Recipe from the original 1931 version of "The Joy of Cooking" by Irma S. Rombauer. Serves 4, about 4 pancakes each.',
		blurb: 'Fluffy buttermilk pancakes with folded-in whipped egg whites.',
		ing: [
			i(1.5, 'cup', 'all purpose flour', 'dry'),
			i(3, 'tbsp', 'white sugar', 'dry'),
			i(1, 'tsp', 'baking soda', 'spice'),
			i(0.5, 'tsp', 'baking powder', 'spice'),
			i(1, 'tsp', 'salt', 'spice'),
			i(1.5, 'cup', 'full fat, cultured buttermilk', 'dairy'),
			i(2, '', 'egg', 'dairy', 'yolks and whites separated'),
			i(1, 'tsp', 'vanilla', 'spice'),
			i(3, 'tbsp', 'melted butter', 'dairy'),
			i(null, '', 'neutral oil', 'oil', 'for the skillet'),
			i(null, '', 'blueberries or chocolate chips', 'other', 'optional')
		],
		steps: [
			'Combine all-purpose flour, baking soda, and baking powder in one bowl and sugar, salt, egg yolks, vanilla extract, buttermilk, and melted butter in another. Slowly mix in the melted butter last to avoid cooking the eggs.',
			'Pour 1/2-3/4 of the wet mixture into the dry mixture and mix until no lumps remain, then pour the rest of the wet mixture in, mix, and allow to rest for 10 minutes.',
			'Mix in your optional blueberries or chocolate chips.',
			'In a separate bowl, whisk your egg whites until they come to stiff peaks (easier with an electric whisk or stand mixer but can be done by hand).',
			"Add your egg whites to your pancake batter and fold (NOT MIX OR WHISK) the egg whites into the batter with a rubber spatula. This way, more of the egg white bubbles are left intact and you'll be left with fluffier pancakes.",
			'Ladle your pancake batter onto a preheated and lightly oiled skillet on low to medium-low heat. Cook until the top of your pancakes turn from glossy to matte and the bottoms are golden brown, raising or lowering the temperature as needed, then flip your pancakes until the other side is cooked. Apply oil as needed.'
		],
		notes: []
	},
	{
		id: 'soup-that-kills-gabe',
		mins: { active: 20, total: 70 },
		title: 'Soup That Kills Gabe (Cream of Pumpkin and Garlic Soup)',
		section: 'Carbs',
		kind: 'Carb',
		weekly: true,
		meal: ['everyday'],
		servings: 6,
		equip: ['Oven', 'Blender', 'Stovetop'],
		freezer: false,
		veg: true,
		by: 'Santi',
		story: 'A soup that came to me in a dream. It has enough garlic to kill Gabe.',
		blurb: 'Roasted pumpkin, carrot and a whole head of garlic, blended into a creamy herb soup.',
		ing: [
			i(1, '', 'whole head of garlic', 'produce'),
			i(1, '', 'sweet pumpkin', 'produce', 'a variety such as Zucca Delica'),
			i(2, '', 'medium carrot', 'produce'),
			i(2, '', 'fennel stalk', 'produce'),
			i(1, '', 'branch of mint', 'produce', '1-2 branches'),
			i(4, '', 'sage leaf', 'produce'),
			i(2, '', 'sprig of thyme', 'produce'),
			SALT,
			PEPPER,
			i(0.5, 'tsp', 'nutmeg', 'spice'),
			i(0.125, 'tsp', 'cinnamon', 'spice'),
			i(null, '', 'olive oil', 'oil'),
			i(3, 'cup', 'broth', 'pantry', '3-4 cups'),
			i(70, 'g', 'grated parmesan or pecorino cheese', 'dairy')
		],
		steps: [
			'Preheat oven to 450°F.',
			'Peel the outer papery skin off the garlic, but leave the garlic whole. Chop the tops off the garlic, cover in olive oil, and wrap in aluminum foil. Bake for 45 minutes.',
			'Chop the hard outer skin off your pumpkin and remove pumpkin guts. Peel your carrots. Chop the fronds off your fennel. Chop your vegetables into very large but more manageable pieces, cover them in olive oil, and place in a pyrex dish or an oven tray lined with parchment paper. Bake for 45 minutes, or until a fork can pierce your carrots and pumpkin with no resistance.',
			'Allow your garlic and vegetables to cool down. Squeeze your garlic out of its skin and place it and your vegetables into a blender with your broth. Pour any spare oil from your garlic and vegetables into the blender. Blend until completely smooth.',
			"Pour your cream into a large pot and cook on medium-low heat until you've reached a simmer. Add cheese, nutmeg, and cinnamon. Cook only until the cream reaches a thickness you're happy with.",
			'Add sage, mint, and thyme. Continue to simmer and stir for 3 minutes, then kill the heat. Remove your now-used herbs. Salt and pepper to taste.'
		],
		notes: [
			'The head of garlic can potentially be replaced with 2-3 shallots. This might make the soup not kill Gabe.',
			"Pre-grated parmesan will not melt into your cream because it's covered in starch and will leave your soup lumpy.",
			"If you're using dried instead of fresh herbs, add them in when your soup starts to simmer instead of at the end of your cooking time."
		]
	},
	{
		id: 'weeknight-red-borscht',
		mins: { active: 20, total: 30 },
		title: 'Weeknight Red Borscht',
		section: 'Easy Weekly Meals',
		kind: 'Main',
		weekly: true,
		meal: ['everyday'],
		servings: 4,
		equip: ['Stovetop'],
		freezer: true,
		veg: true,
		by: 'Ragav',
		story:
			"I adore Polish food. It is cooked from the heart, the epitome of comfort. The cooking can be refreshingly simple, but the symphony of sour and savory flavors reach the heights of complexity. My hometown had deep Polish roots, so along with pączki, pierogi, and the subtle notes of a well-made borscht will always hold a special place in my heart. The color of this simple borscht is stunning, and if you pair it with a few sautéed frozen pierogi, you'll have a warm, hearty dinner. Since I'm Indian, I add chili powder to give it some spice.",
		blurb: 'Bright red beet and cabbage soup with a little heat, topped with a dollop of yogurt.',
		ing: [
			i(0.25, '', 'celery stalk', 'produce', 'diced'),
			i(2, '', 'carrot', 'produce', 'full size, diced'),
			i(2, '', 'red beet', 'produce', 'peeled and grated'),
			i(2, 'tbsp', 'tomato paste', 'pantry'),
			i(1, 'cup', 'red cabbage', 'produce'),
			i(1, 'can (14.5 oz)', 'broth', 'pantry', 'any kind; bone broth if you want some protein'),
			i(3, 'tsp', 'Kashmiri chili powder', 'spice', 'optional'),
			i(1.5, 'tsp', 'whole allspice', 'spice', 'optional'),
			i(0.5, '', 'white onion', 'produce', 'diced'),
			i(4, 'tbsp', 'Greek yogurt or sour cream', 'dairy', 'for serving'),
			i(2, 'tbsp', 'olive oil', 'oil'),
			i(0.5, 'cup', 'sauerkraut', 'pantry', 'optional'),
			i(2, '', 'bay leaf', 'spice', 'optional')
		],
		steps: [
			"Dice the onion, carrot, and celery. Peel the beets and grate them on a box grater's larger side.",
			'Heat a saucepan and add the olive oil and allspice. When the spice has bloomed, add the tomato paste and fry until the oil separates. Add the onion, carrots, and celery and sauté until the onions and celery are translucent. Add the chili powder and grated beet and cook on medium heat until the ingredients have fully come together.',
			'While the beet mixture cooks, add the broth to a large pot with the bay leaves and bring to a soft boil.',
			'Add the cabbage and sauerkraut to the broth and let boil for 2 minutes.',
			'Add the beet mixture and simmer for 10 minutes.',
			'Serve with a heaping dollop of Greek yogurt or sour cream in the middle.'
		],
		notes: []
	}
];

export const MEALS = {
	everyday: 'Everyday',
	breakfast: 'Breakfast',
	dessert: 'Dessert',
	special: 'Special occasion'
};
