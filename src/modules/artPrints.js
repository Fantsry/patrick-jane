/**
 * Act 2: Four Symbols (Swiss International Style Geometric Prints + Drafting Ink Proof)
 * 4 bespoke modernist plates inspired by Josef Muller-Brockmann & Armin Hofmann:
 *   - Color Plate: Archival paper (#F2F0EB), matte black (#111111), Swiss vermilion (#C61F13), grey (#D8D5CD)
 *   - Ink Proof:   Crisp architectural line geometry, compass ticks, vernier measurements, vermilion axes
 *
 * Implements `reveal-ink-on-hover`:
 * - Soft wet-ink feathered aperture tracking pointer smoothly in local artwork space
 * - Touch tap anchors/toggles cleanly without blocking vertical scroll
 * - Keyboard button ("ink proof" / "color plate") switches the full state directly
 */

const W = 640;
const H = 760;

const PAL = {
  paper: '#F3EBDD',
  paperProof: '#FAF5EB',
  grey: '#3E4A5C',
  tea: '#96491A',
  ink: '#12161E',
  red: '#A91D19'
};

function drawSwissCanvasBase(ctx, isInk, idxLabel, titleLabel) {
  ctx.fillStyle = isInk ? PAL.paperProof : PAL.paper;
  ctx.fillRect(0, 0, W, H);

  // Subtle Swiss typographic margin credit (top-left flush, like "seven" & "Giselle")
  ctx.fillStyle = isInk ? PAL.red : PAL.ink;
  ctx.font = '600 13px "Archivo", "Helvetica Neue", Helvetica, sans-serif';
  ctx.fillText(`${idxLabel} / ${titleLabel}`, 34, 42);

  // Signature 14px x 2px Swiss alignment dash beneath credit
  ctx.fillRect(34, 52, 16, 2);

  // Whisper-thin archival registration hairlines at outer corners
  ctx.strokeStyle = isInk ? 'rgba(198, 31, 19, 0.45)' : 'rgba(17, 17, 17, 0.24)';
  ctx.lineWidth = 1;
  [
    [W - 34, 38],
    [34, H - 34],
    [W - 34, H - 34]
  ].forEach(([x, y]) => {
    ctx.beginPath();
    ctx.moveTo(x - 7, y);
    ctx.lineTo(x + 7, y);
    ctx.moveTo(x, y - 7);
    ctx.lineTo(x, y + 7);
    ctx.stroke();
  });
}

function drawHatchLines(ctx, x, y, w, h, step = 10, angle = -Math.PI / 4, alpha = 0.24) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = `rgba(17, 17, 17, ${alpha})`;
  ctx.lineWidth = 1;
  const diag = Math.hypot(w, h);
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(angle);
  for (let i = -diag; i <= diag; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, -diag);
    ctx.lineTo(i, diag);
    ctx.stroke();
  }
  ctx.restore();
}

// =========================================================
// ARTWORK 01: TEA (Concentric Swiss Circles & Steam Axis)
// =========================================================
function renderTeh(ctx, isInk) {
  drawSwissCanvasBase(ctx, isInk, '01', 'tea');
  const cx = W * 0.5;
  const cy = H * 0.56;

  if (!isInk) {
    // Architectural grey & matte black mathematical grid blocks
    ctx.fillStyle = PAL.grey;
    ctx.fillRect(68, 96, 252, 476);

    ctx.fillStyle = PAL.ink;
    ctx.fillRect(320, 96, 252, 232);

    // Offset steeped-tea harmonic disc
    ctx.fillStyle = PAL.tea;
    ctx.beginPath();
    ctx.arc(cx + 58, cy - 72, 168, 0, Math.PI * 2);
    ctx.fill();

    // Pure parchment saucer circle
    ctx.fillStyle = PAL.paper;
    ctx.beginPath();
    ctx.arc(cx, cy, 178, 0, Math.PI * 2);
    ctx.fill();

    // Midnight waistcoat tea rim & steeped tea pool
    ctx.fillStyle = PAL.ink;
    ctx.beginPath();
    ctx.arc(cx, cy, 118, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PAL.tea;
    ctx.beginPath();
    ctx.arc(cx - 16, cy - 12, 74, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PAL.paper;
    ctx.beginPath();
    ctx.arc(cx + 14, cy + 14, 34, 0, Math.PI * 2);
    ctx.fill();

    // Minimalist geometric handle arc
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 18;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.arc(cx + 146, cy, 44, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.stroke();

    // Three clean rising curved steam waves
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 2.6;
    [-34, 0, 34].forEach((ox, idx) => {
      ctx.beginPath();
      ctx.moveTo(cx + ox, cy - 92);
      ctx.bezierCurveTo(cx + ox - 52, cy - 190, cx + ox + 56, cy - 268, cx + ox - 10 + idx * 10, 114);
      ctx.stroke();
    });
  } else {
    drawHatchLines(ctx, 68, 96, 252, 476, 12, -Math.PI / 4, 0.22);
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(68, 96, 252, 476);
    ctx.strokeRect(320, 96, 252, 232);

    ctx.save();
    ctx.setLineDash([5, 6]);
    ctx.strokeStyle = PAL.red;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(40, cy);
    ctx.lineTo(W - 40, cy);
    ctx.moveTo(cx, 72);
    ctx.lineTo(cx, H - 52);
    ctx.stroke();
    ctx.restore();

    [178, 164, 118, 90, 62, 34].forEach((r, i) => {
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = i === 0 || i === 2 ? 1.8 : 0.9;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    });

    ctx.strokeStyle = PAL.red;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx + 58, cy - 72, 168, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx + 146, cy, 53, -Math.PI * 0.46, Math.PI * 0.46);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 146, cy, 35, -Math.PI * 0.42, Math.PI * 0.42);
    ctx.stroke();

    [-34, 0, 34, -17, 17].forEach((ox, idx) => {
      ctx.strokeStyle = idx < 3 ? PAL.ink : PAL.red;
      ctx.lineWidth = idx < 3 ? 1.5 : 0.85;
      ctx.beginPath();
      ctx.moveTo(cx + ox, cy - 92);
      ctx.bezierCurveTo(cx + ox - 52, cy - 190, cx + ox + 56, cy - 268, cx + ox - 10 + idx * 8, 114);
      ctx.stroke();
    });
  }
}

// =========================================================
// ARTWORK 02: CARDS (Swiss Asymmetric Split Spade)
// =========================================================
function renderKartu(ctx, isInk) {
  drawSwissCanvasBase(ctx, isInk, '02', 'cards');
  const cx = W * 0.5;
  const cy = H * 0.52;

  const drawSpadePath = (x, y, s) => {
    ctx.beginPath();
    ctx.moveTo(x, y - 108 * s);
    ctx.bezierCurveTo(x + 92 * s, y - 24 * s, x + 116 * s, y + 66 * s, x + 36 * s, y + 72 * s);
    ctx.bezierCurveTo(x + 12 * s, y + 74 * s, x + 4 * s, y + 54 * s, x, y + 42 * s);
    ctx.bezierCurveTo(x - 4 * s, y + 54 * s, x - 12 * s, y + 74 * s, x - 36 * s, y + 72 * s);
    ctx.bezierCurveTo(x - 116 * s, y + 66 * s, x - 92 * s, y - 24 * s, x, y - 108 * s);
    ctx.closePath();
  };

  if (!isInk) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.1);
    ctx.fillStyle = PAL.grey;
    ctx.fillRect(-166, -236, 332, 472);
    ctx.restore();

    ctx.fillStyle = PAL.ink;
    ctx.fillRect(cx - 166, cy - 236, 166, 472);

    ctx.fillStyle = PAL.red;
    ctx.fillRect(cx, cy - 236, 166, 472);

    ctx.fillStyle = PAL.ink;
    ctx.beginPath();
    ctx.moveTo(cx - 166, cy + 118);
    ctx.lineTo(cx + 166, cy - 116);
    ctx.lineTo(cx + 166, cy + 236);
    ctx.lineTo(cx - 166, cy + 236);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = PAL.paper;
    drawSpadePath(cx, cy - 18, 1.0);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx, cy + 22);
    ctx.lineTo(cx + 34, cy + 116);
    ctx.lineTo(cx - 34, cy + 116);
    ctx.closePath();
    ctx.fill();

    // Minimalist Swiss circular index pips
    ctx.fillStyle = PAL.paper;
    ctx.beginPath();
    ctx.arc(cx - 126, cy - 196, 12, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PAL.red;
    ctx.beginPath();
    ctx.arc(cx + 126, cy + 196, 12, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.1);
    ctx.strokeStyle = PAL.red;
    ctx.lineWidth = 1.1;
    ctx.strokeRect(-166, -236, 332, 472);
    ctx.restore();

    drawHatchLines(ctx, cx - 166, cy - 236, 166, 472, 13, Math.PI / 4, 0.22);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - 166, cy + 118);
    ctx.lineTo(cx + 166, cy - 116);
    ctx.lineTo(cx + 166, cy + 236);
    ctx.lineTo(cx - 166, cy + 236);
    ctx.closePath();
    ctx.clip();
    drawHatchLines(ctx, cx - 166, cy - 120, 332, 360, 9, -Math.PI / 4, 0.28);
    ctx.restore();

    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(cx - 166, cy - 236, 332, 472);

    ctx.strokeStyle = PAL.red;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 270);
    ctx.lineTo(cx, cy + 270);
    ctx.moveTo(cx - 166, cy + 118);
    ctx.lineTo(cx + 166, cy - 116);
    ctx.stroke();

    ctx.fillStyle = PAL.paperProof;
    drawSpadePath(cx, cy - 18, 1.0);
    ctx.fill();
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.9;
    ctx.stroke();

    ctx.lineWidth = 0.9;
    drawSpadePath(cx, cy - 18, 0.76);
    ctx.stroke();

    ctx.fillStyle = PAL.paperProof;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 22);
    ctx.lineTo(cx + 34, cy + 116);
    ctx.lineTo(cx - 34, cy + 116);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx - 126, cy - 196, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 126, cy + 196, 12, 0, Math.PI * 2);
    ctx.stroke();
  }
}

// =========================================================
// ARTWORK 03: PENDULUM (Musica Viva Harmonic Arc Study)
// =========================================================
function renderPendulum(ctx, isInk) {
  drawSwissCanvasBase(ctx, isInk, '03', 'pendulum');
  const pivotX = W * 0.5;
  const pivotY = 122;
  const armLen = 382;
  const swingAngle = 0.34;
  const orbX = pivotX + Math.sin(swingAngle) * armLen;
  const orbY = pivotY + Math.cos(swingAngle) * armLen;

  if (!isInk) {
    // Josef Muller-Brockmann Musica Viva style radial wedges
    ctx.fillStyle = PAL.grey;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.arc(pivotX, pivotY, 442, Math.PI * 0.28, Math.PI * 0.72);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = PAL.ink;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.arc(pivotX, pivotY, 318, Math.PI * 0.35, Math.PI * 0.52);
    ctx.closePath();
    ctx.fill();

    [214, 298, 382, 464].forEach((r, i) => {
      ctx.strokeStyle = i === 2 ? PAL.red : PAL.ink;
      ctx.lineWidth = i === 2 ? 3 : 1.3;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, r, Math.PI * 0.22, Math.PI * 0.78);
      ctx.stroke();
    });

    ctx.strokeStyle = 'rgba(17, 17, 17, 0.35)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(pivotX, pivotY + 510);
    ctx.stroke();

    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(orbX, orbY);
    ctx.stroke();

    const echoX = pivotX - Math.sin(swingAngle) * armLen;
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(echoX, orbY, 46, 0, Math.PI * 2);
    ctx.stroke();

    // Pure vermilion brass weight disc
    ctx.fillStyle = PAL.red;
    ctx.beginPath();
    ctx.arc(orbX, orbY, 54, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PAL.paper;
    ctx.beginPath();
    ctx.arc(orbX - 15, orbY - 15, 11, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PAL.ink;
    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 10, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.arc(pivotX, pivotY, 318, Math.PI * 0.35, Math.PI * 0.52);
    ctx.closePath();
    ctx.clip();
    drawHatchLines(ctx, 120, 120, 420, 420, 9, -Math.PI / 5, 0.28);
    ctx.restore();

    [154, 214, 298, 382, 464, 516].forEach((r, i) => {
      ctx.strokeStyle = i === 3 ? PAL.ink : 'rgba(17, 17, 17, 0.5)';
      ctx.lineWidth = i === 3 ? 1.9 : 0.95;
      ctx.beginPath();
      ctx.arc(pivotX, pivotY, r, Math.PI * 0.2, Math.PI * 0.8);
      ctx.stroke();
    });

    ctx.strokeStyle = PAL.ink;
    for (let deg = 40; deg <= 140; deg += 4) {
      const a = (deg * Math.PI) / 180;
      const major = deg % 20 === 0;
      const r0 = 464;
      const r1 = r0 + (major ? 18 : 8);
      ctx.lineWidth = major ? 1.5 : 0.85;
      ctx.beginPath();
      ctx.moveTo(pivotX + Math.cos(a) * r0, pivotY + Math.sin(a) * r0);
      ctx.lineTo(pivotX + Math.cos(a) * r1, pivotY + Math.sin(a) * r1);
      ctx.stroke();
    }

    ctx.save();
    ctx.setLineDash([4, 5]);
    ctx.strokeStyle = PAL.red;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(pivotX, pivotY + 518);
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(pivotX - Math.sin(swingAngle) * armLen, orbY);
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(pivotX, pivotY);
    ctx.lineTo(orbX, orbY);
    ctx.stroke();

    ctx.fillStyle = PAL.paperProof;
    ctx.beginPath();
    ctx.arc(orbX, orbY, 54, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 1.9;
    ctx.stroke();

    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.ellipse(orbX, orbY, 25, 54, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(orbX, orbY, 54, 21, 0, 0, Math.PI * 2);
    ctx.stroke();

    const echoX = pivotX - Math.sin(swingAngle) * armLen;
    ctx.save();
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = PAL.red;
    ctx.beginPath();
    ctx.arc(echoX, orbY, 46, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(pivotX, pivotY, 10, 0, Math.PI * 2);
    ctx.stroke();
  }
}

// =========================================================
// ARTWORK 04: CHESS (Architectural Geometric Knight & Grid)
// =========================================================
function renderCatur(ctx, isInk) {
  drawSwissCanvasBase(ctx, isInk, '04', 'chess');

  const knight = [
    [222, 544],
    [438, 544],
    [418, 488],
    [388, 464],
    [410, 322],
    [392, 224],
    [336, 168],
    [304, 134],
    [282, 178],
    [206, 246],
    [192, 292],
    [244, 302],
    [298, 270],
    [266, 374],
    [238, 488]
  ];

  const tracePoly = (pts) => {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
  };

  if (!isInk) {
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 6; c++) {
        if ((r + c) % 2 === 0) {
          ctx.fillStyle = r === 0 ? PAL.ink : PAL.grey;
          const y = 516 + r * 52;
          const x = 64 + c * 86;
          ctx.fillRect(x, y, 86, 52);
        }
      }
    }

    ctx.fillStyle = PAL.red;
    ctx.beginPath();
    ctx.arc(412, 232, 106, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PAL.grey;
    tracePoly(knight);
    ctx.fill();

    ctx.fillStyle = PAL.ink;
    tracePoly([
      [336, 168],
      [392, 224],
      [410, 322],
      [388, 464],
      [418, 488],
      [438, 544],
      [322, 544],
      [338, 352],
      [318, 242]
    ]);
    ctx.fill();

    ctx.fillStyle = PAL.paper;
    ctx.beginPath();
    ctx.arc(286, 218, 8, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = PAL.red;
    ctx.fillRect(212, 544, 236, 14);
  } else {
    ctx.strokeStyle = 'rgba(17, 17, 17, 0.4)';
    ctx.lineWidth = 1.0;
    for (let r = 0; r <= 3; r++) {
      const y = 516 + r * 52;
      ctx.beginPath();
      ctx.moveTo(64, y);
      ctx.lineTo(W - 64, y);
      ctx.stroke();
    }
    for (let c = 0; c <= 6; c++) {
      const x = 64 + c * 86;
      ctx.beginPath();
      ctx.moveTo(x, 516);
      ctx.lineTo(x + 38, 672);
      ctx.stroke();
    }

    ctx.strokeStyle = PAL.red;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(412, 232, 106, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(412, 232, 84, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = PAL.paperProof;
    tracePoly(knight);
    ctx.fill();

    ctx.save();
    tracePoly([
      [336, 168],
      [392, 224],
      [410, 322],
      [388, 464],
      [418, 488],
      [438, 544],
      [322, 544],
      [338, 352],
      [318, 242]
    ]);
    ctx.clip();
    drawHatchLines(ctx, 300, 150, 160, 420, 8, -Math.PI / 4, 0.3);
    ctx.restore();

    ctx.strokeStyle = PAL.ink;
    ctx.lineWidth = 2.0;
    tracePoly(knight);
    ctx.stroke();

    ctx.lineWidth = 1.05;
    ctx.beginPath();
    ctx.moveTo(336, 168);
    ctx.lineTo(318, 242);
    ctx.lineTo(338, 352);
    ctx.lineTo(322, 544);
    ctx.moveTo(298, 270);
    ctx.lineTo(410, 322);
    ctx.moveTo(266, 374);
    ctx.lineTo(388, 464);
    ctx.moveTo(238, 488);
    ctx.lineTo(418, 488);
    ctx.stroke();

    ctx.strokeStyle = PAL.red;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(286, 218, 8, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = PAL.ink;
    ctx.strokeRect(212, 544, 236, 14);
  }
}

const ART_ITEMS = [
  {
    id: 'tea',
    num: '01',
    title: 'tea',
    line: 'A warm pause to measure the pace of an alibi before it cracks.',
    draw: renderTeh
  },
  {
    id: 'cards',
    num: '02',
    title: 'cards',
    line: 'Stage sleight trained his eye to catch every involuntary tell.',
    draw: renderKartu
  },
  {
    id: 'pendulum',
    num: '03',
    title: 'pendulum',
    line: 'One steady rhythm is enough to break a rehearsed defense.',
    draw: renderPendulum
  },
  {
    id: 'chess',
    num: '04',
    title: 'chess',
    line: 'He plays the opponent across the table, never just the pieces.',
    draw: renderCatur
  }
];

function createPlateCanvas(drawFn, isInk) {
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  drawFn(ctx, isInk);
  return c;
}

export function initArtPrints({ containerEl, isReducedMotion }) {
  if (!containerEl) return;

  containerEl.innerHTML = '';

  ART_ITEMS.forEach((item) => {
    const figure = document.createElement('article');
    figure.className = 'art-piece';
    figure.innerHTML = `
      <div class="art-frame" data-art-frame="${item.id}">
        <canvas class="art-canvas-color" width="${W}" height="${H}" aria-hidden="true"></canvas>
        <canvas class="art-canvas-ink" width="${W}" height="${H}" aria-hidden="true"></canvas>
      </div>
      <div class="art-meta">
        <div class="art-meta-left">
          <span class="art-num">${item.num}</span>
          <h3 class="art-title">${item.title}</h3>
          <p class="art-line">${item.line}</p>
        </div>
        <button
          type="button"
          class="art-ink-btn"
          aria-pressed="false"
          aria-label="Show ink proof for ${item.title}"
        >
          ink proof
        </button>
      </div>
    `;

    containerEl.appendChild(figure);

    const frameEl = figure.querySelector('.art-frame');
    const colorCanvas = figure.querySelector('.art-canvas-color');
    const inkCanvas = figure.querySelector('.art-canvas-ink');
    const toggleBtn = figure.querySelector('.art-ink-btn');

    const colorCtx = colorCanvas.getContext('2d');
    item.draw(colorCtx, false);

    const inkSource = createPlateCanvas(item.draw, true);
    const inkCtx = inkCanvas.getContext('2d');

    const maxWaveRadius = Math.hypot(W, H) * 1.15;

    let fullInk = false;
    let waveMode = false;
    let active = false;
    let tx = W * 0.5;
    let ty = H * 0.5;
    let cx = W * 0.5;
    let cy = H * 0.5;
    let curRadius = 0;
    let targetRadius = 0;
    let rafId = 0;

    function drawMaskFrame() {
      inkCtx.clearRect(0, 0, W, H);

      if (fullInk && !waveMode) {
        inkCtx.globalCompositeOperation = 'source-over';
        inkCtx.drawImage(inkSource, 0, 0);
        return;
      }

      if (curRadius < 2) return;

      inkCtx.save();
      inkCtx.globalCompositeOperation = 'source-over';

      const lobes = [
        [0, 0, 1.0],
        [curRadius * 0.16, -curRadius * 0.12, 0.72],
        [-curRadius * 0.18, curRadius * 0.14, 0.68],
        [curRadius * 0.11, curRadius * 0.17, 0.58]
      ];

      lobes.forEach(([ox, oy, scale]) => {
        const r = curRadius * scale;
        const grad = inkCtx.createRadialGradient(cx + ox, cy + oy, r * 0.28, cx + ox, cy + oy, r);
        grad.addColorStop(0, 'rgba(0,0,0,1)');
        grad.addColorStop(0.68, 'rgba(0,0,0,0.92)');
        grad.addColorStop(0.88, 'rgba(0,0,0,0.34)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        inkCtx.fillStyle = grad;
        inkCtx.beginPath();
        inkCtx.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
        inkCtx.fill();
      });

      inkCtx.globalCompositeOperation = 'source-in';
      inkCtx.drawImage(inkSource, 0, 0);
      inkCtx.restore();
    }

    function tick() {
      rafId = 0;
      const reduced = isReducedMotion();
      const kPos = reduced ? 1 : 0.22;
      const kRad = reduced ? 1 : waveMode ? 0.14 : 0.16;

      cx += (tx - cx) * kPos;
      cy += (ty - cy) * kPos;
      curRadius += (targetRadius - curRadius) * kRad;

      if (waveMode) {
        if (fullInk && Math.abs(targetRadius - curRadius) < 18) {
          curRadius = maxWaveRadius;
          waveMode = false;
          drawMaskFrame();
          return;
        }
        if (!fullInk && curRadius < 4) {
          curRadius = 0;
          waveMode = false;
          drawMaskFrame();
          return;
        }
      }

      drawMaskFrame();

      const moving =
        waveMode ||
        (!fullInk &&
          (Math.abs(tx - cx) > 0.4 ||
            Math.abs(ty - cy) > 0.4 ||
            Math.abs(targetRadius - curRadius) > 0.6));

      if (moving) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function kick() {
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function toCanvasCoords(clientX, clientY) {
      const rect = frameEl.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / Math.max(1, rect.width)) * W,
        y: ((clientY - rect.top) / Math.max(1, rect.height)) * H
      };
    }

    frameEl.addEventListener('pointerenter', (e) => {
      if (fullInk || waveMode || e.pointerType === 'touch') return;
      const pt = toCanvasCoords(e.clientX, e.clientY);
      cx = pt.x;
      cy = pt.y;
      tx = pt.x;
      ty = pt.y;
      active = true;
      targetRadius = 186;
      kick();
    });

    frameEl.addEventListener('pointermove', (e) => {
      if (fullInk || waveMode || e.pointerType === 'touch') return;
      const pt = toCanvasCoords(e.clientX, e.clientY);
      tx = pt.x;
      ty = pt.y;
      active = true;
      targetRadius = 186;
      kick();
    });

    frameEl.addEventListener('pointerleave', (e) => {
      if (fullInk || waveMode || e.pointerType === 'touch') return;
      active = false;
      targetRadius = 0;
      kick();
    });

    frameEl.addEventListener(
      'click',
      (e) => {
        if (fullInk || waveMode) return;
        const pt = toCanvasCoords(e.clientX, e.clientY);
        tx = pt.x;
        ty = pt.y;
        if (!active) {
          cx = pt.x;
          cy = pt.y;
          active = true;
          targetRadius = 190;
        } else {
          active = false;
          targetRadius = 0;
        }
        kick();
      },
      { passive: true }
    );

    toggleBtn.addEventListener('click', () => {
      fullInk = !fullInk;
      toggleBtn.setAttribute('aria-pressed', String(fullInk));
      toggleBtn.textContent = fullInk ? 'color plate' : 'ink proof';
      toggleBtn.setAttribute(
        'aria-label',
        fullInk
          ? `Return to color plate for ${item.title}`
          : `Show ink proof for ${item.title}`
      );

      if (isReducedMotion()) {
        waveMode = false;
        targetRadius = fullInk ? maxWaveRadius : 0;
        curRadius = targetRadius;
        drawMaskFrame();
        return;
      }

      // Sweep an organic ink flood outward from the button edge (or recede cleanly)
      waveMode = true;
      cx = W * 0.82;
      cy = H * 0.9;
      tx = cx;
      ty = cy;
      if (fullInk) {
        curRadius = Math.max(curRadius, 24);
        targetRadius = maxWaveRadius;
      } else {
        curRadius = Math.min(Math.max(curRadius, maxWaveRadius * 0.72), maxWaveRadius);
        targetRadius = 0;
      }
      kick();
    });
  });
}
