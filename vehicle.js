"use strict";

/* ===== Catégories véhicule ===== */
const VEHICLE_CATEGORIES = {
  documents: { label: "Documents",             icon: "bag" },
  secu:      { label: "Sécurité obligatoire",  icon: "warning" },
  hiver:     { label: "Hiver & montagne",      icon: "chain" },
  entretien: { label: "Entretien & outillage", icon: "wrench" },
  confort:   { label: "Confort & trajet",      icon: "coffee" },
  transport: { label: "Transport du matériel", icon: "gear" },
};
const VEHICLE_CATEGORY_ORDER = ["documents", "secu", "hiver", "entretien", "confort", "transport"];

function vit(cat, label, note = "") { return { cat, label, note }; }

/* ===== Liste de base, quel que soit le trajet ===== */
const VEHICLE_BASE = [
  /* Documents */
  vit("documents", "Permis de conduire"),
  vit("documents", "Carte grise (certificat d'immatriculation)"),
  vit("documents", "Attestation d'assurance", "+ constat amiable dans la boîte à gants"),
  vit("documents", "Contrôle technique à jour"),

  /* Sécurité obligatoire */
  vit("secu", "Gilets de haute visibilité", "un par passager, accessibles depuis l'habitacle"),
  vit("secu", "Triangle de présignalisation"),
  vit("secu", "Roue de secours + cric + clé de roue", "ou kit anti-crevaison homologué"),
  vit("secu", "Câbles de démarrage"),
  vit("secu", "Lampe torche ou frontale"),
  vit("secu", "Gants + chiffon"),
  vit("secu", "Trousse de premiers secours", "recommandé"),

  /* Entretien */
  vit("entretien", "Pression des pneus vérifiée", "y compris la roue de secours"),
  vit("entretien", "Niveaux vérifiés avant départ", "huile, liquide de refroidissement, freins, lave-glace"),
  vit("entretien", "Plein / recharge effectués avant le départ"),

  /* Confort */
  vit("confort", "Chargeur de téléphone / prise USB"),
  vit("confort", "Lunettes de soleil conducteur"),
  vit("confort", "Sacs poubelle + essuie-tout"),
];

/* ===== Contextes de trajet ===== */
const VEHICLE_CONTEXTS = [
  {
    id: "hiver", label: "Hiver / montagne", icon: "chain",
    items: [
      vit("hiver", "Chaînes à neige ou chaussettes", "obligatoires sur certains axes de montagne (loi montagne)"),
      vit("hiver", "Grattoir + raclette à givre"),
      vit("hiver", "Lave-glace antigel", "résistant jusqu'à -20 °C de préférence"),
      vit("hiver", "Antigel de refroidissement vérifié"),
      vit("hiver", "Balai / pelle à neige"),
      vit("hiver", "Couverture chaude ou couverture de survie"),
      vit("hiver", "Vêtements chauds + bottes dans l'habitacle", "en cas d'immobilisation"),
      vit("hiver", "Booster de démarrage", "le froid fragilise la batterie"),
      vit("hiver", "Sable / gravier ou tapis d'adhérence", "sur neige verglacée"),
    ],
  },
  {
    id: "longtrajet", label: "Long trajet", icon: "road",
    items: [
      vit("longtrajet", "Pause toutes les 2 heures", "chauffeur relais si possible"),
      vit("longtrajet", "Eau + collations dans l'habitacle"),
      vit("longtrajet", "Itinéraire préparé", "péages, aires, stationnement à l'arrivée"),
      vit("longtrajet", "Musique / podcasts téléchargés", "zones sans réseau"),
      vit("longtrajet", "Visibilité vérifiée", "vitres, feux, essuie-glaces"),
    ],
  },
  {
    id: "transport", label: "Transport de matériel", icon: "gear",
    items: [
      vit("transport", "Barres de toit / coffre de toit"),
      vit("transport", "Porte-skis ou porte-vélos"),
      vit("transport", "Sangles + filet d'arrimage", "charge arrimée et non saillante"),
      vit("transport", "Plaque d'immatriculation visible", "plaque répéteur si le porte-vélos la masque"),
      vit("transport", "Bâche / housse de protection"),
    ],
  },
];

/* ===== Moteur de génération ===== */
function buildVehicleChecklist(inputs) {
  const items = [];
  const push = (item) => {
    if (!items.some((x) => x.label.toLowerCase() === item.label.toLowerCase())) {
      items.push(item);
    }
  };
  VEHICLE_BASE.forEach(push);
  inputs.contexts.forEach((id) => {
    const context = VEHICLE_CONTEXTS.find((c) => c.id === id);
    if (context) context.items.forEach(push);
  });
  return items;
}
