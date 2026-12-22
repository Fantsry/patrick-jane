import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Swiss International Style & The Mentalist Scroll Choreography Engine
 * - Pixel-exact fixed header polarity sync (ink / parchment / crimson)
 * - 2px crimson reading progress hairline
 * - Hero Giselle vertical spine parallax, title kinetic split & Swiss dash draws
 * - Act 1 Profile cropped "01" parallax, Swiss dash draws & solid dossier slab rise
 * - Full-bleed scroll-scrubbed crimson typographic interlude
 * - Act 2 Swiss silkscreen curtain unmask + asymmetric counter-parallax
 * - Act 3 Desktop pinned horizontal K/J/P gallery + spread-axis tracking shift
 * - Act 4 Rolling drum odometers, verified credits stagger, Red John 3-stroke brush draw
 * - Footer monumental poster wordmark reveal
 */

export function initScrollChoreography({ isReducedMotion }) {
  const progressFill = document.getElementById('reading-progress-fill');
  const siteHeader = document.getElementById('site-header');

  const sectionIds = ['hero', 'profile', 'art', 'gallery', 'facts'];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
  const surfaceTargets = [
    ...sections.map((el) => ({
      el,
      surface: el.id === 'profile' || el.id === 'art' ? 'paper' : el.id === 'facts' ? 'red' : 'ink'
    })),
    ...Array.from(document.querySelectorAll('.swiss-red-interlude')).map((el) => ({ el, surface: 'red' })),
    ...Array.from(document.querySelectorAll('.site-footer')).map((el) => ({ el, surface: 'ink' }))
  ];

  function syncSurfaceChromeAtTop() {
    let headerSurface = 'ink';
    for (const item of surfaceTargets) {
      const r = item.el.getBoundingClientRect();
      if (r.top <= 42 && r.bottom > 42) {
        headerSurface = item.surface;
      }
    }
    siteHeader?.classList.toggle('on-paper', headerSurface === 'paper');
    siteHeader?.classList.toggle('on-red', headerSurface === 'red');
  }

  const syncProgress = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.max(0, Math.min(1, window.scrollY / maxScroll));
    if (progressFill) {
      progressFill.style.transform = `scaleX(${pct.toFixed(4)})`;
    }
    syncSurfaceChromeAtTop();
  };
  window.addEventListener('scroll', syncProgress, { passive: true });
  syncProgress();

  if (isReducedMotion()) {
    return;
  }

  const mm = gsap.matchMedia();

  // 1) Crisp Swiss Hero Entrance + Dash Rule Draws
  gsap.from('.hero-reveal-line', {
    yPercent: 108,
    duration: 0.9,
    stagger: 0.1,
    ease: 'power4.out',
    clearProps: 'transform'
  });

  gsap.from('.hero-reveal-fade', {
    y: 18,
    opacity: 0,
    duration: 0.72,
    delay: 0.18,
    stagger: 0.08,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });

  gsap.from('.hero-credits-row .credit-dash', {
    scaleX: 0,
    transformOrigin: 'left center',
    duration: 0.55,
    delay: 0.34,
    stagger: 0.09,
    ease: 'power3.out',
    clearProps: 'transform'
  });

  gsap.from('#hero-photo', {
    scale: 1.06,
    opacity: 0.15,
    duration: 1.05,
    ease: 'power3.out',
    clearProps: 'transform,opacity'
  });

  // 2) Hero Giselle vertical spine & title kinetic exit
  const heroEl = document.getElementById('hero');
  if (heroEl) {
    mm.add('(min-width: 901px)', () => {
      gsap.to('#hero-vertical-word', {
        y: -76,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.55
        }
      });

      gsap.to('.hero-title .kinetic-line-wrap:first-child', {
        x: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5
        }
      });

      gsap.to('.hero-title .kinetic-line-wrap:last-child', {
        x: 42,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5
        }
      });
    });
  }

  // 3) Act 1 Profile: Cropped "01" Parallax, Swiss Dash Draws & Solid Slab Rise
  const profilGiantNum = document.querySelector('.profil-giant-num');
  if (profilGiantNum) {
    gsap.fromTo(
      profilGiantNum,
      { y: -42 },
      {
        y: 48,
        ease: 'none',
        scrollTrigger: {
          trigger: '#profile',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6
        }
      }
    );
  }

  const profilDashes = document.querySelectorAll('.profil-credits-grid .credit-dash');
  if (profilDashes.length) {
    gsap.from(profilDashes, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 0.55,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '.profil-credits-grid',
        start: 'top 86%',
        once: true
      }
    });
  }

  const dossierSlab = document.querySelector('.dossier-slab');
  if (dossierSlab) {
    gsap.from(dossierSlab, {
      y: 28,
      opacity: 0,
      duration: 0.78,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: dossierSlab,
        start: 'top 86%',
        once: true
      }
    });
  }

  // 4) Full-bleed crimson scroll-scrubbed interlude
  const ribbonTrack = document.getElementById('kinetic-ribbon-track');
  if (ribbonTrack) {
    gsap.fromTo(
      ribbonTrack,
      { xPercent: -2 },
      {
        xPercent: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '.swiss-red-interlude',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6
        }
      }
    );
  }

  // 5) Act 2: Baseline Rule Draw, Silkscreen Curtain Unmask & Asymmetric Counter-Parallax
  const dividerBar = document.getElementById('ink-divider-bar');
  if (dividerBar) {
    gsap.fromTo(
      dividerBar,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.95,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: dividerBar,
          start: 'top 86%',
          once: true
        }
      }
    );
  }

  document.querySelectorAll('.art-frame').forEach((frame) => {
    const colorCanvas = frame.querySelector('.art-canvas-color');
    gsap.fromTo(
      frame,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 0.92,
        ease: 'power4.out',
        clearProps: 'clipPath',
        scrollTrigger: {
          trigger: frame,
          start: 'top 86%',
          once: true
        }
      }
    );
    if (colorCanvas) {
      gsap.fromTo(
        colorCanvas,
        { scale: 1.08 },
        {
          scale: 1,
          duration: 1.05,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: frame,
            start: 'top 86%',
            once: true
          }
        }
      );
    }
  });

  mm.add('(min-width: 901px)', () => {
    document.querySelectorAll('.art-piece').forEach((piece, idx) => {
      const offset = idx % 2 === 0 ? 18 : -28;
      gsap.fromTo(
        piece,
        { y: -offset },
        {
          y: offset,
          ease: 'none',
          scrollTrigger: {
            trigger: piece,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75
          }
        }
      );
    });
  });

  // 6) Act 3: Pinned Horizontal K/J/P Floating Gallery + Spread Axis Tracking Shift
  const galeriSection = document.getElementById('gallery');
  const galeriViewport = document.getElementById('galeri-viewport');
  const galeriRail = document.getElementById('gallery-grid');
  const galeriCounter = document.getElementById('galeri-counter');
  const galeriBarFill = document.getElementById('galeri-bar-fill');
  const axisLetters = Array.from(document.querySelectorAll('.galeri-spread-axis .axis-letter'));

  if (galeriSection && galeriViewport && galeriRail) {
    mm.add('(min-width: 901px)', () => {
      const cards = Array.from(galeriRail.querySelectorAll('.gallery-item'));
      const total = cards.length || 5;
      const setSkew = gsap.quickTo(cards, 'skewX', { duration: 0.35, ease: 'power3.out' });

      const getTravel = () => {
        const railWidth = galeriRail.scrollWidth;
        const padLeft = parseFloat(getComputedStyle(galeriRail.parentElement).paddingLeft) || 40;
        return Math.max(0, railWidth + padLeft - window.innerWidth + 48);
      };

      const tween = gsap.to(galeriRail, {
        x: () => -getTravel(),
        ease: 'none',
        scrollTrigger: {
          trigger: galeriViewport,
          start: 'top top',
          end: () => `+=${Math.max(900, getTravel() * 1.15)}`,
          pin: true,
          scrub: 0.7,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const p = self.progress;
            const idx = Math.min(total, Math.max(1, Math.round(p * (total - 1)) + 1));
            if (galeriCounter) {
              galeriCounter.textContent = `${String(idx).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            }
            if (galeriBarFill) {
              galeriBarFill.style.transform = `scaleX(${(0.2 + p * 0.8).toFixed(4)})`;
            }
            if (axisLetters.length === 3) {
              const shift = (p - 0.5) * 28;
              axisLetters[0].style.transform = `translate3d(${(-shift * 0.6).toFixed(1)}px, 0, 0)`;
              axisLetters[1].style.transform = `translate3d(${(shift * 0.45).toFixed(1)}px, 0, 0)`;
              axisLetters[2].style.transform = `translate3d(${(shift * 0.6).toFixed(1)}px, 0, 0)`;
            }
            const vel = gsap.utils.clamp(-4.5, 4.5, self.getVelocity() / -380);
            setSkew(vel);
          },
          onLeave() {
            setSkew(0);
          },
          onLeaveBack() {
            setSkew(0);
          }
        }
      });

      return () => {
        tween.kill();
        gsap.set(cards, { clearProps: 'transform' });
        axisLetters.forEach((el) => (el.style.transform = ''));
      };
    });
  }

  // 7) Act 4: Swiss Vertical Drum Odometers, Credits Cascade & Red John 3-Stroke Brush Draw
  document.querySelectorAll('[data-odometer]').forEach((el) => {
    const raw = String(el.dataset.odometer || '').trim();
    if (!raw) return;
    el.setAttribute('aria-label', raw);
    const digits = raw.split('');
    el.innerHTML = digits
      .map((ch) => {
        if (!/\d/.test(ch)) return `<span>${ch}</span>`;
        const targetDigit = Number(ch);
        const seq = [];
        for (let i = 0; i <= 9; i++) {
          seq.push((targetDigit + 1 + i) % 10);
        }
        seq[seq.length - 1] = targetDigit;
        return `<span class="odo-digit" aria-hidden="true"><span class="odo-reel">${seq
          .map((d) => `<span>${d}</span>`)
          .join('')}</span></span>`;
      })
      .join('');

    const reels = el.querySelectorAll('.odo-reel');
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => {
        reels.forEach((reel, idx) => {
          gsap.fromTo(
            reel,
            { yPercent: 0 },
            {
              yPercent: -90,
              duration: 0.9 + idx * 0.1,
              ease: 'power3.out'
            }
          );
        });
      }
    });
  });

  const creditItems = document.querySelectorAll('.credits-strip .credit-item');
  if (creditItems.length) {
    gsap.from(creditItems, {
      y: 20,
      opacity: 0,
      duration: 0.68,
      stagger: 0.1,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: '.credits-strip',
        start: 'top 88%',
        once: true
      }
    });
  }

  // Signature Red John 3-stroke mark draws itself sequentially on scroll entry
  const rjPaths = Array.from(document.querySelectorAll('.red-john-mark path'));
  if (rjPaths.length) {
    rjPaths.forEach((p) => {
      const len = typeof p.getTotalLength === 'function' ? p.getTotalLength() : 40;
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
    });

    gsap.to(rjPaths, {
      strokeDashoffset: 0,
      duration: 0.44,
      stagger: 0.2,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: '#spoiler-chamber',
        start: 'top 86%',
        once: true
      }
    });
  }

  // 8) Footer monumental Swiss lowercase wordmark reveal
  const giantWordmark = document.getElementById('footer-giant-wordmark');
  if (giantWordmark) {
    gsap.fromTo(
      giantWordmark,
      { yPercent: 28, opacity: 0.3 },
      {
        yPercent: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 0.55
        }
      }
    );
  }

  // Clean vertical reveal for all section headings
  document.querySelectorAll('.press-mask-inner').forEach((el) => {
    gsap.from(el, {
      yPercent: 108,
      duration: 0.82,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: el.parentElement,
        start: 'top 88%',
        once: true
      }
    });
  });
}
