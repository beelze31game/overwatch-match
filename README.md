# OW Match History — V4

Historique personnel des compositions Overwatch 5v5 et 6v6. Choisis le mode dans la navigation latérale : 5v5 (1 tank, 2 DPS, 2 supports) ou 6v6 (2 tanks, 2 DPS, 2 supports). Clique sur les emplacements pour choisir les héros. Clique sur « Moi » sous ton portrait (une seule sélection, dans l’une ou l’autre équipe), puis choisis Victoire, Défaite ou Nul, selon le résultat de **ton équipe**. Termine avec « Enregistrer la partie ».

## GitHub Pages

1. Décompresse le ZIP.
2. Envoie tous les fichiers et le dossier `assets` à la racine de ton dépôt GitHub.
3. Dans **Settings → Pages**, choisis **Deploy from a branch**, puis `main` et `/ (root)`.
4. Ouvre l'adresse GitHub Pages indiquée dans les paramètres.

Tu peux aussi ouvrir `index.html` dans un navigateur. Aucun serveur ni installation de dépendances n'est nécessaire.

Les compositions enregistrées sont conservées dans le stockage local du navigateur (localStorage), sur l'adresse du site. Elles ne sont ni synchronisées entre appareils ni envoyées à GitHub. Effacer les données du site efface l'historique.

Portraits et données des héros : Blizzard Entertainment, via [OverFast API](https://overfast-api.tekrop.fr/docs). Les 55 portraits sont inclus localement (instantané du catalogue obtenu lors de la création). Projet non officiel, sans affiliation à Blizzard.

## Mise à jour V1 / V2 / V3 → V4

Remplace les fichiers du dépôt existant et recharge la même adresse GitHub Pages dans le même navigateur. Toutes tes anciennes parties 5v5 et 6v6 sont conservées. L’historique affiché dépend du mode sélectionné, mais les deux formats sont sauvegardés ensemble. Passer d’un mode à l’autre conserve aussi la composition en cours de chaque mode jusqu’au rechargement de la page.
