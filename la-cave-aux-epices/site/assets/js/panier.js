/* JS de la page Panier seulement. Contenu : donnees.js
   Panier de démonstration (pas encore relié aux boutons « Ajouter au panier »). */

const PANIER = [
  { id: 'coffret-noel',   format: 1, q: 1 },
  { id: 'poivre-sauvage', format: 0, q: 2 },
  { id: 'the-darjeeling', format: 0, q: 1 }
];
const FRAIS_ENVOI = 5.9;

const modele = document.getElementById('modele-ligne');
const lignes = document.getElementById('lignes');
let envoi = false;

/* Une ligne par article, à partir du modèle unique */
PANIER.forEach((a, i) => {
  const p = produit(a.id), f = p.formats[a.format], c = modele.content.cloneNode(true);
  c.querySelector('.ligne').dataset.index = i;
  c.querySelector('.vignette').href = 'produit.html?id=' + p.id;
  const img = c.querySelector('img'); img.src = IMG + p.id + '.jpg'; img.alt = p.nom;
  c.querySelector('.vignette').insertAdjacentHTML('beforeend', tamponAjout(p));
  c.querySelector('.nom').textContent = p.nom;
  c.querySelector('.format').textContent = f.nom + ' · ' + euros(f.prix) + ' l\'unité';
  c.querySelector('output').textContent = a.q;
  c.querySelector('.retirer').innerHTML = ICONE.poubelle + 'Retirer';
  lignes.appendChild(c);
});

/* Recalcule compteur, prix de chaque ligne, sous-total et total */
function majTotaux() {
  const presentes = [...lignes.querySelectorAll('.ligne')];
  let sousTotal = 0, nb = 0;
  presentes.forEach(l => {
    const a = PANIER[l.dataset.index], prix = produit(a.id).formats[a.format].prix * a.q;
    l.querySelector('.prix-ligne').textContent = euros(prix);
    sousTotal += prix; nb += a.q;
  });
  document.getElementById('compte').textContent = nb + (nb > 1 ? ' articles' : ' article');
  document.getElementById('sous-total').textContent = euros(sousTotal);
  document.getElementById('total').textContent = euros(sousTotal + (envoi ? FRAIS_ENVOI : 0));
  /* Panier vide : on cache la liste, la réception et le total, on montre le message */
  const vide = presentes.length === 0;
  document.getElementById('vide').hidden = !vide;
  document.getElementById('compte').hidden = vide;
  document.getElementById('bloc-reception').hidden = vide;
  document.getElementById('bloc-total').hidden = vide;
}
majTotaux();

/* Quantité − / + et « Retirer » */
lignes.addEventListener('click', e => {
  const ligne = e.target.closest('.ligne'); if (!ligne) return;
  const a = PANIER[ligne.dataset.index];
  if (e.target.closest('.plus')) a.q += 1;
  if (e.target.closest('.moins')) a.q = Math.max(1, a.q - 1);
  ligne.querySelector('output').textContent = a.q;
  if (e.target.closest('.retirer')) ligne.remove();
  majTotaux();
});

/* Mode de réception : met à jour la ligne du récapitulatif et le total */
document.getElementById('bloc-reception').addEventListener('change', e => {
  envoi = e.target.value === 'envoi';
  document.getElementById('lib-reception').textContent = envoi ? 'Envoi à domicile' : 'Retrait en boutique';
  document.getElementById('prix-reception').textContent = envoi ? euros(FRAIS_ENVOI) : 'Gratuit';
  majTotaux();
});
