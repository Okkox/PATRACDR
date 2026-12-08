"use strict";

/* ===== Catégories ===== */
const CATEGORIES = {
  textile:   { label: "Vêtements & protection", icon: "🧥" },
  technique: { label: "Matériel technique",     icon: "⚙️" },
  securite:  { label: "Sécurité & orientation", icon: "🧭" },
  nourriture:{ label: "Eau & nourriture",       icon: "🥗" },
  divers:    { label: "Divers",                 icon: "🎒" },
};
const CATEGORY_ORDER = ["textile", "technique", "securite", "nourriture", "divers"];

function it(cat, label, note = "") { return { cat, label, note }; }

/* ===== Check-lists de base par activité ===== */
const BASE_ACTIVITIES = {
  rando: {
    label: "Randonnée",
    icon: "🥾",
    items: [
      it("textile", "Chaussures de randonnée", "montantes si terrain difficile"),
      it("textile", "Casquette ou chapeau"),
      it("textile", "Coupe-vent / veste imperméable"),
      it("textile", "Polaire ou softshell"),
      it("textile", "Chaussettes de rechange"),
      it("technique", "Sac à dos 20–30 L"),
      it("technique", "Bâtons de randonnée", "selon le relief"),
      it("securite", "Carte IGN + boussole ou GPS"),
      it("securite", "Téléphone chargé + batterie externe"),
      it("securite", "Trousse de premiers secours"),
      it("securite", "Lampe frontale"),
      it("securite", "Sifflet"),
      it("securite", "Couverture de survie"),
      it("divers", "Lunettes de soleil"),
      it("divers", "Crème solaire"),
      it("divers", "Couteau"),
      it("divers", "Sac poubelle"),
      it("nourriture", "Eau (1,5 à 2 L)"),
      it("nourriture", "Pique-nique / encas"),
      it("nourriture", "Barres de céréales"),
    ],
  },
  trail: {
    label: "Trail",
    icon: "🏃",
    items: [
      it("textile", "Chaussures de trail"),
      it("textile", "Casquette ou bandeau"),
      it("textile", "Coupe-vent léger"),
      it("technique", "Sac ou gilet d'hydratation"),
      it("technique", "Bâtons de trail", "optionnel"),
      it("securite", "Téléphone chargé + batterie externe"),
      it("securite", "Trousse de premiers secours", "dont élastoplast pour ampoules"),
      it("securite", "Lampe frontale", "si sortie longue ou fin de journée"),
      it("securite", "Couverture de survie"),
      it("divers", "Lunettes de soleil"),
      it("divers", "Crème solaire"),
      it("nourriture", "Eau (0,5 à 1 L / heure d'effort)"),
      it("nourriture", "Gels / barres énergétiques"),
    ],
  },
  escalade: {
    label: "Escalade",
    icon: "🧗",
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
      it("divers", "Crème solaire"),
      it("divers", "Lunettes de soleil"),
      it("divers", "Bloc : crash pad", "si session bloc"),
    ],
  },
  viaferrata: {
    label: "Via ferrata",
    icon: "🪝",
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
      it("divers", "Crème solaire"),
    ],
  },
  alpinisme: {
    label: "Alpinisme",
    icon: "🏔️",
    items: [
      it("technique", "Casque"),
      it("technique", "Baudrier"),
      it("technique", "Crampons", "adaptés aux chaussures"),
      it("technique", "Piolet"),
      it("technique", "Chaussures d'alpinisme"),
      it("technique", "Corde (simple ou 2 × 50 m)"),
      it("technique", "Broches / coinceurs + dégaines", "selon la course"),
      it("technique", "Mousquetons à vis"),
      it("technique", "Prusik + sangles", "remontée sur corde / assurance"),
      it("technique", "Sac à dos 35–45 L"),
      it("textile", "Sous-vêtements thermiques"),
      it("textile", "Doudoune"),
      it("textile", "Veste + pantalon hardshell"),
      it("textile", "Guêtres"),
      it("textile", "Gants chauds + gants fins de rechange"),
      it("textile", "Bonnet"),
      it("divers", "Lunettes catégorie 4"),
      it("divers", "Crème solaire + baume à lèvres"),
      it("securite", "Lampe frontale"),
      it("securite", "Carte + boussole / GPS"),
      it("securite", "Trousse de premiers secours + couverture de survie"),
      it("securite", "Téléphone chargé + batterie externe"),
      it("nourriture", "Thermos de boisson chaude"),
      it("nourriture", "Eau + nourriture d'effort"),
      it("technique", "Raquettes à neige", "approche hivernale"),
    ],
  },
  ski_alpin: {
    label: "Ski alpin",
    icon: "🎿",
    items: [
      it("technique", "Skis + bâtons + chaussures"),
      it("technique", "Casque"),
      it("technique", "Masque + lunettes de soleil"),
      it("textile", "Veste + pantalon de ski"),
      it("textile", "Sous-vêtements thermiques"),
      it("textile", "Chaussettes de ski"),
      it("textile", "Moufles / gants"),
      it("textile", "Bonnet / bandeau"),
      it("divers", "Forfait de ski"),
      it("divers", "Antivol / cadenas skis"),
      it("divers", "Crème solaire"),
      it("securite", "Protège-dos", "conseillé"),
      it("securite", "DVA + sonde + pelle", "hors-piste"),
      it("securite", "Sac airbag", "hors-piste"),
      it("nourriture", "Eau + encas"),
    ],
  },
  ski_rando: {
    label: "Ski de randonnée",
    icon: "⛷️",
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
      it("textile", "Sous-vêtements thermiques + doudoune"),
      it("textile", "Veste imperméable"),
      it("technique", "Peaux de rechange / kit d'auto-collage"),
      it("nourriture", "Thermos + eau"),
      it("nourriture", "Nourriture d'effort"),
      it("divers", "Crème solaire + baume à lèvres"),
    ],
  },
  raquettes: {
    label: "Raquettes à neige",
    icon: "❄️",
    items: [
      it("technique", "Raquettes + bâtons"),
      it("textile", "Chaussures hiver / imperméables"),
      it("textile", "Guêtres"),
      it("textile", "Couches chaudes (polaire, doudoune)"),
      it("textile", "Gants + bonnet"),
      it("textile", "Veste imperméable"),
      it("securite", "DVA + sonde + pelle", "si itinéraire en pente"),
      it("securite", "Carte / GPS + itinéraire relevé"),
      it("securite", "Trousse de premiers secours + couverture de survie"),
      it("securite", "Lampe frontale"),
      it("nourriture", "Thermos de boisson chaude"),
      it("nourriture", "Eau + encas"),
      it("divers", "Lunettes de soleil / masque"),
      it("divers", "Crème solaire"),
    ],
  },
  canyon: {
    label: "Canyonisme",
    icon: "🌊",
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
    icon: "🚵",
    items: [
      it("technique", "Casque"),
      it("technique", "Gants"),
      it("technique", "Lunettes"),
      it("technique", "Kit réparation (multi-outil, démonte-pneus, rustines)"),
      it("technique", "Chambre à air / kit tubeless + pompe"),
      it("divers", "Genouillères", "optionnel"),
      it("divers", "Crème solaire"),
      it("securite", "Téléphone chargé + batterie externe"),
      it("securite", "Trousse de premiers secours"),
      it("securite", "Trace GPS / itinéraire"),
      it("nourriture", "Bidon d'eau + porte-bidon"),
      it("nourriture", "Barres / gels"),
    ],
  },
};

/* ===== Lieux de pratique ===== */
const PLACES = [
  { id: "moyenne_montagne", label: "Moyenne montagne", items: [] },
  {
    id: "haute_montagne", label: "Haute montagne / glacier",
    items: [
      it("technique", "Crampons + piolet", "si terrain glaciaire"),
      it("technique", "Corde d'escalade en glacier + matériel de mouflage"),
      it("textile", "Guêtres"),
      it("divers", "Lunettes catégorie 4"),
    ],
  },
  {
    id: "foret", label: "Forêt",
    items: [
      it("divers", "Répulsif anti-moustiques / tiques"),
      it("securite", "Carte du secteur (sentiers peu balisés)"),
    ],
  },
  {
    id: "littoral", label: "Littoral / bord de mer",
    items: [
      it("divers", "Crème solaire indice élevé + après-soleil"),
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
      it("securite", "Protection thermique (nuits froides)"),
    ],
  },
  { id: "falaise", label: "Falaise / site d'escalade", items: [] },
  { id: "plaine", label: "Plaine / campagne", items: [] },
];

/* ===== Météo prévue ===== */
const WEATHERS = [
  {
    id: "soleil", label: "☀️ Ensoleillé",
    items: [
      it("divers", "Crème solaire"),
      it("divers", "Lunettes de soleil"),
      it("nourriture", "Eau supplémentaire"),
    ],
  },
  {
    id: "pluie", label: "🌧️ Pluie",
    items: [
      it("textile", "Veste imperméable + surpantalon"),
      it("technique", "Housse de pluie pour sac / sacs étanches"),
      it("textile", "Casquette à visière"),
      it("divers", "Vêtements de rechange dans la voiture"),
    ],
  },
  {
    id: "neige", label: "🌨️ Neige",
    items: [
      it("textile", "Bonnet + gants"),
      it("textile", "Lunettes / masque"),
      it("textile", "Couches chaudes supplémentaires"),
      it("textile", "Guêtres"),
    ],
  },
  {
    id: "vent", label: "💨 Vent fort",
    items: [
      it("textile", "Coupe-vent"),
      it("textile", "Bonnet / cache-cou"),
    ],
  },
  {
    id: "froid", label: "🥶 Froid (gel)",
    items: [
      it("textile", "Gants chauds + bonnet"),
      it("textile", "Sous-vêtements thermiques"),
      it("nourriture", "Thermos de boisson chaude"),
      it("securite", "Couverture de survie"),
    ],
  },
  {
    id: "chaleur", label: "🔥 Chaleur (> 25 °C)",
    items: [
      it("nourriture", "Eau supplémentaire (+1 L)"),
      it("divers", "Casquette + crème solaire"),
      it("divers", "Chapeau / protection nuque"),
    ],
  },
  {
    id: "brouillard", label: "🌫️ Brouillard",
    items: [
      it("securite", "Lampe frontale"),
      it("securite", "Carte + boussole / GPS", "visibilité réduite"),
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
      it("technique", "Tente ou tarp"),
      it("technique", "Duvet + matelas de sol"),
      it("technique", "Réchaud + gaz + popote + couverts"),
      it("securite", "Lampe frontale + piles de rechange"),
      it("securite", "Batterie externe de capacité suffisante"),
      it("nourriture", "Dîner + petit-déjeuner"),
      it("nourriture", "Gourde supplémentaire / capacité d'eau totale"),
      it("divers", "Savon biodégradable + sacs à déchets"),
    ],
  },
  {
    id: "refuge", label: "Multi-jours en refuge / gîte",
    items: [
      it("technique", "Sac à dos 40 L"),
      it("technique", "Drap de sac (duvet de refuge)"),
      it("securite", "Lampe frontale"),
      it("divers", "Bouchons d'oreilles"),
      it("divers", "Monnaie / CB + carte de refuge"),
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
  findRule(PLACES, inputs.place).forEach(push);
  inputs.weather.forEach((id) => findRule(WEATHERS, id).forEach(push));
  findRule(DURATIONS, inputs.duration).forEach(push);
  return items;
}
