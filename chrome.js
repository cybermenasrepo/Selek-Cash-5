/* Shared page chrome (nav + footer + auth modal + tweaks) for inner pages */
(function() {
  const BASE = document.body.dataset.base || './';
  const IX = BASE + 'index.html';

  const navHTML = `
<nav class="nav">
  <div class="container nav-inner">
    <a href="${IX}" class="brand" aria-label="SELEK Cash accueil">
      <span class="brand-mark">
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M8 12 H28 Q32 12 32 16 Q32 20 28 20 H14 Q10 20 10 24 Q10 28 14 28 H32"
                stroke="#fff" stroke-width="3.2" stroke-linecap="round" fill="none"/>
          <circle cx="30" cy="30" r="5" fill="#D21034"/>
        </svg>
      </span>
      <span class="brand-text">SELEK<span class="cash">Cash</span></span>
    </a>
    <div class="nav-links">
      <div class="has-menu-wrap">
        <a class="nav-link has-menu" href="${IX}#services" data-i18n="nav.services">Nos Services</a>
        <div class="menu" id="services-menu"></div>
      </div>
      <div class="has-menu-wrap">
        <a class="nav-link has-menu" href="${IX}#features" data-i18n="nav.features">Fonctionnalités</a>
        <div class="menu" id="features-menu"></div>
      </div>
      <div class="has-menu-wrap">
        <a class="nav-link has-menu" href="${IX}#assistance" data-i18n="nav.assistance">Assistance</a>
        <div class="menu" id="assistance-menu"></div>
      </div>
      <a class="nav-link" href="${BASE}a-propos.html" data-i18n="nav.about">À Propos</a>
      <a class="nav-link" href="${BASE}faq.html" data-i18n="nav.faq">FAQ</a>
      <a class="nav-link" href="${IX}#demarrer" data-i18n="nav.start">Démarrer</a>
    </div>
    <div class="nav-cta">
      <div class="lang-switch nav-lang">
        <button class="lang-btn" data-lang="fr" onclick="setLang('fr')">FR</button>
        <button class="lang-btn" data-lang="ar" onclick="setLang('ar')">AR</button>
        <button class="lang-btn" data-lang="en" onclick="setLang('en')">EN</button>
      </div>
      <button class="btn btn-ghost" onclick="openAuth('login')" data-i18n="auth.login">Connexion</button>
      <button class="btn btn-primary" onclick="openAuth('signup')" data-i18n="auth.signup">Créer un compte</button>
    </div>
  </div>
</nav>`;

  const footerHTML = `
<footer>
  <div class="container">
    <div class="foot-grid">
      <div class="foot-brand">
        <div class="brand" style="gap:10px;">
          <span class="brand-mark">
            <svg viewBox="0 0 40 40" fill="none"><path d="M8 12 H28 Q32 12 32 16 Q32 20 28 20 H14 Q10 20 10 24 Q10 28 14 28 H32" stroke="#fff" stroke-width="3.2" stroke-linecap="round" fill="none"/><circle cx="30" cy="30" r="5" fill="#D21034"/></svg>
          </span>
          <span class="brand-text">SELEK<span class="cash">Cash</span></span>
        </div>
        <p data-i18n="foot.tagline">Le portefeuille numérique de l'Algérie. Envoyez, payez, recevez — tout depuis votre smartphone.</p>
        <div class="foot-social">
          <a class="soc soc-facebook" href="#" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></a>
          <a class="soc soc-instagram" href="#" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
          <a class="soc soc-x" href="#" aria-label="X"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21l-6.56 7.5L22 22h-6.828l-5.34-6.98L3.6 22H1l7-8-7-12h6.914l4.8 6.34L18.244 2zm-2.39 18h1.89L7.2 4H5.22l10.635 16z"/></svg></a>
          <a class="soc soc-linkedin" href="#" aria-label="LinkedIn"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
          <a class="soc soc-youtube" href="#" aria-label="YouTube"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#fff"/></svg></a>
        </div>
      </div>
      <div>
        <div class="foot-h" data-i18n="foot.services">Services</div>
        <ul class="foot-list">
          <li><a href="${BASE}services/p2p.html" data-i18n="nav.svc.p2p">Transfert d'Argent (P2P)</a></li>
          <li><a href="${BASE}services/ecommerce.html" data-i18n="nav.svc.ec">Achat E-Commerce</a></li>
          <li><a href="${BASE}services/impots.html" data-i18n="nav.svc.tax">Impôts et Vignette</a></li>
          <li><a href="${BASE}services/factures.html" data-i18n="nav.svc.bill">Factures</a></li>
          <li><a href="${BASE}services/amendes.html" data-i18n="nav.svc.fine">Amendes</a></li>
          <li><a href="${BASE}services/qr-pay.html" data-i18n="nav.svc.qr">QR Pay SATIM</a></li>
          <li><a href="${BASE}services/tap-to-pay.html" data-i18n="nav.svc.nfc">Tap to Pay (NFC)</a></li>
        </ul>
      </div>
      <div>
        <div class="foot-h" data-i18n="foot.features">Fonctionnalités</div>
        <ul class="foot-list">
          <li><a href="${BASE}features/historique.html" data-i18n="nav.ft.hist">Historique complet</a></li>
          <li><a href="${BASE}features/alertes.html" data-i18n="nav.ft.alert">Alertes intelligentes</a></li>
        </ul>
      </div>
      <div>
        <div class="foot-h" data-i18n="foot.assistance">Assistance</div>
        <ul class="foot-list">
          <li><a href="${IX}#assistance" data-i18n="nav.as.help">Centre d'aide</a></li>
          <li><a href="${IX}#assistance" data-i18n="nav.as.contact">Contact</a></li>
          <li><a href="${IX}#assistance" data-i18n="nav.as.addr">Adresse</a></li>
          <li><a href="${BASE}faq.html" data-i18n="nav.faq">FAQ</a></li>
          <li><a href="mailto:abus@selekcash.com" data-i18n="nav.as.fraud">Signaler fraude</a></li>
        </ul>
      </div>
      <div>
        <div class="foot-h" data-i18n="foot.legal">Légal</div>
        <ul class="foot-list">
          <li><a href="${BASE}legal/privacy.html" data-i18n="foot.l1">Politique de confidentialité</a></li>
          <li><a href="${BASE}legal/terms.html" data-i18n="foot.l2">Conditions d'utilisation</a></li>
        </ul>
      </div>
    </div>
    <div class="foot-bot">
      <div data-i18n="foot.copy">© 2026 Selek Cash — Tous droits réservés.</div>
      <a href="#" class="pci-badge" aria-label="PCI DSS Compliant" title="Payment Card Industry Data Security Standard">
        <img src="${BASE}assets/logos/pci-dss.svg" alt="PCI DSS" height="36">
      </a>
      <div data-i18n="foot.host">Hébergement 🇩🇿 Algérie</div>
    </div>
  </div>
</footer>`;

  const modalHTML = `
<div class="modal-backdrop" id="authModal" onclick="if(event.target===this)closeAuth()">
  <div class="modal-wrap">
    <div class="modal" role="dialog" aria-modal="true">
      <button class="close" onclick="closeAuth()" aria-label="Fermer">✕</button>
      <div class="tabs">
        <button id="tab-login" class="active" onclick="switchAuth('login')" data-i18n="auth.login">Connexion</button>
        <button id="tab-signup" onclick="switchAuth('signup')" data-i18n="auth.signup">Créer un compte</button>
      </div>
      <div id="pane-login">
        <h3 data-i18n="auth.login.h">Bon retour.</h3>
        <p class="sub" data-i18n="auth.login.sub2">Connectez-vous pour accéder à votre portefeuille.</p>
        <form onsubmit="event.preventDefault(); fakeAuth('login')">
          <div class="field"><label data-i18n="auth.phoneOrEmail">Téléphone ou e-mail</label><input type="text" placeholder="+213 555 00 00 00" required></div>
          <div class="field"><label data-i18n="auth.pwd">Mot de passe</label><input type="password" placeholder="••••••••" required></div>
          <button class="btn btn-primary" type="submit" data-i18n="auth.submit.login">Se connecter →</button>
        </form>
      </div>
      <div id="pane-signup" style="display:none;">
        <h3 data-i18n="auth.signup.h">Créez votre compte.</h3>
        <p class="sub" data-i18n="auth.signup.sub2">En quelques secondes.</p>
        <form onsubmit="event.preventDefault(); fakeAuth('signup')">
          <div class="field"><label data-i18n="auth.name">Nom complet</label><input type="text" required></div>
          <div class="field"><label data-i18n="auth.phone">Téléphone</label><input type="tel" placeholder="+213 555 00 00 00" required></div>
          <div class="field"><label data-i18n="auth.pwd">Mot de passe</label><input type="password" required minlength="8"></div>
          <button class="btn btn-primary" type="submit" data-i18n="auth.submit.signup">Créer mon compte →</button>
        </form>
      </div>
    </div>
  </div>
</div>`;

  // Inject
  const navSlot = document.getElementById('nav-slot');
  if (navSlot) navSlot.outerHTML = navHTML;
  const footerSlot = document.getElementById('footer-slot');
  if (footerSlot) footerSlot.outerHTML = footerHTML;
  const modalSlot = document.getElementById('modal-slot');
  if (modalSlot) modalSlot.outerHTML = modalHTML;

  // Dropdown menus
  function menuItem(icon, titleKey, titleFr, descKey, descFr, href) {
    return `<a href="${href}"><span class="menu-icon">${icon}</span><span class="menu-text"><strong data-i18n="${titleKey}">${titleFr}</strong><span data-i18n="${descKey}">${descFr}</span></span></a>`;
  }
  const sm = document.getElementById('services-menu');
  if (sm) sm.innerHTML = [
    menuItem('💸', 'nav.svc.p2p', "Transfert (P2P)", 'nav.svc.p2p.d', "Envoyer/recevoir en Algérie", `${BASE}services/p2p.html`),
    menuItem('🛒', 'nav.svc.ec', 'E-Commerce', 'nav.svc.ec.d', "Payer en ligne", `${BASE}services/ecommerce.html`),
    menuItem('📋', 'nav.svc.tax', 'Impôts & Vignette', 'nav.svc.tax.d', "Taxes en un clic", `${BASE}services/impots.html`),
    menuItem('🧾', 'nav.svc.bill', 'Factures', 'nav.svc.bill.d', "Eau, électricité, télé", `${BASE}services/factures.html`),
    menuItem('🚦', 'nav.svc.fine', 'Amendes', 'nav.svc.fine.d', "Depuis votre mobile", `${BASE}services/amendes.html`),
    menuItem('📱', 'nav.svc.qr', 'QR Pay SATIM', 'nav.svc.qr.d', "Paiement sans contact", `${BASE}services/qr-pay.html`),
    menuItem('📡', 'nav.svc.nfc', 'Tap to Pay (NFC)', 'nav.svc.nfc.d', "Approchez votre téléphone", `${BASE}services/tap-to-pay.html`),
  ].join('');
  const fm = document.getElementById('features-menu');
  if (fm) fm.innerHTML = [
    menuItem('📊', 'nav.ft.hist', 'Historique complet', 'nav.ft.hist.d', "Filtres, export PDF, 5 ans", `${BASE}features/historique.html`),
    menuItem('🔔', 'nav.ft.alert', 'Alertes intelligentes', 'nav.ft.alert.d', "Notifications et rappels", `${BASE}features/alertes.html`),
  ].join('');
  const am = document.getElementById('assistance-menu');
  if (am) am.innerHTML = [
    menuItem('💬', 'nav.as.help', "Centre d'aide", 'nav.as.help.d', "(+213) 055 98 20 92", `${IX}#assistance`),
    menuItem('✉️', 'nav.as.contact', 'Contact', 'nav.as.contact.d', "contacte@selekcash.com", `${IX}#assistance`),
    menuItem('📍', 'nav.as.addr', 'Adresse', 'nav.as.addr.d', "Bordj Bou Arreridj", `${IX}#assistance`),
    menuItem('❓', 'nav.faq', 'FAQ', 'nav.faq.d', "Questions fréquentes", `${BASE}faq.html`),
    menuItem('⚠️', 'nav.as.fraud', 'Fraude', 'nav.as.fraud.d', "abus@selekcash.com", "mailto:abus@selekcash.com"),
  ].join('');

  // Re-apply current language now that chrome is injected
  if (window.applyLang) window.applyLang();

  // Auth modal
  window.openAuth = function(which) { document.getElementById('authModal').classList.add('open'); switchAuth(which); };
  window.closeAuth = function() { document.getElementById('authModal').classList.remove('open'); };
  window.switchAuth = function(which) {
    document.getElementById('tab-login').classList.toggle('active', which==='login');
    document.getElementById('tab-signup').classList.toggle('active', which==='signup');
    document.getElementById('pane-login').style.display = which==='login' ? 'block' : 'none';
    document.getElementById('pane-signup').style.display = which==='signup' ? 'block' : 'none';
  };
  window.fakeAuth = function(kind) {
    alert(kind==='login' ? 'Connexion — prototype.' : 'Compte créé (démo).');
    closeAuth();
  };
  document.addEventListener('keydown', e => { if (e.key==='Escape') closeAuth(); });

  // ---- Scroll-reveal animations ----
  // Auto-tag common section blocks then observe them.
  const REVEAL_SEL = [
    '.hero-grid > *',
    '.services > *', '.steps > *', '.features > *',
    '.partners-section > *',
    '.section-head', '.page-hero > .container > *',
    '.prose > h3', '.prose > p', '.prose > ul',
    '.foot-grid > *',
    '.stats-grid > *', '.stat'
  ].join(',');
  const targets = document.querySelectorAll(REVEAL_SEL);
  let i = 0;
  targets.forEach(el => {
    if (el.classList.contains('reveal')) return;
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${(i++ % 6) * 60}ms`);
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(el => io.observe(el));
  } else {
    targets.forEach(el => el.classList.add('is-in'));
  }
})();
