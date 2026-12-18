/* Predefined food library. Values are typical estimates per stated serving and vary by recipe and brand.
   kind: plant | dairy | egg | meat | fish   al: allergens (dairy, egg, nuts, gluten, fish, soy) */
  const F = (id, name, emoji, cat, serving, kcal, p, c, f, kind, al = []) => ({ id, name, emoji, cat, serving, kcal, p, c, f, kind, al });
  export const foods = [
    // Grains & breads
    F('oats', 'Rolled oats (dry)', '🥣', 'Grains', '40 g', 150, 5, 27, 2.5, 'plant', ['gluten']),
    F('roti', 'Whole-wheat roti / chapati', '🫓', 'Grains', '1 medium (40 g)', 110, 3, 18, 3, 'plant', ['gluten']),
    F('paratha', 'Plain paratha', '🫓', 'Grains', '1 piece (80 g)', 260, 5, 36, 10, 'plant', ['gluten']),
    F('rice-white', 'White rice, cooked', '🍚', 'Grains', '1 cup (160 g)', 205, 4.3, 45, 0.4, 'plant'),
    F('rice-brown', 'Brown rice, cooked', '🍚', 'Grains', '1 cup (195 g)', 215, 5, 45, 1.8, 'plant'),
    F('bread-wg', 'Whole-grain bread', '🍞', 'Grains', '1 slice (35 g)', 80, 4, 14, 1, 'plant', ['gluten']),
    F('quinoa', 'Quinoa, cooked', '🥣', 'Grains', '1 cup (185 g)', 222, 8, 39, 3.6, 'plant'),
    F('sweet-potato', 'Sweet potato, baked', '🍠', 'Grains', '150 g', 135, 3, 31, 0.2, 'plant'),
    // Legumes
    F('daal', 'Daal (masoor / moong)', '🍲', 'Legumes', '1 cup (200 g)', 230, 14, 36, 4, 'plant'),
    F('chana', 'Chickpea curry (chana)', '🍛', 'Legumes', '1 cup (200 g)', 270, 12, 40, 8, 'plant'),
    F('rajma', 'Kidney bean curry (rajma)', '🍛', 'Legumes', '1 cup (200 g)', 240, 13, 38, 4, 'plant'),
    F('hummus', 'Hummus', '🥙', 'Legumes', '2 tbsp (30 g)', 70, 2, 4, 5, 'plant'),
    F('roasted-chana', 'Roasted chickpeas', '🫘', 'Legumes', '30 g', 110, 6, 18, 2, 'plant'),
    F('tofu', 'Firm tofu', '🧊', 'Legumes', '100 g', 144, 17, 3, 9, 'plant', ['soy']),
    // Protein
    F('egg', 'Boiled egg', '🥚', 'Protein', '1 large (50 g)', 78, 6.3, 0.6, 5.3, 'egg', ['egg']),
    F('omelette', 'Omelette (2 eggs)', '🍳', 'Protein', '2 eggs + 1 tsp oil', 190, 13, 1, 15, 'egg', ['egg']),
    F('egg-bhurji', 'Egg bhurji', '🍳', 'Protein', '2 eggs', 200, 13, 4, 15, 'egg', ['egg']),
    F('chicken-breast', 'Grilled chicken breast', '🍗', 'Protein', '100 g', 165, 31, 0, 3.6, 'meat'),
    F('chicken-karahi', 'Chicken karahi', '🍛', 'Protein', '1 cup (200 g)', 350, 30, 8, 22, 'meat'),
    F('chicken-biryani', 'Chicken biryani', '🍛', 'Meals', '1 plate (300 g)', 500, 25, 60, 16, 'meat'),
    F('beef-mince', 'Lean beef mince, cooked', '🥩', 'Protein', '100 g', 250, 26, 0, 15, 'meat'),
    F('salmon', 'Salmon, grilled', '🐟', 'Protein', '100 g', 208, 20, 0, 13, 'fish', ['fish']),
    F('fish-curry', 'Fish curry (rohu / white fish)', '🐟', 'Protein', '1 cup (200 g)', 260, 26, 6, 14, 'fish', ['fish']),
    F('tuna', 'Tuna, canned in water', '🐟', 'Protein', '100 g', 116, 26, 0, 1, 'fish', ['fish']),
    F('whey', 'Whey protein shake (water)', '🥤', 'Protein', '1 scoop (30 g)', 120, 24, 3, 1.5, 'dairy', ['dairy']),
    // Dairy
    F('dahi', 'Plain yogurt (dahi)', '🥛', 'Dairy', '1 cup (245 g)', 150, 8.5, 11, 8, 'dairy', ['dairy']),
    F('greek-yogurt', 'Greek yogurt, low-fat', '🥛', 'Dairy', '170 g', 100, 17, 6, 0.7, 'dairy', ['dairy']),
    F('raita', 'Raita', '🥣', 'Dairy', '1 cup', 120, 6, 9, 6, 'dairy', ['dairy']),
    F('milk', 'Whole milk', '🥛', 'Dairy', '1 cup (240 ml)', 150, 8, 12, 8, 'dairy', ['dairy']),
    F('paneer', 'Paneer', '🧀', 'Dairy', '100 g', 265, 18, 3, 20, 'dairy', ['dairy']),
    F('lassi', 'Sweet lassi', '🥛', 'Drinks', '1 glass (250 ml)', 220, 7, 35, 6, 'dairy', ['dairy']),
    F('soy-milk', 'Soy milk, unsweetened', '🥛', 'Drinks', '1 cup (240 ml)', 100, 7, 8, 4, 'plant', ['soy']),
    F('chai', 'Chai with milk & sugar', '☕', 'Drinks', '1 cup', 90, 2.5, 13, 3, 'dairy', ['dairy']),
    F('green-tea', 'Green tea', '🍵', 'Drinks', '1 cup', 2, 0, 0, 0, 'plant'),
    // Fruits
    F('banana', 'Banana', '🍌', 'Fruits', '1 medium', 105, 1.3, 27, 0.4, 'plant'),
    F('apple', 'Apple', '🍎', 'Fruits', '1 medium', 95, 0.5, 25, 0.3, 'plant'),
    F('orange', 'Orange', '🍊', 'Fruits', '1 medium', 62, 1.2, 15, 0.2, 'plant'),
    F('mango', 'Mango', '🥭', 'Fruits', '1 cup (165 g)', 100, 1.4, 25, 0.6, 'plant'),
    F('dates', 'Dates', '🌴', 'Fruits', '3 pieces (24 g)', 70, 0.6, 18, 0.1, 'plant'),
    F('fruit-chaat', 'Fruit chaat', '🍓', 'Fruits', '1 cup', 120, 1.5, 30, 0.5, 'plant'),
    // Vegetables
    F('salad', 'Mixed salad (cucumber, tomato, onion)', '🥗', 'Vegetables', '1 bowl (150 g)', 35, 1.5, 7, 0.3, 'plant'),
    F('broccoli', 'Broccoli, steamed', '🥦', 'Vegetables', '1 cup', 55, 3.7, 11, 0.6, 'plant'),
    F('saag', 'Spinach saag', '🥬', 'Vegetables', '1 cup', 120, 5, 8, 8, 'plant'),
    F('sabzi', 'Mixed vegetable sabzi', '🥕', 'Vegetables', '1 cup', 150, 4, 16, 8, 'plant'),
    // Nuts & fats
    F('almonds', 'Almonds', '🌰', 'Nuts & Seeds', '28 g (~23 nuts)', 164, 6, 6, 14, 'plant', ['nuts']),
    F('walnuts', 'Walnuts', '🌰', 'Nuts & Seeds', '28 g', 185, 4.3, 3.9, 18.5, 'plant', ['nuts']),
    F('peanut-butter', 'Peanut butter', '🥜', 'Nuts & Seeds', '2 tbsp (32 g)', 190, 7, 7, 16, 'plant', ['nuts']),
    F('olive-oil', 'Olive oil', '🫒', 'Nuts & Seeds', '1 tbsp', 119, 0, 0, 13.5, 'plant'),
  ];
  export const foodById = (id) => foods.find((f) => f.id === id);
  export const foodCategories = ['Grains', 'Legumes', 'Protein', 'Dairy', 'Fruits', 'Vegetables', 'Nuts & Seeds', 'Drinks', 'Meals'];

  /* Meal templates for diet plans — the planner picks the first options compatible with
     the user's dietary preference and allergies, then scales portions to the calorie target. */
  export const mealTemplates = {
    breakfast: [
      { name: 'Oats with banana & nuts', items: [['oats', 1], ['milk', 1], ['banana', 1], ['almonds', 0.5]] },
      { name: 'Egg omelette with roti', items: [['omelette', 1], ['roti', 2], ['salad', 0.5], ['chai', 1]] },
      { name: 'Greek yogurt bowl', items: [['greek-yogurt', 1], ['oats', 0.5], ['mango', 1], ['walnuts', 0.5]] },
      { name: 'Tofu scramble on toast', items: [['tofu', 1.5], ['bread-wg', 2], ['orange', 1]] },
      { name: 'Oats with soy milk & dates', items: [['oats', 1], ['soy-milk', 1], ['dates', 1], ['banana', 1]] },
      { name: 'Rice-based breakfast bowl', items: [['rice-brown', 0.75], ['egg', 2], ['salad', 1]] },
    ],
    lunch: [
      { name: 'Chicken, rice & salad', items: [['chicken-breast', 1.5], ['rice-white', 1], ['salad', 1], ['raita', 0.5]] },
      { name: 'Daal, roti & sabzi', items: [['daal', 1], ['roti', 2], ['sabzi', 1], ['dahi', 0.5]] },
      { name: 'Chana with brown rice', items: [['chana', 1], ['rice-brown', 1], ['salad', 1]] },
      { name: 'Fish curry with rice', items: [['fish-curry', 1], ['rice-white', 1], ['salad', 1]] },
      { name: 'Paneer, quinoa & greens', items: [['paneer', 0.8], ['quinoa', 1], ['broccoli', 1]] },
      { name: 'Rajma with rice', items: [['rajma', 1], ['rice-white', 1], ['salad', 1]] },
    ],
    dinner: [
      { name: 'Chicken karahi with roti', items: [['chicken-karahi', 1], ['roti', 2], ['salad', 1]] },
      { name: 'Salmon, sweet potato & broccoli', items: [['salmon', 1.5], ['sweet-potato', 1], ['broccoli', 1]] },
      { name: 'Saag paneer with roti', items: [['saag', 1], ['paneer', 0.6], ['roti', 2]] },
      { name: 'Tofu & vegetable stir-fry', items: [['tofu', 1.5], ['sabzi', 1], ['rice-brown', 1]] },
      { name: 'Daal with rice & salad', items: [['daal', 1], ['rice-white', 1], ['salad', 1]] },
      { name: 'Lean beef with quinoa', items: [['beef-mince', 1.2], ['quinoa', 1], ['salad', 1]] },
    ],
    snacks: [
      { name: 'Yogurt & fruit', items: [['dahi', 1], ['apple', 1]] },
      { name: 'Protein shake & banana', items: [['whey', 1], ['banana', 1]] },
      { name: 'Roasted chana & tea', items: [['roasted-chana', 1], ['green-tea', 1]] },
      { name: 'Apple with peanut butter', items: [['apple', 1], ['peanut-butter', 0.5]] },
      { name: 'Hummus & fruit chaat', items: [['hummus', 1], ['fruit-chaat', 1]] },
      { name: 'Boiled eggs & orange', items: [['egg', 2], ['orange', 1]] },
    ],
  };
