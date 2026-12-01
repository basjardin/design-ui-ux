/* JS de la fiche produit seulement. Contenu : donnees.js, produit choisi par ?id= */

const p = produit(new URLSearchParams(location.search).get('id')) || PRODUITS[0];
const r = recette(p.recette);
const $ = id => document.getElementById(id);

document.title = p.nom + ' – La Cave aux Épices';
$('photo').src = IMG + p.id + '.jpg'; $('photo').alt = p.nom;
$('cadre-photo').insertAdjacentHTML('beforeend', tampon(p));
$('nom').textContent = p.nom;
$('desc').textContent = p.desc;
$('usage').textContent = p.usage;
$('origine').textContent = p.origine;
$('photo-origine').src = IMG + p.photoOrigine;
$('format').innerHTML = p.formats.map((f, i) =>
  `<label class="format"><input type="radio" name="format" value="${i}"${i === 0 ? ' checked' : ''}><span class="format-nom">${f.nom}</span><span class="format-prix">${euros(f.prix)}</span></label>`).join('');
const formatChoisi = () => document.querySelector('input[name="format"]:checked').value;
if (r) {
  $('lien-recette').href = 'recettes.html#' + r.id;
  $('photo-recette').src = IMG + r.img;
  $('titre-recette').textContent = r.titre;
}

/* Prix = prix du format choisi × quantité */
const qte = $('qte'), ajouter = $('ajouter');
let quantite = 1;
function majPrix() { $('prix').textContent = euros(p.formats[formatChoisi()].prix * quantite); }
function texteBouton() {
  const dans = ajouter.getAttribute('aria-pressed') === 'true';
  ajouter.innerHTML = dans ? `${ICONE.coche}Dans le panier (${quantite})` : 'Ajouter au panier';
}
$('format').addEventListener('change', majPrix);
$('moins').addEventListener('click', () => { quantite = Math.max(1, quantite - 1); qte.textContent = quantite; majPrix(); texteBouton(); });
$('plus').addEventListener('click', () => { quantite += 1; qte.textContent = quantite; majPrix(); texteBouton(); });
majPrix();

/* Ne change pas de page : change de texte et de couleur. Un 2e appui annule. */
ajouter.addEventListener('click', () => {
  const dans = ajouter.getAttribute('aria-pressed') !== 'true';
  ajouter.setAttribute('aria-pressed', dans);
  texteBouton();
  /* Le geste du carnet : un tampon « dans le panier » se pose sur la photo */
  if (dans) $('cadre-photo').insertAdjacentHTML('beforeend', tamponAjout(p));
  else $('cadre-photo').querySelector('.tampon.ajout')?.remove();
});
