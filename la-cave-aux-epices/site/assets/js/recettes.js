/* JS de la page Recettes seulement. Contenu : donnees.js */

const modele = document.getElementById('modele-recette');
const liste = document.getElementById('liste');
document.getElementById('compte').textContent = RECETTES.length + ' recettes';

RECETTES.forEach(r => {
  const c = modele.content.cloneNode(true);
  c.querySelector('details').id = r.id;
  const img = c.querySelector('img'); img.src = IMG + r.img; img.alt = r.titre;
  c.querySelector('.titre').textContent = r.titre;
  c.querySelector('.meta').textContent = 'Durée : ' + r.duree + ' min';
  c.querySelector('.note-recette').textContent = r.note;
  /* Ingrédient vendu à la boutique : le nom du produit est lui-même le lien, dans la phrase */
  c.querySelector('.ingredients').innerHTML = r.ingredients.map(i =>
    `<li>${i.replace(/\[(.+?)\]\((.+?)\)/, (_, mot, id) => `<a class="more" href="produit.html?id=${id}">${mot}${ICONE.chevron}</a>`)}</li>`).join('');
  c.querySelector('.etapes').innerHTML = r.etapes.map(e => `<li>${e}</li>`).join('');
  liste.appendChild(c);
});

/* Arrivée depuis un lien « recettes.html#chai » : ouvre la bonne recette */
if (location.hash) {
  const d = document.getElementById(location.hash.slice(1));
  if (d) { d.open = true; d.scrollIntoView(); }
}
