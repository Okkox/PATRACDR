# PATRACDR Outdoor — Check-list de matériel avant départ

Application web autonome (HTML / CSS / JavaScript, aucune dépendance, aucun serveur requis) qui génère une check-list de matériel personnalisée avant une sortie de plein air. Titre affiché : **PATRACDR Outdoor**.

## Fonctionnement

1. **Conditions d'entrée**
   - **Type d'activité** (choix multiple) : Randonnée, Trail, Escalade, Via ferrata, Alpinisme, Ski alpin, Ski de randonnée, Raquettes à neige, Canyonisme, VTT.
   - **Lieu de pratique** : moyenne montagne, **station de ski (domaine sécurisé)**, haute montagne / glacier, forêt, littoral, canyon / gorges, désert, falaise, plaine. En station, le matériel technique superflu (crampons, piolet, cordes, harnais, DVA, peaux…) est automatiquement retiré et remplacé par les équivalents du domaine sécurisé (ex. « Skis + bâtons »).
   - **Conditions météo prévues** (choix multiple) : ensoleillé, pluie, neige, vent fort, froid (gel), chaleur, brouillard.
   - **Durée** : à la journée, bivouac (1 nuit), multi-jours en refuge / gîte.
2. **Liste générée** : un moteur de règles (`catalog.js`) fusionne les listes de base des activités retenues et y ajoute les éléments déclenchés par le lieu, la météo et la durée, en supprimant les doublons. Les objets sont regroupés par catégorie (vêtements, matériel technique, sécurité, eau & nourriture, divers).
3. **Filtrage** : recherche multi-mots et filtre par catégorie directement sur la liste générée. Le premier onglet est intitulé **Matériel**.
4. **Personnalisation**
   - Cocher chaque objet (barre de progression et message « Sac prêt ! » à 100 %).
   - Ajouter ses propres objets dans la catégorie de son choix.
   - Retirer les objets inutiles ; les personnalisations sont mémorisées dans le navigateur (localStorage) et réappliquées aux sorties suivantes.
   - Bouton « Restaurer la check-list par défaut » pour repartir de zéro.
5. **Export** : copie de la liste dans le presse-papiers et impression optimisée.

Les listes sont inspirées de références outdoor : glisshop.com (séjour ski : règle des 3 couches, normes casque EN 1077, transport/documents), aureliensanrey.fr (trek itinérant : hygiène, purification d'eau, trousse de secours détaillée) et confort-montagne.fr (alpinisme : matériel de progression, anti-bottes, kit crevasse).

## Onglet Nourriture

Second onglet dédié aux repas :
- **Entrées** : nombre de personnes, nombre de repas (petits-déjeuners, déjeuners, dîners) et équipement de cuisson disponible : matériel de terrain (réchaud, popote, poêle, bouilloire, feu de bois, barbecue, glacière, thermos) **ou équipement d'appartement en station** (plaques, four, micro-ondes, réfrigérateur, appareil à raclette, appareil à fondue, cafetière).
- **L'équipement détermine ce que vous pouvez cuisiner** : chaque recette exige un certain matériel (ex. pâtes carbonara = réchaud + popote ; salade complète = glacière ; grillades = barbecue ou feu de bois). Sans cuisson, le plan reste sur le froid (muesli, sandwich).
- **Plan repas généré** : une recette par repas, en variant (rotation) parmi les recettes réalisables — 24 recettes, dont les repas de station : fondue savoyarde, raclette, tartiflette, lasagnes maison, poulet rôti aux légumes, pâtes bolognaises, croque-monsieur, quiche lorraine, petit-déjeuner copieux.
- **Liste de courses** : quantités calculées par personne et par repas, agrégées sur tous les repas (g → kg, ml → L automatiquement).
- **Suggestions** : indique le matériel à ajouter pour débloquer des recettes supplémentaires.

Tout le contenu repas (recettes, équipement, quantités) est dans `food.js`.

## Onglet Véhicule

Troisième onglet dédié à la voiture et au trajet (`vehicle.js`) :
- **Liste de base permanente** : documents (permis, carte grise, assurance, contrôle technique), sécurité obligatoire (gilets, triangle, roue de secours, câbles de démarrage…), vérifications d'entretien et petit confort.
- **Contextes du trajet** (choix multiples) : **Hiver / montagne** (chaînes, grattoir, lave-glace antigel, booster de démarrage…), **Long trajet** (pauses, itinéraire, collations…), **Transport de matériel** (barres de toit, porte-skis/vélos, arrimage, plaque répéteur…).
- Personnalisation identique à la check-list : cocher, ajouter, retirer, tout est mémorisé (localStorage) ; copie presse-papiers et impression dédiées.

## Utilisation

Ouvrir `index.html` dans un navigateur — y compris hors ligne (double-clic sur le fichier) et sur mobile. Aucune installation nécessaire.

## Application installable (PWA)

L'application est une PWA : `manifest.json`, service worker (`sw.js`, cache hors ligne avec revalidation en arrière-plan) et icônes générées (`assets/icon-*.png`, montagne + soleil sur fond vert sapin).

- **Sur Android (Chrome)** : ouvrir l'app servie en HTTPS (par ex. GitHub Pages) → menu ⋮ → « Ajouter à l'écran d'accueil » / « Installer l'application ». Elle se lance alors en plein écran, comme une vraie app, et fonctionne sans réseau (une première visite est nécessaire pour remplir le cache).
- **Sur iOS (Safari)** : bouton Partager → « Sur l'écran d'accueil ».
- **Pour un APK** : la PWA peut être empaquetée avec [PWABuilder](https://www.pwabuilder.com/) une fois hébergée en HTTPS.
- En local (`http://localhost`) le service worker s'enregistre aussi ; en `file://` il est ignoré, mais l'app reste fonctionnelle hors ligne de façon native.

## Ajouter une activité ou des règles

Tout le contenu est centralisé dans `catalog.js` :
- `BASE_ACTIVITIES` : check-list de base par activité.
- `PLACES`, `WEATHERS`, `DURATIONS` : règles conditionnelles (objets ajoutés selon le contexte).
- `buildChecklist(inputs)` : fusion avec déduplication par libellé.

Le contenu repas est dans `food.js` :
- `COOKING_EQUIPMENT` : équipement de cuisson.
- `RECIPES` : recettes avec équipement requis (`requires`, groupes en OU) et quantités par personne (`per`).
- `planMeals(inputs)` : plan repas + liste de courses agrégée ; `equipmentHints()` : suggestions de matériel.

La check-list est indicative : vérifier toujours son matériel et les conditions réelles avant le départ.

## Interface

Design épuré : bannière photo, **icônes SVG fines de contour** (`icons.js`, traits 1,5 px, aucune dépendance) remplaçant les emojis dans les onglets, chips, catégories et boutons, et typographie de gamme **Futura** (pile `Futura` / `Futura LT BT` / `Century Gothic` avec solutions de repli système, sans webfont téléchargée).
