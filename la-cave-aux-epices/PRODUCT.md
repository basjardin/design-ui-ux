# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Clients de « La Cave aux Épices », épicerie fine fictive d'une petite ville normande. 35 à 65 ans : gourmets, cuisiniers amateurs, personnes qui cherchent un cadeau (surtout pour Noël). Utilisation surtout sur mobile. Peu à l'aise avec la technique.

Le site est aussi une pièce de portfolio UI/UX : le client est fictif (voir `la-cave-aux-epices/00-brief-client.md`).

## Product Purpose
Site vitrine avec boutique simple : 30 à 40 produits (épices en vrac, thés, huiles, sels rares, coffrets), commande en ligne avec retrait en magasin ou envoi. Objectif mesurable : 20 commandes en ligne par mois au bout de 6 mois.

## Positioning
La gérante, Colette Vasseur, voyage elle-même pour choisir ses épices chez les producteurs. Chaque produit a une origine précise qu'elle a visitée. Aucune autre épicerie ne peut raconter ces voyages-là.

## Operating Context
- Boutique physique ouverte depuis 6 ans. Avant le site : seulement une page Facebook.
- Les clients demandent les produits en ligne ou veulent commander pour Noël.
- Horaires, plan d'accès, téléphone et e-mail visibles sur toutes les pages (pied de page).
- Pas de compte client.

## Capabilities and Constraints
- Pages : accueil (vitrine, sans prix ni panier), boutique (filtres par catégorie), fiche produit, panier (retrait ou envoi), notre histoire, recettes.
- Contenu dans `la-cave-aux-epices/site/assets/js/donnees.js` ; réglages visuels dans `la-cave-aux-epices/site/assets/css/reglages.css`.
- Budget serré : polices gratuites, textures en CSS, pas d'illustration sur mesure coûteuse.
- Délai : prêt avant novembre.
- Paiement, envoi d'e-mails et panier partagé entre pages : non branchés (démonstration).

## Brand Commitments
- Nom : La Cave aux Épices. Pas de logo propre pour l'instant.
- La cliente aime : chaleureux, authentique, couleurs de terre et d'épices.
- Elle n'aime pas : le look « supermarché », les sites froids ou trop modernes.
- Elle veut une identité qui ne ressemble à aucune autre épicerie en ligne.

## Evidence on Hand
- Photos libres (CC0 / domaine public) dans `la-cave-aux-epices/site/assets/img/`, crédits dans `CREDITS.md`. Aucune vraie photo de Colette.
- Textes produits, recettes et histoire : fictifs.
- Pas d'avis clients, pas de chiffres de vente : ne pas en inventer.

## Product Principles
1. L'information principale d'abord : ce que le client mange passe avant tout le reste.
2. Chaque action est écrite en mots, jamais une icône seule.
3. Le voyage de Colette est la preuve d'authenticité : il relie chaque produit à son origine.
4. Dans le doute, supprimer.

## Accessibility & Inclusion
WCAG 2.1 AA : contraste du texte 4,5:1 minimum, zones tactiles de 44 px, texte jamais sous 12 px. Public 35–65 ans peu technophile : libellés explicites.
