/**
 * Act 1: Clean Swiss Architectural Tabbed Dossier with Choreographed Entry
 * Full WAI-ARIA tablist keyboard support (ArrowLeft, ArrowRight, Home, End).
 */

import gsap from 'gsap';

export function initProfilTabs({ sectionEl, isReducedMotion }) {
  if (!sectionEl) return;

  const tabs = Array.from(sectionEl.querySelectorAll('[role="tab"]'));
  const panes = Array.from(sectionEl.querySelectorAll('[role="tabpanel"]'));

  function selectTab(index) {
    const safeIdx = ((index % tabs.length) + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const selected = i === safeIdx;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panes.forEach((pane, i) => {
      pane.hidden = i !== safeIdx;
    });

    const activePane = panes[safeIdx];
    if (!activePane || isReducedMotion?.()) return;

    const title = activePane.querySelector('.pane-title');
    const cells = activePane.querySelectorAll('.ledger-cell');

    gsap.killTweensOf([title, cells]);
    if (title) {
      gsap.fromTo(
        title,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.34, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
    }
    if (cells.length) {
      gsap.fromTo(
        cells,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.38,
          stagger: 0.055,
          delay: 0.04,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        }
      );
    }
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => selectTab(idx));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = (idx + 1) % tabs.length;
        selectTab(next);
        tabs[next].focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = (idx - 1 + tabs.length) % tabs.length;
        selectTab(prev);
        tabs[prev].focus();
      } else if (e.key === 'Home') {
        e.preventDefault();
        selectTab(0);
        tabs[0].focus();
      } else if (e.key === 'End') {
        e.preventDefault();
        selectTab(tabs.length - 1);
        tabs[tabs.length - 1].focus();
      }
    });
  });
}
