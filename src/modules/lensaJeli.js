/**
 * Lensa Jeli: Swiss Optical Magnifying Loupe & Archival Observation Notes
 * Floats cleanly above the intact Patrick Jane cutout without altering the photograph.
 */

export function initLensaJeli({
  heroSection,
  photoBox,
  toggleBtn,
  getActivePhoto,
  isReducedMotion
}) {
  const toggleLabelEl = toggleBtn?.querySelector('#lens-toggle-label');

  const lensEl = document.createElement('div');
  lensEl.className = 'jelly-lens';
  lensEl.setAttribute('aria-hidden', 'true');
  lensEl.innerHTML = `
    <div class="lens-rim"></div>
    <svg class="lens-reticle" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="42" stroke="currentColor" stroke-opacity="0.45" stroke-dasharray="3 5" stroke-width="1" />
      <line x1="50" y1="5" x2="50" y2="18" stroke="#A91D19" stroke-width="1.6" />
      <line x1="50" y1="82" x2="50" y2="95" stroke="#A91D19" stroke-width="1.6" />
      <line x1="5" y1="50" x2="18" y2="50" stroke="#A91D19" stroke-width="1.6" />
      <line x1="82" y1="50" x2="95" y2="50" stroke="#A91D19" stroke-width="1.6" />
      <circle cx="50" cy="50" r="3" stroke="currentColor" stroke-opacity="0.75" stroke-width="1" />
    </svg>
  `;
  document.body.appendChild(lensEl);

  const noteCard = document.createElement('aside');
  noteCard.className = 'lens-note-card';
  noteCard.setAttribute('role', 'status');
  noteCard.setAttribute('aria-live', 'polite');
  noteCard.innerHTML = `
    <span class="lens-note-kicker">observation / tell</span>
    <div class="lens-note-inner">
      <h3 class="lens-note-title" id="lens-note-title"></h3>
      <p class="lens-note-body" id="lens-note-body"></p>
    </div>
  `;
  document.body.appendChild(noteCard);

  const noteTitleEl = noteCard.querySelector('#lens-note-title');
  const noteBodyEl = noteCard.querySelector('#lens-note-body');

  const photoPinsLayer = document.createElement('div');
  photoPinsLayer.className = 'obs-pins-layer';
  photoBox.appendChild(photoPinsLayer);

  let lockedMode = false;
  let visible = false;
  let activePinEl = null;

  let tx = -240;
  let ty = -240;
  let cx = -240;
  let cy = -240;
  let rafId = 0;
  let hideTimer = 0;
  let allPins = [];

  function renderPins() {
    photoPinsLayer.innerHTML = '';
    allPins = [];

    const photo = getActivePhoto();
    (photo?.hotspots || []).forEach((spot) => {
      const btn = createPinButton(spot);
      photoPinsLayer.appendChild(btn);
      allPins.push(btn);
    });

    clearActiveNote();
  }

  function createPinButton(spot) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'obs-pin';
    btn.style.setProperty('--px', `${spot.x}%`);
    btn.style.setProperty('--py', `${spot.y}%`);
    btn.setAttribute('aria-label', `Observation note: ${spot.label}`);
    btn._spot = spot;

    btn.addEventListener('focus', () => {
      const r = btn.getBoundingClientRect();
      focusAt(r.left + r.width / 2, r.top + r.height / 2, btn);
    });

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const r = btn.getBoundingClientRect();
      focusAt(r.left + r.width / 2, r.top + r.height / 2, btn);
      clearTimeout(hideTimer);
      if (window.matchMedia('(pointer: coarse)').matches) {
        hideTimer = window.setTimeout(hideLens, 4200);
      }
    });

    return btn;
  }

  function clearActiveNote() {
    if (activePinEl) activePinEl.classList.remove('is-active');
    activePinEl = null;
    lensEl.classList.remove('is-locked-note');
    noteCard.classList.remove('is-open');
  }

  function showNote(pinBtn, anchorX, anchorY) {
    const spot = pinBtn._spot;
    if (activePinEl !== pinBtn) {
      if (activePinEl) activePinEl.classList.remove('is-active');
      activePinEl = pinBtn;
      activePinEl.classList.add('is-active');
      noteTitleEl.textContent = spot.label.toLowerCase();
      noteBodyEl.textContent = spot.note;
    }

    lensEl.classList.add('is-locked-note');
    noteCard.classList.add('is-open');

    const cardW = 268;
    const cardH = 118;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    let nx = anchorX - cardW - 72;
    if (nx < 16) nx = anchorX + 72;
    if (nx + cardW > vw - 16) nx = vw - cardW - 16;
    let ny = anchorY - cardH * 0.45;
    ny = Math.max(76, Math.min(vh - cardH - 20, ny));

    noteCard.style.transform = `translate3d(${Math.round(nx)}px, ${Math.round(ny)}px, 0)`;
  }

  function focusAt(x, y, forcedPin = null) {
    const fresh = !visible;
    visible = true;
    tx = x;
    ty = y;
    if (fresh) {
      cx = x;
      cy = y;
    }
    lensEl.classList.add('is-visible');
    if (forcedPin) {
      showNote(forcedPin, x, y);
    } else {
      detectNearestPin(x, y);
    }
    if (!rafId) rafId = requestAnimationFrame(step);
  }

  function detectNearestPin(x, y) {
    let bestPin = null;
    let bestDist = 86;
    for (const pin of allPins) {
      const r = pin.getBoundingClientRect();
      const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
      if (d < bestDist) {
        bestDist = d;
        bestPin = pin;
      }
    }
    if (bestPin) showNote(bestPin, x, y);
    else clearActiveNote();
  }

  function hideLens() {
    if (lockedMode) return;
    visible = false;
    lensEl.classList.remove('is-visible');
    clearActiveNote();
  }

  function step() {
    rafId = 0;
    const f = isReducedMotion() ? 1 : 0.24;
    cx += (tx - cx) * f;
    cy += (ty - cy) * f;
    const scale = visible ? 1 : 0.75;
    lensEl.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) scale(${scale})`;

    if (visible && (Math.abs(tx - cx) > 0.3 || Math.abs(ty - cy) > 0.3)) {
      rafId = requestAnimationFrame(step);
    }
  }

  photoBox.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    clearTimeout(hideTimer);
    focusAt(e.clientX, e.clientY);
  });
  photoBox.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'touch') return;
    if (!lockedMode) hideLens();
  });

  function setLockedMode(next) {
    lockedMode = next;
    heroSection.classList.toggle('lens-locked', lockedMode);
    toggleBtn?.setAttribute('aria-pressed', String(lockedMode));
    if (toggleLabelEl) {
      toggleLabelEl.textContent = lockedMode ? 'lens active' : 'observation lens';
    }
    if (lockedMode && allPins[0]) {
      const r = allPins[0].getBoundingClientRect();
      focusAt(r.left + r.width / 2, r.top + r.height / 2, allPins[0]);
    } else if (!lockedMode) {
      visible = false;
      lensEl.classList.remove('is-visible');
      clearActiveNote();
    }
  }

  toggleBtn?.addEventListener('click', () => setLockedMode(!lockedMode));

  window.addEventListener(
    'scroll',
    () => {
      const rect = heroSection.getBoundingClientRect();
      if (rect.bottom < window.innerHeight * 0.35) {
        if (lockedMode) setLockedMode(false);
        else hideLens();
      }
    },
    { passive: true }
  );

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (visible || lockedMode)) {
      setLockedMode(false);
    }
  });

  renderPins();

  return {
    refreshForPhoto() {
      renderPins();
      if (lockedMode && allPins[0]) {
        const r = allPins[0].getBoundingClientRect();
        focusAt(r.left + r.width / 2, r.top + r.height / 2, allPins[0]);
      }
    }
  };
}
