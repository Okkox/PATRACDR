# Sac Prêt — Check-list de matériel avant départ

Application web autonome (HTML / CSS / JavaScript, aucune dépendance, aucun serveur requis) qui génère une check-list de matériel personnalisée avant une sortie de plein air.

## Fonctionnement

1. **Conditions d'entrée**
   - **Type d'activité** (choix multiple) : Randonnée, Trail, Escalade, Via ferrata, Alpinisme, Ski alpin, Ski de randonnée, Raquettes à neige, Canyonisme, VTT.
   - **Lieu de pratique** : moyenne montagne, haute montagne / glacier, forêt, littoral, canyon / gorges, désert, falaise, plaine.
   - **Conditions météo prévues** (choix multiple) : ensoleillé, pluie, neige, vent fort, froid (gel), chaleur, brouillard.
   - **Durée** : à la journée, bivouac (1 nuit), multi-jours en refuge / gîte.
2. **Check-list générée** : un moteur de règles (`catalog.js`) fusionne les listes de base des activités retenues et y ajoute les éléments déclenchés par le lieu, la météo et la durée, en supprimant les doublons. Les objets sont regroupés par catégorie (vêtements, matériel technique, sécurité, eau & nourriture, divers).
3. **Personnalisation**
   - Cocher chaque objet (barre de progression et message « Sac prêt ! » à 100 %).
   - Ajouter ses propres objets dans la catégorie de son choix.
   - Retirer les objets inutiles ; les personnalisations sont mémorisées dans le navigateur (localStorage) et réappliquées aux sorties suivantes.
   - Bouton « Restaurer la check-list par défaut » pour repartir de zéro.
4. **Export** : copie de la liste dans le presse-papiers et impression optimisée.

## Utilisation

Ouvrir `index.html` dans un navigateur — y compris hors ligne et sur mobile. Aucune installation nécessaire.

## Ajouter une activité ou des règles

Tout le contenu est centralisé dans `catalog.js` :
- `BASE_ACTIVITIES` : check-list de base par activité.
- `PLACES`, `WEATHERS`, `DURATIONS` : règles conditionnelles (objets ajoutés selon le contexte).
- `buildChecklist(inputs)` : fusion avec déduplication par libellé.

La check-list est indicative : vérifier toujours son matériel et les conditions réelles avant le départ.
