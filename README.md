# Design d'interface (UI/UX)

Mes projets de design d'interface, du brief client au site fini.

Chaque projet part d'un **brief client fictif**, inventé pour l'exercice. Il passe par les mêmes étapes :

1. **Brief** : le besoin du client, son public, ses contraintes.
2. **Recherche** : ce qui se fait déjà, ce qui marche, ce qui distingue.
3. **Wireframes** : la structure de chaque page, testée en basse fidélité et cliquable.
4. **Contenu** : vraies photos libres de droits et vrais textes.
5. **Design** : une identité visuelle propre au client, vérifiée (contraste, lisibilité, zones tactiles).

## Projets

### La Cave aux Épices — épicerie fine

> **[Voir le site en ligne](https://basjardin.github.io/design-ui-ux/la-cave-aux-epices/site/)** · [dossier du projet](la-cave-aux-epices/)

Site vitrine et boutique simple pour une épicerie fine de quartier en Normandie.

- **Public** : 35–65 ans, surtout sur mobile, peu à l'aise avec la technique.
- **Défi** : une identité qui ne ressemble à aucune autre épicerie en ligne.
- **Idée** : le site est le *carnet de route* de la gérante, qui voyage pour choisir ses épices. Chaque produit porte le tampon de son pays d'origine, comme un passeport. Les photos sont des timbres, le pied de page une couverture de passeport.
- **Pages** : accueil (vitrine), boutique avec filtres, fiche produit, panier (retrait ou envoi), recettes, notre histoire.
- **Accessibilité** : WCAG 2.1 AA, texte de 16 px minimum, zones tactiles de 44 px, chaque action écrite en mots.

| Fichier | Contenu |
|---|---|
| [`00-brief-client.md`](la-cave-aux-epices/00-brief-client.md) | Le brief du client fictif |
| [`02-recherche-identite-unique.md`](la-cave-aux-epices/02-recherche-identite-unique.md) | Recherche : comment rendre le site unique |
| [`PRODUCT.md`](la-cave-aux-epices/PRODUCT.md) | Fiche produit : public, objectif, contraintes |
| [`site/`](la-cave-aux-epices/site/) | Le site (HTML, CSS, JavaScript, sans framework) |

## Outils

- HTML, CSS et JavaScript, sans framework ni étape de compilation.
- Réglages visuels centralisés (`site/assets/css/reglages.css`) et un panneau « ⚙ Réglages » pour les tester à l'écran.
- Polices libres auto-hébergées : Bricolage Grotesque, Atkinson Hyperlegible, Kalam.
- Photos sous licence CC0 ou domaine public ([crédits](la-cave-aux-epices/site/assets/img/CREDITS.md)).

## Note

Les clients, textes, prix et adresses sont fictifs.
