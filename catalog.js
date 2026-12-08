"use strict";

/* ===== Catégories ===== */
const CATEGORIES = {
  textile:   { label: "Vêtements & protection", icon: "shirt" },
  technique: { label: "Matériel technique",     icon: "gear" },
  securite:  { label: "Sécurité & orientation", icon: "compass" },
  nourriture:{ label: "Eau & nourriture",       icon: "fork" },
  hygiene:   { label: "Hygiène & confort",      icon: "droplet" },
  transport: { label: "Transport & documents",  icon: "car" },
  divers:    { label: "Divers",                 icon: "bag" },
};
const CATEGORY_ORDER = ["textile", "technique", "securite", "nourriture", "hygiene", "transport", "divers"];

function it(cat, label, note = "", onlyIf = null) { return { cat, label, note, onlyIf }; }

/* ===== Check-lists de base par activité =====
   Sources d'inspiration : glisshop.com (séjour ski), aureliensanrey.fr (trek itinérant),
   confort-montagne.fr (alpinisme). */
const BASE_ACTIVITIES = {
  rando: {
    label: "Randonnée",
    icon: "boot",
    items: [
      it("textile", "Chaussures de randonnée", "adaptées au terrain, montantes si difficile"),
      it("textile", "T-shirt technique respirant", "synthétique ou mérinos, pas de coton"),
      it("textile", "Pantalon ou short de randonnée"),
      it("textile", "Chaussettes de randonnée (plusieurs paires)"),
      it("textile", "Casquette ou chapeau"),
      it("textile", "Veste imperméable type Gore-Tex"),
      it("textile", "Polaire légère et/ou épaisse"),
      it("textile", "Tour de cou / foulard"),
      it("technique", "Sac à dos 20–30 L"),
      it("technique", "Bâtons de randonnée", "selon le relief"),
      it("securite", "Carte topographique + boussole ou GPS"),
      it("securite", "Téléphone chargé + batterie externe", "contacts météo et secours"),
      it("securite", "Trousse de premiers secours", "pansements ampoules, désinfectant, sparadrap, paracétamol, ciseaux"),
      it("securite", "Pince à tiques"),
      it("securite", "Lampe frontale + piles de rechange"),
      it("securite", "Sifflet"),
      it("securite", "Couverture de survie"),
      it("securite", "Filtre à eau ou pastilles de purification"),
      it("nourriture", "Eau (1,5 à 2 L)"),
      it("nourriture", "Pique-nique / encas"),
      it("nourriture", "Barres de céréales"),
      it("hygiene", "Brosse à dents + dentifrice"),
      it("hygiene", "Savon biodégradable"),
      it("hygiene", "Serviette microfibre"),
      it("hygiene", "Papier toilette + sac de congélation"),
      it("divers", "Lunettes de soleil"),
      it("divers", "Crème solaire SPF 50+"),
      it("divers", "Couteau multifonction"),
      it("divers", "Sac poubelle"),
      it("divers", "Jumelles / appareil photo", "optionnel"),
    ],
  },
  trail: {
    label: "Trail",
    icon: "run",
    items: [
      it("textile", "Chaussures de trail"),
      it("textile", "T-shirt technique respirant"),
      it("textile", "Casquette ou bandeau"),
      it("textile", "Coupe-vent léger"),
      it("technique", "Sac ou gilet d'hydratation"),
      it("technique", "Bâtons de trail", "optionnel"),
      it("securite", "Téléphone chargé + batterie externe"),
      it("securite", "Trousse de premiers secours", "dont pansements ampoules / élastoplast"),
      it("securite", "Lampe frontale", "si sortie longue ou fin de journée"),
      it("securite", "Couverture de survie"),
      it("divers", "Lunettes de soleil"),
      it("divers", "Crème solaire SPF 50+"),
      it("nourriture", "Eau (0,5 à 1 L / heure d'effort)"),
      it("nourriture", "Gels / barres énergétiques"),
    ],
  },
  escalade: {
    label: "Escalade",
    icon: "climb",
    items: [
      it("technique", "Chaussures d'approche"),
      it("technique", "Chaussons d'escalade"),
      it("technique", "Baudrier"),
      it("technique", "Casque d'escalade"),
      it("technique", "Corde 60–70 m", "selon les voies prévues"),
      it("technique", "Jeu de dégaines (12–15)"),
      it("technique", "Descendeur + mousqueton HMS"),
      it("technique", "Longe + 2 mousquetons à vis"),
      it("technique", "Sangles + mousquetons", "relais / rab"),
      it("technique", "Sac à magnésie + magnésie"),
      it("technique", "Brosse à chaussons / prises"),
      it("technique", "Sac à dos 30 L"),
      it("securite", "Topo (livre ou application)"),
      it("securite", "Trousse de premiers secours"),
      it("textile", "Coupe-vent"),
      it("nourriture", "Eau (1,5 à 2 L)"),
      it("nourriture", "Encas"),
      it("divers", "Crème solaire SPF 50+"),
      it("divers", "Lunettes de soleil"),
      it("divers", "Bloc : crash pad", "si session bloc"),
    ],
  },
  viaferrata: {
    label: "Via ferrata",
    icon: "carabiner",
    items: [
      it("technique", "Casque"),
      it("technique", "Longe via ferrata (type Y avec absorbeur)"),
      it("technique", "Baudrier"),
      it("technique", "Mousqueton à vis + sangle", "auto-assurance aux relais"),
      it("technique", "Poulie + corde de rappel", "si passage en rappel prévu"),
      it("textile", "Gants légers", "protection des mains sur les câbles"),
      it("textile", "Chaussures de randonnée"),
      it("textile", "Coupe-vent"),
      it("technique", "Sac à dos léger 15–20 L"),
      it("securite", "Topo / descriptif de la via"),
      it("securite", "Trousse de premiers secours"),
      it("nourriture", "Eau (1,5 L)"),
      it("nourriture", "Encas"),
      it("divers", "Crème solaire SPF 50+"),
    ],
  },
  alpinisme: {
    label: "Alpinisme",
    icon: "mountain",
    items: [
      it("textile", "Casquette ou chapeau", "soleil en altitude"),
      it("textile", "Bonnet fin sans pompon", "pour passer sous le casque"),
      it("textile", "Tour de cou / buff"),
      it("textile", "Sous-vêtement technique", "manches courtes ou longues"),
      it("textile", "Polaire légère"),
      it("textile", "Doudoune légère", "couche chaude en altitude"),
      it("textile", "Veste imperméable type Gore-Tex", "avec capuche, respirante"),
      it("textile", "Pantalon léger d'approche"),
      it("textile", "Surpantalon imperméable"),
      it("textile", "Chaussures d'alpinisme techniques cramponnables", "imperméables et chaudes"),
      it("textile", "Chaussettes techniques"),
      it("textile", "Gants légers"),
      it("textile", "Gants chauds"),
      it("textile", "Guêtres ou stop-tout"),
      it("technique", "Casque d'alpinisme"),
      it("technique", "Baudrier"),
      it("technique", "Crampons + anti-bottes", "réglés sur les chaussures"),
      it("technique", "Piolet classique"),
      it("technique", "Mousquetons à vis"),
      it("technique", "Sangle 1 m 20"),
      it("technique", "Kit secours en crevasse", "selon la course (avis du guide)"),
      it("technique", "Bâtons de marche à rondelle large", "télescopiques, printemps/neige"),
      it("technique", "Sac à dos 30–40 L"),
      it("divers", "Lunettes glacier classe 4 ou 5"),
      it("divers", "Crème solaire SPF 50+", "écran total"),
      it("divers", "Baume à lèvres"),
      it("divers", "Couteau de poche"),
      it("securite", "Lampe frontale"),
      it("securite", "Carte / topo de la course"),
      it("securite", "Téléphone chargé + cordons de recharge"),
      it("securite", "Pharmacie personnelle"),
      it("nourriture", "Gourde (1 L minimum / personne)"),
      it("nourriture", "Vivres de course"),
      it("transport", "Papiers d'identité + justificatif d'assurance"),
      it("divers", "Carnet + crayon"),
    ],
  },
  ski_alpin: {
    label: "Ski alpin",
    icon: "ski",
    items: [
      it("technique", "Skis + fixations + bâtons", "réglages DIN et carres vérifiés avant départ"),
      it("technique", "Chaussures de ski"),
      it("technique", "Casque norme EN 1077", "technologie MIPS conseillée"),
      it("technique", "Masque de ski + lunettes de soleil"),
      it("technique", "Sac à dos avec porte-skis", "18–28 L"),
      it("textile", "Veste de ski imperméable et respirante", "indice ≥ 10 000 mm"),
      it("textile", "Pantalon de ski", "guêtres pare-neige intégrées"),
      it("textile", "Sous-vêtements techniques (haut + bas)", "3–4 paires, mérinos ou synthétique, pas de coton"),
      it("textile", "Polaire ou doudoune légère", "2–3 pièces, règle des 3 couches"),
      it("textile", "Chaussettes de ski", "3–4 paires"),
      it("textile", "Gants ou moufles imperméables + sous-gants", "sous-gants mérinos pour les frileux"),
      it("textile", "Bonnet fin sous casque + tour de cou"),
      it("securite", "DVA + sonde + pelle", "hors-piste, à vérifier avant chaque sortie"),
      it("securite", "Sac airbag", "hors-piste"),
      it("securite", "Protection dorsale", "indispensable freeride / snowpark"),
      it("securite", "Protège-poignets", "snowboard"),
      it("nourriture", "Gourde isotherme"),
      it("nourriture", "Barres énergétiques"),
      it("divers", "Forfait de ski"),
      it("divers", "Antivol / cadenas skis"),
      it("divers", "Crème solaire SPF 50+"),
      it("divers", "Baume à lèvres"),
      it("divers", "Crème hydratante après-soleil"),
      it("divers", "Sacs plastique pour vêtements mouillés"),
      it("hygiene", "Trousse premiers secours", "pansements, antalgiques, arnica en gel, médicaments personnels"),
      it("hygiene", "Serviette de toilette"),
      it("hygiene", "Après-ski ou chaussures de détente"),
      it("hygiene", "Pyjama + vêtements cocooning"),
      it("hygiene", "Maillot de bain", "piscine / spa"),
      it("transport", "Carte d'identité + carte Vitale", "+ carte européenne assurance maladie à l'étranger"),
      it("transport", "Réservations hébergement + assurance"),
      it("transport", "Permis de conduire"),
      it("transport", "Chaînes à neige", "obligatoires du 1er novembre au 31 mars, à tester avant"),
      it("transport", "Grattoir + lave-glace hiver"),
      it("transport", "Triangle de signalisation + gilet jaune"),
      it("transport", "Chargeurs + batterie externe"),
    ],
  },
  ski_rando: {
    label: "Ski de randonnée",
    icon: "skitour",
    items: [
      it("technique", "Skis + fixations + peaux d'ascension"),
      it("technique", "Chaussures de ski de randonnée"),
      it("technique", "Bâtons + couteaux à neige"),
      it("technique", "Crampons + piolet", "selon l'itinéraire"),
      it("technique", "Harnais léger + mousqueton à vis", "passage glacier"),
      it("securite", "DVA + sonde + pelle", "indispensable hors domaine sécurisé"),
      it("securite", "Trousse de premiers secours + couverture de survie"),
      it("securite", "Lampe frontale"),
      it("securite", "Carte / GPS + itinéraire relevé"),
      it("securite", "Téléphone chargé + batterie externe"),
      it("technique", "Sac à dos 30–40 L"),
      it("technique", "Casque"),
      it("textile", "Masque + lunettes de soleil"),
      it("textile", "Gants + bonnet"),
      it("textile", "Sous-vêtements techniques + doudoune"),
      it("textile", "Veste imperméable type Gore-Tex"),
      it("technique", "Peaux de rechange / kit d'auto-collage"),
      it("nourriture", "Thermos + eau"),
      it("nourriture", "Nourriture d'effort"),
      it("divers", "Crème solaire SPF 50+ + baume à lèvres"),
    ],
  },
  raquettes: {
    label: "Raquettes à neige",
    icon: "snowshoe",
    items: [
      it("technique", "Raquettes + bâtons"),
      it("textile", "Chaussures hiver / imperméables"),
      it("textile", "Guêtres"),
      it("textile", "Couches chaudes (polaire, doudoune)"),
      it("textile", "Gants + bonnet"),
      it("textile", "Veste imperméable type Gore-Tex"),
      it("securite", "DVA + sonde + pelle", "si itinéraire en pente"),
      it("securite", "Carte / GPS + itinéraire relevé"),
      it("securite", "Trousse de premiers secours + couverture de survie"),
      it("securite", "Lampe frontale"),
      it("nourriture", "Thermos de boisson chaude"),
      it("nourriture", "Eau + encas"),
      it("divers", "Lunettes de soleil / masque"),
      it("divers", "Crème solaire SPF 50+"),
    ],
  },
  canyon: {
    label: "Canyonisme",
    icon: "wave",
    items: [
      it("technique", "Combinaison néoprène", "5 mm si eau froide"),
      it("technique", "Cagoule + gants néoprène", "si canyon froid"),
      it("technique", "Casque de canyon"),
      it("technique", "Baudrier + longe"),
      it("technique", "Descendeur (figure 8 / pirana) + mousquetons à vis"),
      it("technique", "Corde de canyon + sac de corde"),
      it("technique", "Corde de secours"),
      it("technique", "Sac étanche + bidon"),
      it("textile", "Chaussures de canyon"),
      it("textile", "Affaires de rechange pour l'après"),
      it("securite", "Topo du canyon + cotation vérifiée"),
      it("securite", "Sifflet"),
      it("securite", "Trousse de premiers secours étanche"),
      it("nourriture", "Eau + pique-nique étanche"),
      it("divers", "Météo / débit vérifiés", "risque de crue"),
    ],
  },
  vtt: {
    label: "VTT",
    icon: "bike",
    items: [
      it("technique", "Casque"),
      it("technique", "Gants"),
      it("technique", "Lunettes"),
      it("technique", "Kit réparation (multi-outil, démonte-pneus, rustines)"),
      it("technique", "Chambre à air / kit tubeless + pompe"),
      it("divers", "Genouillères", "optionnel"),
      it("divers", "Crème solaire SPF 50+"),
      it("securite", "Téléphone chargé + batterie externe"),
      it("securite", "Trousse de premiers secours"),
      it("securite", "Trace GPS / itinéraire"),
      it("nourriture", "Bidon d'eau + porte-bidon"),
      it("nourriture", "Barres / gels"),
    ],
  },
};

/* ===== Lieux de pratique =====
   « excludes » : mots-clés d'objets à retirer (ex. matériel technique hors domaine
   sécurisé en station) ; « replaceWith » propose un équivalent de station. */
const PLACES = [
  { id: "moyenne_montagne", label: "Moyenne montagne", items: [] },
  {
    id: "station_ski", label: "Station de ski (domaine sécurisé)",
    items: [
      it("divers", "Forfait de ski", "domaine sécurisé", ["ski_alpin", "ski_rando", "raquettes"]),
      it("divers", "Application de la station", "météo, pistes ouvertes, horaires des remontées"),
    ],
    excludes: [
      { keyword: "crampons" },
      { keyword: "piolet" },
      { keyword: "corde" },
      { keyword: "harnais" },
      { keyword: "mouflage" },
      { keyword: "anti-bottes" },
      { keyword: "sangle 1 m 20" },
      { keyword: "kit secours en crevasse" },
      { keyword: "peaux d'ascension", replaceWith: "Skis + bâtons (domaine sécurisé)" },
      { keyword: "peaux de rechange" },
      { keyword: "couteaux à neige", replaceWith: "Bâtons" },
      { keyword: "DVA" },
      { keyword: "airbag" },
    ],
  },
  {
    id: "haute_montagne", label: "Haute montagne / glacier",
    items: [
      it("technique", "Crampons + anti-bottes", "si terrain glaciaire"),
      it("technique", "Piolet"),
      it("technique", "Corde + kit mouflage", "progression et secours en glacier"),
      it("textile", "Guêtres ou stop-tout"),
      it("divers", "Lunettes glacier classe 4 ou 5"),
    ],
  },
  {
    id: "foret", label: "Forêt",
    items: [
      it("hygiene", "Répulsif anti-moustiques / tiques"),
      it("securite", "Carte du secteur", "sentiers peu balisés"),
    ],
  },
  {
    id: "littoral", label: "Littoral / bord de mer",
    items: [
      it("divers", "Crème solaire SPF 50+ + après-soleil"),
      it("nourriture", "Eau supplémentaire (pas de point d'eau)"),
    ],
  },
  {
    id: "canyon_lieu", label: "Canyon / gorges",
    items: [
      it("securite", "Vérification météo + débit d'eau", "risque de crue"),
      it("technique", "Sac étanche"),
    ],
  },
  {
    id: "desert", label: "Désert / zone aride",
    items: [
      it("nourriture", "Eau (3 L minimum / jour)"),
      it("divers", "Chapeau à larges bords + baume à lèvres"),
      it("textile", "Couches chaudes pour les nuits", "fortes amplitudes thermiques"),
    ],
  },
  { id: "falaise", label: "Falaise / site d'escalade", items: [] },
  { id: "plaine", label: "Plaine / campagne", items: [] },
];

/* ===== Météo prévue ===== */
const WEATHERS = [
  {
    id: "soleil", label: "Ensoleillé", icon: "sun",
    items: [
      it("divers", "Crème solaire SPF 50+"),
      it("divers", "Lunettes de soleil"),
      it("nourriture", "Eau supplémentaire"),
    ],
  },
  {
    id: "pluie", label: "Pluie", icon: "rain",
    items: [
      it("textile", "Veste imperméable type Gore-Tex"),
      it("textile", "Surpantalon imperméable"),
      it("technique", "Housse de pluie / sacs étanches", "protection du sac et des affaires"),
      it("textile", "Casquette à visière"),
      it("divers", "Vêtements de rechange dans la voiture"),
    ],
  },
  {
    id: "neige", label: "Neige", icon: "snow",
    items: [
      it("textile", "Gants chauds + bonnet"),
      it("textile", "Lunettes / masque"),
      it("textile", "Couches chaudes supplémentaires"),
      it("textile", "Guêtres ou stop-tout"),
    ],
  },
  {
    id: "vent", label: "Vent fort", icon: "wind",
    items: [
      it("textile", "Coupe-vent"),
      it("textile", "Tour de cou / buff"),
    ],
  },
  {
    id: "froid", label: "Froid (gel)", icon: "cold",
    items: [
      it("textile", "Gants chauds + bonnet"),
      it("textile", "Sous-vêtements thermiques", "mérinos ou synthétique, pas de coton"),
      it("nourriture", "Thermos de boisson chaude"),
      it("securite", "Couverture de survie"),
      it("divers", "Chaufferettes", "optionnel, pour les extrémités"),
    ],
  },
  {
    id: "chaleur", label: "Chaleur (> 25 °C)", icon: "heat",
    items: [
      it("nourriture", "Eau supplémentaire (+1 L)"),
      it("divers", "Casquette ou chapeau"),
      it("divers", "Crème solaire SPF 50+"),
    ],
  },
  {
    id: "brouillard", label: "Brouillard", icon: "fog",
    items: [
      it("securite", "Lampe frontale"),
      it("securite", "Carte topographique + boussole ou GPS", "visibilité réduite"),
      it("textile", "Vêtement visible / couleur vive"),
    ],
  },
];

/* ===== Durée de la sortie ===== */
const DURATIONS = [
  { id: "journee", label: "À la journée", items: [] },
  {
    id: "bivouac", label: "Bivouac (1 nuit)",
    items: [
      it("technique", "Sac à dos 40–60 L"),
      it("technique", "Tente légère ou tarp"),
      it("technique", "Sac de couchage adapté à la saison + matelas isolant"),
      it("technique", "Coussin / oreiller gonflable", "optionnel, pour le confort"),
      it("technique", "Réchaud + combustible"),
      it("technique", "Allumettes ou briquet"),
      it("technique", "Popote + ustensiles (fourchette, cuillère, couteau)"),
      it("securite", "Lampe frontale + piles de rechange"),
      it("securite", "Batterie externe de capacité suffisante"),
      it("nourriture", "Dîner + petit-déjeuner", "lyophilisé ou non périssable"),
      it("nourriture", "Gourde supplémentaire / capacité d'eau totale"),
      it("hygiene", "Savon biodégradable"),
      it("hygiene", "Brosse à dents + dentifrice"),
      it("hygiene", "Serviette microfibre + gant de toilette"),
      it("hygiene", "Papier toilette + sac de congélation"),
      it("divers", "Sacs à déchets"),
    ],
  },
  {
    id: "refuge", label: "Multi-jours en refuge / gîte",
    items: [
      it("technique", "Sac à dos 40 L"),
      it("technique", "Drap-sac (sac à viande)", "indispensable en refuge gardé"),
      it("securite", "Lampe frontale"),
      it("hygiene", "Trousse de toilette + petite serviette"),
      it("hygiene", "Bouchons d'oreilles", "pour mieux dormir en refuge"),
      it("transport", "Monnaie / CB + carte de refuge"),
      it("textile", "Affaires de rechange légères"),
      it("nourriture", "Pique-niques des jours suivants"),
    ],
  },
];

/* ===== Moteur de génération ===== */
function findRule(collection, id) {
  const found = Array.isArray(collection)
    ? collection.find((x) => x.id === id)
    : collection[id];
  return found ? found.items : [];
}

function buildChecklist(inputs) {
  const items = [];
  const push = (item) => {
    if (!items.some((x) => x.label.toLowerCase() === item.label.toLowerCase())) {
      items.push(item);
    }
  };
  inputs.activities.forEach((id) => findRule(BASE_ACTIVITIES, id).forEach(push));
  findRule(PLACES, inputs.place)
    .filter((item) => !Array.isArray(item.onlyIf) || item.onlyIf.some((a) => inputs.activities.includes(a)))
    .forEach(push);
  inputs.weather.forEach((id) => findRule(WEATHERS, id).forEach(push));
  findRule(DURATIONS, inputs.duration).forEach(push);

  const place = PLACES.find((p) => p.id === inputs.place);
  if (!place || !Array.isArray(place.excludes)) return items;

  const result = [];
  items.forEach((item) => {
    const rule = place.excludes.find((e) =>
      item.label.toLowerCase().includes(e.keyword.toLowerCase())
    );
    if (!rule) {
      result.push(item);
      return;
    }
    if (rule.replaceWith &&
        !result.some((i) => i.label.toLowerCase() === rule.replaceWith.toLowerCase())) {
      result.push(it(item.cat, rule.replaceWith, "adapté au domaine sécurisé"));
    }
  });
  return result;
}
