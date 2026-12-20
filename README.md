# OW Match History — V2

Historique personnel des compositions Overwatch 5v5 : deux équipes de cinq héros (1 tank, 2 DPS, 2 supports). Clique sur les emplacements pour choisir les héros. Clique sur « Moi » sous ton portrait (une seule sélection, dans l’une ou l’autre équipe), puis choisis Victoire, Défaite ou Nul, selon le résultat de **ton équipe**. Termine avec « Enregistrer la partie ».

## GitHub Pages

1. Décompresse le ZIP.
2. Envoie tous les fichiers et le dossier `assets` à la racine de ton dépôt GitHub.
3. Dans **Settings → Pages**, choisis **Deploy from a branch**, puis `main` et `/ (root)`.
4. Ouvre l'adresse GitHub Pages indiquée dans les paramètres.

Tu peux aussi ouvrir `index.html` dans un navigateur. Aucun serveur ni installation de dépendances n'est nécessaire.

Les compositions enregistrées sont conservées dans le stockage local du navigateur (localStorage), sur l'adresse du site. Elles ne sont ni synchronisées entre appareils ni envoyées à GitHub. Effacer les données du site efface l'historique.

Portraits et données des héros : Blizzard Entertainment, via [OverFast API](https://overfast-api.tekrop.fr/docs). Les 55 portraits sont inclus localement (instantané du catalogue obtenu lors de la création). Projet non officiel, sans affiliation à Blizzard.

## Mise à jour V1 → V2

Remplace les fichiers du dépôt existant et recharge la même adresse GitHub Pages. La V2 utilise la même clé de stockage et conserve les parties de la V1 (sans inventer le résultat ou le joueur des anciennes parties). Les nouvelles parties affichent ton héros en orange et leur résultat dans l’historique.
