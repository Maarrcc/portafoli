// ── CURSOR ──
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top  = e.clientY + 'px';
});
document.querySelectorAll('a, button, .tag, .skill-card, .project-item').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
  el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
});

// ── TRANSLATIONS ──
let T = {};

async function loadTranslations(lang) {
  try {
    const response = await fetch(`translations/${lang}.json`);
    T = await response.json();
  } catch (error) {
    console.error('Error loading translations:', error);
  }
}

async function setLanguage(lang) {
  await loadTranslations(lang);
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    const val = T[key];
    if (!val) return;
    if (Array.isArray(val)) {
      el.innerHTML = val.map(i => `<li>${i}</li>`).join('');
    } else {
      el.innerHTML = val;
    }
  });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  document.documentElement.lang = lang;
  localStorage.setItem('portfolio-lang', lang);
  const lr = document.getElementById('aria-live-region');
  lr.textContent = lang === 'es' ? 'Idioma cambiado a español' : 'Idioma canviat a català';
}

document.addEventListener('DOMContentLoaded', async () => {
  await setLanguage(localStorage.getItem('portfolio-lang') || 'es');
});

// ── TOGGLE PROJECT DETAILS ──
function toggleDetails(id) {
  const panel = document.getElementById('details-' + id);
  const btn   = panel.previousElementSibling.querySelector('.toggle-btn');
  panel.classList.toggle('open');
  btn.classList.toggle('open');
}

// ── SMOOTH SCROLL ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ── SCROLL REVEAL ──
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
