/* Discografía automática: lee data/tracks.json (que se actualiza solo desde tu playlist de Spotify). */
(function () {
  const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const PLAY = '<svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  const SP = '<svg viewBox="0 0 24 24" width="14" height="14" fill="#1ed760" aria-hidden="true"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3a.75.75 0 0 1-1 .25c-2.8-1.7-6.3-2.1-10.4-1.1a.75.75 0 1 1-.35-1.45c4.5-1 8.4-.6 11.5 1.3.35.2.5.7.25 1zm1.5-3.3a.94.94 0 0 1-1.3.3c-3.2-2-8.1-2.5-11.9-1.4a.94.94 0 1 1-.55-1.8c4.3-1.3 9.7-.7 13.4 1.6.45.3.55.9.35 1.3zm.13-3.4C15.3 8.3 9 8.1 5.4 9.2a1.12 1.12 0 1 1-.65-2.15c4.2-1.3 11.1-1 15.5 1.6a1.12 1.12 0 0 1-1.1 1.95z"/></svg>';

  /* --- API de reproductor de Spotify (para que suene con un solo clic) --- */
  let apiPromise = null;
  function loadApi() {
    if (apiPromise) return apiPromise;
    apiPromise = new Promise((resolve, reject) => {
      window.onSpotifyIframeApiReady = (api) => resolve(api);
      const s = document.createElement("script");
      s.src = "https://open.spotify.com/embed/iframe-api/v1";
      s.async = true; s.onerror = reject;
      document.head.appendChild(s);
      setTimeout(() => reject(new Error("timeout")), 12000);
    });
    return apiPromise;
  }
  let current = null;
  const PAUSE = '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  function reset(c) {
    c.card.classList.remove("is-playing");
    c.btn.innerHTML = PLAY; c.btn.setAttribute("aria-label", "Reproducir");
    if (c.bar) c.bar.style.width = "0";
  }
  function closeCurrent() {
    if (!current) return;
    const c = current; current = null;
    if (c.fb) { c.fb.remove(); c.fb = null; }
    try { ctrl && ctrl.pause(); } catch (e) {}
    try { aud.pause(); } catch (e) {}
    pending = null;
    reset(c);
  }

  /* --- Reproductor único, precargado: así suena al instante al dar clic ---
     Al abrir la página se carga una sola vez la API y el reproductor (oculto). Al tocar una canción
     solo se cambia la pista (loadUri) y se da play, sin volver a cargar nada. */
  let ctrl = null, ctrlReady = false, apiFailed = false, warmStarted = false, pending = null;
  const DEBUG = /[?&]debug\b/.test(location.search);
  let dbgEl = null, dbgLines = [];
  function dbg(m) {
    if (!DEBUG) return;
    if (!dbgEl) { dbgEl = document.createElement("pre"); dbgEl.style.cssText = "position:fixed;left:8px;bottom:8px;z-index:99999;margin:0;padding:8px 10px;background:#000c;color:#7CFC90;font:12px/1.4 monospace;max-width:92vw;white-space:pre-wrap;border-radius:8px"; document.body.appendChild(dbgEl); }
    dbgLines.push(m); dbgLines = dbgLines.slice(-7); dbgEl.textContent = dbgLines.join("\n");
  }
  function onUpdate(e) {
    const c = current, d = (e && e.data) || {};
    if (DEBUG) dbg("pos " + Math.round((d.position || 0) / 1000) + "s / dur " + Math.round((d.duration || 0) / 1000) + "s · pausa: " + d.isPaused + " · buffering: " + d.isBuffering);
    if (!c) return;
    if (!d.isPaused) c.started = true;
    if (c.bar && d.duration) c.bar.style.width = Math.min(100, (d.position / d.duration) * 100) + "%";
    if (c.started && d.isPaused && d.duration && d.position >= d.duration - 500) closeCurrent();
  }
  function startPending() {
    if (!pending || !ctrl) return;
    const p = pending; pending = null;
    try { ctrl.loadUri("spotify:track:" + p.id); ctrl.play(); } catch (e) {}
  }
  function warm(firstId) {
    if (warmStarted || !firstId) return;
    warmStarted = true;
    loadApi().then((api) => {
      const host = document.createElement("div"); host.className = "sp-hidden";
      const holder = document.createElement("div"); host.appendChild(holder);
      document.body.appendChild(host);
      api.createController(holder, { uri: "spotify:track:" + firstId, width: 300, height: 80, theme: 0 }, (c) => {
        ctrl = c;
        c.addListener("ready", () => {
          if (!ctrlReady) { ctrlReady = true; startPending(); }
          else if (current && !current.started) { try { c.play(); } catch (e) {} }
        });
        c.addListener("playback_update", onUpdate);
      });
    }).catch(() => { apiFailed = true; if (current && !current.ctrlUsed) fallback(current); });
  }
  function fallback(c) {
    // Si la API de Spotify no carga, se muestra la barrita normal para que igual se pueda escuchar.
    const host = document.createElement("div");
    host.className = "player-bar"; c.card.appendChild(host);
    host.innerHTML = `<iframe title="Reproductor de Spotify" src="https://open.spotify.com/embed/track/${c.id}?theme=0" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    c.fb = host;
  }
  /* --- Muestra de Spotify con audio directo: suena al instante con un toque (también en teléfonos)
         y a un volumen parejo (cada canción lleva su ganancia medida: t.gain en dB). --- */
  const aud = new Audio(); aud.crossOrigin = "anonymous"; aud.preload = "auto"; aud.setAttribute("playsinline", "");
  let actx = null, gainNode = null;
  function graph() {
    if (actx !== null) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const cx = new AC(), src = cx.createMediaElementSource(aud), g = cx.createGain(), lim = cx.createDynamicsCompressor();
      lim.threshold.value = -1.5; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.08;
      src.connect(g); g.connect(lim); lim.connect(cx.destination);
      actx = cx; gainNode = g;
    } catch (e) { actx = false; }
  }
  aud.addEventListener("playing", () => { if (current && current.audio) current.started = true; dbg("audio sonando"); });
  aud.addEventListener("timeupdate", () => {
    const c = current; if (!c || !c.audio || !aud.duration) return;
    if (c.bar) c.bar.style.width = Math.min(100, (aud.currentTime / aud.duration) * 100) + "%";
  });
  aud.addEventListener("ended", () => { if (current && current.audio) closeCurrent(); });
  function previewFailed(c) {
    if (current !== c || !c.audio) return;
    c.audio = false; try { aud.pause(); } catch (e) {}
    dbg("audio falló → reproductor de Spotify");
    if (apiFailed || COARSE) { fallback(c); return; }
    pending = { id: c.id }; warm(c.id); if (ctrlReady) startPending();
    setTimeout(() => { if (current === c && !c.started && !c.fb) { try { ctrl && ctrl.pause(); } catch (e) {} fallback(c); } }, 4000);
  }
  aud.addEventListener("error", () => { if (current) previewFailed(current); });
  const COARSE = !!(window.matchMedia && matchMedia("(pointer: coarse)").matches);
  function openPlayer(card, t) {
    const btn = card.querySelector(".tplay");
    if (current && current.card === card) { closeCurrent(); return; }
    if (current && current.fb) current.fb.remove();
    closeCurrent();
    const bar = card.querySelector(".pbar span");
    card.classList.add("is-playing");
    btn.innerHTML = PAUSE; btn.setAttribute("aria-label", "Pausar");
    const c = current = { card, btn, bar, id: t.id, started: false, fb: null, audio: false };
    if (t.preview) {
      c.audio = true;
      graph();
      if (actx && actx.state === "suspended") { try { actx.resume(); } catch (e) {} }
      if (gainNode) gainNode.gain.value = Math.pow(10, (Number(t.gain) || 0) / 20);
      aud.src = t.preview;
      dbg("muestra " + t.title + " · ganancia " + (t.gain || 0) + " dB");
      const pr = aud.play(); if (pr && pr.catch) pr.catch(() => previewFailed(c));
      return;
    }
    // Sin muestra: reproductor de Spotify. En teléfonos y tabletas el navegador no deja iniciar el audio de un reproductor oculto:
    // se muestra la barra de Spotify para tocar su play. En computadora, si en 4 s no suena, también.
    if (apiFailed || COARSE) { fallback(c); return; }
    setTimeout(() => { if (current === c && !c.started && !c.fb) { try { ctrl && ctrl.pause(); } catch (e) {} fallback(c); } }, 4000);
    pending = { id: t.id };
    warm(t.id);
    if (ctrlReady) startPending();   // ya está precargado: suena de inmediato
  }

  /* --- Tarjetas --- */
  function fix(url) { return url ? url.replace("00001e02", "0000b273") : ""; }
  function card(t) {
    const c = document.createElement("article");
    c.className = "dtrack";
    const cover = fix(t.cover);
    c.innerHTML = `
      <div class="cover" ${cover ? `style="background-image:url('${esc(cover)}')"` : 'data-state="loading"'}>
        <span class="sp">${SP}</span>
        <button class="tplay" type="button" aria-label="Reproducir ${esc(t.title)}">${PLAY}</button>
        <div class="pbar"><span></span></div>
      </div>
      <div class="dinfo"><h3>${esc(t.title) || "Cargando…"}</h3><p>${esc(t.artists)}</p></div>`;
    c.querySelector(".tplay").addEventListener("click", () => openPlayer(c, t));
    // Si falta título o carátula en el archivo, se completan desde Spotify.
    if (!t.title || !t.cover) {
      fetch("https://open.spotify.com/oembed?url=" + encodeURIComponent("https://open.spotify.com/track/" + t.id))
        .then((r) => r.json()).then((d) => {
          t.title = t.title || d.title; t.cover = t.cover || d.thumbnail_url;
          const cv = c.querySelector(".cover"); cv.style.backgroundImage = `url('${fix(t.cover)}')`;
          c.querySelector("h3").textContent = t.title;
        }).catch(() => {});
    }
    return c;
  }

  /* --- Inicio público --- */
  window.NPDisco = {
    async init(opts) {
      const grid = document.querySelector(opts.grid);
      if (!grid) return;
      let data;
      try { data = await (await fetch(opts.src || "data/tracks.json", { cache: "no-cache" })).json(); }
      catch (e) { grid.innerHTML = '<p class="muted">No se pudo cargar la discografía.</p>'; return; }
      const all = data.tracks || [];
      const search = opts.search && document.querySelector(opts.search);
      const more = opts.more && document.querySelector(opts.more);
      const count = opts.count && document.querySelector(opts.count);
      let shown = 0, list = all;
      const step = opts.step || 20;
      const draw = (reset) => {
        if (reset) { closeCurrent(); grid.innerHTML = ""; shown = 0; }
        const limit = opts.limit || opts.cap || (shown + step);
        list.slice(shown, limit).forEach((t) => grid.appendChild(card(t)));
        shown = Math.min(limit, list.length);
        if (more) more.hidden = (opts.limit || opts.cap) ? true : shown >= list.length;
        if (count) count.textContent = "";
      };
      draw(true);
      const idle = window.requestIdleCallback || ((f) => setTimeout(f, 300));
      idle(() => { const np = all.find((x) => !x.preview); if (np) warm(np.id); });  // el reproductor de Spotify solo se precarga si hay canciones sin muestra
      if (more) more.addEventListener("click", () => draw(false));
      if (search) search.addEventListener("input", () => {
        const q = search.value.trim().toLowerCase();
        list = !q ? all : all.filter((t) => ((t.title || "") + " " + (t.artists || "")).toLowerCase().includes(q));
        draw(true);
      });
    },
  };
})();
