document.getElementById('year').textContent = new Date().getFullYear();

const DEFAULT_LANG = 'fr';
const SUPPORTED_LANGS = ['fr', 'en'];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Traductions (le français est dans le HTML) ---------- */
const translations = {
  en: {
    meta_title: 'Julien Pasque · Junior AI-Enabled Full Stack Developer',
    meta_description: 'Portfolio of Julien Pasque, junior full stack developer. I design and ship full web applications with AI agents: I scope the work, review the generated code, test and deploy.',
    skip_link: 'Skip to content',
    aria_brand: 'Julien Pasque, back to top',
    aria_nav: 'Main navigation',
    aria_nav_mobile: 'Mobile navigation',
    aria_lang: 'Language',
    aria_theme: 'Toggle theme',
    aria_facts: 'At a glance',
    menu_open: 'Menu',
    menu_close: 'Close',
    nav_projects: 'Projects',
    nav_method: 'Method',
    nav_skills: 'Skills',
    nav_path: 'Background',
    nav_contact: 'Contact',

    hero_place: 'Montigny-le-Tilleul, Belgium',
    role: 'Junior AI-Enabled Full Stack Developer,<span class="muted"> available immediately.</span>',
    pitch: 'Application development graduate (2026). I design and ship full web applications with AI agents: I scope the work, review the generated code, test and deploy.',
    cta_projects: 'See the projects',
    cta_cv: 'Download my CV',
    fact_evs: '15-week .NET internship',
    fact_pwa: 'Live and used every day',
    fact_ci: 'Automated tests and deployment on every project',
    fact_cert: 'Three certifications earned',

    projects_title: 'Apps people actually use.',
    projects_intro: 'Two PWAs in daily use, three showcase websites and two published games. Each time, the agent writes the code and I stay in charge of scope, review and quality.',
    wip: 'In development',
    daily: 'Daily use',
    alt_visualise: 'Visualise Status screen: avatar, level, XP bar and a radar of the five stats',
    alt_togeda1: 'Togeda: monthly view of the shared calendar, each activity in its author’s colour',
    alt_togeda2: 'Togeda: new activity form, for me or for both of us',

    vis_kicker: 'Fitness RPG · PWA',
    vis_lede: 'An RPG where you are the hero: your character’s stats grow with your real gym, cycling, swimming and running sessions.',
    vis_p1: 'The server is the source of truth: XP, levels and quests are computed only by Edge Functions, the client is read-only',
    vis_p2: 'Offline mode (Workbox, IndexedDB) and Web Push notifications',
    vis_p3: 'Supabase: Postgres with RLS, Auth, Edge Functions and pg_cron scheduled jobs',
    vis_p4: 'Local Supabase in Docker, 60 pgTAP tests, Vitest and GitHub Actions CI',
    vis_note: 'Private code · used by friends and family',

    tog_kicker: 'Shared calendar · PWA',
    tog_lede: 'A calendar and reminders shared by two people, designed mobile-first. Each person has their own colour and photo on the activities they plan.',
    tog_p1: 'Live sync between both accounts with Supabase Realtime',
    tog_p2: 'Magic link and 6-digit code sign-in, so the app installed on iPhone works',
    tog_p3: 'Push notifications sent by an Edge Function, pnpm monorepo, Vitest tests and CI',
    tog_note: 'Private code · deployed on Vercel',

    sites_kicker: 'Showcase websites · fictional clients',
    sites_title: 'Three sites, three worlds',
    sites_lede: 'A bistro, a roofing company and a health practice, handled like real orders. Each site adds a step to the tooling: vanilla JavaScript, then Vite, then Astro.',
    atelier_kicker: 'Bistro and wine bar · Bruges',
    atelier_text: 'Monthly menu loaded from JSON, an “open / closed” badge on Brussels time and a booking form validated in JavaScript.',
    batinord_kicker: 'Roofing and facades · Tournai',
    batinord_text: 'Four-step quote form with saved drafts, a budget estimator and six service pages generated from a single file.',
    seve_kicker: 'Health practice · Namur',
    seve_text: 'Accessible five-step booking, schema-validated content and serverless search. 100/100 Lighthouse and WCAG 2.2 AA.',
    visit: 'Visit',
    code: 'Code',

    rbx_kicker: 'Roblox games · published and monetised',
    rbx_title: 'Two games, from code to 3D model',
    rbx_lede: 'Code and 3D models produced by Claude, refined in Blender driven by the agent. Two live games, open to the public and monetised.',
    play: 'Play on Roblox',

    school_title: 'School projects',
    school1: 'Order and click-and-collect app, from front end to database',
    school2_name: 'Cycling club',
    school2: 'Desktop app to run a club: members, fees and follow-up',
    school3_name: 'Gift list',
    school3: 'Client-server app to create and share gift lists',
    private: 'Private',
    aria_code_easyshop: 'EasyShop source code on GitHub',
    aria_code_club: 'Cycling club source code on GitHub',

    method_title: 'The agent builds, I decide.',
    method_intro: 'I work with Claude Code the way I would with a very fast developer: it writes, I set the frame, I review every change and nothing reaches production without tests.',
    m1_t: 'Scope',
    m1_d: 'A validated plan before the first line: scope, stack, phases and non-negotiable architecture rules, written for the agent.',
    m2_t: 'Delegate',
    m2_d: 'The agent works phase by phase, on its own branch. Any change to the plan has to be proposed to me before it is applied.',
    m3_t: 'Review',
    m3_d: 'I review the generated code like a pull request: security, readability, conventions. I fix it or send it back.',
    m4_t: 'Test',
    m4_d: 'Unit tests, database tests and checks in a real browser, on desktop and on iPhone.',
    m5_t: 'Deploy',
    m5_d: 'GitHub Actions CI on every project, a preview per branch, then production on Cloudflare, Vercel or GitHub Pages.',
    certs_title: 'Certifications and ongoing learning',
    dec26: 'Dec 2026',
    nov26: 'Nov 2026',
    cert_tf: 'Networking Lab and Check Point',
    alt_badge1: 'Claude Code in action course completion badge, Claude Academy',
    alt_badge2: 'Claude Code 101 course completion badge, Claude Academy',
    alt_badge3: 'AI Fluency: Framework and foundations course completion badge, Claude Academy',

    skills_title: 'From prompt to production.',
    sk_ai: 'AI and agentic',
    sk_ai1: 'Agentic workflows',
    sk_ai2: 'Code review',
    sk_front: 'Front-end and PWA',
    sk_pwa: 'Offline PWA',
    sk_back: 'Back-end and data',
    sk_rest: 'REST API',
    sk_ops: 'DevOps and quality',
    sk_method: 'Methods',

    path_title: 'Experience and education.',
    evs_date: 'Feb – May 2026',
    evs_title: '.NET Developer Intern',
    weeks15: '15 weeks',
    evs_p1: 'Remote control of a new server integrated into the IPDirector suite',
    evs_p2: 'REST API and WebSocket for control and monitoring, Scrum, from POC to integration',
    temp_date: 'Since Oct 2026',
    temp_title: 'Temp work',
    temp_place: 'Alongside my job search',
    lead_title: 'Project lead',
    lead_place: '16 students supervised on a networking and Check Point lab',
    mic_place: 'Mons · prototype delivered in 48 h, with Scrum',
    heph_title: 'Bachelor in Computer Science',
    heph_place: 'Application development · HEPH Condorcet',
    art_title: 'Secondary school, business economics',
    langs_title: 'Languages',
    lang_fr: 'French',
    native: 'native',
    lang_en: 'English',
    strengths_title: 'Strengths',
    strengths: 'Autonomy · Teamwork · Tech watch',
    interests_title: 'Interests',
    interests: 'Running · Basketball · Chess · Gaming',

    contact_title: 'Let’s build what’s next together.',
    contact_text: 'I’m looking for my first full stack developer role in Belgium. Available immediately.',
    copy: 'Copy',
    cv_pdf: 'CV as PDF',
    footer_note: 'Static site · HTML, CSS and JavaScript',
    to_top: 'Back to top ↑'
  }
};

const uiStrings = {
  fr: { copied: 'Adresse copiée ✓', copyFail: 'Impossible de copier' },
  en: { copied: 'Email copied ✓', copyFail: 'Could not copy' }
};
const cvFiles = { fr: 'FR-PASQUE-JULIEN-CV.pdf', en: 'EN-PASQUE-JULIEN-CV.pdf' };

const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} }
};

/* ---------- Langue ---------- */
const textNodes = [...document.querySelectorAll('[data-i18n]')].map(el => ({
  el, key: el.dataset.i18n, original: el.innerHTML.trim()
}));
const attrNodes = [...document.querySelectorAll('[data-i18n-attr]')].flatMap(el =>
  el.dataset.i18nAttr.split(';').map(pair => {
    const [attr, key] = pair.split(':').map(part => part.trim());
    return { el, attr, key, original: el.getAttribute(attr) };
  })
);

function translate(key, lang, fallback) {
  if (lang === DEFAULT_LANG) return fallback;
  const value = translations[lang] && translations[lang][key];
  return value !== undefined ? value : fallback;
}

function resolveInitialLang() {
  let fromUrl = null;
  try { fromUrl = new URLSearchParams(location.search).get('lang'); } catch {}
  const candidate = fromUrl || storage.get('portfolio-lang');
  return SUPPORTED_LANGS.includes(candidate) ? candidate : DEFAULT_LANG;
}

function syncUrl(lang) {
  try {
    const url = new URL(location.href);
    if (lang === DEFAULT_LANG) url.searchParams.delete('lang');
    else url.searchParams.set('lang', lang);
    history.replaceState(null, '', url);
  } catch {}
}

let currentLang = resolveInitialLang();
const t = key => (uiStrings[currentLang] && uiStrings[currentLang][key]) || uiStrings.fr[key];

function setLanguage(lang, { updateUrl = true } = {}) {
  currentLang = lang;
  storage.set('portfolio-lang', lang);
  document.documentElement.lang = lang;

  textNodes.forEach(({ el, key, original }) => { el.innerHTML = translate(key, lang, original); });
  attrNodes.forEach(({ el, attr, key, original }) => { el.setAttribute(attr, translate(key, lang, original)); });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });
  document.querySelectorAll('.cv-link').forEach(link => { link.href = cvFiles[lang]; });

  if (updateUrl) syncUrl(lang);
  document.documentElement.classList.remove('i18n-pending');
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

/* ---------- Thème ---------- */
const THEME_COLORS = { dark: '#0e0d0b', light: '#f2ede4' };
const themeMeta = document.querySelector('meta[name="theme-color"]');
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeMeta) themeMeta.setAttribute('content', THEME_COLORS[theme]);
}
applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');
document.querySelector('.theme-toggle').addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(next);
  storage.set('portfolio-theme', next);
});

/* ---------- Menu mobile ---------- */
const menu = document.getElementById('menu');
const menuToggle = document.querySelector('.menu-toggle');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', open);
  document.documentElement.classList.toggle('menu-open', open);
  if (open) {
    menu.hidden = false;
    requestAnimationFrame(() => menu.classList.add('is-open'));
    menu.querySelector('a').focus();
  } else {
    menu.classList.remove('is-open');
    setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, reducedMotion ? 0 : 350);
  }
}

menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 900px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

/* ---------- Copier l'adresse ---------- */
const toast = document.querySelector('.toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      showToast(t('copied'));
    } catch {
      showToast(t('copyFail'));
    }
  });
});

/* ---------- Nom du hero ajusté à la largeur de l'écran ---------- */
const fitTitle = document.querySelector('[data-fit]');
function fitHeroTitle() {
  if (!fitTitle) return;
  const parent = getComputedStyle(fitTitle.parentElement);
  const available = fitTitle.parentElement.clientWidth - parseFloat(parent.paddingLeft) - parseFloat(parent.paddingRight);
  const lines = [...fitTitle.querySelectorAll('.line-in')];
  fitTitle.style.fontSize = '100px';
  const oneLine = getComputedStyle(fitTitle.querySelector('.line')).display !== 'block';
  fitTitle.style.width = 'max-content';
  const width = oneLine
    ? fitTitle.getBoundingClientRect().width
    : Math.max(...lines.map(l => l.getBoundingClientRect().width));
  fitTitle.style.width = '';
  // Petite marge pour l'approche négative du dernier caractère
  fitTitle.style.fontSize = `${Math.floor((available / width) * 100 * 0.995)}px`;
}
let fitFrame;
window.addEventListener('resize', () => {
  cancelAnimationFrame(fitFrame);
  fitFrame = requestAnimationFrame(fitHeroTitle);
});
fitHeroTitle();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHeroTitle);

/* ---------- En-tête : se retire en descendant, revient en remontant ---------- */
const header = document.querySelector('[data-header]');
let lastY = window.scrollY;
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  const delta = y - lastY;
  if (Math.abs(delta) > 6) {
    const hide = delta > 0 && y > window.innerHeight * 0.6 && !document.documentElement.classList.contains('menu-open');
    header.classList.toggle('is-hidden', hide);
    lastY = y;
  }
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });

/* ---------- Lien actif dans la navigation ---------- */
const navLinks = [...document.querySelectorAll('.nav a')];
const sections = navLinks.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => {
      const active = a.getAttribute('href') === '#' + entry.target.id;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  });
}, { rootMargin: '-45% 0px -50% 0px' });
sections.forEach(s => navObserver.observe(s));

/* ---------- Apparitions au défilement ---------- */
const reveals = document.querySelectorAll('.reveal');
if (reducedMotion || !('IntersectionObserver' in window)) {
  reveals.forEach(el => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveals.forEach(el => io.observe(el));
}

requestAnimationFrame(() => document.documentElement.classList.add('is-loaded'));

setLanguage(currentLang, { updateUrl: false });
