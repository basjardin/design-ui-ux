/* DONNÉES DU SITE : produits, recettes, voyages. Un seul endroit pour tout le contenu.
   Ajouter un produit = ajouter un bloc dans PRODUITS. Toutes les pages suivent.
   Photos : assets/img/ (crédits dans assets/img/CREDITS.md). Textes fictifs. */

const IMG = 'assets/img/';

const CATEGORIES = {
  coffrets: { nom: 'Coffrets', img: 'cat-coffrets.jpg' },
  epices:   { nom: 'Épices',   img: 'cat-epices.jpg' },
  thes:     { nom: 'Thés',     img: 'cat-thes.jpg' },
  huiles:   { nom: 'Huiles',   img: 'cat-huiles.jpg' },
  sels:     { nom: 'Sels',     img: 'cat-sels.jpg' }
};

const PRODUITS = [
  { id: 'coffret-decouverte', pays: 'Normandie', cat: 'coffrets', nom: 'Coffret découverte',
    formats: [{ nom: '6 épices en boîtes métal', prix: 34 }],
    desc: "Six épices pour bien débuter : curcuma, cumin, paprika fumé, cannelle, poivre noir et ras el hanout. Chaque boîte porte une étiquette écrite à la main.",
    usage: "Un petit carnet est glissé dans le coffret : une idée de recette par épice.",
    origine: "Inde, Maroc et Espagne. Sélection de la boutique.", photoOrigine: 'marche-epices.jpg',
    recette: 'poulet-curcuma' },
  { id: 'coffret-the', pays: 'Normandie', cat: 'coffrets', nom: 'Coffret thés du monde',
    formats: [{ nom: '2 boîtes de 100 g', prix: 29 }],
    desc: "Un thé noir de Darjeeling et un thé vert au jasmin, dans deux boîtes colorées à garder.",
    usage: "Thé noir : 3 minutes dans une eau à 90 °C. Thé vert : 2 minutes à 75 °C.",
    origine: "Darjeeling (Inde) et Fujian (Chine).", photoOrigine: 'plantation-the.jpg',
    recette: 'chai' },
  { id: 'coffret-noel', pays: 'Normandie', cat: 'coffrets', nom: 'Coffret épices de Noël',
    formats: [{ nom: 'Petit – 3 épices', prix: 19 }, { nom: 'Grand – 6 épices', prix: 32 }],
    desc: "Cannelle, badiane, clou de girofle, muscade… Tout pour le vin chaud, le pain d'épices et les desserts de fêtes.",
    usage: "Une étoile de badiane et un bâton de cannelle suffisent pour un litre de vin chaud.",
    origine: "Sri Lanka, Chine et Indonésie.", photoOrigine: 'marche-epices.jpg',
    recette: 'oranges-cannelle' },
  { id: 'poivre-sauvage', encre: 'claire', pays: 'Madagascar', cat: 'epices', nom: 'Poivre sauvage de Madagascar',
    formats: [{ nom: 'Sachet de 50 g', prix: 8.5 }, { nom: 'Bocal de 100 g', prix: 15 }],
    desc: "Petites baies à queue, cueillies sur des lianes en pleine forêt. Notes boisées et d'agrumes, piquant doux.",
    usage: "À moudre au dernier moment, sur une viande blanche, un poisson ou des fraises.",
    origine: "Forêts du sud-est de Madagascar.", photoOrigine: 'recolte-poivre.jpg',
    recette: 'poulet-curcuma' },
  { id: 'curcuma', pays: 'Inde', cat: 'epices', nom: 'Curcuma du Kerala',
    formats: [{ nom: 'Sachet de 50 g', prix: 4.5 }, { nom: 'Bocal de 100 g', prix: 8 }],
    desc: "Racine séchée puis moulue. Goût doux et terreux, couleur or intense.",
    usage: "Une cuillère à café dans un riz, une soupe ou un curry. Une pincée de poivre révèle son goût.",
    origine: "Kerala, sud de l'Inde.", photoOrigine: 'marche-epices.jpg',
    recette: 'poulet-curcuma' },
  { id: 'cannelle', encre: 'claire', pays: 'Sri Lanka', cat: 'epices', nom: 'Cannelle de Ceylan',
    formats: [{ nom: 'Sachet de 30 g', prix: 5.5 }, { nom: 'Bocal de 80 g', prix: 12 }],
    desc: "Bâtons fins et friables, plus doux et plus parfumés que la cannelle ordinaire.",
    usage: "Infuser un bâton dans le lait, le thé ou une compote. Râper sur un dessert.",
    origine: "Sud du Sri Lanka.", photoOrigine: 'marche-epices.jpg',
    recette: 'oranges-cannelle' },
  { id: 'vanille', encre: 'claire', pays: 'Madagascar', cat: 'epices', nom: 'Vanille Bourbon',
    formats: [{ nom: '3 gousses', prix: 9 }, { nom: '10 gousses', prix: 26 }],
    desc: "Gousses charnues et brillantes, préparées à la main pendant plusieurs mois.",
    usage: "Fendre la gousse, gratter les graines dans un lait chaud. La gousse vide parfume un pot de sucre.",
    origine: "Région de la Sava, Madagascar.", photoOrigine: 'recolte-poivre.jpg',
    recette: 'oranges-cannelle' },
  { id: 'the-darjeeling', encre: 'claire', pays: 'Inde', cat: 'thes', nom: 'Thé noir Darjeeling',
    formats: [{ nom: 'Boîte de 100 g', prix: 9.5 }, { nom: 'Sachet de 250 g', prix: 21 }],
    desc: "Feuilles entières récoltées au printemps. Thé léger et fruité, sans amertume.",
    usage: "2 g par tasse, 3 minutes dans une eau à 90 °C.",
    origine: "Contreforts de l'Himalaya, Inde.", photoOrigine: 'plantation-the.jpg',
    recette: 'chai' },
  { id: 'huile-olive', encre: 'claire', pays: 'Crète', cat: 'huiles', nom: "Huile d'olive de Crète",
    formats: [{ nom: 'Bouteille de 50 cl', prix: 14.5 }, { nom: 'Bidon de 1 L', prix: 26 }],
    desc: "Pressée à froid. Fruitée, légèrement piquante en fin de bouche.",
    usage: "Crue, sur une salade, des légumes grillés ou un morceau de pain.",
    origine: "Région de Sitia, Crète.", photoOrigine: 'cat-huiles.jpg',
    recette: 'salade-epinards' },
  { id: 'sel-gris', pays: 'Guérande', cat: 'sels', nom: 'Sel gris de Guérande',
    formats: [{ nom: 'Sachet de 250 g', prix: 4 }, { nom: 'Sac de 1 kg', prix: 9.5 }],
    desc: "Gros cristaux humides, récoltés à la main dans les marais salants.",
    usage: "Dans l'eau de cuisson, sur une viande grillée, ou moulu pour la table.",
    origine: "Presqu'île de Guérande, France.", photoOrigine: 'cat-sels.jpg',
    recette: 'salade-epinards' }
];

/* Ingrédients : [mot](id) = le mot devient un lien vers le produit de la boutique */
const RECETTES = [
  { id: 'poulet-curcuma', titre: 'Poulet au curcuma et riz épicé', duree: 45, img: 'poulet-curcuma.jpg',
    ingredients: ['4 hauts de cuisse de poulet', '2 c. à café de [curcuma](curcuma)', '1 oignon, 2 gousses d\'ail', '20 cl de lait de coco', 'Riz basmati', '[Poivre sauvage](poivre-sauvage)'],
    etapes: ['Faire dorer l\'oignon et l\'ail.', 'Ajouter le poulet et le curcuma, faire revenir 5 minutes.', 'Verser le lait de coco, laisser mijoter 30 minutes.', 'Servir avec le riz, poivrer au dernier moment.'],
    note: 'Le plat que je cuisine au retour de chaque voyage.' },
  { id: 'salade-epinards', titre: "Salade d'épinards, noix et huile d'olive", duree: 15, img: 'salade-epinards.jpg',
    ingredients: ['200 g de jeunes épinards', '1 poignée de noix', '1 oignon rouge', "3 c. à soupe d'[huile d'olive](huile-olive)", '[Sel gris](sel-gris)', 'Vinaigre'],
    etapes: ['Laver et sécher les épinards.', "Émincer l'oignon, concasser les noix.", "Mélanger l'huile, le vinaigre et le sel.", 'Assaisonner juste avant de servir.'],
    note: 'Le sel se met au dernier moment, sinon il fond.' },
  { id: 'chai', titre: 'Chai maison (thé aux épices)', duree: 10, img: 'chai.jpg',
    ingredients: ['2 c. à café de [thé noir](the-darjeeling)', '1 bâton de [cannelle](cannelle)', '3 grains de cardamome', '25 cl de lait', 'Sucre ou miel'],
    etapes: ['Chauffer le lait avec les épices.', 'Ajouter le thé hors du feu, laisser 4 minutes.', 'Filtrer, sucrer à son goût.'],
    note: 'Ma boisson des après-midi de novembre.' },
  { id: 'oranges-cannelle', titre: 'Oranges à la cannelle', duree: 10, img: 'oranges-cannelle.jpg',
    ingredients: ['4 oranges', '1 c. à café de [cannelle](cannelle)', '1 gousse de [vanille](vanille)', '1 c. à soupe de miel'],
    etapes: ['Peler les oranges à vif, couper en tranches.', 'Saupoudrer de cannelle, ajouter les graines de vanille.', 'Arroser de miel, laisser reposer 1 heure au frais.'],
    note: 'Le dessert le plus simple de la boutique.' }
];

/* Voyages de Colette (page Notre histoire) : le produit d'abord, puis son origine */
const VOYAGES = [
  { produit: 'poivre-sauvage', img: 'recolte-poivre.jpg', origine: 'Madagascar, forêts du sud-est' },
  { produit: 'the-darjeeling', img: 'plantation-the.jpg', origine: 'Inde, Darjeeling' },
  { produit: 'curcuma',        img: 'marche-epices.jpg',  origine: 'Inde, Kerala' }
];

/* --- Outils communs --- */
const produit = id => PRODUITS.find(p => p.id === id);
const recette = id => RECETTES.find(r => r.id === id);
const euros = n => n.toFixed(2).replace('.', ',') + ' €';
const prixMin = p => Math.min(...p.formats.map(f => f.prix));
/* Prix affiché en liste : « 8,50 € » ou « dès 8,50 € » s'il y a plusieurs formats */
/* TAMPONS : dessinés en SVG comme un vrai coup de tampon (encre irrégulière).
   En haut, un mot en arc (« ORIGINE »). Au centre, l'info principale écrite droite et lisible (le pays).
   Couleur = couleur du texte : paprika, indigo (« dans le panier »), ou encre claire sur photo sombre. */
let numTampon = 0;
function dessinTampon(classe, arc, lignes) {
  const n = ++numTampon;
  const centre = lignes.map((l, i) => {
    const y = 56 + (i - (lignes.length - 1) / 2) * 16;
    const ajuste = l.length * 15 * 0.62 > 74 ? ' textLength="74" lengthAdjust="spacingAndGlyphs"' : '';
    return `<text x="50" y="${y}" text-anchor="middle" font-size="15" font-weight="800"${ajuste}>${l.toUpperCase()}</text>`;
  }).join('');
  return `<svg class="tampon ${classe}" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <filter id="encre${n}"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="${n}"/><feDisplacementMap in="SourceGraphic" scale="2.2"/></filter>
      <path id="arc${n}" d="M17,52 A33,33 0 0,1 83,52"/>
    </defs>
    <g filter="url(#encre${n})">
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="3.2"/>
      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <text fill="currentColor" font-size="12" font-weight="700" letter-spacing="1.5"><textPath href="#arc${n}" startOffset="50%" text-anchor="middle">${arc.toUpperCase()}</textPath></text>
      <g fill="currentColor">${centre}</g>
      <path d="M30 74h40" stroke="currentColor" stroke-width="1.2"/>
    </g>
  </svg>`;
}
/* Tampon d'origine : « Origine / MADAGASCAR », ou « Préparé en / NORMANDIE » pour les coffrets */
const tampon = p => dessinTampon('origine' + (p.encre === 'claire' ? ' claire' : ''), p.cat === 'coffrets' ? 'Préparé en' : 'Origine', [p.pays]);
/* Tampon posé quand on ajoute au panier (encre claire si la photo est sombre) */
const tamponAjout = p => dessinTampon('ajout' + (p && p.encre === 'claire' ? ' claire' : ''), 'La Cave', ['Dans le', 'panier']);
/* Texte d'origine sous le nom (l'info reste lisible même sans le tampon) */
const origineTexte = p => (p.cat === 'coffrets' ? 'Préparé en ' : 'Origine : ') + p.pays;
const prixListe = p => (p.formats.length > 1 ? 'dès ' : '') + euros(prixMin(p));
