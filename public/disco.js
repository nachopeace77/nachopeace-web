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
      setTimeout(() => reject(new Error("timeout")), 5000);
    });
    return apiPromise;
  }
  let current = null;
  const PAUSE = '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
  function closeCurrent() {
    if (!current) return;
    const { card, slot, btn } = current;
    slot.remove();
    card.classList.remove("is-playing");
    btn.innerHTML = PLAY; btn.setAttribute("aria-label", "Reproducir");
    current = null;
  }
  // Suena en la misma tarjeta: solo aparece una barrita pequeña de Spotify debajo de la carátula.
  function openPlayer(card, t) {
    const btn = card.querySelector(".tplay");
    if (current && current.card === card) { closeCurrent(); return; }
    closeCurrent();
    const slot = document.createElement("div");
    slot.className = "player-bar";
    card.appendChild(slot);
    card.classList.add("is-playing");
    btn.innerHTML = PAUSE; btn.setAttribute("aria-label", "Detener");
    current = { card, slot, btn };
    const fallback = () => {
      slot.innerHTML = `<iframe title="Reproductor de Spotify" src="https://open.spotify.com/embed/track/${t.id}?theme=0" width="100%" height="80" frameborder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    };
    loadApi().then((api) => {
      const holder = document.createElement("div"); slot.appendChild(holder);
      api.createController(holder, { uri: "spotify:track:" + t.id, width: "100%", height: 80, theme: 0 }, (ctrl) => {
        ctrl.addListener("ready", () => ctrl.play());
      });
    }).catch(fallback);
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
        const limit = opts.limit || (shown + step);
        list.slice(shown, limit).forEach((t) => grid.appendChild(card(t)));
        shown = Math.min(limit, list.length);
        if (more) more.hidden = opts.limit ? true : shown >= list.length;
        if (count) count.textContent = list.length + " canciones";
      };
      draw(true);
      if (more) more.addEventListener("click", () => draw(false));
      if (search) search.addEventListener("input", () => {
        const q = search.value.trim().toLowerCase();
        list = !q ? all : all.filter((t) => ((t.title || "") + " " + (t.artists || "")).toLowerCase().includes(q));
        draw(true);
      });
    },
  };
})();
