/* JS de la page Notre histoire seulement. Contenu : donnees.js (VOYAGES) */

const modele = document.getElementById('modele-etape');
const etapes = document.getElementById('etapes');
VOYAGES.forEach(v => {
  const p = produit(v.produit), c = modele.content.cloneNode(true);
  const img = c.querySelector('img'); img.src = IMG + v.img; img.alt = 'Récolte : ' + p.nom;
  c.querySelector('.nom').textContent = p.nom;
  c.querySelector('.etape').href = 'produit.html?id=' + p.id; /* toute la carte est cliquable */
  c.querySelector('.origine').textContent = 'Origine : ' + v.origine;
  etapes.appendChild(c);
});
