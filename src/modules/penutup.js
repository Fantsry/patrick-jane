/**
 * Act 4: Redacted Red John Spoiler Physical Wipe Toggle & Active Nav Section Spy
 */

import gsap from 'gsap';

export function initPenutup({ faktaSection, isReducedMotion }) {
  if (!faktaSection) return;

  const spoilerBtn = faktaSection.querySelector('#spoiler-toggle');
  const spoilerContent = faktaSection.querySelector('#spoiler-content');
  const spoilerPreview = faktaSection.querySelector('#spoiler-redacted-preview');
  const spoilerLabel = faktaSection.querySelector('#spoiler-btn-label');
  const redactBars = Array.from(faktaSection.querySelectorAll('.redact-bar'));
  const redactNote = faktaSection.querySelector('.redact-note');
  const spoilerText = spoilerContent?.querySelector('p');

  let activeTl = null;

  spoilerBtn?.addEventListener('click', () => {
    const isExpanded = spoilerBtn.getAttribute('aria-expanded') === 'true';
    const next = !isExpanded;
    spoilerBtn.setAttribute('aria-expanded', String(next));
    if (spoilerLabel) {
      spoilerLabel.textContent = next ? 'hide spoiler' : 'show spoiler';
    }

    if (activeTl) {
      activeTl.kill();
      activeTl = null;
    }

    if (isReducedMotion?.()) {
      if (spoilerContent) spoilerContent.hidden = !next;
      if (spoilerPreview) spoilerPreview.hidden = next;
      return;
    }

    if (next) {
      activeTl = gsap.timeline({
        onComplete: () => {
          activeTl = null;
        }
      });
      activeTl
        .to(redactBars, {
          scaleX: 0,
          transformOrigin: 'right center',
          duration: 0.24,
          stagger: 0.05,
          ease: 'power3.in'
        })
        .to(redactNote, { opacity: 0, duration: 0.16 }, '<')
        .add(() => {
          if (spoilerPreview) spoilerPreview.hidden = true;
          if (spoilerContent) spoilerContent.hidden = false;
        })
        .fromTo(
          spoilerText,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.36, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
    } else {
      activeTl = gsap.timeline({
        onComplete: () => {
          activeTl = null;
        }
      });
      activeTl
        .to(spoilerText, { y: 6, opacity: 0, duration: 0.16, ease: 'power2.in' })
        .add(() => {
          if (spoilerContent) spoilerContent.hidden = true;
          if (spoilerPreview) spoilerPreview.hidden = false;
        })
        .fromTo(
          redactBars,
          { scaleX: 0, transformOrigin: 'left center' },
          { scaleX: 1, duration: 0.28, stagger: 0.05, ease: 'power3.out', clearProps: 'transform' }
        )
        .fromTo(
          redactNote,
          { opacity: 0 },
          { opacity: 1, duration: 0.22, clearProps: 'opacity' },
          '<0.08'
        );
    }
  });
}

export function initNavSectionSpy() {
  const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
  const targets = navLinks
    .map((a) => ({ link: a, sec: document.querySelector(a.getAttribute('href')) }))
    .filter((item) => item.sec);

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navLinks.forEach((l) => l.classList.toggle('is-active', l.dataset.section === id));
      });
    },
    { rootMargin: '-32% 0px -52% 0px', threshold: 0 }
  );

  targets.forEach((t) => io.observe(t.sec));
}
