/* =========================================================================
   TEST: subject gallery at the bottom of the page
   -------------------------------------------------------------------------
   Draws a picture for each subject on a canvas (no photos, so it works
   offline) and feeds them to ArcGallery.

   To remove the test: delete the <section id="arc-test"> and the two
   gallery <script> tags in index.html, this file, js/arc-gallery.js, and
   the "Arc gallery test" block at the end of css/styles.css.
   ========================================================================= */

(function (K) {
  'use strict';

  const host = document.getElementById('arc-test');
  const pane = host && host.querySelector('.arc-pane');
  if (!host || !pane || !K.ArcGallery || !K.curriculum || !K.subjectLook) return;

  const DEEP = '#0E151E';
  const CREAM = '#E8EDF4';
  const W = 1184;          // picture size, ratio 1.48 like the panels
  const H = 800;

  // A rounded rectangle path
  function rr(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }

  // Small repeatable random numbers, so each subject's sky is the same every time
  function seeded(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    return () => {
      h = Math.imul(h ^ (h >>> 15), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  }

  // The subject's line icon as an image, in the subject's neon colour
  function iconImage(paths, colour) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="240" height="240" fill="none" stroke="${colour}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths}</svg>`;
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    return img.decode().then(() => img);
  }

  async function makeArt(subject) {
    const look = K.subjectLook.look(subject.key);
    const rand = seeded(subject.key);
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d');

    // Night sky with the subject's neon glowing from the middle
    g.fillStyle = '#111922';
    g.fillRect(0, 0, W, H);
    const halo = g.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, 460);
    halo.addColorStop(0, look.c + '88');
    halo.addColorStop(1, look.c + '00');
    g.fillStyle = halo;
    g.fillRect(0, 0, W, H);

    // Stars
    for (let i = 0; i < 260; i++) {
      const r = rand() < 0.12 ? 1.6 + rand() * 1.6 : 0.6 + rand() * 0.9;
      g.fillStyle = `rgba(${rand() < 0.25 ? '236,232,214' : '164,170,177'},${(0.3 + rand() * 0.6).toFixed(2)})`;
      g.beginPath();
      g.arc(rand() * W, rand() * H, r, 0, Math.PI * 2);
      g.fill();
    }

    // A shooting star on a long curve
    const sx = W * (0.1 + rand() * 0.2);
    const sy = H * (0.08 + rand() * 0.12);
    const trail = g.createLinearGradient(sx, sy, sx + 520, sy + 170);
    trail.addColorStop(0, 'rgba(236,232,214,0)');
    trail.addColorStop(1, 'rgba(236,232,214,0.8)');
    g.strokeStyle = trail;
    g.lineWidth = 3;
    g.beginPath();
    g.moveTo(sx, sy);
    g.quadraticCurveTo(sx + 300, sy + 10, sx + 520, sy + 170);
    g.stroke();

    // The syllabus code, huge and outlined in neon, behind everything
    if (subject.code) {
      g.save();
      g.font = '800 300px Unbounded, "Arial Black", sans-serif';
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 4;
      g.strokeStyle = look.c + '55';
      g.shadowColor = look.c;
      g.shadowBlur = 0;
      g.strokeText(subject.code, W / 2, H / 2 + 20);
      g.restore();
    }

    // Floating mini cards outlined in jellyfish neon
    const minis = [
      { x: 300, y: 190, r: -0.32, n: '#5590CC' },
      { x: 860, y: 230, r: 0.28, n: '#B86797' },
      { x: 340, y: 600, r: 0.22, n: '#B99B46' },
      { x: 840, y: 590, r: -0.2, n: '#C87D52' }
    ];
    minis.forEach((m) => {
      g.save();
      g.translate(m.x, m.y);
      g.rotate(m.r);
      g.shadowColor = m.n;
      g.shadowBlur = 0;
      g.fillStyle = DEEP;
      rr(g, -60, -80, 120, 160, 18);
      g.fill();
      g.lineWidth = 6;
      g.strokeStyle = m.n;
      g.stroke();
      g.restore();
    });

    // The icon tile in the centre, glowing in the subject's colour
    const s = 300;
    const x = (W - s) / 2;
    const y = (H - s) / 2;
    g.save();
    g.shadowColor = look.c;
    g.shadowBlur = 0;
    g.fillStyle = DEEP;
    rr(g, x, y, s, s, 56);
    g.fill();
    g.lineWidth = 8;
    g.strokeStyle = look.c;
    g.stroke();
    g.restore();

    g.save();
    g.shadowColor = look.c;
    g.shadowBlur = 0;
    if (look.s) {
      const img = await iconImage(K.subjectLook.svg[look.s], look.c);
      g.drawImage(img, x + 34, y + 34, s - 68, s - 68);
    } else {
      g.fillStyle = look.c;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = `800 ${look.g.length > 2 ? 104 : 150}px Unbounded, "Arial Black", sans-serif`;
      g.fillText(look.g, W / 2, H / 2 + 8);
    }
    g.restore();

    // Cream linework around the edge, like the outlines in the reference
    g.lineWidth = 6;
    g.strokeStyle = 'rgba(192,193,173,0.35)';
    rr(g, 3, 3, W - 6, H - 6, 18);
    g.stroke();

    return c.toDataURL('image/png');
  }

  async function start() {
    // Make sure the display font is loaded before it is drawn on the canvases
    try { await document.fonts.load('800 100px Unbounded'); } catch (e) { /* draw with the fallback */ }

    const subjects = K.curriculum.subjectsFor('cie', 'as');
    const images = await Promise.all(subjects.map(makeArt));
    const items = subjects.map((s, i) => ({
      image: images[i],
      title: s.name,
      caption: `Code ${s.code}. ${s.papers.length} papers, ${s.topicCount} topics.`
    }));

    K.ArcGallery.mount(pane, items, {
      scrollHost: host,
      parallax: 1,      // how far pictures drift inside their frames (original: 1)
      curve: 0.75,      // how much the strip bends at speed (original: 1)
      split: 0,         // colour split at speed switched off (original: 1)
      accent: CREAM,
      ink: 'rgba(152, 161, 174, 0.95)',
      titleWeight: 800,
      captionWeight: 600,
      cursorHTML: '<span class="arc-dot">Drag</span>'
    });
  }

  start();
})(window.StudyApp);
