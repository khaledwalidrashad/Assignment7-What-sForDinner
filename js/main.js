const meals = [
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    image: "./imgs/TheGreenCurry.jpg",
    level: "Intermediate",
    cuisine: "Asian",
    rating: 4.7,
    reviews: 312,
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    ingredients: ["2 tablespoons green curry paste", "400ml coconut milk", "300g chicken breast, sliced", "1 red bell pepper, sliced", "100g green beans", "1 eggplant, cubed", "2 tablespoons fish sauce", "1 tablespoon palm sugar", "Fresh Thai basil leaves"],
    instructions: ["Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.", "Add half the coconut milk and stir to combine with the curry paste.", "Add sliced chicken and cook until no longer pink, about 5 minutes.", "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.", "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.", "Stir in fresh Thai basil leaves. Serve hot with jasmine rice."],
    tips: ["Adjust spice level by using more or less curry paste", "Add vegetables in stages based on cooking time needed", "Fresh Thai basil is essential for authentic flavor", "Use full-fat coconut milk for richest, creamiest sauce"],
    nutrition: { calories: 420, protein: 26, carbs: 22, fat: 26, fiber: 5, sodium: 890 }
  },
  {
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    image: "./imgs/bbq-pork.jpg",
    level: "Easy",
    cuisine: "American",
    rating: 4.8,
    reviews: 451,
    prepTime: 20,
    cookTime: 360,
    servings: 8,
    ingredients: ["2kg pork shoulder", "2 cups barbecue sauce", "1 onion, sliced", "3 garlic cloves", "2 tablespoons brown sugar", "1 tablespoon smoked paprika", "Salt and black pepper", "8 burger buns"],
    instructions: ["Mix sugar, paprika, salt, and pepper.", "Rub the spice mix over the pork.", "Place onion and garlic in a slow cooker and add the pork.", "Pour half the barbecue sauce over the meat.", "Cook on low for 6 hours until very tender.", "Shred the pork and mix with the remaining sauce.", "Serve on toasted buns."],
    tips: ["Rub the pork the night before for deeper flavor", "Do not lift the lid often while cooking", "Serve with coleslaw for freshness"],
    nutrition: { calories: 520, protein: 38, carbs: 45, fat: 20, fiber: 2, sodium: 980 }
  },
  {
    name: "Spaghetti Carbonara",
    description: "Classic Roman pasta with a creamy egg and cheese sauce",
    image: "./imgs/carbonara.jpg",
    level: "Intermediate",
    cuisine: "Italian",
    rating: 4.6,
    reviews: 289,
    prepTime: 10,
    cookTime: 20,
    servings: 4,
    ingredients: ["400g spaghetti", "150g beef bacon, diced", "4 egg yolks", "1 whole egg", "80g parmesan, grated", "1 teaspoon black pepper", "Salt to taste"],
    instructions: ["Boil the spaghetti in salted water until al dente.", "Fry the bacon until crispy.", "Whisk the eggs, parmesan, and pepper in a bowl.", "Add the drained pasta to the bacon and remove from heat.", "Stir in the egg mixture with a splash of pasta water until creamy."],
    tips: ["Keep the pan off the heat so the eggs do not scramble", "Save some pasta water before draining"],
    nutrition: { calories: 610, protein: 28, carbs: 72, fat: 23, fiber: 3, sodium: 720 }
  },
  {
    name: "Egyptian Koshari",
    description: "Rice, lentils, and pasta topped with tomato sauce and crispy onions",
    image: "./imgs/koshari.jpg",
    level: "Intermediate",
    cuisine: "Egyptian",
    rating: 4.9,
    reviews: 524,
    prepTime: 20,
    cookTime: 60,
    servings: 6,
    ingredients: ["1 cup rice", "1 cup brown lentils", "200g macaroni", "1 cup chickpeas, cooked", "3 onions, sliced", "2 cups tomato sauce", "4 garlic cloves", "2 tablespoons vinegar", "1 teaspoon cumin", "Vegetable oil", "Salt and chili to taste"],
    instructions: ["Boil the lentils until half cooked.", "Add the rice and cook with the lentils until tender.", "Boil the macaroni separately and drain.", "Fry the onions until golden and crispy.", "Cook the garlic in a little onion oil.", "Add vinegar and cumin, then the tomato sauce.", "Simmer the sauce for 15 minutes.", "Layer rice, pasta, chickpeas, sauce, and onions."],
    tips: ["Use the onion frying oil to flavor the rice", "Toss the onions with a little flour for extra crunch", "Serve with garlic vinegar and chili sauce", "Do not overcook the macaroni", "Keep each layer warm before serving"],
    nutrition: { calories: 580, protein: 20, carbs: 102, fat: 11, fiber: 13, sodium: 640 }
  },
  {
    name: "Chicken Shawarma",
    description: "Juicy spiced chicken wrapped with garlic sauce and pickles",
    image: "./imgs/shawarma.jpg",
    level: "Easy",
    cuisine: "Middle Eastern",
    rating: 4.8,
    reviews: 398,
    prepTime: 80,
    cookTime: 20,
    servings: 4,
    ingredients: ["600g chicken thighs", "3 tablespoons yogurt", "2 tablespoons lemon juice", "1 tablespoon olive oil", "2 tablespoons shawarma spice", "2 garlic cloves, minced", "4 flatbreads", "Garlic sauce", "Pickled cucumbers", "Salt to taste"],
    instructions: ["Mix yogurt, lemon juice, oil, garlic, and spices.", "Coat the chicken and marinate for 1 hour.", "Cook in a hot pan until browned and fully cooked.", "Rest the chicken for 5 minutes.", "Slice it into thin strips.", "Fill the flatbreads with chicken, sauce, and pickles, then toast."],
    tips: ["Marinate overnight for the best flavor", "Use thighs to keep the chicken juicy", "Do not overcrowd the pan"],
    nutrition: { calories: 490, protein: 36, carbs: 42, fat: 19, fiber: 3, sodium: 860 }
  },
  {
    name: "Beef Tacos",
    description: "Crispy tacos filled with seasoned beef and fresh toppings",
    image: "./imgs/tacos.jpg",
    level: "Easy",
    cuisine: "Mexican",
    rating: 4.5,
    reviews: 267,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    ingredients: ["500g minced beef", "8 taco shells", "2 tablespoons taco seasoning", "1 tomato, diced", "1 cup lettuce, shredded", "100g cheddar, grated"],
    instructions: ["Brown the beef in a pan over medium heat.", "Add the seasoning with a splash of water and simmer.", "Warm the taco shells in the oven.", "Fill with beef and toppings."],
    tips: ["Drain excess fat before seasoning", "Add toppings just before serving"],
    nutrition: { calories: 470, protein: 29, carbs: 30, fat: 26, fiber: 4, sodium: 750 }
  },
  {
    name: "Margherita Pizza",
    description: "Homemade pizza with tomato, mozzarella, and fresh basil",
    image: "./imgs/pizza.jpg",
    level: "Intermediate",
    cuisine: "Italian",
    rating: 4.7,
    reviews: 342,
    prepTime: 90,
    cookTime: 12,
    servings: 3,
    ingredients: ["300g flour", "1 teaspoon dry yeast", "200ml warm water", "1 teaspoon salt", "1 cup tomato sauce", "200g mozzarella", "Fresh basil leaves", "1 tablespoon olive oil"],
    instructions: ["Mix flour, yeast, water, and salt.", "Knead the dough for 10 minutes.", "Let it rise for 1 hour.", "Stretch the dough into a circle.", "Spread the sauce and add the mozzarella.", "Bake at 250°C for 10-12 minutes.", "Top with basil and olive oil."],
    tips: ["Preheat the oven and tray very well", "Do not overload the pizza", "Stretch by hand instead of rolling", "Drain fresh mozzarella before using"],
    nutrition: { calories: 540, protein: 24, carbs: 75, fat: 16, fiber: 4, sodium: 820 }
  },
  {
    name: "Salmon Teriyaki",
    description: "Pan-seared salmon glazed with sweet and savory sauce",
    image: "./imgs/salmon.jpg",
    level: "Easy",
    cuisine: "Japanese",
    rating: 4.6,
    reviews: 214,
    prepTime: 40,
    cookTime: 15,
    servings: 2,
    ingredients: ["2 salmon fillets", "3 tablespoons soy sauce", "1 tablespoon honey", "1 tablespoon rice vinegar", "1 garlic clove, minced", "1 teaspoon ginger, grated", "Sesame seeds"],
    instructions: ["Mix soy sauce, honey, vinegar, garlic, and ginger.", "Marinate the salmon in the sauce for 30 minutes.", "Sear the salmon for 4 minutes.", "Flip and cook for 3 more minutes.", "Pour in the sauce and let it thicken.", "Sprinkle with sesame seeds and serve with rice."],
    tips: ["Pat the salmon dry before searing", "Do not overcook the fish", "Spoon the glaze over while it thickens"],
    nutrition: { calories: 430, protein: 34, carbs: 14, fat: 25, fiber: 1, sodium: 910 }
  }
];


let currentMealIndex = -1;

function getRandomMeal() {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * meals.length);
  } while (randomIndex === currentMealIndex);

  currentMealIndex = randomIndex;
  return meals[currentMealIndex];
}

function displayText(elementId, text) {
  document.getElementById(elementId).textContent = text;
}

function displayIngredients(ingredients) {
  let listItems = "";
  for (let i = 0; i < ingredients.length; i++) {
    listItems += '<li class="d-flex align-items-center gap-3"><span class="meal-num">' + (i + 1) + '</span>' + ingredients[i] + '</li>';
  }
  document.getElementById("ingredientsList").innerHTML = listItems;
}

function displayInstructions(instructions) {
  let listItems = "";
  for (let i = 0; i < instructions.length; i++) {
    listItems += '<li class="d-flex gap-3"><span class="meal-step">' + (i + 1) + '</span><p class="m-0 pt-2">' + instructions[i] + '</p></li>';
  }
  document.getElementById("instructionsList").innerHTML = listItems;
}

function displayTips(tips) {
  let listItems = "";
  for (let i = 0; i < tips.length; i++) {
    listItems += '<li class="meal-tip meal-cream d-flex align-items-center gap-3 rounded-4 p-4"><i class="fa-solid fa-circle-check fs-4"></i>' + tips[i] + '</li>';
  }
  document.getElementById("tipsList").innerHTML = listItems;
}

function displayNutrition(nutrition) {
  displayText("nutritionCalories", nutrition.calories + " kcal");
  displayText("nutritionProtein", nutrition.protein + "g");
  displayText("nutritionCarbs", nutrition.carbs + "g");
  displayText("nutritionFat", nutrition.fat + "g");
  displayText("nutritionFiber", nutrition.fiber + "g");
  displayText("nutritionSodium", nutrition.sodium + "mg");
}

function displayPrepAlert(prepTime, cookTime) {
  const mealAlert = document.getElementById("mealAlert");
  if (prepTime + cookTime > 45) {
    mealAlert.classList.remove("d-none");
  } else {
    mealAlert.classList.add("d-none");
  }
}

function displayMeal(meal) {
  const mealImage = document.getElementById("mealImage");
  mealImage.src = meal.image;
  mealImage.alt = meal.name;

  displayText("mealRating", meal.rating);
  displayText("mealReviews", "(" + meal.reviews + " reviews)");
  displayText("mealPrepTime", meal.prepTime + " min");
  displayText("mealCookTime", meal.cookTime + " min");
  displayText("mealServings", meal.servings + " people");
  displayText("mealLevel", meal.level);
  displayText("mealCuisine", meal.cuisine);
  displayText("mealName", meal.name);
  displayText("mealDescription", meal.description);

  displayIngredients(meal.ingredients);
  displayInstructions(meal.instructions);
  displayTips(meal.tips);
  displayNutrition(meal.nutrition);
  displayPrepAlert(meal.prepTime, meal.cookTime);
}

displayMeal(getRandomMeal());