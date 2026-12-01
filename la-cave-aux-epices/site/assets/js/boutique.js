/* JS de la page Boutique seulement. Contenu : donnees.js */

const modele = document.getElementById('modele-produit');
const liste = document.getElementById('liste');
const params = new URLSearchParams(location.search);
const cat = CATEGORIES[params.get('cat')] ? params.get('cat') : 'tout';

/* Filtres : « Tout » + une puce par catégorie. La puce active est foncée. */
document.getElementById('filtres').innerHTML = [['tout', 'Tout'], ...Object.entries(CATEGORIES).map(([k, c]) => [k, c.nom])]
  .map(([k, nom]) => `<a class="chip${k === cat ? ' on' : ''}" href="boutique.html${k === 'tout' ? '' : '?cat=' + k}"${k === cat ? ' aria-current="true"' : ''}>${nom}</a>`).join('');

/* Liste : le même modèle, rempli avec chaque produit */
const produits = PRODUITS.filter(p => cat === 'tout' || p.cat === cat);
document.getElementById('compte').textContent = produits.length + (produits.length > 1 ? ' produits' : ' produit');
produits.forEach(p => {
  const c = modele.content.cloneNode(true);
  c.querySelectorAll('.lien-produit').forEach(a => a.href = 'produit.html?id=' + p.id);
  const img = c.querySelector('img'); img.src = IMG + p.id + '.jpg'; img.alt = p.nom;
  c.querySelector('.card').insertAdjacentHTML('beforeend', tampon(p));
  c.querySelector('.card').dataset.id = p.id;
  c.querySelector('.origine-ligne').textContent = origineTexte(p);
  c.querySelector('.nom').textContent = p.nom;
  c.querySelector('.price').textContent = prixListe(p);
  liste.appendChild(c);
});

/* Bouton panier : ne change pas de page. Il change de texte et de couleur. Un 2e appui annule. */
liste.addEventListener('click', e => {
  const b = e.target.closest('.add'); if (!b) return;
  const dans = b.getAttribute('aria-pressed') !== 'true';
  b.setAttribute('aria-pressed', dans);
  b.innerHTML = dans ? ICONE.coche + 'Dans le panier' : 'Ajouter au panier';
  /* Le geste du carnet : un tampon « dans le panier » se pose sur la photo */
  const carte = b.closest('.prod').querySelector('.card');
  if (dans) carte.insertAdjacentHTML('beforeend', tamponAjout(produit(carte.dataset.id)));
  else carte.querySelector('.tampon.ajout')?.remove();
});
