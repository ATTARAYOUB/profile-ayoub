/* ==========================================================================
   Ayoub Attar — Portfolio — scripts/main.js
   
   PLACEHOLDER REPLACEMENT GUIDE
   ------------------------------------------------------------------------
   • Prices:   Edit "$X,XXX", "$XXX", and "$XX" text nodes in index.html
               (services + products cards). Replace with real pricing.
   • Projects: Edit the project cards in #projects-grid — titles, tech
               pills, challenge/solution/impact sentences, and metrics.
   • Booking:  Replace "#contact" / "#services" hrefs on CTA buttons with
               your real booking (Calendly / contact form) URL.
   • Checkout: Replace "#" hrefs on "Buy Now" buttons with Lemon Squeezy /
               Gumroad checkout URLs (digital products section).
   • Email / Social: Update mailto:, GitHub, and LinkedIn URLs in the footer.
   ========================================================================== */

/* ── i18n state ── */
const STORAGE_KEY = 'ayoub-lang';
let currentLang = 'en';

function setLang(lang) {
  currentLang = lang;
  const html = document.documentElement;
  const body = document.body;

  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  if (lang === 'ar') {
    body.classList.add('ar');
  } else {
    body.classList.remove('ar');
  }

  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  document.querySelectorAll('[data-en],[data-ar]').forEach(el => {
    const val = el.getAttribute(`data-${lang}`);
    if (val !== null) el.textContent = val;
  });

  document.querySelectorAll('[data-placeholder-en],[data-placeholder-ar]').forEach(el => {
    const val = el.getAttribute(`data-placeholder-${lang}`);
    if (val !== null) el.placeholder = val;
  });

  const h1 = document.querySelector('h1.hero-title');
  if (h1 && h1.getAttribute(`data-${lang}`)) {
    document.title = h1.getAttribute(`data-${lang}`);
  }
}

function initLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') currentLang = saved;
  } catch (e) {}
  setLang(currentLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
}

/* ── Smooth scroll offset for sticky navbar ── */
document.querySelectorAll('section[id]').forEach(sec => {
  sec.style.scrollMarginTop = '84px';
});

/* ── Mobile menu ── */
const navToggle = document.getElementById('nav-mobile-toggle');
const navLinks = document.getElementById('nav-links');
const hamburger = document.querySelector('.hamburger');

function toggleMenu() {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
  if (hamburger) {
    hamburger.classList.toggle('active', open);
  }
}
if (navToggle) navToggle.addEventListener('click', toggleMenu);

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    if (hamburger) hamburger.classList.remove('active');
  });
});

/* ── Project filter tabs ── */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

function setFilter(category) {
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === category);
    btn.setAttribute('aria-pressed', btn.dataset.filter === category);
  });
  projectCards.forEach(card => {
    const show = category === 'all' || card.dataset.category === category;
    card.style.display = show ? 'block' : 'none';
    card.style.opacity = show ? '1' : '0';
  });
}
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => setFilter(btn.dataset.filter));
});

/* ── Reduced motion / coarse pointer guards ── */
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isCoarse = window.matchMedia('(pointer: coarse)').matches;

/* ── 3D tilt cards (projects, services, products) ── */
if (!prefersReduced && !isCoarse) {
  document.querySelectorAll('.card-3d').forEach(card => {
    const inner = card.querySelector('.card-inner');
    let raf = null;

    const onMove = (e) => {
      cancelAnimationFrame(raf);
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
      card.style.setProperty('--my', `${(y / rect.height) * 100}%`);

      const rotY = ((x - cx) / cx) * 6;
      const rotX = -((y - cy) / cy) * 6;

      raf = requestAnimationFrame(() => {
        card.classList.add('is-tilting');
        inner.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.02, 1.02, 1)`;
        card.style.boxShadow = `0 24px 48px -12px rgba(0,0,0,0.55), 0 0 0 1px var(--border-highlight)`;
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(raf);
      card.classList.remove('is-tilting');
      inner.style.transform = '';
      card.style.boxShadow = '';
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '50%');
    };

    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
  });
}

/* ── Hero 3D stage: mouse-driven tilt + idle float ── */
(function heroStage() {
  const stage = document.getElementById('hero-stage');
  const cube = document.getElementById('cube');
  if (!stage || !cube || prefersReduced || isCoarse) return;

  let targetX = 0;
  let targetY = 0;
  let curX = 0;
  let curY = 0;

  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetX = nx * 18;
    targetY = ny * -18;
  });

  function loop() {
    curX += (targetX - curX) * 0.10;
    curY += (targetY - curY) * 0.10;
    cube.style.transform = `translate(-50%, -50%) rotateX(${curY}deg) rotateY(${curX}deg)`;
    requestAnimationFrame(loop);
  }
  loop();
})();

/* ── Newsletter form: instant confirmation feedback ── */
const form = document.getElementById('newsletter-form');
const confirm = document.getElementById('newsletter-confirm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('newsletter-email').value.trim();
    if (!email) return;
    confirm.textContent = currentLang === 'ar' ? 'شكرًا! تحقق من بريدك الوارد.' : 'Thanks! Check your inbox.';
    confirm.style.display = 'block';
    form.reset();
    setTimeout(() => {
      confirm.style.display = 'none';
    }, 5000);
  });
}

/* ── Copy email to clipboard with feedback ── */
const copyBtn = document.getElementById('copy-email');
const EMAIL = 'ATTAR.AYOUB@outlook.com';
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      const original = copyBtn.textContent;
      copyBtn.textContent = currentLang === 'ar' ? 'تم النسخ!' : 'Copied!';
      setTimeout(() => {
        copyBtn.textContent = original;
      }, 1800);
    } catch (err) {
      console.error('Clipboard copy failed', err);
    }
  });
}

/* ── Footer year ── */
const yearEl = document.getElementById('year-num');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ── Init ── */
document.addEventListener('DOMContentLoaded', () => {
  initLang();
});
