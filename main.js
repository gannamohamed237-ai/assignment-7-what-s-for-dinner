var meals = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "Classic Italian pasta made with eggs, cheese and crispy pancetta",
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=800&auto=format&fit=crop",
    category: "Italian",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    rating: { average: 4.8, count: 234 },
    ingredients: [
      "400g spaghetti",
      "200g pancetta, diced",
      "4 large eggs",
      "100g pecorino cheese, grated",
      "50g parmesan, grated",
      "Black pepper",
      "Salt for the pasta water"
    ],
    instructions: [
      "Boil a big pot of salted water and cook the spaghetti until al dente.",
      "Fry the pancetta in a pan on medium heat until it gets crispy.",
      "Whisk the eggs with both cheeses and a lot of black pepper.",
      "Keep a cup of the pasta water, then drain the pasta and add it to the pancetta pan.",
      "Take the pan off the heat and pour in the egg mix while tossing fast, add pasta water if it's too thick.",
      "Serve right away with more cheese on top."
    ],
    nutrition: { calories: "520 kcal", protein: "28g", carbs: "62g", fat: "18g", fiber: "3g", sodium: "680mg" },
    tips: [
      "Take the eggs out of the fridge early so the sauce mixes smoothly",
      "Move fast when adding the eggs or they will scramble",
      "The pasta water is the secret to a creamy sauce",
      "No cream! Real carbonara is only eggs and cheese"
    ]
  },
  {
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon in a sweet and salty honey garlic glaze",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
    category: "Seafood",
    difficulty: "Easy",
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    rating: { average: 4.9, count: 187 },
    ingredients: [
      "2 salmon fillets",
      "3 tbsp honey",
      "2 tbsp soy sauce",
      "4 garlic cloves, minced",
      "1 tbsp olive oil",
      "1 tsp grated ginger",
      "Sesame seeds and green onion"
    ],
    instructions: [
      "Dry the salmon with a paper towel and season it with salt and pepper.",
      "Mix the honey, soy sauce, garlic and ginger in a small bowl.",
      "Heat the olive oil in a pan on medium-high heat.",
      "Cook the salmon for 4-5 minutes until golden, then flip it.",
      "Pour the sauce over the salmon and cook for another 4 minutes.",
      "Top with sesame seeds and green onion and serve with rice."
    ],
    nutrition: { calories: "380 kcal", protein: "35g", carbs: "28g", fat: "14g", fiber: "0g", sodium: "720mg" },
    tips: [
      "Don't overcook it, the middle should still be a little pink",
      "Let the sauce bubble a bit so it gets thick and sticky",
      "Goes great with steamed broccoli"
    ]
  },
  {
    name: "Thai Green Curry",
    description: "Spicy coconut curry with chicken and fresh vegetables",
    image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=800&auto=format&fit=crop",
    category: "Asian",
    difficulty: "Medium",
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    rating: { average: 4.7, count: 156 },
    ingredients: [
      "500g chicken breast, sliced",
      "400ml coconut milk",
      "3 tbsp green curry paste",
      "1 red bell pepper",
      "1 zucchini",
      "1 tbsp fish sauce",
      "1 tsp sugar",
      "Fresh basil leaves"
    ],
    instructions: [
      "Fry the curry paste in a little coconut milk for 2 minutes until it smells good.",
      "Add the chicken and cook until it's not pink anymore.",
      "Pour in the rest of the coconut milk and let it simmer.",
      "Add the pepper and zucchini and cook for 10 minutes.",
      "Season with fish sauce and sugar, then add the basil.",
      "Serve with jasmine rice."
    ],
    nutrition: { calories: "450 kcal", protein: "32g", carbs: "14g", fat: "30g", fiber: "3g", sodium: "890mg" },
    tips: [
      "Use full-fat coconut milk, the light one makes it watery",
      "Add the basil at the very end so it stays fresh",
      "Control the spice by adding the curry paste little by little"
    ]
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade beef burger with cheese and all the toppings",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    category: "American",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    rating: { average: 4.6, count: 312 },
    ingredients: [
      "600g ground beef",
      "4 burger buns",
      "4 cheddar slices",
      "Lettuce and tomato",
      "1 onion, sliced",
      "Pickles",
      "Ketchup, mustard and mayo",
      "Salt and pepper"
    ],
    instructions: [
      "Split the beef into 4 balls and press them into patties a bit wider than the buns.",
      "Make a small dent in the middle of each patty so it stays flat.",
      "Season both sides with salt and pepper.",
      "Cook on a hot pan for 4 minutes per side.",
      "Put the cheese on top in the last minute and cover the pan.",
      "Toast the buns and build your burger."
    ],
    nutrition: { calories: "650 kcal", protein: "38g", carbs: "35g", fat: "38g", fiber: "2g", sodium: "980mg" },
    tips: [
      "Don't press the burger with the spatula, you lose the juice",
      "80/20 beef gives the best taste",
      "Toasting the buns stops them from getting soggy"
    ]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Grilled chicken pieces in a creamy spiced tomato sauce",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
    category: "Indian",
    difficulty: "Medium",
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    rating: { average: 4.8, count: 276 },
    ingredients: [
      "700g chicken thighs, cubed",
      "1 cup yogurt",
      "2 tbsp tikka masala spice",
      "1 onion, chopped",
      "3 garlic cloves",
      "400g crushed tomatoes",
      "1/2 cup cream",
      "Fresh coriander"
    ],
    instructions: [
      "Mix the chicken with the yogurt and half the spices and leave it for at least 20 minutes.",
      "Grill or pan-fry the chicken until it gets some color.",
      "In another pan cook the onion and garlic until soft.",
      "Add the rest of the spices, then the tomatoes, and simmer for 10 minutes.",
      "Stir in the cream and add the chicken.",
      "Simmer 5 more minutes and top with coriander."
    ],
    nutrition: { calories: "540 kcal", protein: "42g", carbs: "18g", fat: "32g", fiber: "4g", sodium: "850mg" },
    tips: [
      "Marinate overnight if you have time, it's way better",
      "Thighs stay juicier than breast",
      "Serve with naan or basmati rice"
    ]
  },
  {
    name: "Margherita Pizza",
    description: "Homemade pizza with tomato sauce, mozzarella and fresh basil",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop",
    category: "Italian",
    difficulty: "Hard",
    prepTime: 90,
    cookTime: 12,
    servings: 2,
    rating: { average: 4.7, count: 198 },
    ingredients: [
      "300g flour",
      "200ml warm water",
      "1 tsp dry yeast",
      "1 tsp salt",
      "200g crushed tomatoes",
      "200g fresh mozzarella",
      "Fresh basil",
      "Olive oil"
    ],
    instructions: [
      "Mix the water and yeast, then add the flour and salt and knead for 10 minutes.",
      "Cover the dough and let it rise for about an hour.",
      "Heat the oven as hot as it goes (around 250°C).",
      "Stretch the dough by hand into a thin circle.",
      "Spread the tomato, add torn mozzarella and a little olive oil.",
      "Bake 10-12 minutes and add the basil when it comes out."
    ],
    nutrition: { calories: "720 kcal", protein: "30g", carbs: "95g", fat: "24g", fiber: "4g", sodium: "1100mg" },
    tips: [
      "Don't use a rolling pin, it pushes the air out of the dough",
      "Dry the mozzarella with a towel so the pizza isn't watery",
      "Heat the tray in the oven before putting the pizza on it"
    ]
  },
  {
    name: "Beef Tacos",
    description: "Seasoned ground beef in crispy shells with fresh toppings",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=800&auto=format&fit=crop",
    category: "Mexican",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    rating: { average: 4.5, count: 221 },
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "2 tbsp taco seasoning",
      "Shredded lettuce",
      "2 tomatoes, diced",
      "Cheddar cheese, grated",
      "Sour cream",
      "1 lime"
    ],
    instructions: [
      "Brown the beef in a pan and drain the extra fat.",
      "Add the seasoning with a splash of water and cook for 5 minutes.",
      "Warm the taco shells in the oven for a few minutes.",
      "Fill the shells with the beef.",
      "Top with lettuce, tomato, cheese and sour cream.",
      "Squeeze some lime on top and eat right away."
    ],
    nutrition: { calories: "480 kcal", protein: "28g", carbs: "30g", fat: "27g", fiber: "4g", sodium: "760mg" },
    tips: [
      "Put the cheese first so it melts on the hot meat",
      "Try soft tortillas if the shells keep breaking",
      "Add avocado for extra flavor"
    ]
  },
  {
    name: "Caesar Salad",
    description: "Crunchy romaine with creamy dressing, croutons and parmesan",
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=800&auto=format&fit=crop",
    category: "Salad",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 5,
    servings: 2,
    rating: { average: 4.4, count: 143 },
    ingredients: [
      "1 romaine lettuce",
      "1 cup bread cubes",
      "50g parmesan",
      "3 tbsp mayo",
      "1 tbsp lemon juice",
      "1 garlic clove, grated",
      "1 tsp mustard",
      "Olive oil"
    ],
    instructions: [
      "Toss the bread cubes in olive oil and toast them in a pan until golden.",
      "Whisk the mayo, lemon, garlic, mustard and some parmesan to make the dressing.",
      "Wash and chop the lettuce and dry it well.",
      "Mix the lettuce with the dressing.",
      "Add the croutons and shave more parmesan on top."
    ],
    nutrition: { calories: "320 kcal", protein: "10g", carbs: "18g", fat: "24g", fiber: "3g", sodium: "540mg" },
    tips: [
      "Dry lettuce = the dressing actually sticks",
      "Add grilled chicken to make it a full meal",
      "Put the croutons last so they stay crunchy"
    ]
  },
  {
    name: "French Onion Soup",
    description: "Slow caramelized onion soup with cheesy toast on top",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop",
    category: "French",
    difficulty: "Medium",
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    rating: { average: 4.6, count: 98 },
    ingredients: [
      "5 large onions, thinly sliced",
      "3 tbsp butter",
      "1 liter beef stock",
      "1 tsp thyme",
      "1 bay leaf",
      "4 slices baguette",
      "150g gruyere cheese"
    ],
    instructions: [
      "Melt the butter and add the onions with a pinch of salt.",
      "Cook on low heat for about 40 minutes, stirring sometimes, until dark golden.",
      "Add the stock, thyme and bay leaf and simmer for 20 minutes.",
      "Pour the soup in oven-safe bowls.",
      "Put a slice of bread on each and cover with cheese.",
      "Grill in the oven until the cheese bubbles."
    ],
    nutrition: { calories: "410 kcal", protein: "17g", carbs: "38g", fat: "21g", fiber: "4g", sodium: "1150mg" },
    tips: [
      "Don't rush the onions, the slow cooking is the whole flavor",
      "If the onions stick, add a spoon of water and scrape",
      "Any melty cheese works if you can't find gruyere"
    ]
  },
  {
    name: "Shrimp Scampi",
    description: "Garlic butter shrimp with lemon, tossed with linguine",
    image: "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?q=80&w=800&auto=format&fit=crop",
    category: "Seafood",
    difficulty: "Easy",
    prepTime: 10,
    cookTime: 15,
    servings: 3,
    rating: { average: 4.7, count: 164 },
    ingredients: [
      "300g linguine",
      "400g shrimp, peeled",
      "4 tbsp butter",
      "5 garlic cloves, sliced",
      "1 lemon",
      "Chili flakes",
      "Fresh parsley"
    ],
    instructions: [
      "Cook the linguine in salted water.",
      "Melt the butter in a pan and add the garlic and chili flakes.",
      "Add the shrimp and cook about 2 minutes per side until pink.",
      "Squeeze in the lemon juice.",
      "Add the pasta with a bit of pasta water and toss.",
      "Finish with parsley and lemon zest."
    ],
    nutrition: { calories: "510 kcal", protein: "32g", carbs: "58g", fat: "16g", fiber: "2g", sodium: "620mg" },
    tips: [
      "Shrimp cook really fast, take them off once they curl",
      "Don't burn the garlic or it gets bitter",
      "Lemon zest adds a lot more flavor than juice alone"
    ]
  },
  {
    name: "Lasagna Bolognese",
    description: "Layers of pasta, rich meat sauce and creamy béchamel",
    image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=800&auto=format&fit=crop",
    category: "Italian",
    difficulty: "Hard",
    prepTime: 40,
    cookTime: 60,
    servings: 6,
    rating: { average: 4.9, count: 305 },
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "1 onion and 1 carrot, chopped",
      "700g tomato sauce",
      "4 tbsp butter",
      "4 tbsp flour",
      "750ml milk",
      "150g mozzarella",
      "Parmesan"
    ],
    instructions: [
      "Cook the onion and carrot, add the beef and brown it.",
      "Add the tomato sauce and simmer for 30 minutes.",
      "For the béchamel melt the butter, add the flour, then whisk in the milk until thick.",
      "In a dish, layer sauce, pasta sheets, béchamel and repeat.",
      "Finish with béchamel, mozzarella and parmesan on top.",
      "Bake at 180°C for 45 minutes and let it rest before cutting."
    ],
    nutrition: { calories: "680 kcal", protein: "36g", carbs: "52g", fat: "36g", fiber: "4g", sodium: "980mg" },
    tips: [
      "Let it rest 15 minutes or it falls apart when you cut it",
      "Make the meat sauce a day before, it tastes better",
      "Cover with foil for the first half so the top doesn't burn"
    ]
  },
  {
    name: "Chicken Stir-Fry",
    description: "Quick chicken and colorful veggies in a savory soy sauce",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=800&auto=format&fit=crop",
    category: "Asian",
    difficulty: "Easy",
    prepTime: 15,
    cookTime: 12,
    servings: 3,
    rating: { average: 4.5, count: 176 },
    ingredients: [
      "400g chicken breast, sliced",
      "1 broccoli head",
      "1 bell pepper",
      "1 carrot",
      "3 tbsp soy sauce",
      "1 tbsp oyster sauce",
      "1 tsp cornstarch",
      "2 garlic cloves"
    ],
    instructions: [
      "Mix the soy sauce, oyster sauce, cornstarch and a little water.",
      "Cook the chicken on very high heat until golden, then take it out.",
      "Stir-fry the vegetables and garlic for 3-4 minutes.",
      "Put the chicken back and pour in the sauce.",
      "Cook until the sauce gets thick and shiny.",
      "Serve over rice or noodles."
    ],
    nutrition: { calories: "360 kcal", protein: "34g", carbs: "20g", fat: "14g", fiber: "5g", sodium: "940mg" },
    tips: [
      "Cut everything before you start, it cooks very fast",
      "Don't crowd the pan or the chicken steams instead of browning",
      "Keep the veggies a bit crunchy"
    ]
  }
];

var lastIndex = -1;

function getRandomMeal() {
  if (meals.length === 1) {
    return meals[0];
  }

  var index;
  do {
    index = Math.floor(Math.random() * meals.length);
  } while (index === lastIndex);

  lastIndex = index;
  return meals[index];
}

function setDifficultyBadge(level) {
  var badge = document.getElementById("difficulty");
  badge.textContent = level;
  badge.classList.remove("badge-medium", "badge-hard");

  if (level === "Medium") {
    badge.classList.add("badge-medium");
  } else if (level === "Hard") {
    badge.classList.add("badge-hard");
  }
}

function renderIngredients(ingredients) {
  var list = document.getElementById("ingredientsList");
  list.innerHTML = "";

  for (var i = 0; i < ingredients.length; i++) {
    list.innerHTML +=
      '<li><span class="num-circle">' + (i + 1) + "</span>" +
      "<span>" + ingredients[i] + "</span></li>";
  }
}

function renderSteps(steps) {
  var list = document.getElementById("stepsList");
  list.innerHTML = "";

  steps.forEach(function (step, i) {
    list.innerHTML +=
      '<div class="step">' +
        '<div class="step-num">' + (i + 1) + "</div>" +
        "<p>" + step + "</p>" +
      "</div>";
  });
}

var nutritionInfo = [
  { key: "calories", label: "Calories",      icon: "fa-fire",      color: "#ea580c", bg: "#ffedd5" },
  { key: "protein",  label: "Protein",       icon: "fa-dumbbell",  color: "#2563eb", bg: "#dbeafe" },
  { key: "carbs",    label: "Carbohydrates", icon: "fa-wheat-awn", color: "#ca8a04", bg: "#fef9c3" },
  { key: "fat",      label: "Fat",           icon: "fa-droplet",   color: "#dc2626", bg: "#fee2e2" },
  { key: "fiber",    label: "Fiber",         icon: "fa-seedling",  color: "#16a34a", bg: "#dcfce7" },
  { key: "sodium",   label: "Sodium",        icon: "fa-cube",      color: "#db2777", bg: "#fce7f3" }
];

function renderNutrition(nutrition) {
  var box = document.getElementById("nutritionList");
  var html = "";

  nutritionInfo.forEach(function (item) {
    html +=
      '<div class="col-md-6">' +
        '<div class="nutrition-item">' +
          '<div class="d-flex align-items-center">' +
            '<div class="nutrition-icon" style="background:' + item.bg + '">' +
              '<i class="fa-solid ' + item.icon + '" style="color:' + item.color + '"></i>' +
            "</div>" +
            '<span class="nutrition-name">' + item.label + "</span>" +
          "</div>" +
          '<span class="nutrition-value">' + nutrition[item.key] + "</span>" +
        "</div>" +
      "</div>";
  });

  box.innerHTML = html;
}

function renderTips(tips) {
  var box = document.getElementById("tipsList");
  box.innerHTML = "";

  tips.forEach(function (tip) {
    box.innerHTML +=
      '<div class="tip"><i class="fa-solid fa-circle-check"></i><p>' + tip + "</p></div>";
  });
}

function showMeal(meal) {
  var img = document.getElementById("recipeImg");
  img.src = meal.image;
  img.alt = meal.name;

  document.getElementById("recipeName").textContent = meal.name;
  document.getElementById("recipeDesc").textContent = meal.description;
  document.getElementById("category").textContent = meal.category;
  setDifficultyBadge(meal.difficulty);

  document.getElementById("ratingAvg").textContent = meal.rating.average;
  document.getElementById("ratingCount").textContent = "(" + meal.rating.count + " reviews)";

  document.getElementById("prepTime").textContent = meal.prepTime + " min";
  document.getElementById("cookTime").textContent = meal.cookTime + " min";
  document.getElementById("servings").textContent = meal.servings + " people";

  var totalTime = meal.prepTime + meal.cookTime;
  var warning = document.getElementById("timeWarning");
  if (totalTime > 45) {
    warning.classList.remove("d-none");
  } else {
    warning.classList.add("d-none");
  }

  renderIngredients(meal.ingredients);
  renderSteps(meal.instructions);
  renderNutrition(meal.nutrition);
  renderTips(meal.tips);

  openTab("ingredients");

  var card = document.getElementById("recipeCard");
  card.classList.remove("d-none");
  card.style.animation = "none";
  card.offsetHeight;
  card.style.animation = "";
}

function openTab(name) {
  var buttons = document.querySelectorAll(".tab-btn");
  var panels = document.querySelectorAll(".tab-panel");

  buttons.forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.tab === name);
  });

  panels.forEach(function (panel) {
    panel.classList.add("d-none");
  });

  var panel = document.getElementById(name + "-tab");
  panel.classList.remove("d-none");
  panel.scrollTop = 0;
}

document.querySelectorAll(".tab-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    openTab(this.dataset.tab);
  });
});

document.getElementById("anotherBtn").addEventListener("click", function () {
  showMeal(getRandomMeal());
  document.getElementById("recipeCard").scrollIntoView({ behavior: "smooth" });
});

var menu = document.getElementById("mainMenu");
var menuIcon = document.querySelector("#menuBtn i");

menu.addEventListener("show.bs.collapse", function () {
  menuIcon.classList.replace("fa-bars", "fa-xmark");
});
menu.addEventListener("hide.bs.collapse", function () {
  menuIcon.classList.replace("fa-xmark", "fa-bars");
});

showMeal(getRandomMeal());
