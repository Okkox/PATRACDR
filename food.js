"use strict";

/* ===== Équipement de cuisson ===== */
const COOKING_EQUIPMENT = [
  { id: "rechaud",    label: "Réchaud (gaz / essence)", icon: "stove" },
  { id: "popote",     label: "Popote / casserole", icon: "pot" },
  { id: "poele",      label: "Poêle", icon: "pan" },
  { id: "bouilloire", label: "Bouilloire / théière", icon: "kettle" },
  { id: "feu_bois",   label: "Feu de bois (si autorisé)", icon: "fire" },
  { id: "barbecue",   label: "Barbecue / grill", icon: "grill" },
  { id: "glaciere",   label: "Glacière / sac isotherme", icon: "cooler" },
  { id: "thermos",    label: "Thermos", icon: "thermos" },
  { id: "plaques",         label: "Plaques de cuisson (appartement)", icon: "hob" },
  { id: "four",            label: "Four (appartement)", icon: "oven" },
  { id: "micro_ondes",     label: "Micro-ondes (appartement)", icon: "microwave" },
  { id: "frigo",           label: "Réfrigérateur (appartement)", icon: "fridge" },
  { id: "appareil_raclette", label: "Appareil à raclette", icon: "cheese" },
  { id: "appareil_fondue",   label: "Appareil à fondue", icon: "fondue" },
  { id: "cafetiere",       label: "Cafetière / bouilloire électrique", icon: "coffee" },
];

/* ===== Recettes =====
   meal : "pdj" | "midi" | "soir"
   requires : tableau de groupes — au moins UN équipement de chaque groupe est nécessaire.
   per : quantités PAR PERSONNE et PAR REPAS : [libellé, { q, u }] avec u = g | ml | p (pièce).
   Les recettes sans « requires » sont réalisables sans cuisson (froid). */
const RECIPES = [
  /* --- Petits-déjeuners --- */
  {
    id: "muesli", meal: "pdj", name: "Muesli au lait en poudre (froid)", requires: [],
    per: [
      ["Muesli", { q: 70, u: "g" }],
      ["Lait en poudre", { q: 25, u: "g" }],
      ["Fruits secs / noix", { q: 20, u: "g" }],
      ["Sucre", { q: 10, u: "g" }],
    ],
  },
  {
    id: "porridge", meal: "pdj", name: "Porridge chaud aux flocons d'avoine",
    requires: [["rechaud", "feu_bois"], ["popote"]],
    per: [
      ["Flocons d'avoine", { q: 60, u: "g" }],
      ["Lait en poudre", { q: 20, u: "g" }],
      ["Raisins secs", { q: 15, u: "g" }],
      ["Sucre ou miel", { q: 10, u: "g" }],
    ],
  },
  {
    id: "cafe_biscuits", meal: "pdj", name: "Boisson chaude + biscuits / confiture",
    requires: [["rechaud", "feu_bois", "bouilloire"]],
    per: [
      ["Café / thé / chocolat en poudre", { q: 12, u: "g" }],
      ["Biscuits ou pain de mie", { q: 80, u: "g" }],
      ["Confiture / pâte à tartiner", { q: 20, u: "g" }],
    ],
  },
  {
    id: "pdj_appart", meal: "pdj", name: "Petit-déjeuner copieux (pain frais, café, jus d'orange)",
    requires: [["cafetiere", "plaques", "micro_ondes"]],
    per: [
      ["Pain frais / viennoiseries", { q: 90, u: "g" }],
      ["Beurre", { q: 10, u: "g" }],
      ["Confiture / miel", { q: 15, u: "g" }],
      ["Café / chocolat en poudre", { q: 12, u: "g" }],
      ["Jus d'orange", { q: 150, u: "ml" }],
    ],
  },
  {
    id: "crepes", meal: "pdj", name: "Crêpes de bivouac", requires: [["rechaud", "feu_bois"], ["poele"]],
    per: [
      ["Farine", { q: 60, u: "g" }],
      ["Œuf en poudre", { q: 15, u: "g" }],
      ["Lait en poudre", { q: 20, u: "g" }],
      ["Sucre", { q: 10, u: "g" }],
    ],
  },

  /* --- Déjeuners --- */
  {
    id: "sandwich", meal: "midi", name: "Sandwich complet (froid)", requires: [],
    per: [
      ["Pain (baguette / pain de mie)", { q: 120, u: "g" }],
      ["Charcuterie ou fromage", { q: 60, u: "g" }],
      ["Tomates / concombre", { q: 80, u: "g" }],
      ["Mayonnaise / moutarde (tube)", { q: 10, u: "g" }],
    ],
  },
  {
    id: "pates_thon", meal: "midi", name: "Pâtes au thon et parmesan",
    requires: [["rechaud", "feu_bois"], ["popote"]],
    per: [
      ["Pâtes", { q: 100, u: "g" }],
      ["Thon (boîte)", { q: 50, u: "g" }],
      ["Tomates séchées / olives", { q: 20, u: "g" }],
      ["Parmesan", { q: 10, u: "g" }],
    ],
  },
  {
    id: "couscous", meal: "midi", name: "Couscous express aux sardines",
    requires: [["rechaud", "feu_bois"], ["popote"]],
    per: [
      ["Semoule express", { q: 90, u: "g" }],
      ["Sardines / thon (boîte)", { q: 50, u: "g" }],
      ["Légumes lyophilisés", { q: 15, u: "g" }],
      ["Bouillon cube", { q: 0.5, u: "p" }],
    ],
  },
  {
    id: "soupe_sandwich", meal: "midi", name: "Soupe chaude + pain et fromage",
    requires: [["rechaud", "feu_bois", "bouilloire"]],
    per: [
      ["Soupe lyophilisée", { q: 20, u: "g" }],
      ["Pain", { q: 100, u: "g" }],
      ["Fromage", { q: 40, u: "g" }],
    ],
  },
  {
    id: "pates_bolo", meal: "midi", name: "Pâtes bolognaises",
    requires: [["plaques"]],
    per: [
      ["Pâtes", { q: 110, u: "g" }],
      ["Viande hachée", { q: 100, u: "g" }],
      ["Coulis de tomate (brique)", { q: 100, u: "ml" }],
      ["Oignon", { q: 30, u: "g" }],
      ["Parmesan", { q: 15, u: "g" }],
    ],
  },
  {
    id: "croque_monsieur", meal: "midi", name: "Croque-monsieur + salade verte",
    requires: [["four", "plaques"]],
    per: [
      ["Pain de mie", { q: 2, u: "p" }],
      ["Jambon blanc", { q: 1, u: "p" }],
      ["Emmental râpé", { q: 40, u: "g" }],
      ["Béchamel", { q: 30, u: "ml" }],
      ["Salade verte", { q: 50, u: "g" }],
      ["Vinaigrette", { q: 10, u: "ml" }],
    ],
  },
  {
    id: "quiche_salade", meal: "midi", name: "Quiche lorraine + salade",
    requires: [["four", "micro_ondes"]],
    per: [
      ["Quiche lorraine", { q: 150, u: "g" }],
      ["Salade verte", { q: 50, u: "g" }],
      ["Vinaigrette", { q: 10, u: "ml" }],
    ],
  },
  {
    id: "salade_glaciere", meal: "midi", name: "Salade complète (nécessite glacière)",
    requires: [["glaciere"]],
    per: [
      ["Riz ou pâtes cuites", { q: 120, u: "g" }],
      ["Œufs durs", { q: 1, u: "p" }],
      ["Thon (boîte)", { q: 50, u: "g" }],
      ["Tomates / crudités", { q: 80, u: "g" }],
    ],
  },

  /* --- Dîners --- */
  {
    id: "carbonara", meal: "soir", name: "Pâtes carbonara de bivouac",
    requires: [["rechaud", "feu_bois"], ["popote"]],
    per: [
      ["Pâtes", { q: 110, u: "g" }],
      ["Lardons fumés (sachet)", { q: 50, u: "g" }],
      ["Crème UHT (brique)", { q: 30, u: "ml" }],
      ["Parmesan", { q: 15, u: "g" }],
    ],
  },
  {
    id: "riz_champignons", meal: "soir", name: "Riz crémeux aux champignons",
    requires: [["rechaud", "feu_bois"], ["popote"]],
    per: [
      ["Riz", { q: 90, u: "g" }],
      ["Champignons lyophilisés", { q: 15, u: "g" }],
      ["Crème UHT (brique)", { q: 30, u: "ml" }],
      ["Bouillon cube", { q: 0.5, u: "p" }],
    ],
  },
  {
    id: "puree_saucisses", meal: "soir", name: "Purée + saucisses fumées",
    requires: [["rechaud", "feu_bois"], ["popote"]],
    per: [
      ["Purée déshydratée", { q: 80, u: "g" }],
      ["Lait en poudre", { q: 20, u: "g" }],
      ["Saucisses fumées", { q: 120, u: "g" }],
      ["Fromage râpé", { q: 15, u: "g" }],
    ],
  },
  {
    id: "one_pot_vege", meal: "soir", name: "One-pot pasta végétarien",
    requires: [["rechaud", "feu_bois"], ["popote"]],
    per: [
      ["Pâtes", { q: 100, u: "g" }],
      ["Coulis de tomate (brique)", { q: 50, u: "ml" }],
      ["Légumes lyophilisés", { q: 20, u: "g" }],
      ["Parmesan", { q: 10, u: "g" }],
    ],
  },
  {
    id: "soupe_fromage", meal: "soir", name: "Soupe + pain + fromage fondu",
    requires: [["rechaud", "feu_bois", "bouilloire"]],
    per: [
      ["Soupe déshydratée", { q: 25, u: "g" }],
      ["Pain", { q: 100, u: "g" }],
      ["Fromage à fondre", { q: 60, u: "g" }],
    ],
  },
  {
    id: "fondue", meal: "soir", name: "Fondue savoyarde",
    requires: [["appareil_fondue"]],
    per: [
      ["Fromage à fondue (comté / beaufort / emmental)", { q: 200, u: "g" }],
      ["Pain", { q: 250, u: "g" }],
      ["Vin blanc sec", { q: 60, u: "ml" }],
      ["Pommes de terre", { q: 200, u: "g" }],
      ["Ail + muscade", { q: 5, u: "g" }],
    ],
  },
  {
    id: "raclette", meal: "soir", name: "Raclette",
    requires: [["appareil_raclette"]],
    per: [
      ["Fromage à raclette", { q: 200, u: "g" }],
      ["Pommes de terre", { q: 250, u: "g" }],
      ["Charcuterie (jambon, viande des Grisons)", { q: 80, u: "g" }],
      ["Cornichons + oignons grelots", { q: 30, u: "g" }],
      ["Pain", { q: 100, u: "g" }],
    ],
  },
  {
    id: "tartiflette", meal: "soir", name: "Tartiflette",
    requires: [["four"]],
    per: [
      ["Pommes de terre", { q: 250, u: "g" }],
      ["Reblochon", { q: 125, u: "g" }],
      ["Lardons", { q: 60, u: "g" }],
      ["Oignons", { q: 50, u: "g" }],
      ["Crème fraîche", { q: 20, u: "ml" }],
      ["Vin blanc sec", { q: 30, u: "ml" }],
    ],
  },
  {
    id: "lasagnes", meal: "soir", name: "Lasagnes maison",
    requires: [["four"]],
    per: [
      ["Plaques à lasagnes", { q: 80, u: "g" }],
      ["Viande hachée", { q: 100, u: "g" }],
      ["Coulis de tomate (brique)", { q: 100, u: "ml" }],
      ["Béchamel", { q: 80, u: "ml" }],
      ["Fromage râpé", { q: 20, u: "g" }],
    ],
  },
  {
    id: "poulet_legumes", meal: "soir", name: "Poulet rôti + légumes au four",
    requires: [["four"]],
    per: [
      ["Cuisses de poulet", { q: 200, u: "g" }],
      ["Pommes de terre", { q: 200, u: "g" }],
      ["Carottes", { q: 100, u: "g" }],
      ["Huile d'olive + herbes de Provence", { q: 10, u: "ml" }],
    ],
  },
  {
    id: "grillades", meal: "soir", name: "Brochettes / grillades + semoule",
    requires: [["barbecue", "feu_bois"]],
    per: [
      ["Viande marinée (conservée au frais)", { q: 150, u: "g" }],
      ["Semoule express", { q: 80, u: "g" }],
      ["Légumes à griller", { q: 100, u: "g" }],
      ["Bouillon cube", { q: 0.5, u: "p" }],
    ],
  },
];

/* ===== Moteur du plan repas ===== */
function recipeAvailable(recipe, equipment) {
  return recipe.requires.every((group) => group.some((id) => equipment.includes(id)));
}

function planMeals(inputs) {
  const equipment = inputs.equipment;
  const shopping = new Map();
  const rotation = { pdj: 0, midi: 0, soir: 0 };
  const plan = [];

  const addIngredients = (recipe) => {
    recipe.per.forEach(([label, amt]) => {
      const key = label.toLowerCase();
      const entry = shopping.get(key) || { label, qty: 0, unit: amt.u };
      entry.qty += amt.q * inputs.people;
      shopping.set(key, entry);
    });
  };

  const slots = [
    { type: "pdj", label: "Petits-déjeuners", count: inputs.meals.pdj },
    { type: "midi", label: "Déjeuners", count: inputs.meals.midi },
    { type: "soir", label: "Dîners", count: inputs.meals.soir },
  ];

  slots.forEach((slot) => {
    if (!slot.count || slot.count <= 0) return;
    const candidates = RECIPES.filter((r) => r.meal === slot.type && recipeAvailable(r, equipment));
    if (candidates.length === 0) {
      plan.push({ label: slot.label, count: slot.count, recipes: [] });
      return;
    }
    const recipes = [];
    for (let i = 0; i < slot.count; i++) {
      const recipe = candidates[rotation[slot.type] % candidates.length];
      rotation[slot.type]++;
      recipes.push(recipe);
      addIngredients(recipe);
    }
    plan.push({ label: slot.label, count: slot.count, recipes });
  });

  return { plan, shopping: [...shopping.values()] };
}

/* Recettes verrouillées avec l'équipement actuel, et le matériel qui les débloquerait */
function equipmentHints(equipment) {
  const byMissing = new Map();
  RECIPES.forEach((recipe) => {
    if (recipeAvailable(recipe, equipment)) return;
    const missing = [...new Set(
      recipe.requires
        .filter((group) => !group.some((id) => equipment.includes(id)))
        .map((group) => group[0])
    )];
    const key = missing.join("|");
    if (!byMissing.has(key)) byMissing.set(key, { missing, recipes: [] });
    byMissing.get(key).recipes.push(recipe.name);
  });
  return [...byMissing.values()];
}

function formatAmount(entry) {
  if (entry.unit === "p") return `${Math.round(entry.qty)} pièce${entry.qty > 1 ? "s" : ""}`;
  if (entry.unit === "g") {
    return entry.qty >= 1000 ? `${+(entry.qty / 1000).toFixed(1)} kg` : `${Math.round(entry.qty)} g`;
  }
  if (entry.unit === "ml") {
    return entry.qty >= 1000 ? `${+(entry.qty / 1000).toFixed(1)} L` : `${Math.round(entry.qty)} ml`;
  }
  return `${Math.round(entry.qty)} ${entry.unit}`;
}
