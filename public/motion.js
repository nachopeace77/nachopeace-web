(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  /* 2 · Intro: logo + barra de carga 0 → 100 % */
  let seen = false; try { seen = sessionStorage.getItem("np-intro") === "1"; sessionStorage.setItem("np-intro", "1"); } catch (e) {}
  if (!reduce && !seen && document.body.hasAttribute("data-intro")) {
    const logo = document.querySelector(".brand-logo");
    const d = document.createElement("div"); d.className = "np-intro";
    d.innerHTML = `<div class="box"><img src="${logo ? logo.getAttribute("src") : "img/np-logo.png"}" alt=""><div class="load"><span></span></div><b class="pct">0%</b></div>`;
    document.body.appendChild(d);
    const bar = d.querySelector(".load span"), pct = d.querySelector(".pct"), T = 1000, t0 = performance.now();
    const step = (now) => { const k = Math.min(1, (now - t0) / T), e = 1 - Math.pow(1 - k, 2.2); bar.style.width = e * 100 + "%"; pct.textContent = Math.round(e * 100) + "%";
      if (k < 1) requestAnimationFrame(step); else { setTimeout(() => { d.classList.add("out"); window.dispatchEvent(new Event("np-intro-done")); }, 180); setTimeout(() => d.remove(), 900); } };
    requestAnimationFrame(step);
  }
  /* Partículas doradas sutiles en todo el fondo (mismo estilo que peaceaudiolabspro.com) */
  if (!reduce) {
    const c = document.createElement("canvas"); c.className = "np-dust"; c.setAttribute("aria-hidden", "true"); document.body.prepend(c);
    const x = c.getContext("2d"); let W = 0, H = 0, P = [], mx = 0, my = 0, tx = 0, ty = 0;
    const mk = (init) => ({ x: Math.random() * W, y: init ? Math.random() * H : H + 10, s: Math.random() * 2 + .5, vy: Math.random() * .4 + .1, vx: (Math.random() - .5) * .22,
      d: Math.random() * .8 + .2, a: Math.random() * .55 + .15, ts: Math.random() * .03 + .01, tp: Math.random() * 6.28, gold: Math.random() > .35 });
    const size = () => { const r = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; c.width = W * r; c.height = H * r; x.setTransform(r, 0, 0, r, 0, 0);
      const n = Math.min(70, Math.floor(W * H / 16000)); P = Array.from({ length: n }, () => mk(true)); };
    size(); addEventListener("resize", size);
    if (fine) addEventListener("mousemove", (e) => { tx = e.clientX / W - .5; ty = e.clientY / H - .5; }, { passive: true });
    const tick = () => {
      mx += (tx - mx) * .05; my += (ty - my) * .05; x.clearRect(0, 0, W, H);
      for (let i = 0; i < P.length; i++) { const p = P[i];
        p.y -= p.vy; p.x += p.vx; p.tp += p.ts; if (p.y < -10 || p.x < -10 || p.x > W + 10) P[i] = mk(false);
        const al = p.a * (.65 + .35 * Math.sin(p.tp));
        x.beginPath(); x.arc(p.x + mx * 35 * p.d, p.y + my * 25 * p.d, p.s, 0, 6.283);
        if (p.gold) { x.fillStyle = `rgba(245,208,97,${al})`; x.shadowColor = "rgba(212,175,55,.8)"; x.shadowBlur = p.s * 5; }
        else { x.fillStyle = `rgba(226,232,240,${al * .8})`; x.shadowColor = "rgba(255,255,255,.5)"; x.shadowBlur = p.s * 3; }
        x.fill(); }
      x.shadowBlur = 0; requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  /* 1 · Onda dorada en portada */
  /* Páginas internas: mismo fondo que Inicio (luz dorada + ondas) en la parte superior */
  let hero = document.querySelector(".hero"), inner = false;
  if (!hero) { hero = document.querySelector("main > section"); inner = !!hero; if (hero) hero.classList.add("page-glow"); }
  if (hero && !reduce && (!inner || hero.classList.contains("page-hero"))) {   // en las noticias solo la luz, sin ondas detrás del texto
    const c = document.createElement("canvas"); c.className = "hero-wave"; hero.prepend(c);
    const x = c.getContext("2d"); let w, h, t = 0;
    const size = () => { const r = devicePixelRatio || 1; w = c.clientWidth; h = c.clientHeight; c.width = w * r; c.height = h * r; x.setTransform(r, 0, 0, r, 0, 0); };
    size(); addEventListener("resize", size);
    const lines = [{a:38,f:.010,s:.9,o:.55,y:.62},{a:26,f:.016,s:1.4,o:.35,y:.64},{a:52,f:.006,s:.6,o:.22,y:.60},{a:16,f:.024,s:2.0,o:.25,y:.66}];
    if (inner) lines.forEach((L) => { L.y += .29; L.a *= .38; L.o *= .85; });   // en páginas internas, más abajo y más sutil para no cruzar el título
    const draw = () => {
      if (!heroLive) { requestAnimationFrame(draw); return; }
      x.clearRect(0, 0, w, h);
      // Líneas verticales sutiles dentro de las ondas (como un espectro, igual que en Peace Audio Labs)
      const cy = h * (lines.reduce((s, L) => s + L.y, 0) / lines.length), bs = inner ? .38 : .7, n = Math.floor(w / 18), sx = (w - n * 18) / 2;
      for (let i = 0; i < n; i++) {
        const nx = (i / n) * 2 - 1, env = Math.max(0, 1 - nx * nx), fv = Math.abs(Math.sin(i * .22 + t * 1.75) * Math.cos(i * .11 - t)), bh = (12 + fv * 68) * env * bs;
        if (bh < 1) continue;
        const bx = sx + i * 18, gr = x.createLinearGradient(0, cy - bh, 0, cy + bh);
        gr.addColorStop(0, "rgba(212,175,55,0)"); gr.addColorStop(.5, `rgba(212,175,55,${.13 * env})`); gr.addColorStop(1, "rgba(212,175,55,0)");
        x.fillStyle = gr; x.fillRect(bx, cy - bh, 3, bh * 2);
      }
      lines.forEach((L) => {
        const g = x.createLinearGradient(0, 0, w, 0);
        g.addColorStop(0, "rgba(201,162,74,0)"); g.addColorStop(.3, `rgba(241,212,122,${L.o})`); g.addColorStop(.7, `rgba(232,194,95,${L.o})`); g.addColorStop(1, "rgba(201,162,74,0)");
        x.strokeStyle = g; x.lineWidth = 1.4; x.beginPath();
        for (let i = 0; i <= w; i += 6) {
          const env = Math.sin((i / w) * Math.PI);
          const y = h * L.y + Math.sin(i * L.f + t * L.s) * L.a * env + Math.sin(i * L.f * 2.3 - t * L.s * .7) * L.a * .35 * env;
          i ? x.lineTo(i, y) : x.moveTo(i, y);
        }
        x.stroke();
      });
      t += .02; requestAnimationFrame(draw);
    };
    let heroLive = true; new IntersectionObserver((es) => es.forEach((e) => { heroLive = e.isIntersecting; })).observe(hero);
    draw();
  }
  const io = (els, cls, opt) => { const o = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add(cls); o.unobserve(e.target); } }), opt || { threshold: .25 }); els.forEach((e) => o.observe(e)); };
  /* 3 · Cifras */
  const statsGo = () => io($$(".stats"), "fill", { threshold: .4 });
  if (document.querySelector(".np-intro")) { window.addEventListener("np-intro-done", statsGo, { once: true }); } else statsGo();
  /* 4 · Títulos palabra por palabra (no toca reproductores) */
  $$(".section h2, .strip .eyebrow").forEach((h) => {
    if (h.closest("#ab-list, .dgrid, .tracks, .player-bar")) return;
    const walk = (n) => { [...n.childNodes].forEach((k) => { if (k.nodeType === 3) { const f = document.createDocumentFragment(); k.textContent.split(/(\s+)/).forEach((p) => { if (!p) return; if (/^\s+$/.test(p)) f.append(p); else { const s = document.createElement("span"); s.className = "w"; s.textContent = p; f.append(s); } }); k.replaceWith(f); } else if (k.nodeType === 1) walk(k); }); };
    h.__orig = h.innerHTML; walk(h); h.classList.add("wsplit"); $$(".w", h).forEach((s, i) => (s.style.transitionDelay = i * 70 + "ms"));
    h.classList.remove("reveal");
  });
  const unwrap = (h) => { if (h.__orig !== undefined && h.classList.contains("wsplit")) { h.innerHTML = h.__orig; h.classList.remove("wsplit"); } };
  const ioT = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const h = e.target; h.classList.add("on"); ioT.unobserve(h); setTimeout(() => unwrap(h), 600 + h.querySelectorAll(".w").length * 70 + 200); } }), { threshold: .5 });
  $$(".wsplit").forEach((h) => ioT.observe(h));
  document.addEventListener("click", (e) => { if (e.target.closest("button[data-l]")) $$(".wsplit").forEach((h) => { h.classList.add("on"); unwrap(h); }); }, true);
  const unwrapAll = () => $$(".wsplit").forEach((h) => { h.classList.add("on"); unwrap(h); });
  if (window.NPLang && NPLang.set) { const o = NPLang.set; NPLang.set = (...a) => { unwrapAll(); return o(...a); }; }
  $$(".grid-3, .news, .pgrid").forEach((g) => g.classList.add("stagger"));
  // cada tarjeta aparece al llegar a ella (así funciona igual en listas largas en el teléfono)
  const kids = [];
  $$(".stagger").forEach((g) => [...g.children].forEach((k, i) => { k.classList.remove("reveal"); k.style.transitionDelay = (i % 4) * 110 + "ms"; kids.push(k); }));
  io(kids, "in", { threshold: .12 });
  /* 5 · Divisores: A = línea dorada en movimiento con partículas · B = barras de música animadas */
  const MODE = (new URLSearchParams(location.search).get("div") || "a").toLowerCase();
  if (MODE === "a") {
    document.body.classList.add("div-a");
    $$(".section-line").forEach((s) => {
      const c = document.createElement("canvas"); c.className = "wave-line"; s.before(c); s.classList.add("has-wave");
    });
    const FX = (new URLSearchParams(location.search).get("fx") || "eqritmo").toLowerCase();   // latido | eq | cuerda | todo
    const has = (k) => FX === k || FX === "todo" || (FX === "eqritmo" && (k === "eq" || k === "latido"));
    let mx = -9999, my = -9999; addEventListener("mousemove", (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
    const FREQ = [["20", 0], ["50", .13], ["100", .23], ["200", .33], ["500", .46], ["1k", .56], ["2k", .66], ["5k", .8], ["10k", .9], ["20k", 1]];
    $$(".wave-line").forEach((c) => {
      if (has("eq")) c.style.height = "96px", c.style.marginBottom = "-48px";
      const x = c.getContext("2d"); let w, h, t = Math.random() * 10, live = false;
      const size = () => { const r = devicePixelRatio || 1; w = c.clientWidth; h = c.clientHeight; c.width = w * r; c.height = h * r; x.setTransform(r, 0, 0, r, 0, 0); };
      size(); addEventListener("resize", size);
      const P = Array.from({ length: Math.round(Math.min(70, Math.max(26, innerWidth / 18))) }, () => ({ u: Math.random(), dy: (Math.random() - .5) * 24, v: .0006 + Math.random() * .0016, r: .6 + Math.random() * 1.8, ph: Math.random() * 6.28, up: .05 + Math.random() * .15, kx: 0, ky: 0 }));
      let pulse = 0, kick = 0, snare = 0, lastBeat = -1, last16 = -1;
      const yBase = () => has("eq") ? h * .55 : h / 2;
      const yAt = (u, k) => {
        const env = Math.sin(u * Math.PI);
        let amp = 1 + kick * (1.9 - u * 1.5) + snare * (.2 + u * 1.1);   // bombo mueve graves, caja mueve agudos
        if (has("eq")) amp *= 1.25 + (1 - u) * .9;                               // más energía en graves, como un analizador
        let y = yBase() + (Math.sin(u * 18 + t * 1.6 * k) * 9 + Math.sin(u * 7 - t * 1.1) * 6) * env * amp;
        if (has("cuerda")) { const r = c.getBoundingClientRect(), px = u * w, dx = px - (mx - r.left), dyv = (my - r.top) - yBase();
          if (Math.abs(dyv) < 90) y += dyv * .8 * Math.exp(-(dx * dx) / (2 * 70 * 70)); }
        return y;
      };
      const frame = () => {
        if (!reduce) requestAnimationFrame(frame); if (!live && !reduce) return;
        x.clearRect(0, 0, w, h);
        if (has("latido")) {                                                     // ritmo dembow a 90 BPM (bombo y caja)
          const BPM = 90, sec = performance.now() / 1000, pos = sec * BPM / 60 * 4, i16 = Math.floor(pos), ph = pos - i16, k16 = i16 % 16;
          if (i16 !== last16) { last16 = i16;
            if ([0, 4, 8, 12].includes(k16)) { kick = 1; P.forEach((p) => { p.ky = -(1 + Math.random() * 2.2); p.kx = (Math.random() - .5) * 1.6; }); }
            if ([3, 6, 11, 14].includes(k16)) snare = .85; }
          kick *= .86; snare *= .8; pulse = Math.max(kick, snare * .7);
        } else pulse = 0;
        if (has("eq")) {                                                         // rejilla y frecuencias, como un plugin de EQ
          x.font = "600 9px DM Sans, system-ui, sans-serif"; x.textAlign = "center";
          FREQ.forEach(([lab, u]) => { const px = 8 + u * (w - 16); x.strokeStyle = "rgba(232,194,95,.08)"; x.lineWidth = 1; x.beginPath(); x.moveTo(px, 6); x.lineTo(px, h - 16); x.stroke();
            x.fillStyle = "rgba(232,194,95,.45)"; x.fillText(lab, px, h - 4); });
          x.strokeStyle = "rgba(232,194,95,.06)"; [.3, .55, .8].forEach((f) => { x.beginPath(); x.moveTo(0, h * f - 8); x.lineTo(w, h * f - 8); x.stroke(); });
          const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(241,212,122,.28)"); g.addColorStop(1, "rgba(241,212,122,0)");
          x.fillStyle = g; x.beginPath(); x.moveTo(0, h - 16); for (let i = 0; i <= w; i += 4) x.lineTo(i, yAt(i / w, 1)); x.lineTo(w, h - 16); x.closePath(); x.fill();
        }
        [[1, 1.6 + pulse * 1.2, .95], [-.8, 1, .35]].forEach(([k, lw, o]) => {
          const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, "rgba(201,162,74,0)"); g.addColorStop(.5, `rgba(241,212,122,${Math.min(1, o + pulse * .3)})`); g.addColorStop(1, "rgba(201,162,74,0)");
          x.strokeStyle = g; x.lineWidth = lw; x.shadowColor = "rgba(232,194,95,.8)"; x.shadowBlur = k > 0 ? 10 + pulse * 14 : 0; x.beginPath();
          for (let i = 0; i <= w; i += 4) { const y = yAt(i / w, k); i ? x.lineTo(i, y) : x.moveTo(i, y); }
          x.stroke();
        });
        x.shadowBlur = 0;
        const r = c.getBoundingClientRect();
        P.forEach((p) => {
          p.u += p.v + p.kx * .002; p.kx *= .93; p.dy += p.ky; p.ky *= .9;
          if (p.u > 1) { p.u = 0; p.dy = (Math.random() - .5) * 24; } if (p.u < 0) p.u = 1;
          p.dy -= p.up * .08; if (p.dy < -h / 2 + 4) p.dy = (Math.random() - .5) * 10;
          let px = p.u * w, py = yAt(p.u, 1) + p.dy;
          if (has("cuerda")) { const ddx = px - (mx - r.left), ddy = py - (my - r.top), d2 = ddx * ddx + ddy * ddy; if (d2 < 3600) { const f = (1 - d2 / 3600) * 3; p.dy += (ddy >= 0 ? 1 : -1) * f; p.kx += (ddx >= 0 ? 1 : -1) * f * .5; } }
          const env = Math.sin(p.u * Math.PI), a = Math.min(1, (.35 + .65 * (.5 + .5 * Math.sin(t * 3 + p.ph))) * env * (1 + pulse * .8));
          x.fillStyle = `rgba(245,215,130,${a})`; x.shadowColor = "rgba(232,194,95,.9)"; x.shadowBlur = 6;
          x.beginPath(); x.arc(px, py, p.r * (1 + pulse * .5), 0, 6.28); x.fill();
        });
        x.shadowBlur = 0; t += .016;
      };
      new IntersectionObserver((es) => es.forEach((e) => { live = e.isIntersecting; })).observe(c);
      requestAnimationFrame(frame);
    });
  } else {
    document.body.classList.add("div-b");
    $$(".wave").forEach((wv) => [...wv.children].forEach((i) => { i.style.animationDelay = (-Math.random() * 1.4).toFixed(2) + "s"; i.style.animationDuration = (.7 + Math.random() * .9).toFixed(2) + "s"; }));
  }
  /* 6 · Proceso */
  const steps = document.querySelector(".steps");
  if (steps) {
    const ln = document.createElement("div"); ln.className = "steps-line"; ln.innerHTML = "<span></span>"; steps.prepend(ln);
    const bar = ln.firstChild, items = $$(".step", steps);
    const upd = () => {
      const r = steps.getBoundingClientRect(), vh = innerHeight;
      const p = Math.max(0, Math.min(1, (vh * .75 - r.top) / (r.height + vh * .25)));
      const vert = innerWidth <= 900; bar.style[vert ? "height" : "width"] = p * 100 + "%"; bar.style[vert ? "width" : "height"] = "100%";
      items.forEach((s, i) => s.classList.toggle("lit", p >= (i + .5) / items.length - .12));
    };
    addEventListener("scroll", upd, { passive: true }); addEventListener("resize", upd); upd();
  }
  /* 7 · Parallax */
  const pimg = document.querySelector(".photo-frame img");
  if (pimg && !reduce) { pimg.style.transform = "scale(1.08)"; addEventListener("scroll", () => { const r = pimg.parentElement.getBoundingClientRect(); const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; pimg.style.transform = `scale(1.08) translateY(${k * -28}px)`; }, { passive: true }); }
  /* 8 · Brillo de cursor (solo computadora) */
  if (fine && !reduce) {
    const g = document.createElement("div"); g.className = "cursor-glow"; document.body.appendChild(g);
    addEventListener("mousemove", (e) => { g.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; document.body.classList.add("glow-on"); }, { passive: true });
    document.addEventListener("mouseleave", () => document.body.classList.remove("glow-on"));
  }
  /* Servicios en teléfono/tablet: se ilumina la tarjeta que queda en el centro de la pantalla o la que se toca */
  if (!fine) {
    const cards = $$(".svc");
    const pick = () => { const mid = innerHeight / 2; let best = null, bd = 1e9;
      cards.forEach((c) => { const r = c.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const d = Math.abs(r.top + r.height / 2 - mid); if (d < bd) { bd = d; best = c; } });
      cards.forEach((c) => c.classList.toggle("lit-card", c === best && bd < innerHeight * .4)); };
    addEventListener("scroll", pick, { passive: true }); addEventListener("resize", pick); pick();
    cards.forEach((c) => c.addEventListener("touchstart", () => { cards.forEach((k) => k.classList.toggle("lit-card", k === c)); }, { passive: true }));
  }
})();
