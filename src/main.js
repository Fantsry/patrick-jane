import './styles/tokens.css';
import './styles/hero.css';
import './styles/lensa.css';
import './styles/profil.css';
import './styles/karya.css';
import './styles/galeri-fakta.css';
import './styles/graphic-motion.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { JANE_PHOTOS } from './data/photos.js';
import { initArtPrints } from './modules/artPrints.js';
import { initLensaJeli } from './modules/lensaJeli.js';
import { initProfilTabs } from './modules/profilTabs.js';
import { initGaleriModal } from './modules/galeriModal.js';
import { initPenutup, initNavSectionSpy } from './modules/penutup.js';
import { initScrollChoreography } from './modules/scrollChoreography.js';

gsap.registerPlugin(ScrollTrigger);

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
let isReducedMotion = reducedMotionQuery.matches;

reducedMotionQuery.addEventListener?.('change', (e) => {
  isReducedMotion = e.matches;
});

// =========================================================
// SWISS POLARITY INVERT TOGGLE (swiss <-> inverse)
// =========================================================
const htmlEl = document.documentElement;
const invertBtn = document.getElementById('theme-invert-btn');
const invertLabel = document.getElementById('theme-invert-label');

function applyTheme(mode) {
  const safeMode = mode === 'inverse' ? 'inverse' : 'swiss';
  htmlEl.setAttribute('data-theme', safeMode);
  const isInverse = safeMode === 'inverse';
  invertBtn?.setAttribute('aria-pressed', String(isInverse));
  if (invertLabel) {
    invertLabel.textContent = isInverse ? 'default' : 'invert';
  }
  try {
    window.localStorage.setItem('pj-swiss-theme', safeMode);
  } catch {
    // Ignore storage unavailability
  }
}

try {
  const savedTheme = window.localStorage.getItem('pj-swiss-theme');
  if (savedTheme === 'inverse' || savedTheme === 'swiss') {
    applyTheme(savedTheme);
  }
} catch {
  // Ignore storage unavailability
}

invertBtn?.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  applyTheme(current === 'inverse' ? 'swiss' : 'inverse');
});

// =========================================================
// SMOOTH SCROLL (LENIS) SYNCED WITH GSAP SCROLLTRIGGER
// =========================================================
let lenis = null;
if (!isReducedMotion) {
  lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4
  });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    if (lenis && !isReducedMotion) {
      lenis.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: isReducedMotion ? 'auto' : 'smooth' });
    }
    closeMobileNav();
  });
});

// =========================================================
// MOBILE NAVIGATION DRAWER
// =========================================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileDrawer = document.getElementById('mobile-nav-drawer');

function closeMobileNav() {
  if (!mobileDrawer || !mobileMenuBtn) return;
  mobileDrawer.hidden = true;
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
}

mobileMenuBtn?.addEventListener('click', () => {
  const isOpen = !mobileDrawer.hidden;
  mobileDrawer.hidden = isOpen;
  mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && mobileDrawer && !mobileDrawer.hidden) {
    closeMobileNav();
    mobileMenuBtn?.focus();
  }
});

// =========================================================
// HERO PHOTO SWITCHER + ERROR STATE (R-27)
// =========================================================
let activePhotoIndex = 0;
const heroSection = document.getElementById('hero');
const heroPortraitFrame = document.getElementById('hero-portrait-frame');
const heroPortraitMask = document.getElementById('hero-portrait-mask');
const heroPhotoEl = document.getElementById('hero-photo');
const heroPhotoError = document.getElementById('hero-photo-error');
const heroPhotoCaption = document.getElementById('hero-photo-caption');
const switcherBtn = document.getElementById('look-switcher');
const switcherCounter = document.getElementById('switcher-counter');
const heroIndexDots = document.getElementById('hero-index-dots');

heroPhotoEl?.addEventListener('error', () => {
  if (heroPhotoError) heroPhotoError.hidden = false;
});
heroPhotoEl?.addEventListener('load', () => {
  if (heroPhotoError) heroPhotoError.hidden = true;
});

function buildHeroIndexDots() {
  if (!heroIndexDots) return;
  heroIndexDots.innerHTML = '';
  JANE_PHOTOS.forEach((photo, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hero-index-btn';
    btn.textContent = photo.shortLabel;
    btn.setAttribute('aria-pressed', String(idx === activePhotoIndex));
    btn.setAttribute('aria-label', `Show Hero photo ${photo.shortLabel}: ${photo.title}`);
    btn.addEventListener('click', () => selectPhoto(idx));
    heroIndexDots.appendChild(btn);
  });
}

function selectPhoto(nextIndex) {
  const safeIndex = ((nextIndex % JANE_PHOTOS.length) + JANE_PHOTOS.length) % JANE_PHOTOS.length;
  activePhotoIndex = safeIndex;
  const photo = JANE_PHOTOS[activePhotoIndex];

  if (switcherCounter) {
    switcherCounter.textContent = `${photo.shortLabel}/${String(JANE_PHOTOS.length).padStart(2, '0')}`;
  }

  heroIndexDots?.querySelectorAll('.hero-index-btn').forEach((btn, idx) => {
    btn.setAttribute('aria-pressed', String(idx === activePhotoIndex));
  });

  const swapDom = () => {
    const isCutout = Boolean(photo.isCutout && photo.heroSrc);
    heroPortraitFrame?.classList.toggle('is-cutout', isCutout);
    heroPhotoEl.src = isCutout ? photo.heroSrc : photo.src;
    heroPhotoEl.alt = photo.alt;
    heroPhotoEl.width = isCutout ? photo.heroWidth : photo.width;
    heroPhotoEl.height = isCutout ? photo.heroHeight : photo.height;
    if (heroPhotoCaption) {
      heroPhotoCaption.textContent = `${photo.shortLabel} / ${photo.title.toLowerCase()}`;
      if (!isReducedMotion) {
        gsap.fromTo(
          heroPhotoCaption,
          { y: 7, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    }
    lensaJeli?.refreshForPhoto();
  };

  if (isReducedMotion) {
    swapDom();
    return;
  }

  gsap.killTweensOf(heroPhotoEl);
  const tl = gsap.timeline();
  tl.to(heroPhotoEl, { duration: 0.2, opacity: 0, y: 12, ease: 'power2.in' })
    .add(swapDom)
    .fromTo(
      heroPhotoEl,
      { opacity: 0, y: 16 },
      { duration: 0.45, opacity: 1, y: 0, ease: 'power3.out', clearProps: 'transform' }
    );
}

buildHeroIndexDots();
switcherBtn?.addEventListener('click', () => selectPhoto(activePhotoIndex + 1));

JANE_PHOTOS.forEach((p) => {
  const img = new Image();
  img.src = p.heroSrc || p.src;
});

// =========================================================
// INTERACTIVE MODULES (LENS, PROFILE TABS, SWISS PRINTS, GALLERY, FACTS)
// =========================================================
const lensaJeli = initLensaJeli({
  heroSection,
  photoBox: heroPortraitFrame,
  toggleBtn: document.getElementById('lens-toggle'),
  getActivePhoto: () => JANE_PHOTOS[activePhotoIndex],
  isReducedMotion: () => isReducedMotion
});

initProfilTabs({
  sectionEl: document.getElementById('profile'),
  isReducedMotion: () => isReducedMotion
});

initArtPrints({
  containerEl: document.getElementById('art-spread'),
  isReducedMotion: () => isReducedMotion
});

initGaleriModal({
  sectionEl: document.getElementById('gallery'),
  modalEl: document.getElementById('gallery-modal'),
  photos: JANE_PHOTOS,
  isReducedMotion: () => isReducedMotion
});

initPenutup({
  faktaSection: document.getElementById('facts'),
  isReducedMotion: () => isReducedMotion
});

initNavSectionSpy();

initScrollChoreography({
  isReducedMotion: () => isReducedMotion
});

document.fonts?.ready.then(() => {
  ScrollTrigger.refresh();
});

// =========================================================
// SUBTLE CUTOUT DEPTH PARALLAX ON HERO (PAUSES WHEN TAB HIDDEN)
// =========================================================
const pointer = { x: 0.5, y: 0.48, tx: 0.5, ty: 0.48 };

window.addEventListener(
  'pointermove',
  (e) => {
    if (e.pointerType === 'touch') return;
    pointer.tx = Math.max(0, Math.min(1, e.clientX / Math.max(1, window.innerWidth)));
    pointer.ty = Math.max(0, Math.min(1, e.clientY / Math.max(1, window.innerHeight)));
  },
  { passive: true }
);

window.addEventListener('pointerleave', () => {
  pointer.tx = 0.5;
  pointer.ty = 0.48;
});

let tabVisible = !document.hidden;
let rafId = 0;
let lastTs = 0;

function renderFrame(ts) {
  rafId = 0;
  if (!tabVisible) return;

  const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 1 / 60;
  lastTs = ts;

  const smooth = isReducedMotion ? 1 : 1 - Math.exp(-dt * 6.4);
  pointer.x += (pointer.tx - pointer.x) * smooth;
  pointer.y += (pointer.ty - pointer.y) * smooth;

  if (heroPortraitMask && !isReducedMotion && window.scrollY < window.innerHeight) {
    const dx = (pointer.x - 0.5) * -16;
    const dy = (pointer.y - 0.5) * -10;
    heroPortraitMask.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  } else if (heroPortraitMask && isReducedMotion) {
    heroPortraitMask.style.transform = '';
  }

  rafId = requestAnimationFrame(renderFrame);
}

function startLoop() {
  if (!rafId && tabVisible) {
    lastTs = 0;
    rafId = requestAnimationFrame(renderFrame);
  }
}

document.addEventListener('visibilitychange', () => {
  tabVisible = !document.hidden;
  if (tabVisible) {
    startLoop();
  } else if (rafId) {
    cancelAnimationFrame(rafId);
    rafId = 0;
  }
});

window.addEventListener(
  'resize',
  () => {
    ScrollTrigger.refresh();
  },
  { passive: true }
);

startLoop();
