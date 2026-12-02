export type RecipeNutrition = {
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
};

export type Recipe = {
  id: string;
  title: string;
  description: string;
  cuisine: string;
  minutes: number;
  prepMinutes: number;
  cookMinutes: number;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  imageUrl: string;
  tags: string[];
  ingredients: string[];
  instructions: string[];
  nutrition: RecipeNutrition;
};

export const recipes: Recipe[] = [
  {
    id: "creamy-tuscan-garlic-chicken",
    title: "Creamy Tuscan Garlic Chicken",
    description:
      "Tender chicken cutlets bathed in a rich garlic, sun-dried tomato, and spinach cream sauce.",
    cuisine: "Italian",
    minutes: 30,
    prepMinutes: 10,
    cookMinutes: 20,
    servings: 4,
    difficulty: "Easy",
    imageUrl:
      "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80",
    tags: ["Dinner", "High-Protein", "Keto-friendly"],
    ingredients: [
      "4 boneless, skinless chicken breasts",
      "2 tbsp olive oil",
      "4 cloves garlic, minced",
      "1 cup heavy cream",
      "1/2 cup chicken broth",
      "1/2 cup sun-dried tomatoes, chopped",
      "2 cups fresh baby spinach",
      "1/2 cup freshly grated Parmesan cheese",
      "1 tsp Italian seasoning",
      "Salt and freshly cracked black pepper to taste",
    ],
    instructions: [
      "Season chicken breasts on both sides with salt, pepper, and Italian seasoning.",
      "Heat olive oil in a large skillet over medium-high heat. Sear chicken for 5–6 minutes per side until golden and cooked through, then transfer to a plate.",
      "In the same skillet, sauté minced garlic for 1 minute until fragrant.",
      "Pour in chicken broth and heavy cream, scraping up any browned bits from the bottom of the pan.",
      "Stir in sun-dried tomatoes and Parmesan cheese; simmer for 3–4 minutes until the sauce thickens.",
      "Add baby spinach and stir until wilted, then return chicken to the skillet and spoon sauce over top before serving.",
    ],
    nutrition: {
      calories: 480,
      protein: "42g",
      carbs: "7g",
      fat: "31g",
    },
  },
  {
    id: "spicy-thai-basil-beef",
    title: "Spicy Thai Basil Beef (Pad Krapow)",
    description:
      "Savory minced beef wok-fried with fragrant holy basil, garlic, and fiery bird's eye chilies.",
    cuisine: "Thai",
    minutes: 20,
    prepMinutes: 10,
    cookMinutes: 10,
    servings: 2,
    difficulty: "Medium",
    imageUrl:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
    tags: ["Quick & Easy", "Spicy", "Stir-Fry"],
    ingredients: [
      "400g lean ground beef",
      "4 cloves garlic, finely chopped",
      "3 Thai bird's eye chilies, sliced",
      "2 tbsp oyster sauce",
      "1 tbsp soy sauce",
      "1 tsp dark soy sauce",
      "1 tsp palm sugar or brown sugar",
      "1 cup fresh Thai holy basil leaves",
      "2 tbsp neutral cooking oil",
      "Steamed jasmine rice and fried eggs, for serving",
    ],
    instructions: [
      "Whisk together oyster sauce, soy sauce, dark soy sauce, and sugar in a small bowl.",
      "Heat oil in a wok or large skillet over high heat. Add garlic and chilies and stir-fry for 30 seconds until aromatic.",
      "Add ground beef, breaking it up with a spatula, and cook for 4–5 minutes until browned.",
      "Pour in the sauce mixture and toss well to coat the beef.",
      "Remove from heat and fold in the fresh holy basil leaves until just wilted.",
      "Serve immediately over steamed jasmine rice topped with a crispy fried egg.",
    ],
    nutrition: {
      calories: 520,
      protein: "36g",
      carbs: "34g",
      fat: "26g",
    },
  },
  {
    id: "classic-shakshuka-feta",
    title: "Classic Shakshuka with Feta",
    description:
      "Gently poached eggs in a spiced simmering tomato, bell pepper, and cumin sauce topped with crumbled feta.",
    cuisine: "Middle Eastern",
    minutes: 25,
    prepMinutes: 10,
    cookMinutes: 15,
    servings: 4,
    difficulty: "Easy",
    imageUrl:
      "https://images.unsplash.com/photo-1590412200988-a436970781fa?auto=format&fit=crop&w=800&q=80",
    tags: ["Breakfast", "Vegetarian", "One-Pan"],
    ingredients: [
      "2 tbsp extra-virgin olive oil",
      "1 medium yellow onion, diced",
      "1 red bell pepper, diced",
      "4 cloves garlic, minced",
      "1 tsp ground cumin",
      "1 tsp smoked paprika",
      "1 can (28 oz) crushed tomatoes",
      "4 large eggs",
      "1/3 cup crumbled feta cheese",
      "Fresh parsley and crusty bread, for serving",
    ],
    instructions: [
      "Heat olive oil in a deep skillet over medium heat. Sauté onion and bell pepper for 6–7 minutes until softened.",
      "Add garlic, cumin, and smoked paprika; cook for 1 minute until fragrant.",
      "Pour in crushed tomatoes, season with salt and pepper, and simmer for 8–10 minutes until thickened.",
      "Use a spoon to make 4 shallow wells in the sauce and crack an egg into each well.",
      "Cover the skillet and cook on low heat for 5–6 minutes until egg whites are set and yolks remain runny.",
      "Sprinkle with crumbled feta and fresh parsley, then serve warm with crusty bread.",
    ],
    nutrition: {
      calories: 310,
      protein: "15g",
      carbs: "19g",
      fat: "19g",
    },
  },
  {
    id: "matcha-chia-pudding-bowl",
    title: "Matcha Coconut Chia Pudding",
    description:
      "Overnight chia seeds infused with ceremonial grade matcha, rich coconut milk, and fresh berries.",
    cuisine: "Japanese Fusion",
    minutes: 10,
    prepMinutes: 10,
    cookMinutes: 0,
    servings: 2,
    difficulty: "Easy",
    imageUrl:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
    tags: ["Breakfast", "Vegan", "Gluten-Free"],
    ingredients: [
      "1/4 cup chia seeds",
      "1 cup unsweetened coconut milk",
      "1.5 tsp ceremonial grade matcha powder",
      "1.5 tbsp pure maple syrup",
      "1/2 tsp vanilla extract",
      "1/2 cup fresh blueberries and sliced strawberries",
      "2 tbsp toasted coconut flakes",
    ],
    instructions: [
      "Sift matcha powder into a bowl to remove any lumps, then whisk with 2 tablespoons of warm water until smooth.",
      "Stir in coconut milk, maple syrup, and vanilla extract until well combined.",
      "Whisk in the chia seeds, let rest for 5 minutes, and whisk again to prevent clumping.",
      "Cover and refrigerate for at least 4 hours or overnight until thick and pudding-like.",
      "Divide into bowls and top with fresh berries and toasted coconut flakes before serving.",
    ],
    nutrition: {
      calories: 290,
      protein: "7g",
      carbs: "24g",
      fat: "19g",
    },
  },
  {
    id: "smoked-salmon-avocado-tartine",
    title: "Smoked Salmon & Avocado Tartine",
    description:
      "Crispy artisan sourdough toast topped with smashed avocado, smoked Atlantic salmon, and capers.",
    cuisine: "French Contemporary",
    minutes: 15,
    prepMinutes: 10,
    cookMinutes: 5,
    servings: 2,
    difficulty: "Easy",
    imageUrl:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80",
    tags: ["Brunch", "Omega-3", "Quick & Easy"],
    ingredients: [
      "2 thick slices artisan sourdough bread",
      "1 ripe avocado",
      "4 oz smoked Atlantic salmon",
      "1 tbsp fresh lemon juice",
      "1 tbsp capers, drained",
      "2 tbsp thinly sliced red onion",
      "Fresh dill fronds",
      "Flaky sea salt and cracked black pepper",
    ],
    instructions: [
      "Toast the sourdough slices until golden brown and crisp.",
      "Mash the avocado in a bowl with lemon juice, flaky sea salt, and black pepper.",
      "Spread the smashed avocado generously over each slice of warm toast.",
      "Drape the smoked salmon ribbons over the avocado.",
      "Garnish with capers, red onion slices, and fresh dill fronds, then serve immediately.",
    ],
    nutrition: {
      calories: 380,
      protein: "21g",
      carbs: "31g",
      fat: "19g",
    },
  },
  {
    id: "authentic-mexican-street-tacos",
    title: "Charred Carne Asada Street Tacos",
    description:
      "Marinated flank steak grilled over high flame, served on warm corn tortillas with cilantro and lime.",
    cuisine: "Mexican",
    minutes: 35,
    prepMinutes: 20,
    cookMinutes: 15,
    servings: 4,
    difficulty: "Medium",
    imageUrl:
      "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80",
    tags: ["Dinner", "Street Food", "Favorites"],
    ingredients: [
      "1.5 lbs flank steak",
      "3 tbsp fresh lime juice",
      "2 tbsp olive oil",
      "3 cloves garlic, minced",
      "1 tsp ground cumin",
      "1 tsp chili powder",
      "12 small corn tortillas",
      "1/2 cup diced white onion",
      "1/2 cup chopped fresh cilantro",
      "Lime wedges and salsa verde, for serving",
    ],
    instructions: [
      "Whisk lime juice, olive oil, garlic, cumin, chili powder, salt, and pepper in a bowl. Coat flank steak and marinate for 15–20 minutes.",
      "Preheat a grill or cast-iron skillet over high heat. Sear steak for 4–5 minutes per side for medium-rare.",
      "Transfer steak to a cutting board and let rest for 5 minutes before slicing thinly against the grain.",
      "Warm corn tortillas on the hot skillet for 20–30 seconds per side.",
      "Assemble tacos with sliced carne asada, diced white onion, cilantro, and a squeeze of fresh lime.",
    ],
    nutrition: {
      calories: 440,
      protein: "38g",
      carbs: "28g",
      fat: "19g",
    },
  },
];

export function getRecipeById(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}

export function getAllCuisines(): string[] {
  return Array.from(new Set(recipes.map((recipe) => recipe.cuisine)));
}
