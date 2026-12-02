document.getElementById('year').textContent = new Date().getFullYear();

const DEFAULT_LANG = 'fr';
const SUPPORTED_LANGS = ['fr', 'en'];
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const translations = {
  en: {
    meta_title: "Julien Pasque - Junior Fullstack Developer",
    meta_description: "Portfolio of Julien Pasque, junior fullstack developer specialising in C#, .NET and Java, and showcase website creator.",
    skip_link: "Skip to content",
    aria_nav: "Main navigation",
    aria_nav_mobile: "Mobile navigation",
    aria_lang: "Language selection",
    aria_theme: "Toggle theme",
    aria_menu: "Open menu",
    aria_scroll: "Scroll to profile",
    aria_code_proj2: "EasyShop source code on GitHub",
    aria_code_proj3: "Cycling club project source code on GitHub",

    nav_profil: "About",
    nav_competences: "Skills",
    nav_projets: "Projects",
    nav_sites: "Websites",
    nav_parcours: "Journey",
    nav_contact: "Contact",

    status: "Available now",
    location_short: "Belgium",
    role: "Junior fullstack developer, from APIs to websites<br><strong>C# · .NET · Java · JavaScript</strong>",
    hero_title: "Every new technology is <em>a joy to discover.</em>",
    cta_projects: "View my projects",
    cta_cv: "Download my CV",

    profil_heading: "Understand the need, <em>then build the solution.</em>",
    profil_text: "Graduated in 2026 with a bachelor's degree in computer science, application development track. During my internship at EVS Broadcast Equipment, I integrated remote control of a new server type into the IPDirector suite in C#/.NET, through a REST API and a WebSocket, within a Scrum team.",
    profil_text2: "Comfortable with C# and Java, I work across the whole stack: business logic, APIs and system-to-system communication on the server, all the way to the client-side interface. Alongside that, I design polished, fast and accessible showcase websites. I pick up new stacks quickly and I'm looking for a first fullstack developer role.",
    fact_lang: "Languages",
    fact_lang_val: "French (native) · English B2",
    fact_loc: "Based in",
    fact_mob: "Mobility",
    fact_mob_val: "Driving licence (B)",
    stat1: "weeks of internship at EVS Broadcast Equipment",
    stat2: "students led as project lead",
    stat3: "to deliver a prototype at the MIC hackathon",
    years_short: "yrs",
    stat4: "bachelor's degree in application development",

    skills_heading: "Back to front, <em>a stack I master</em>.",
    sk_backend_desc: "Business logic, APIs and everything that runs server-side.",
    sk_web_desc: "Interfaces and communication between client and server.",
    term_rest_api: "REST API",
    term_client_server: "Client-server",
    term_a11y: "Accessibility (WCAG)",
    term_seo: "SEO",
    sk_db: "Databases",
    sk_tools: "Tools",
    sk_method: "Methods",
    sk_soft: "Soft skills",
    soft1: "Teamwork",
    soft2: "Adaptability",
    soft3: "Prioritisation",
    soft4: "Tech watch",

    projects_heading: "From server protocols <em>to complete applications</em>.",
    proj1_badge: "Final-year project · 2026",
    proj1_meta: "<a href=\"https://evs.com/\" target=\"_blank\" rel=\"noopener\">EVS Broadcast Equipment</a> · 15-week internship",
    proj1_title: "Server integration into the IPDirector suite",
    proj1_desc: "Implementation of control protocols for EVS Next-Gen servers over remote IP using .NET. Integrated remote management of a new server type into the IPDirector suite, consuming a REST API and a WebSocket for server control and activity monitoring.",
    proj1_p1: "From designing a proof of concept to integrating it",
    proj1_p2: "Agile Scrum team, Jira, Confluence, Bitbucket",
    proj2_meta: "School project · Web",
    proj2_title: "EasyShop",
    proj2_desc: "Web application for ordering and collecting purchases at a pickup point, built with ASP.NET Core MVC: management of products, orders and users, from the front end to the database.",
    proj3_meta: "School project · Desktop",
    proj3_title: "Cycling club management",
    proj3_desc: "Desktop application for digitising and managing the administration of a cycling club: members, membership fees and tracking, with an interface built using WindowBuilder.",
    proj4_meta: "School project · Web",
    proj4_title: "JEE gift list",
    proj4_desc: "Full client-server web application for creating and managing gift lists, with a client interface developed using JSP.",
    see_code: "View code",
    more_github: "All source code on GitHub",

    sites_heading: "Three showcase websites, <em>three worlds</em>.",
    sites_intro: "Three fictional businesses, treated like real commissions: a brief, a distinct visual identity, a feature that serves the client and a high quality bar. Each site marks one more step in my tooling.",
    ann_desktop: "Desktop",
    ann_mobile: "Mobile",
    evo1: "The basics, no tooling at all: HTML, CSS and JavaScript modules",
    evo2: "Tooling: multi-page build, partials and images optimised at build time",
    evo3: "A modern framework: components and schema-validated content",
    quality_label: "Highlight",
    visit_site: "Visit the site",
    fictive: "Fictional client",
    cursor_visit: "Visit",
    aria_code_atelier: "L'Atelier Brûlé source code on GitHub",
    aria_code_batinord: "Bâti'Nord source code on GitHub",
    aria_code_seve: "Sève source code on GitHub",
    aria_scores: "Lighthouse scores on desktop",
    score_perf: "Performance",
    score_a11y: "Accessibility",
    score_bp: "Best practices",
    atelier_kicker: "Bistro &amp; natural wine bar · Bruges",
    atelier_brief: "Make people want to come, show the current menu and make booking easy, especially on mobile.",
    atelier_p1: "Menu generated from a JSON file: the owner updates it every month without touching the code",
    atelier_p2: "Real-time “Open / Closed” badge, computed in Brussels time wherever the visitor is",
    atelier_p3: "Booking validated in JS: closing days, slots per service, asynchronous submission",
    atelier_quality: "Performance: AVIF and WebP images in several sizes, map loaded only when needed",
    batinord_kicker: "Roofing &amp; facades · Tournai",
    batinord_brief: "Build trust, show real worksites and turn visits into quote requests.",
    batinord_p1: "4-step quote form with a saved draft and a check that the town is within the service area",
    batinord_p2: "“Your budget in 30 seconds” estimator: fill in a sentence, get a range computed from a JSON price list",
    batinord_p3: "Filterable portfolio synced with the URL and a keyboard-friendly before / after slider",
    batinord_quality: "Conversion and local SEO: six service pages generated from a single file, JSON-LD structured data",
    seve_kicker: "Health practice · Namur",
    seve_brief: "Reassure, explain every treatment and book with the right practitioner, for everyone.",
    seve_p1: "Accessible 5-step booking: practitioners' hours, Belgian public holidays, focus managed at every step",
    seve_p2: "Markdown content validated by a schema: a missing alt text makes the build fail",
    seve_p3: "Serverless full-text search and reading settings (text size, spacing, motion)",
    seve_quality: "WCAG 2.2 AA accessibility: full screen-reader journey, 0 axe errors across all 21 pages",

    path_heading: "Experience &amp; <em>education</em>.",
    kind_exp: "Experience",
    acad_role: "Course completion badges · 2 courses",
    acad_desc: "Two courses completed: “AI Fluency: Framework and foundations” and “Claude Code 101”.",
    acad_period: "Nov 2026",
    acad_key: "2 badges earned",
    kind_edu: "Education",
    srv_ui: "Interface",
    srv_ui_t: "JavaScript · TypeScript · websites",
    fig_label: "Fig. 01",
    fig_caption: "Exploded view of a fullstack application",
    srv_net: "Communication",
    srv_net_t: "REST API · WebSocket",
    srv_logic: "Business logic",
    srv_logic_t: "C# · .NET · Java",
    srv_data: "Data",
    srv_data_t: "SQL Server · Entity Framework",
    path_list_label: "Career steps",
    list_mic: "MIC Hackathon",
    col_period: "Period",
    col_type: "Type",
    col_key: "Highlight",
    kind_internship: "Internship",
    key_15w: "15 weeks",
    key_eco: "Business economics",
    term_cert: "Certificate",
    pill_students: "16 students supervised",
    pill_networks: "Networking",
    pill_48h: "Prototype in 48 hours",
    pill_grad: "Graduated in 2026",
    exp1_title: "<a href=\"https://evs.com/\" target=\"_blank\" rel=\"noopener\">EVS Broadcast Equipment</a>, Liège",
    exp1_role: "Development internship · 15 weeks",
    exp1_desc: "Final-year project: .NET implementation of control protocols for EVS Next-Gen servers over remote IP for the IPDirector suite, within an Agile Scrum team.",
    exp2_title: "<a href=\"https://technofuturtic.be\" target=\"_blank\" rel=\"noopener\">Technofutur TIC</a> · Networks Lab",
    exp2_role: "Project lead",
    exp2_desc: "Led 16 students through configuring Check Point firewalls, routers and workstations. Technofutur Networks Lab and Check Point certificate.",
    exp3_title: "<a href=\"https://www.mic-belgique.be\" target=\"_blank\" rel=\"noopener\">MIC</a> Hackathon, Mons",
    exp3_role: "Teamwork",
    exp3_desc: "Scrum methodology and Microsoft technologies. Delivered a working prototype within 48 hours.",
    edu1_role: "Bachelor's degree in Computer Science",
    edu1_desc: "Application development track.",
    edu2_role: "Secondary education",
    edu2_desc: "Business economics track.",
    interests_title: "Beyond code",
    int1: "Running",
    int2: "Basketball (P3 / P1 league)",
    int3: "League of Legends",
    int4: "Roblox games I build with AI",

    contact_heading: "Let’s build something <em>solid</em>.",
    contact_text: "I am looking for a first fullstack developer role. Feel free to get in touch.",
    copy: "Copy",
    cv_short: "CV (PDF)",
    ft_author: "Author",
    ft_place: "Location",
    ft_build: "Built with",
    footer_note: "Static site · HTML, CSS &amp; JavaScript · GitHub Pages",
    to_top: "Back to top ↑"
  }
};

const uiStrings = {
  fr: { copied: 'Adresse copiée ✓', copyFail: 'Impossible de copier', menuOpen: 'Ouvrir le menu', menuClose: 'Fermer le menu' },
  en: { copied: 'Email copied ✓', copyFail: 'Could not copy', menuOpen: 'Open menu', menuClose: 'Close menu' }
};

const cvFiles = { fr: 'FR-PASQUE-JULIEN-CV.pdf', en: 'EN-PASQUE-JULIEN-CV.pdf' };

const storage = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch {} }
};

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

function setLanguage(lang, { updateUrl = true } = {}) {
  currentLang = lang;
  storage.set('portfolio-lang', lang);
  document.documentElement.lang = lang;

  textNodes.forEach(({ el, key, original }) => { el.innerHTML = translate(key, lang, original); });
  attrNodes.forEach(({ el, attr, key, original }) => { el.setAttribute(attr, translate(key, lang, original)); });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive);
  });

  document.querySelectorAll('.cv-link').forEach(link => { link.href = cvFiles[lang]; });

  if (updateUrl) syncUrl(lang);
  document.documentElement.classList.remove('i18n-pending');
}

document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});

const themeToggle = document.querySelector('.theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  if (themeMeta) themeMeta.setAttribute('content', theme === 'light' ? '#cfc6b8' : '#13110f');
}
applyTheme(document.documentElement.getAttribute('data-theme') || 'dark');

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  applyTheme(next);
  storage.set('portfolio-theme', next);
});

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', uiStrings[currentLang][open ? 'menuClose' : 'menuOpen']);
  document.body.classList.toggle('menu-open', open);
  if (open) {
    mobileMenu.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => mobileMenu.classList.add('open')));
  } else {
    mobileMenu.classList.remove('open');
    setTimeout(() => { if (!mobileMenu.classList.contains('open')) mobileMenu.hidden = true; }, 350);
  }
}

menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
mobileMenu.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});
window.matchMedia('(min-width: 921px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

const topbar = document.querySelector('.topbar');
const progress = document.querySelector('.scroll-progress');
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  topbar.classList.toggle('scrolled', y > 20);
  progress.style.setProperty('--p', max > 0 ? Math.min(y / max, 1).toFixed(4) : 0);
  if (window.innerHeight + y >= document.documentElement.scrollHeight - 80) setActiveNav('#contact');
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });

const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const siblings = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
      const index = Math.max(0, siblings.indexOf(el));
      el.style.transitionDelay = `${Math.min(index, 6) * 70}ms`;
      el.classList.add('in');
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

const navLinks = document.querySelectorAll('.nav a');
function setActiveNav(href) {
  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === href;
    link.classList.toggle('active', isActive);
    if (isActive) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}
const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => { if (entry.isIntersecting) setActiveNav(`#${entry.target.id}`); });
}, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
document.querySelectorAll('main section[id]').forEach(s => navObserver.observe(s));

const counters = document.querySelectorAll('[data-count]');
if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const duration = 1400;
      const start = performance.now();
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(target * eased);
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0';
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  counters.forEach(c => counterObserver.observe(c));
}

const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (finePointer) {
  document.querySelectorAll('.spotlight').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });

  if (!prefersReducedMotion) {
    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    const visual = document.querySelector('.system-card');
    const hero = document.querySelector('.hero');
    if (visual && hero) {
      hero.addEventListener('pointermove', e => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2;
        const y = (e.clientY / window.innerHeight - 0.5) * 2;
        visual.style.transform = `perspective(1000px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
      });
      hero.addEventListener('pointerleave', () => { visual.style.transform = ''; });
      visual.style.transition = 'transform .6s cubic-bezier(.22,1,.36,1)';
    }
  }
}

const log = document.querySelector('[data-log]');
if (log && !prefersReducedMotion) {
  const lines = [
    '<span class="log-t">→</span> GET <span class="log-k">/status</span> <span class="log-ok">200</span>',
    '<span class="log-t">⇄</span> ws <span class="log-k">connected</span>',
    '<span class="log-t">←</span> event <span class="log-k">activity.update</span>',
    '<span class="log-t">→</span> POST <span class="log-k">/command</span> <span class="log-ok">202</span>',
    '<span class="log-t">←</span> event <span class="log-k">state.changed</span>',
    '<span class="log-t">→</span> GET <span class="log-k">/config</span> <span class="log-ok">200</span>',
    '<span class="log-t">⇄</span> ws <span class="log-k">heartbeat</span>'
  ];
  let i = 3;
  setInterval(() => {
    if (document.hidden) return;
    const li = document.createElement('li');
    li.innerHTML = lines[i % lines.length];
    log.appendChild(li);
    if (log.children.length > 3) log.firstElementChild.remove();
    i++;
  }, 2200);
}

const stage = document.querySelector('[data-stage]');
if (stage) {
  const cases = [...stage.querySelectorAll('[data-site]')];
  const evoLinks = document.querySelectorAll('[data-evo-step]');

  const setActiveSite = site => {
    if (stage.dataset.active !== site) stage.dataset.active = site;
    evoLinks.forEach(link => link.classList.toggle('is-active', link.dataset.evoStep === site));
  };

  const updateActiveSite = () => {
    const mid = window.innerHeight / 2;
    let closest = cases[0], closestDist = Infinity;
    cases.forEach(c => {
      const r = c.getBoundingClientRect();
      const dist = r.top > mid ? r.top - mid : r.bottom < mid ? mid - r.bottom : 0;
      if (dist < closestDist) { closestDist = dist; closest = c; }
    });
    setActiveSite(closest.dataset.site);
  };
  let siteTicking = false;
  window.addEventListener('scroll', () => {
    if (siteTicking) return;
    siteTicking = true;
    requestAnimationFrame(() => { updateActiveSite(); siteTicking = false; });
  }, { passive: true });
  window.addEventListener('resize', updateActiveSite);
  updateActiveSite();

  if ('IntersectionObserver' in window) {
    if (prefersReducedMotion) {
      cases.forEach(c => c.classList.add('in'));
    } else {
      const caseReveal = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          caseReveal.unobserve(entry.target);
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
      cases.forEach(c => caseReveal.observe(c));
    }
  } else {
    cases.forEach(c => c.classList.add('in'));
  }

  const badge = document.querySelector('.cursor-badge');
  if (badge && finePointer && !prefersReducedMotion) {
    stage.querySelectorAll('.case-media').forEach(media => {
      media.addEventListener('pointerenter', () => badge.classList.add('show'));
      media.addEventListener('pointerleave', () => badge.classList.remove('show'));
      media.addEventListener('pointermove', e => {
        badge.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      });
    });
  }
}

const path = document.querySelector('[data-path]');
if (path) {
  const list = path.querySelector('.path-list');
  const panelBox = path.querySelector('.path-panel');
  const tabs = [...path.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const accMq = window.matchMedia('(max-width: 920px)');
  let acc = false;
  let current = Math.max(0, tabs.findIndex(t => t.classList.contains('active')));

  // index -1 : tout est replié (possible seulement en accordéon)
  const select = (index, focus = false) => {
    current = index;
    tabs.forEach((tab, i) => {
      const on = i === index;
      tab.classList.toggle('active', on);
      if (acc) tab.setAttribute('aria-expanded', on);
      else { tab.setAttribute('aria-selected', on); tab.tabIndex = on ? 0 : -1; }
      panels[i].classList.toggle('active', on);
    });
    if (index < 0) return;
    if (focus) tabs[index].focus();
    if (acc) tabs[index].scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  // Ordinateur : onglets + panneau. Mobile : accordéon, chaque détail s'ouvre sous son étape.
  const setMode = () => {
    acc = accMq.matches;
    path.classList.toggle('is-acc', acc);
    if (acc) {
      list.removeAttribute('role'); list.removeAttribute('aria-orientation');
      tabs.forEach((tab, i) => {
        tab.removeAttribute('role'); tab.removeAttribute('aria-selected'); tab.tabIndex = 0;
        panels[i].setAttribute('role', 'region');
        tab.after(panels[i]);
      });
    } else {
      list.setAttribute('role', 'tablist'); list.setAttribute('aria-orientation', 'vertical');
      tabs.forEach((tab, i) => {
        tab.setAttribute('role', 'tab'); tab.removeAttribute('aria-expanded');
        panels[i].setAttribute('role', 'tabpanel');
        panelBox.append(panels[i]);
      });
      if (current < 0) current = 0;
    }
    select(current);
  };
  setMode();
  accMq.addEventListener('change', setMode);

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(acc && current === i ? -1 : i));
    if (finePointer) tab.addEventListener('pointerenter', () => { if (!acc) select(i); });
    tab.addEventListener('keydown', e => {
      if (acc) return;
      const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
      if (e.key in keys) select((i + keys[e.key] + tabs.length) % tabs.length, true);
      else if (e.key === 'Home') select(0, true);
      else if (e.key === 'End') select(tabs.length - 1, true);
      else return;
      e.preventDefault();
    });
  });
}

const toast = document.querySelector('.toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      showToast(uiStrings[currentLang].copied);
    } catch {
      showToast(uiStrings[currentLang].copyFail);
    }
  });
});

setLanguage(currentLang, { updateUrl: false });
onScroll();
