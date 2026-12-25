(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  /* 2 · Intro: logo + barra de carga 0 → 100 % */
  let seen = false; try { seen = sessionStorage.getItem("np-intro") === "1"; sessionStorage.setItem("np-intro", "1"); } catch (e) {}
  if (!reduce && !seen && document.body.hasAttribute("data-intro")) {
    // La pantalla del logo ya la crea un script al inicio del <body> (para que no se vea la página antes); si no existe, se crea aquí
    let d = document.querySelector(".np-intro");
    if (!d) {
      const logo = document.querySelector(".brand-logo");
      d = document.createElement("div"); d.className = "np-intro";
      d.innerHTML = `<div class="box"><img src="${logo ? logo.getAttribute("src") : "img/np-logo.png"}" alt=""><div class="load"><span></span></div><b class="pct">0%</b></div>`;
      document.body.appendChild(d);
    }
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
      // Analizador de espectro: cada banda sube y baja en su sitio (como un EQ real), con bombo y caja a 83 BPM
      c.style.height = "96px"; c.style.marginBottom = "-48px";
      const x = c.getContext("2d"); let w, h, live = false, last = performance.now();
      const size = () => { const r = Math.min(devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; c.width = w * r; c.height = h * r; x.setTransform(r, 0, 0, r, 0, 0); };
      size(); addEventListener("resize", size);
      const NB = 44, BPM = 83;
      const B = Array.from({ length: NB }, (_, i) => { const u = i / (NB - 1);
        return { u, base: .22 + .36 * Math.pow(1 - u, 1.3) + .1 * Math.exp(-Math.pow((u - .45) / .18, 2)), v: .3, pk: .3,
          f1: .35 + Math.random() * .9, f2: 1.1 + Math.random() * 1.6, p1: Math.random() * 6.28, p2: Math.random() * 6.28 }; });
      const P = Array.from({ length: Math.round(Math.min(60, Math.max(22, innerWidth / 22))) }, () => ({ u: Math.random(), dy: Math.random() * 20, v: .012 + Math.random() * .03, r: .6 + Math.random() * 1.7, ph: Math.random() * 6.28, rise: 4 + Math.random() * 10, ky: 0 }));
      let kick = 0, snare = 0, hat = 0, last16 = -1;
      const floorY = () => h - 18, ampY = () => h * .74;
      const valAt = (u) => { const f = u * (NB - 1), i = Math.min(NB - 2, Math.floor(f)), k = f - i;
        const a = B[Math.max(0, i - 1)].v, b = B[i].v, c2 = B[i + 1].v, d = B[Math.min(NB - 1, i + 2)].v;   // curva suave (Catmull-Rom)
        return b + .5 * k * (c2 - a + k * (2 * a - 5 * b + 4 * c2 - d + k * (3 * (b - c2) + d - a))); };
      const edge = (u) => .25 + .75 * Math.pow(Math.sin(u * Math.PI), .6);
      const yAt = (u) => floorY() - Math.max(0, valAt(u)) * ampY() * edge(u);
      const frame = (now) => {
        if (!reduce) requestAnimationFrame(frame); if (!live && !reduce) return;
        const dt = Math.min(.05, ((now || performance.now()) - last) / 1000); last = now || performance.now(); const sec = last / 1000;
        // ritmo: bombo en 1-2-3-4, caja en el patrón de dembow, hi-hat en corcheas
        const pos = sec * BPM / 60 * 4, i16 = Math.floor(pos), k16 = ((i16 % 16) + 16) % 16;
        if (i16 !== last16) { last16 = i16;
          if (k16 % 4 === 0) { kick = 1; P.forEach((p) => { if (p.u < .45) p.ky = -(.6 + Math.random() * 1.4); }); }
          if ([3, 6, 11, 14].includes(k16)) snare = .9;
          if (k16 % 2 === 0) hat = .6; }
        kick *= Math.exp(-dt / .17); snare *= Math.exp(-dt / .13); hat *= Math.exp(-dt / .07);
        B.forEach((b) => {
          const n = .13 * Math.sin(sec * b.f1 * 6.28 + b.p1) + .09 * Math.sin(sec * b.f2 * 6.28 + b.p2);
          const tgt = b.base + n + kick * .72 * Math.exp(-Math.pow((b.u - .08) / .16, 2)) + snare * .5 * Math.exp(-Math.pow((b.u - .58) / .2, 2)) + hat * .26 * Math.exp(-Math.pow((b.u - .9) / .1, 2));
          b.v += (tgt - b.v) * (1 - Math.exp(-dt * (tgt > b.v ? 28 : 7)));   // sube rápido, baja suave
          b.pk = Math.max(b.pk - dt * .35, b.v);
        });
        x.clearRect(0, 0, w, h);
        // rejilla y frecuencias
        x.font = "600 9px DM Sans, system-ui, sans-serif"; x.textAlign = "center"; x.lineWidth = 1;
        FREQ.forEach(([lab, u]) => { const px = 8 + u * (w - 16); x.strokeStyle = "rgba(232,194,95,.08)"; x.beginPath(); x.moveTo(px, 6); x.lineTo(px, h - 16); x.stroke(); x.fillStyle = "rgba(232,194,95,.45)"; x.fillText(lab, px, h - 4); });
        x.strokeStyle = "rgba(232,194,95,.06)"; [.3, .55, .8].forEach((f) => { x.beginPath(); x.moveTo(0, h * f - 8); x.lineTo(w, h * f - 8); x.stroke(); });
        // relleno bajo la curva
        const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, "rgba(241,212,122,.26)"); g.addColorStop(1, "rgba(241,212,122,0)");
        x.fillStyle = g; x.beginPath(); x.moveTo(0, floorY()); for (let i = 0; i <= w; i += 3) x.lineTo(i, yAt(i / w)); x.lineTo(w, floorY()); x.closePath(); x.fill();
        // línea de picos (cae despacio, como en un analizador)
        const gp = x.createLinearGradient(0, 0, w, 0); gp.addColorStop(0, "rgba(226,232,240,0)"); gp.addColorStop(.5, "rgba(226,232,240,.28)"); gp.addColorStop(1, "rgba(226,232,240,0)");
        x.strokeStyle = gp; x.lineWidth = 1; x.beginPath();
        for (let i = 0; i <= w; i += 4) { const u = i / w, f = u * (NB - 1), j = Math.min(NB - 2, Math.floor(f)), k = f - j, pv = B[j].pk * (1 - k) + B[j + 1].pk * k, y = floorY() - pv * ampY() * edge(u); i ? x.lineTo(i, y) : x.moveTo(i, y); }
        x.stroke();
        // curva principal
        const pulse = Math.max(kick, snare * .7);
        const gl = x.createLinearGradient(0, 0, w, 0); gl.addColorStop(0, "rgba(201,162,74,0)"); gl.addColorStop(.12, "rgba(241,212,122,.9)"); gl.addColorStop(.88, "rgba(241,212,122,.9)"); gl.addColorStop(1, "rgba(201,162,74,0)");
        x.strokeStyle = gl; x.lineWidth = 1.6 + pulse * .6; x.shadowColor = "rgba(232,194,95,.8)"; x.shadowBlur = 8 + pulse * 8; x.beginPath();
        for (let i = 0; i <= w; i += 3) { const y = yAt(i / w); i ? x.lineTo(i, y) : x.moveTo(i, y); }
        x.stroke(); x.shadowBlur = 0;
        // partículas que flotan sobre la curva
        P.forEach((p) => {
          p.u += p.v * dt; if (p.u > 1) { p.u = 0; p.dy = Math.random() * 6; }
          p.dy += (p.rise + p.ky * 60) * dt; p.ky *= Math.exp(-dt / .25); if (p.dy > h * .7) p.dy = Math.random() * 4;
          const px = p.u * w, py = yAt(p.u) - p.dy; if (py < 2) { p.dy = Math.random() * 4; return; }
          const a = Math.min(1, (.3 + .7 * (.5 + .5 * Math.sin(sec * 2.6 + p.ph))) * edge(p.u) * (1 - p.dy / (h * .7)) * (1 + pulse * .5));
          x.fillStyle = `rgba(245,215,130,${a})`; x.shadowColor = "rgba(232,194,95,.9)"; x.shadowBlur = 6;
          x.beginPath(); x.arc(px, py, p.r, 0, 6.283); x.fill();
        });
        x.shadowBlur = 0;
      };
      new IntersectionObserver((es) => es.forEach((e) => { live = e.isIntersecting; if (live) last = performance.now(); })).observe(c);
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
