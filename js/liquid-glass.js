/* =========================================================================
   Deckademy: liquid glass for the top bar and the home buttons
   -------------------------------------------------------------------------
   The look is adapted from the "Liquid Glass Wordmark Footer" component by
   Troy Lorents (Automate Flows), ported from React to plain JS. Each button
   gets:

     Glass       a frosted, slightly tinted surface. In Chromium browsers the
                 rim also bends the wallpaper behind it, like a thick lens
                 (an SVG displacement map built from the button's shape).
     Elastic     the edges stretch towards a nearby pointer and spring back.
     Droplet     a small glass bead follows the pointer over the button.
     Ripples     a press sends a ring across the glass.

   The glass is drawn on an oversized layer (PAD px bigger on every side)
   and clipped to a path, so edges that bulge outwards are still glass.
   Nothing animates while the pointer is away, and reduced motion turns the
   moving parts off.
   ========================================================================= */

(function (K) {
  'use strict';

  const NS = 'http://www.w3.org/2000/svg';
  const PAD = 26;              // must match --lg-pad in styles.css
  const REACH = 64;            // how far away the pointer still pulls an edge
  const RIPPLE_TIME = 1.25;    // seconds
  const LENS = 30;             // droplet diameter in px

  const chromium = /Chrome|Chromium|Edg/.test(navigator.userAgent) && !/CriOS/.test(navigator.userAgent);
  const smoothstep = (x) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
  const r3 = (n) => Number(n.toFixed(3));
  const reducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let defs = null;
  let uid = 0;
  const live = new Set();

  /* ---------- Shared SVG definitions ---------- */
  function sharedDefs() {
    if (defs && document.contains(defs)) return defs;
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:absolute;width:0;height:0;pointer-events:none';
    svg.innerHTML = `
      <defs>
        <linearGradient id="lg-rim-light" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity="0.88"/>
          <stop offset="0.45" stop-color="#fff" stop-opacity="0.32"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0.62"/>
        </linearGradient>
      </defs>`;
    document.body.appendChild(svg);
    defs = svg.querySelector('defs');
    return defs;
  }

  /* ---------- Refraction: a normal map of the shape's bevel ----------
     Inside the shape, near the edge, each pixel pushes the backdrop along the
     edge's normal; the red and green channels carry the x and y push. */
  // Normal maps already drawn, by size, so a redraw of the page reuses them
  const mapCache = new Map();

  function refractionFilter(id, w, h, inset, radius, strength) {
    const d = sharedDefs();
    d.querySelector(`[id="${id}"]`)?.remove();
    const cacheKey = `${Math.round(w)}x${Math.round(h)}:${inset}:${radius}`;
    let url = mapCache.get(cacheKey);
    if (!url) {
      url = normalMap(w, h, inset, radius);
      if (!url) return null;
      if (mapCache.size > 40) mapCache.delete(mapCache.keys().next().value);
      mapCache.set(cacheKey, url);
    }
    const filter = document.createElementNS(NS, 'filter');
    [['id', id], ['x', '0'], ['y', '0'], ['width', '100%'], ['height', '100%'], ['color-interpolation-filters', 'sRGB']]
      .forEach(([k, v]) => filter.setAttribute(k, v));
    const map = document.createElementNS(NS, 'feImage');
    [['href', url], ['width', '100%'], ['height', '100%'], ['preserveAspectRatio', 'none'], ['result', 'lens']]
      .forEach(([k, v]) => map.setAttribute(k, v));
    const shift = document.createElementNS(NS, 'feDisplacementMap');
    [['in', 'SourceGraphic'], ['in2', 'lens'], ['scale', String(strength)], ['xChannelSelector', 'R'], ['yChannelSelector', 'G']]
      .forEach(([k, v]) => shift.setAttribute(k, v));
    filter.append(map, shift);
    d.append(filter);
    return `url(#${id})`;
  }

  function normalMap(w, h, inset, radius) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.ceil(w * 0.5));
    canvas.height = Math.max(1, Math.ceil(h * 0.5));
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const img = ctx.createImageData(canvas.width, canvas.height);
    const data = img.data;
    const iw = w - inset * 2, ih = h - inset * 2;
    const rad = Math.min(radius, iw / 2, ih / 2);
    const sdf = (x, y) => {      // signed distance to the rounded rectangle
      const qx = Math.abs(x - w / 2) - iw / 2 + rad;
      const qy = Math.abs(y - h / 2) - ih / 2 + rad;
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad;
    };
    const bevel = Math.min(18, ih * 0.25);
    for (let py = 0; py < canvas.height; py++) {
      for (let px = 0; px < canvas.width; px++) {
        const x = (px + 0.5) * w / canvas.width, y = (py + 0.5) * h / canvas.height;
        const dist = sdf(x, y);
        const bend = dist < 0 ? Math.sin(Math.min(1, -dist / bevel) * Math.PI) : 0;
        const nx = (sdf(x + 1, y) - sdf(x - 1, y)) * 0.5, ny = (sdf(x, y + 1) - sdf(x, y - 1)) * 0.5;
        const len = Math.hypot(nx, ny) || 1, i = (py * canvas.width + px) * 4;
        data[i] = 128 + nx / len * bend * 110;
        data[i + 1] = 128 + ny / len * bend * 110;
        data[i + 2] = 128;
        data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas.toDataURL();
  }

  /* ---------- One button ---------- */
  function mount(el, motion) {
    const surface = el.querySelector('.lg-surface');
    if (!surface) return null;
    const id = `lg${++uid}`;
    const clipId = `${id}-clip`;

    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'lg-rim');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('preserveAspectRatio', 'none');
    svg.innerHTML = `
      <defs><clipPath id="${clipId}" clipPathUnits="userSpaceOnUse"><path/></clipPath></defs>
      <g class="lg-ripples" clip-path="url(#${clipId})">
        ${[0, 1, 2].map(() => `<g class="lg-ripple" opacity="0"><circle class="lg-ripple-shade" cy="1.5" r="0"/><circle class="lg-ripple-light" r="0"/></g>`).join('')}
      </g>
      <path class="lg-edge"/>`;
    el.appendChild(svg);
    const clipPath = svg.querySelector('clipPath path');
    const edgePath = svg.querySelector('.lg-edge');
    const rippleNodes = Array.from(svg.querySelectorAll('.lg-ripple'));
    const rippleCircles = rippleNodes.map((n) => Array.from(n.querySelectorAll('circle')));

    const lens = document.createElement('span');
    lens.className = 'lg-lens';
    lens.setAttribute('aria-hidden', 'true');
    el.appendChild(lens);

    const edges = Array.from({ length: 4 }, () => ({ value: 0, velocity: 0, target: 0, center: 0 }));
    const waves = rippleNodes.map(() => null);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, vis: 0, tvis: 0, init: false };
    let w = 1, h = 1, radius = 32, raf = 0, last = 0, near = false, contact = null, nextWave = 0, dead = false;
    let shapeKey = '';

    const p = (x, y) => `${r3(x + PAD)} ${r3(y + PAD)}`;

    // How far one point on an edge is pushed. The ends taper to zero so the
    // rounded corners stay still.
    function bend(at, length, edge) {
      const taper = smoothstep((at - radius) / 26) * smoothstep((length - radius - at) / 26);
      return edge.value * Math.exp(-((at - edge.center) ** 2) / (2 * 55 * 55)) * taper;
    }

    function draw() {
      let d = 'M' + p(radius, 0);
      const curve = (point, length) => {
        const count = Math.max(12, Math.min(90, Math.ceil(length / 12))), step = 1 / count;
        const tangent = (t) => { const a = point(t - 0.001), b = point(t + 0.001); return { x: (b.x - a.x) / 0.002, y: (b.y - a.y) / 0.002 }; };
        for (let i = 0; i < count; i++) {
          const t = i * step, a = point(t), b = point(t + step), ta = tangent(t), tb = tangent(t + step);
          d += ' C' + p(a.x + ta.x * step / 3, a.y + ta.y * step / 3) + ' ' + p(b.x - tb.x * step / 3, b.y - tb.y * step / 3) + ' ' + p(b.x, b.y);
        }
      };
      curve((t) => { const x = radius + t * (w - 2 * radius); return { x, y: -bend(x, w, edges[0]) }; }, w - 2 * radius);
      d += ' Q' + p(w, 0) + ' ' + p(w, radius);
      curve((t) => { const y = radius + t * (h - 2 * radius); return { x: w + bend(y, h, edges[1]), y }; }, h - 2 * radius);
      d += ' Q' + p(w, h) + ' ' + p(w - radius, h);
      curve((t) => { const x = w - radius - t * (w - 2 * radius); return { x, y: h + bend(x, w, edges[2]) }; }, w - 2 * radius);
      d += ' Q' + p(0, h) + ' ' + p(0, h - radius);
      curve((t) => { const y = h - radius - t * (h - 2 * radius); return { x: -bend(y, h, edges[3]), y }; }, h - 2 * radius);
      d += ' Q' + p(0, 0) + ' ' + p(radius, 0) + ' Z';
      edgePath.setAttribute('d', d);
      clipPath.setAttribute('d', d);
    }

    // Each edge leans towards the pointer: outwards when it is just outside,
    // a little inwards when it is well inside.
    function targets() {
      const spots = [
        { at: pointer.x, out: -pointer.y, length: w },
        { at: pointer.y, out: pointer.x - w, length: h },
        { at: pointer.x, out: pointer.y - h, length: w },
        { at: pointer.y, out: -pointer.x, length: h }
      ];
      spots.forEach(({ at, out, length }, i) => {
        const edge = edges[i];
        if (near && at > radius && at < length - radius && Math.abs(out) < REACH) {
          edge.center = at;
          edge.target = Math.max(-7, Math.min(14, 9 + out * 0.6)) * smoothstep(1 - Math.abs(out) / REACH);
        } else edge.target = 0;
      });
    }

    function drawRipples(dt) {
      waves.forEach((wave, i) => {
        if (!wave) return;
        wave.age += dt;
        const progress = Math.min(1, wave.age / RIPPLE_TIME);
        const r = 14 + wave.reach * (1 - (1 - progress) ** 2);
        rippleNodes[i].style.opacity = String(Math.min(1, 0.8 * smoothstep(wave.age / 0.09) * (1 - progress) ** 1.4));
        rippleCircles[i].forEach((c) => c.setAttribute('r', String(r3(r))));
        if (progress === 1) { waves[i] = null; rippleNodes[i].style.opacity = '0'; }
      });
    }

    function tick(now) {
      raf = 0;
      if (dead || document.hidden) { last = 0; return; }
      const dt = Math.min(0.05, Math.max(0.001, (now - (last || now - 16.67)) / 1000));
      last = now;
      const follow = 1 - Math.exp(-18 * dt), fade = 1 - Math.exp(-16 * dt);
      pointer.x += (pointer.tx - pointer.x) * follow;
      pointer.y += (pointer.ty - pointer.y) * follow;
      pointer.vis += (pointer.tvis - pointer.vis) * fade;
      targets();
      // Small steps keep the springs stable on slow screens
      const steps = Math.ceil(dt / (1 / 120)), step = dt / steps;
      for (let s = 0; s < steps; s++) {
        for (const e of edges) {
          e.velocity += (-260 * (e.value - e.target) - 18 * e.velocity) * step;
          e.value += e.velocity * step;
          if (Math.abs(e.value) > 18) { e.value = Math.sign(e.value) * 18; e.velocity = 0; }
        }
      }
      draw();
      drawRipples(dt);
      lens.style.transform = `translate3d(${r3(pointer.x - LENS / 2)}px,${r3(pointer.y - LENS / 2)}px,0)`;
      lens.style.opacity = String(r3(pointer.vis));
      const moving = edges.some((e) => Math.abs(e.value - e.target) > 0.015 || Math.abs(e.velocity) > 0.05)
        || Math.abs(pointer.x - pointer.tx) + Math.abs(pointer.y - pointer.ty) > 0.1
        || Math.abs(pointer.vis - pointer.tvis) > 0.002 || waves.some(Boolean);
      if (moving) wake();
      else {
        edges.forEach((e) => { e.value = e.target; e.velocity = 0; });
        draw();
        pointer.vis = pointer.tvis;
        lens.style.opacity = String(pointer.vis);
        last = 0;
      }
    }

    function wake() { if (motion && !dead && !raf && !document.hidden) raf = requestAnimationFrame(tick); }

    function locate(e) {
      const b = el.getBoundingClientRect();
      return { x: (e.clientX - b.left) * w / b.width, y: (e.clientY - b.top) * h / b.height };
    }

    function reset(now) {
      near = false; contact = null; pointer.tvis = 0;
      edges.forEach((e) => { e.target = 0; });
      if (now) {
        cancelAnimationFrame(raf); raf = 0; last = 0;
        pointer.vis = 0; pointer.init = false;
        waves.fill(null); rippleNodes.forEach((n) => { n.style.opacity = '0'; });
        edges.forEach((e) => { e.value = 0; e.velocity = 0; });
        lens.style.opacity = '0';
        draw();
      } else wake();
    }

    function track(e) {
      const pt = locate(e);
      const close = pt.x > -REACH && pt.x < w + REACH && pt.y > -REACH && pt.y < h + REACH;
      if (!close) { if (near) reset(); return; }
      if (!pointer.init) { pointer.x = pt.x; pointer.y = pt.y; pointer.init = true; }
      pointer.tx = pt.x; pointer.ty = pt.y;
      const inside = pt.x >= 0 && pt.x <= w && pt.y >= 0 && pt.y <= h;
      pointer.tvis = inside ? 1 : 0;     // the droplet only shows over the button itself
      near = true;
      wake();
    }

    function ripple(e) {
      const pt = locate(e);
      if (pt.x < 0 || pt.x > w || pt.y < 0 || pt.y > h) return;
      const slot = nextWave++ % waves.length;
      waves[slot] = { age: 0, reach: Math.max(90, Math.min(240, w * 0.45)) };
      rippleNodes[slot].setAttribute('transform', `translate(${pt.x + PAD} ${pt.y + PAD})`);
      rippleNodes[slot].style.opacity = '0';
      wake();
    }

    function layout() {
      w = Math.max(1, el.offsetWidth);
      h = Math.max(1, el.offsetHeight);
      radius = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 32, w / 2, h / 2);
      svg.setAttribute('viewBox', `0 0 ${w + PAD * 2} ${h + PAD * 2}`);
      surface.style.clipPath = `url(#${clipId})`;
      const key = [w, h, radius].join(':');
      if (chromium && key !== shapeKey) {
        shapeKey = key;
        const strength = parseFloat(getComputedStyle(el).getPropertyValue('--glass-distortion')) || 0;
        const ref = strength ? refractionFilter(`${id}-optics`, w + PAD * 2, h + PAD * 2, PAD, radius, strength) : null;
        if (ref) surface.style.setProperty('--glass-refraction', ref);
      }
      reset(true);
    }

    const sizer = new ResizeObserver(layout);
    sizer.observe(el);
    layout();

    const api = {
      el,
      move(e) {
        if (!motion) return;
        if (e.pointerType === 'touch' && e.pointerId !== contact) return;
        track(e);
      },
      down(e) {
        if (!motion || e.button !== 0 || !e.isPrimary) return;
        ripple(e);
        if (e.pointerType === 'touch') {
          const pt = locate(e);
          if (pt.x < 0 || pt.x > w || pt.y < 0 || pt.y > h) return;
          contact = e.pointerId;
        }
        track(e);
      },
      up(e) {
        if (e.type === 'pointercancel') return reset(true);
        if (e.pointerId === contact) reset();
      },
      leave() { if (near) reset(); },
      quiet() { if (near || waves.some(Boolean)) reset(true); },
      destroy() {
        dead = true;
        cancelAnimationFrame(raf);
        sizer.disconnect();
        svg.remove();
        lens.remove();
        surface.style.removeProperty('clip-path');
        surface.style.removeProperty('--glass-refraction');
        defs?.querySelector(`[id="${id}-optics"]`)?.remove();
      }
    };
    return api;
  }

  /* ---------- One set of window listeners for every button ---------- */
  const on = {
    move: (e) => live.forEach((g) => g.move(e)),
    down: (e) => live.forEach((g) => g.down(e)),
    up: (e) => live.forEach((g) => g.up(e)),
    out: (e) => { if (!e.relatedTarget) live.forEach((g) => g.leave()); },
    quiet: () => live.forEach((g) => g.quiet()),
    hidden: () => { if (document.hidden) live.forEach((g) => g.quiet()); }
  };
  let listening = false;
  function listen(yes) {
    if (yes === listening) return;
    listening = yes;
    const m = yes ? 'addEventListener' : 'removeEventListener';
    window[m]('pointermove', on.move, { passive: true });
    window[m]('pointerdown', on.down, { passive: true });
    window[m]('pointerup', on.up, { passive: true });
    window[m]('pointercancel', on.up, { passive: true });
    document[m]('pointerout', on.out, { passive: true });
    window[m]('scroll', on.quiet, { passive: true, capture: true });
    window[m]('blur', on.quiet);
    document[m]('visibilitychange', on.hidden);
  }

  // The lens droplet bends the text under it a little, like a bead of water
  function lensFilter() {
    if (!chromium || sharedDefs().querySelector('#lg-lens-optics')) return;
    const ref = refractionFilter('lg-lens-optics', LENS, LENS, 0, LENS / 2, 18);
    if (ref) document.documentElement.style.setProperty('--lens-refraction', ref);
  }

  function destroyAll() {
    live.forEach((g) => g.destroy());
    live.clear();
    listen(false);
  }

  // Call after the glass is on the page. Glass that is still on the page is
  // left as it is (rebuilding it made it flicker on every redraw); glass that
  // has gone is cleaned up and new glass is mounted.
  // opts.motion false keeps the glass still (Settings > Glass motion).
  let lastMotion = null;
  function mountAll(root, selector, opts) {
    const motion = !reducedMotion() && !(opts && opts.motion === false);
    if (motion !== lastMotion) destroyAll();          // the switch changed: start again
    lastMotion = motion;
    live.forEach((g) => { if (!document.contains(g.el)) { g.destroy(); live.delete(g); } });
    const mounted = new Set(Array.from(live, (g) => g.el));
    lensFilter();
    root.querySelectorAll(selector).forEach((el) => {
      if (mounted.has(el)) return;
      const g = mount(el, motion);
      if (g) live.add(g);
    });
    listen(Boolean(live.size && motion));
  }

  K.liquidGlass = { mountAll, destroyAll, PAD };
})(window.StudyApp);
