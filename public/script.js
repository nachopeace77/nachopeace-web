/* ========= DATOS (editar aquí) ========= */

// IDs de Spotify tomados de nachopeace.com. Título y carátula se leen de Spotify (oEmbed).
const TRACK_IDS = [
  "7l7lLySm7SIcPBLO8hHPFS", "0R2V5ian1BRSwOCJGh65yM", "1e1PAv8CdriugPS5h7ZHgg",
  "7r8Ixgi5fuaiaf3U2DVYGQ", "3KoGfJSuhd0ofcxiDI9TbB", "3EYUm2LVkruOgnVnmPCmVb",
  "12oxLmkuoWQP3yZPnh0KRy", "4KNT3MFyD1XtIVuzSfdmuT", "1gr4gidNExdlig7pWH3TOh",
  "2BytSdEMRg8VYv3dsiKMSz", "3I5c80n14GcgYuIMAeZ9Ec", "0yoAG1KCroxbxfYhWVDzMJ",
];
const VISIBLE_TRACKS = 10;

// Artistas verificados en la sección News de nachopeace.com (clave = título normalizado).
const ARTISTS = {
  "guerrero": "Mexicano 777 ft. Mestre",
  "mochila de amor": "El Mathew ft. Miguelito, Alberio",
  "libre": "Mestre ft. Christian Ponce (El Sica)",
  "destinados": "Merce",
  "el cuento rmx": "Ismael Tejada y otros",
  "no soy perfecto": "Manny Montes ft. Mestre",
  "restaurame": "Don Beza ft. Bengie",
  "mas de lo que pense": "Manny Montes ft. Mariana Cook",
  "rap femenino": "B-ON ft. Lizzy Parra, La Noe, Sarah La Profeta",
  "me enamoro": "Alex Márquez ft. Néstor NHV",
};

// Antes / Después: coloca los audios en /audio con estos nombres (mp3).
const GENRES = [
  { id: "reggaeton", name: "Reggaetón / Urbano", demo: "Demo Reggaetón Urbano" },
  { id: "trap", name: "Trap / Hip-Hop", demo: "Demo Trap Hip-Hop" },
  { id: "afrohouse", name: "Afrohouse", demo: "Demo Afrohouse" },
  { id: "merengue", name: "Merengue Urbano", demo: "Demo Merengue Urbano" },
  { id: "bachata", name: "Bachata Urbana", demo: "Demo Bachata Urbana" },
  { id: "pop", name: "Pop Latino Urbano", demo: "Demo Pop Latino Urbano" },
];
// Archivos esperados: audio/<id>-mezcla-antes.mp3, -mezcla-despues.mp3, -master-antes.mp3, -master-despues.mp3

// Testimonios: solo frases copiadas tal cual de nachopeace.com.
const TESTIMONIALS = [
  { q: "Desde la primera vez que escuché su trabajo, me di cuenta del nivel de profesionalismo con el que producen.", n: "Sanz", r: "Artista" },
  { q: "Llevo años trabajando con Nacho Peace y puedo decir con total certeza que ha sido una pieza clave.", n: "Lexington", r: "Artista / Productor" },
  { q: "Durante mi trayectoria en la música he aprendido la importancia de la mezcla en las canciones.", n: "Mestre", r: "Artista" },
  { q: "Siempre he buscado un productor en la cual yo pueda trabajar fácilmente y que me entienda.", n: "Daniel Chavez", r: "Artista" },
  { q: "Trabajar con Nacho Peace en el álbum Sistema fue una experiencia brutal.", n: "Adryel Rey", r: "Artista / Productor" },
  { q: "Nacho consiguió que mis track sonaran incluso mejor que las referencias.", n: "MATERIA PRIMA", r: "DJ / Artista / Productor" },
];

/* ========= UTILIDADES ========= */
const $ = (s, c = document) => c.querySelector(s);
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const fmt = (t) => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const SPOTIFY_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="#1ed760" aria-hidden="true"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3a.75.75 0 0 1-1 .25c-2.8-1.7-6.3-2.1-10.4-1.1a.75.75 0 1 1-.35-1.45c4.5-1 8.4-.6 11.5 1.3.35.2.5.7.25 1zm1.5-3.3a.94.94 0 0 1-1.3.3c-3.2-2-8.1-2.5-11.9-1.4a.94.94 0 1 1-.55-1.8c4.3-1.3 9.7-.7 13.4 1.6.45.3.55.9.35 1.3zm.13-3.4C15.3 8.3 9 8.1 5.4 9.2a1.12 1.12 0 1 1-.65-2.15c4.2-1.3 11.1-1 15.5 1.6a1.12 1.12 0 0 1-1.1 1.95z"/></svg>';

document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();

  /* Menú móvil */
  const toggle = $(".nav-toggle"), nav = $("#main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false");
  }));

  /* Enlace activo al hacer scroll */
  const links = [...nav.querySelectorAll("a[href^='#']")].filter((a) => !a.classList.contains("nav-cta"));
  const secs = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach((s) => so.observe(s));
  }

  /* Contadores */
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const run = (el) => {
    const t = +el.dataset.count, p = el.dataset.prefix || "", s = el.dataset.suffix || "";
    if (reduce) { el.textContent = p + t + s; return; }
    const t0 = performance.now();
    const step = (now) => {
      const k = Math.min((now - t0) / 1200, 1);
      el.textContent = p + Math.round(t * (1 - Math.pow(1 - k, 3))) + s;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.5 });
    counters.forEach((c) => io.observe(c));
  } else counters.forEach(run);

  /* Testimonios */
  $("#testimonials").innerHTML = TESTIMONIALS.map((t) => `
    <figure class="quote">
      <div class="stars" aria-label="5 estrellas">★★★★★</div>
      <blockquote>«${t.q}»</blockquote>
      <figcaption><strong>${t.n}</strong><span>${t.r}</span></figcaption>
    </figure>`).join("");

  /* ===== Antes / Después ===== */
  const tabs = $("#genre-tabs"), list = $("#ab-list");
  let current = GENRES[0], audios = [];
  const stopAll = () => audios.forEach((a) => a.pause());

  function row(kind, label, g) {
    const el = document.createElement("div");
    el.className = "ab-row";
    el.innerHTML = `
      <button class="play" type="button" aria-label="Reproducir"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
      <div class="ab-title"><small>${label}</small><strong>${g.demo} · ${kind === "mezcla" ? "Mezcla" : "Master"}</strong></div>
      <div class="switch" role="group" aria-label="Antes o después">
        <button type="button" data-v="antes">${kind === "mezcla" ? "Antes de mezclar" : "Antes (Mezcla)"}</button>
        <button type="button" data-v="despues" class="on">${kind === "mezcla" ? "Después de mezclar" : "Después (Master)"}</button>
      </div>
      <div class="timeline"><span class="cur">00:00</span><input type="range" min="0" max="1000" value="0" aria-label="Progreso" /><span class="dur">00:30</span></div>
      <a class="btn btn-ghost small" href="#contacto" data-service="${kind === "mezcla" ? "Mezcla" : "Mastering Estándar"}">Quiero este sonido</a>`;
    const mk = (v) => { const a = new Audio(`audio/${g.id}-${kind}-${v}.mp3`); a.preload = "none"; return a; };
    const A = { antes: mk("antes"), despues: mk("despues") };
    audios.push(A.antes, A.despues);
    let v = "despues";
    const act = () => A[v], play = $(".play", el), bar = $("input", el), cur = $(".cur", el), dur = $(".dur", el);
    const sync = () => { const a = act(); if (a.duration) { bar.value = (a.currentTime / a.duration) * 1000; cur.textContent = fmt(a.currentTime); dur.textContent = fmt(a.duration); } };
    A.antes.addEventListener("timeupdate", sync); A.despues.addEventListener("timeupdate", sync);
    play.addEventListener("click", () => {
      const a = act();
      if (a.paused) { audios.forEach((x) => x !== a && x.pause()); document.querySelectorAll(".ab-row .play").forEach((b) => b.classList.remove("is-on")); a.play().then(() => play.classList.add("is-on")).catch(() => el.classList.add("no-audio")); }
      else { a.pause(); play.classList.remove("is-on"); }
    });
    [A.antes, A.despues].forEach((a) => a.addEventListener("ended", () => play.classList.remove("is-on")));
    el.querySelectorAll(".switch button").forEach((b) => b.addEventListener("click", () => {
      const was = act(), t = was.currentTime, playing = !was.paused;
      v = b.dataset.v; el.querySelectorAll(".switch button").forEach((x) => x.classList.toggle("on", x === b));
      was.pause(); const n = act(); n.currentTime = t; if (playing) n.play().catch(() => {});
    }));
    bar.addEventListener("input", () => { const a = act(); if (a.duration) a.currentTime = (bar.value / 1000) * a.duration; });
    return el;
  }
  function renderGenre(g) {
    stopAll(); audios = []; current = g; list.innerHTML = "";
    list.append(row("mezcla", "Comparación de mezcla", g), row("master", "Comparación de masterización", g));
    tabs.querySelectorAll("button").forEach((b) => { const on = b.dataset.id === g.id; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
  }
  GENRES.forEach((g) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.id = g.id; b.textContent = g.name; b.setAttribute("role", "tab");
    b.addEventListener("click", () => renderGenre(g));
    tabs.appendChild(b);
  });
  renderGenre(GENRES[0]);

  /* ===== Discografía ===== */
  const disco = $("#disco"), more = $("#disco-more");
  const cards = TRACK_IDS.map((id, i) => {
    const c = document.createElement("article");
    c.className = "track"; c.dataset.id = id;
    if (i >= VISIBLE_TRACKS) c.hidden = true;
    c.innerHTML = `
      <div class="cover" data-state="loading">
        <span class="sp">${SPOTIFY_ICON}</span>
        <button class="tplay" type="button" aria-label="Reproducir"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
      </div>
      <h3>Cargando…</h3><p></p>`;
    disco.appendChild(c);
    $(".tplay", c).addEventListener("click", () => {
      document.querySelectorAll(".track .embed").forEach((e) => e.remove());
      const cover = $(".cover", c);
      cover.querySelectorAll(".embed").forEach((e) => e.remove());
      const f = document.createElement("iframe");
      f.className = "embed"; f.title = "Reproductor de Spotify";
      f.src = `https://open.spotify.com/embed/track/${id}?theme=0`;
      f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      cover.appendChild(f);
    });
    fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent("https://open.spotify.com/track/" + id)}`)
      .then((r) => r.json()).then((d) => {
        const cover = $(".cover", c);
        cover.style.backgroundImage = `url(${d.thumbnail_url})`; cover.dataset.state = "ok";
        $("h3", c).textContent = d.title;
        const key = norm(d.title);
        const hit = Object.keys(ARTISTS).find((k) => key === k || key.startsWith(k + " "));
        $("p", c).textContent = hit ? ARTISTS[hit] : "";
      }).catch(() => {
        $(".cover", c).dataset.state = "fail";
        $("h3", c).textContent = "Escuchar en Spotify";
        $("p", c).innerHTML = `<a href="https://open.spotify.com/track/${id}" target="_blank" rel="noopener">Abrir canción</a>`;
      });
    return c;
  });
  let expanded = false;
  more.addEventListener("click", () => {
    if (!expanded) { cards.forEach((c) => (c.hidden = false)); expanded = true; more.innerHTML = 'Ver playlist completa <span aria-hidden="true">→</span>'; }
    else window.open("https://open.spotify.com/playlist/1dBrJtTiDKm5ZXLec3M6um", "_blank", "noopener");
  });

  /* ===== Formulario → correo ===== */
  document.querySelectorAll("[data-service]").forEach((a) => a.addEventListener("click", () => { $("#f-servicio").value = a.dataset.service; }));
  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `Nombre: ${f.get("nombre")}\nCorreo: ${f.get("correo")}\nServicio: ${f.get("servicio")}\n\n${f.get("mensaje")}`;
    location.href = `mailto:odrecords.ve@gmail.com?subject=${encodeURIComponent("Consulta: " + f.get("servicio"))}&body=${encodeURIComponent(body)}`;
  });
});
