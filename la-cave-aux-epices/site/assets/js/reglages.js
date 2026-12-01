/* PANNEAU DE RÉGLAGES (outil de travail, pas une partie du site).
   Bouton « ⚙ Réglages » en bas à droite de chaque page.
   Il modifie les variables de assets/css/reglages.css en direct.
   Pour le retirer du site final : supprimer les lignes qui chargent ce fichier dans site.js. */
(function () {
  const CLE = 'cave-reglages';
  const REGLAGES = [
    ['Couleurs', [
      ['--couleur-texte',         'Texte (encre)',                  'couleur'],
      ['--couleur-curcuma',       'Grandes surfaces (curcuma)',     'couleur'],
      ['--couleur-curcuma-clair', 'Surfaces calmes',                'couleur'],
      ['--couleur-principale',    'Boutons principaux',             'couleur'],
      ['--couleur-accent',        'Tampons et bande « par avion »', 'couleur'],
      ['--couleur-pied',          'Pied de page',                   'couleur'],
      ['--couleur-fond',          'Fond des pages',                 'couleur']
    ]],
    ['Taille du texte', [
      ['--texte-petit',  'Petit',  'px', 12, 18],
      ['--texte-normal', 'Normal', 'px', 14, 22],
      ['--texte-grand',  'Grand',  'px', 14, 28],
      ['--texte-titre',  'Titre',  'px', 22, 44]
    ]],
    ['Espaces', [
      ['--espace-lie',     '1. Infos liées (nom + prix, nom + origine)',    'px', 0, 16],
      ['--espace-element', '2. Éléments d\'un bloc (photo, texte, bouton)', 'px', 4, 32],
      ['--espace-groupe',  '3. Entre deux cartes ou deux groupes',          'px', 8, 48],
      ['--espace-section', '4. Haut et bas de chaque section',              'px', 8, 64],
      ['--marge-page',     'Marge gauche et droite de l\'écran',            'px', 0, 32],
      ['--marge-carte',    'Marge dans le cadre d\'une carte',              'px', 0, 24],
      ['--zone-tactile',  'Taille minimale des boutons (garder 44 ou +)',  'px', 36, 64]
    ]]
  ];
  const tous = REGLAGES.flatMap(g => g[1]);
  const racine = document.documentElement;
  const defauts = {};
  const css = getComputedStyle(racine);
  tous.forEach(([v]) => { defauts[v] = css.getPropertyValue(v).trim(); });

  let valeurs = {};
  try { valeurs = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) {}
  const appliquer = () => tous.forEach(([v]) => racine.style.setProperty(v, valeurs[v] || defauts[v]));
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(valeurs)); } catch (e) {} };
  appliquer();

  /* --- interface --- */
  const st = document.createElement('style');
  st.textContent = `
    #rg-bouton { position:fixed; right:12px; bottom:12px; z-index:50; min-height:44px; padding:0 16px; border:2px solid #000; background:#ffe14d; color:#000; font:700 14px system-ui; cursor:pointer; }
    #rg-panneau { position:fixed; right:0; bottom:0; top:0; width:min(340px,100%); z-index:60; background:#fff; color:#222; border-left:2px solid #000; overflow-y:auto; padding:16px; font:14px/1.4 system-ui; display:none; }
    #rg-panneau.ouvert { display:block; }
    #rg-panneau h2 { font-size:18px; margin:0 0 4px; }
    #rg-panneau h3 { font-size:14px; margin:16px 0 8px; padding-top:8px; border-top:1px solid #ccc; }
    #rg-panneau .rg-aide { font-size:12px; color:#555; margin-bottom:8px; }
    #rg-panneau label { display:block; margin:10px 0 2px; font-size:12px; }
    #rg-panneau .rg-ligne { display:flex; align-items:center; gap:8px; }
    #rg-panneau input[type=range] { flex:1; min-height:32px; }
    #rg-panneau input[type=color] { width:56px; height:36px; padding:0; border:1px solid #555; background:none; }
    #rg-panneau output { min-width:44px; text-align:right; font-weight:700; }
    #rg-panneau button { min-height:44px; padding:0 12px; border:2px solid #000; background:#fff; font:700 14px system-ui; cursor:pointer; margin:4px 4px 0 0; }
    #rg-panneau button.fort { background:#000; color:#fff; }
    #rg-texte { width:100%; height:120px; font:12px monospace; margin-top:8px; display:none; }`;
  document.head.appendChild(st);

  const bouton = document.createElement('button');
  bouton.id = 'rg-bouton'; bouton.type = 'button'; bouton.textContent = '⚙ Réglages';
  const panneau = document.createElement('div');
  panneau.id = 'rg-panneau';
  panneau.innerHTML = `
    <h2>Réglages</h2>
    <p class="rg-aide">Bougez un curseur : la page change tout de suite. Quand c'est bien, touchez « Copier » puis collez dans assets/css/reglages.css pour garder le résultat.</p>
    <button type="button" class="fort" id="rg-copier">Copier les valeurs</button>
    <button type="button" id="rg-reset">Tout remettre</button>
    <button type="button" id="rg-fermer">Fermer</button>
    <textarea id="rg-texte" readonly></textarea>
    ${REGLAGES.map(([titre, lignes]) => `<h3>${titre}</h3>` + lignes.map(([v, nom, type, min, max]) => `
      <label for="rg${v}">${nom}</label>
      <div class="rg-ligne">${type === 'couleur'
        ? `<input type="color" id="rg${v}" data-v="${v}">`
        : `<input type="range" id="rg${v}" data-v="${v}" min="${min}" max="${max}" step="1"><output></output>`}</div>`).join('')).join('')}`;
  document.body.append(bouton, panneau);

  function afficher() {
    tous.forEach(([v, , type]) => {
      const champ = panneau.querySelector(`[data-v="${v}"]`), val = valeurs[v] || defauts[v];
      champ.value = type === 'couleur' ? val : parseInt(val, 10);
      const sortie = champ.nextElementSibling;
      if (sortie) sortie.textContent = parseInt(val, 10) + ' px';
    });
  }
  afficher();

  panneau.addEventListener('input', e => {
    const v = e.target.dataset.v; if (!v) return;
    const type = tous.find(t => t[0] === v)[2];
    valeurs[v] = type === 'couleur' ? e.target.value : e.target.value + 'px';
    appliquer(); sauver(); afficher();
  });
  const bloc = () => ':root {\n' + tous.map(([v]) => `  ${v}: ${valeurs[v] || defauts[v]};`).join('\n') + '\n}';
  panneau.querySelector('#rg-copier').addEventListener('click', () => {
    const zone = panneau.querySelector('#rg-texte');
    zone.value = bloc(); zone.style.display = 'block'; zone.select();
    try { document.execCommand('copy'); } catch (e) {}
    if (navigator.clipboard) navigator.clipboard.writeText(zone.value).catch(() => {});
    panneau.querySelector('#rg-copier').textContent = 'Copié ! (sinon copiez le texte ci-dessous)';
  });
  panneau.querySelector('#rg-reset').addEventListener('click', () => { valeurs = {}; sauver(); appliquer(); afficher(); });
  const ouvrir = o => { panneau.classList.toggle('ouvert', o); bouton.style.display = o ? 'none' : 'block'; };
  bouton.addEventListener('click', () => ouvrir(true));
  panneau.querySelector('#rg-fermer').addEventListener('click', () => ouvrir(false));
})();
