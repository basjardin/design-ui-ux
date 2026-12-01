# Instructions pour les agents

Ce dépôt regroupe plusieurs projets de design d'interface, un dossier par projet.

Avant tout travail sur un projet, lire son brief (ex. `la-cave-aux-epices/00-brief-client.md`). C'est la source de vérité : le client fictif et son besoin.

Règles :
- Écrire les livrables dans le dossier du projet.
- Répondre à l'utilisateur en français, de façon courte.

## Réflexes d'ergonomie (wireframes)

Avant de poser un bloc, se poser ces questions. Public : 35–65 ans, mobile, peu à l'aise avec la technique.

1. **Information principale d'abord.** Qu'est-ce que le client cherche vraiment ? C'est ce qui est le plus grand et le plus en haut. Exemple : le produit (ce qu'on mange) passe avant le pays d'origine.
2. **Hiérarchie = taille, graisse, ordre, couleur.** « Inverser deux infos » veut dire changer les quatre, pas seulement l'ordre.
3. **Une idée par bloc.** Pas de répétition entre deux blocs de la même page.
4. **Un séparateur = une rupture de sens.** Pas de trait entre deux infos qui vont ensemble (nom du produit et origine).
5. **Chaque mot explique l'action.** « Filtrer par catégorie », « Voir », « Ajouter au panier » : jamais une icône seule.
6. **Proximité = appartenance.** Un bouton doit être visiblement rattaché à son produit (même cadre, même espace).
7. **Espaces = relations.** L'espace dit ce qui va ensemble. Toujours utiliser l'échelle de `site/assets/css/reglages.css`, jamais un px en dur :
   - `--espace-lie` (4) : deux infos liées (nom + prix, nom + origine, étiquette + champ).
   - `--espace-element` (12) : éléments d'un même bloc (photo, texte, bouton) ; sous un titre.
   - `--espace-groupe` (24) : entre deux cartes, deux champs, deux groupes ; au-dessus d'un sous-titre.
   - `--espace-section` (32) : haut et bas d'une section.
   - Intérieur ≤ extérieur : l'espace dans un bloc ne dépasse jamais l'espace autour.
   - Titre : plus d'espace au-dessus qu'en dessous.
   - Zone tactile de 44 px agrandie de façon invisible (`.more::after`), pour ne pas créer d'espace fantôme.
8. **Zones tactiles de 44 px minimum**, texte jamais sous 12 px, et l'info utile pas en tout petit.
9. **Une action = un retour visible.** Un bouton qui n'ouvre pas de page change de texte et de couleur.
10. **Le client commande, pas le visiteur curieux.** Sur la page d'accueil (vitrine), pas de prix ni de panier. Les achats sont sur la boutique.
11. **Un seul endroit pour chaque info partagée** (menu, horaires, téléphone dans `site.js`). Un seul modèle pour chaque élément répété.
12. **Dans le doute, supprimer.** Un bloc qui ne répond pas à une question du client est retiré.
