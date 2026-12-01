/* JS de la page Accueil seulement. Contenu : donnees.js */

/* Catégories : petit timbre + nom + flèche, lien vers la boutique filtrée. Coffrets en dernier (centré). */
document.getElementById('cats').innerHTML = Object.entries(CATEGORIES).sort(([a], [b]) => (a === 'coffrets') - (b === 'coffrets')).map(([cle, c]) =>
  `<a class="cat" href="boutique.html?cat=${cle}"><span class="timbre petit"><img class="ph" src="${IMG + c.img}" alt=""></span><span class="cat-nom">${c.nom}</span>${ICONE.chevron}</a>`).join('');

/* Deux recettes mises en avant */
document.getElementById('recettes').innerHTML = RECETTES.slice(0, 2).map(r =>
  `<a class="card" href="recettes.html#${r.id}"><span class="timbre"><img class="ph" src="${IMG + r.img}" alt=""></span><b>${r.titre}</b><span class="main">${r.note}</span></a>`).join('');
