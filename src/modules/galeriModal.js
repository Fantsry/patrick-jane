/**
 * Act 3: K / J / P Minimal Swiss Floating Exhibition Filmstrip & Directional Lightbox Modal
 * Hides gallery and photo switcher cleanly if fewer than 2 photos exist.
 */

import gsap from 'gsap';

export function initGaleriModal({ sectionEl, modalEl, photos, isReducedMotion }) {
  if (!sectionEl || !modalEl) return;

  if (!photos || photos.length <= 1) {
    sectionEl.hidden = true;
    document.querySelectorAll('a[href="#gallery"]').forEach((el) => (el.hidden = true));
    document.getElementById('look-switcher')?.setAttribute('hidden', '');
    return;
  }

  const railEl = sectionEl.querySelector('#gallery-grid');
  const modalImg = modalEl.querySelector('#modal-photo-img');
  const modalImgError = modalEl.querySelector('#modal-photo-error');
  const modalDetails = modalEl.querySelector('.modal-details');
  const modalCode = modalEl.querySelector('#modal-photo-code');
  const modalCounter = modalEl.querySelector('#modal-photo-counter');
  const modalTitle = modalEl.querySelector('#modal-photo-title');
  const modalNote = modalEl.querySelector('#modal-photo-note');
  const modalThumbs = modalEl.querySelector('#modal-thumbs');
  const closeBtn = modalEl.querySelector('#gallery-modal-close');
  const prevBtn = modalEl.querySelector('#modal-prev-btn');
  const nextBtn = modalEl.querySelector('#modal-next-btn');

  let currentIdx = 0;
  let lastTriggerEl = null;

  railEl.innerHTML = photos
    .map(
      (p, idx) => `
      <button
        type="button"
        class="gallery-item"
        data-gallery-idx="${idx}"
        aria-label="Open photo ${p.code}: ${p.title}"
      >
        <span class="gallery-thumb-box">
          <img
            src="${p.src}"
            alt="${p.alt}"
            width="${p.width}"
            height="${p.height}"
            style="object-position: ${p.objectPosition}"
            loading="lazy"
            decoding="async"
          />
        </span>
        <span class="gallery-item-meta">
          <span class="gallery-code">${p.code}</span>
          <span class="gallery-caption">${p.title.toLowerCase()}</span>
        </span>
      </button>
    `
    )
    .join('');

  modalThumbs.innerHTML = photos
    .map(
      (p, idx) => `
      <button
        type="button"
        class="modal-thumb-btn"
        data-thumb-idx="${idx}"
        aria-label="Select photo ${p.shortLabel}: ${p.title}"
      >
        <img src="${p.src}" alt="" width="48" height="48" loading="lazy" />
      </button>
    `
    )
    .join('');

  modalImg?.addEventListener('error', () => {
    if (modalImgError) modalImgError.hidden = false;
    modalImg.hidden = true;
  });

  modalImg?.addEventListener('load', () => {
    if (modalImgError) modalImgError.hidden = true;
    modalImg.hidden = false;
  });

  function renderModalPhoto(idx, dir = 0) {
    currentIdx = ((idx % photos.length) + photos.length) % photos.length;
    const p = photos[currentIdx];
    if (modalImgError) modalImgError.hidden = true;
    modalImg.hidden = false;
    modalImg.src = p.src;
    modalImg.alt = p.alt;
    modalImg.width = p.width;
    modalImg.height = p.height;
    modalCode.textContent = p.code;
    modalCounter.textContent = String(photos.length).padStart(2, '0');
    modalTitle.textContent = p.title.toLowerCase();
    modalNote.textContent = p.archiveNote;

    modalThumbs.querySelectorAll('.modal-thumb-btn').forEach((btn, i) => {
      btn.setAttribute('aria-current', i === currentIdx ? 'true' : 'false');
    });

    if (dir !== 0 && !isReducedMotion?.()) {
      gsap.killTweensOf([modalImg, modalDetails]);
      gsap.fromTo(
        modalImg,
        { x: dir * 26, opacity: 0.2 },
        { x: 0, opacity: 1, duration: 0.32, ease: 'power3.out', clearProps: 'transform,opacity' }
      );
      if (modalDetails) {
        gsap.fromTo(
          modalDetails,
          { y: 8, opacity: 0.35 },
          { y: 0, opacity: 1, duration: 0.28, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }
    }
  }

  function openModal(idx, triggerEl) {
    lastTriggerEl = triggerEl || document.activeElement;
    renderModalPhoto(idx, 0);
    if (!modalEl.open) {
      modalEl.showModal();
    }
    closeBtn?.focus();
  }

  function closeModal() {
    if (modalEl.open) {
      modalEl.close();
    }
  }

  railEl.querySelectorAll('.gallery-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      openModal(Number(btn.dataset.galleryIdx), btn);
    });
  });

  modalThumbs.querySelectorAll('.modal-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = Number(btn.dataset.thumbIdx);
      if (next === currentIdx) return;
      renderModalPhoto(next, next > currentIdx ? 1 : -1);
    });
  });

  prevBtn?.addEventListener('click', () => renderModalPhoto(currentIdx - 1, -1));
  nextBtn?.addEventListener('click', () => renderModalPhoto(currentIdx + 1, 1));
  closeBtn?.addEventListener('click', closeModal);

  modalEl.addEventListener('click', (e) => {
    if (e.target === modalEl) closeModal();
  });

  modalEl.addEventListener('close', () => {
    lastTriggerEl?.focus?.();
  });

  modalEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      renderModalPhoto(currentIdx + 1, 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      renderModalPhoto(currentIdx - 1, -1);
    }
  });
}
