/* EN-TÊTE, MENU et PIED DE PAGE : définis UNE seule fois, ici.
   Modifier ce fichier change toutes les pages. */

const MENU = [
  ['index.html',     'Accueil'],
  ['boutique.html',  'Boutique'],
  ['boutique.html?cat=coffrets', 'Coffrets cadeaux'],
  ['recettes.html',  'Recettes'],
  ['histoire.html',  'Notre histoire']
];
const TEL = '02 00 00 00 00';
const EMAIL = 'contact@exemple.fr';
const HORAIRES = 'Lun–Sam 9h–19h · Dim fermé';
const ADRESSE = '12 rue des Halles, Normandie (adresse fictive)';
/* Lieu montré sur la carte (ville réelle en attendant la vraie adresse) */
const LIEU_CARTE = 'Bayeux, France';

/* Icônes dessinées (même trait partout). Utilisables dans toutes les pages : ICONE.panier, etc. */
const trait = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONE = {
  panier:   trait('<path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L21 8H6.2"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>'),
  menu:     trait('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  tel:      trait('<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>'),
  mail:     trait('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>'),
  poubelle: trait('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>'),
  chevron:  trait('<path d="m9 6 6 6-6 6"/>'),
  retour:   trait('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  coche:    trait('<path d="m5 12.5 4.5 4.5L19 7"/>'),
  fermer:   trait('<path d="M6 6l12 12M18 6 6 18"/>'),
  plus:     trait('<path d="M12 5v14M5 12h14"/>'),
  moins:    trait('<path d="M5 12h14"/>'),
  repere:   trait('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>')
};

const ENTETE = () => `
<div class="entete">
  <div class="par-avion" aria-hidden="true"></div>
  <header class="head">
    <a class="logo" href="index.html" aria-label="La Cave aux Épices, accueil">
      <span class="logo-nom">La Cave aux Épices</span>
      <span class="logo-lieu">carnet de route de Colette</span>
    </a>
    <div class="tools">
      <a class="ic" href="panier.html">${ICONE.panier}Panier</a>
      <details class="menu">
        <summary class="ic">${ICONE.menu}Menu</summary>
        <nav class="panel">
          ${MENU.map(([lien, texte]) => `<a href="${lien}">${texte}</a>`).join('')}
        </nav>
      </details>
    </div>
  </header>
</div>`;

const PIED = () => `
<footer class="foot">
  <svg class="embleme" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" stroke-width="2.5"/>
    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="1"/>
    <g transform="translate(50 50)" fill="currentColor">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M0 -5 C 6 -12 5 -24 0 -31 C -5 -24 -6 -12 0 -5z" transform="rotate(${a})"/>`).join('')}<circle r="4"/></g>
  </svg>
  <h2>La Cave aux Épices</h2>
  <p class="sous-titre">Épicerie fine · Normandie</p>
  <div class="adresse">${ADRESSE}</div>
  <iframe class="carte" title="Plan : la boutique sur Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
    src="https://www.google.com/maps?q=${encodeURIComponent(LIEU_CARTE)}&z=15&output=embed"></iframe>
  <a class="lien itineraire" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(LIEU_CARTE)}" target="_blank" rel="noopener">${ICONE.repere}Calculer mon itinéraire</a>
  <b>Horaires</b>
  <div>${HORAIRES}</div>
  <div class="contacts">
    <a class="tel" href="tel:${TEL.replace(/ /g, '')}">${ICONE.tel}${TEL}</a>
    <a class="mail" href="mailto:${EMAIL}">${ICONE.mail}${EMAIL}</a>
  </div>
  <p class="small legal">Mentions légales · CGV · Facebook</p>
</footer>
<div class="par-avion" aria-hidden="true"></div>`;

/* Chaque page contient <div id="entete"></div> et <div id="pied"></div> : ils sont remplis ici. */
document.getElementById('entete').outerHTML = ENTETE();
document.getElementById('pied').outerHTML = PIED();

/* Menu : à la fermeture, on joue l'animation avant de refermer le volet */
const menu = document.querySelector('details.menu');
menu.querySelector('summary').addEventListener('click', e => {
  if (!menu.open || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  e.preventDefault();
  menu.classList.add('ferme');
  menu.querySelector('.panel').addEventListener('animationend', () => { menu.open = false; menu.classList.remove('ferme'); }, { once:true });
});

/* Icônes posées dans le HTML avec <i data-icone="nom"></i> (aussi dans les modèles <template>) */
const poserIcones = racine => racine.querySelectorAll('i[data-icone]').forEach(i => { i.innerHTML = ICONE[i.dataset.icone] || ''; });
poserIcones(document);
document.querySelectorAll('template').forEach(t => poserIcones(t.content));

/* Panneau de réglages (outil de travail). Pour le retirer : supprimer ces 3 lignes. */
const panneauReglages = document.createElement('script');
panneauReglages.src = 'assets/js/reglages.js';
document.body.appendChild(panneauReglages);
