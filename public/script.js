/* ========= DATOS (editar aquí) ========= */

// IDs de Spotify tomados de nachopeace.com. Título y carátula se leen de Spotify (oEmbed).
const TRACK_IDS = [
  "7l7lLySm7SIcPBLO8hHPFS", "0R2V5ian1BRSwOCJGh65yM", "1e1PAv8CdriugPS5h7ZHgg",
  "7r8Ixgi5fuaiaf3U2DVYGQ", "3KoGfJSuhd0ofcxiDI9TbB", "3EYUm2LVkruOgnVnmPCmVb",
  "12oxLmkuoWQP3yZPnh0KRy", "4KNT3MFyD1XtIVuzSfdmuT", "1gr4gidNExdlig7pWH3TOh",
  "2BytSdEMRg8VYv3dsiKMSz", "3I5c80n14GcgYuIMAeZ9Ec", "0yoAG1KCroxbxfYhWVDzMJ",
];

// Artista y trabajo realizado, verificados en la sección News de nachopeace.com.
// keys = título normalizado (sin tildes ni símbolos) tal como lo devuelve Spotify.
const TRACK_INFO = [
  { keys: ["guerrero"], a: "Mexicano 777 ft. Mestre", r: "Mezcla + Master" },
  { keys: ["mochila de amor"], a: "El Mathew ft. Miguelito, Alberio", r: "Master" },
  { keys: ["libre"], a: "Mestre ft. Christian Ponce (El Sica)", r: "Mezcla + Master" },
  { keys: ["destinados"], a: "Merce", r: "Mezcla + Master" },
  { keys: ["el cuento rmx", "el cuento"], a: "Ismael Tejada y otros", r: "Mezcla + Master" },
  { keys: ["no soy perfecto"], a: "Manny Montes ft. Mestre", r: "Mezcla + Master" },
  { keys: ["restaurame"], a: "Don Beza ft. Bengie", r: "Mezcla" },
  { keys: ["mas de lo que pense"], a: "Manny Montes ft. Mariana Cook", r: "Mezcla + Master" },
  { keys: ["rap femenino"], a: "B-ON ft. Lizzy Parra, La Noe, Sarah La Profeta", r: "Master" },
  { keys: ["me enamoro"], a: "Alex Márquez ft. Néstor NHV", r: "Mezcla + Master" },
];

// Artistas de la sección de créditos de nachopeace.com.
const CREDITS = [
  "Santiago", "Alberio", "Mickey Angelo", "Lutherking", "Emma y Mánuel", "Aromci", "Elikemusic", "CsShalom",
  "Yanel", "Melissa Herrera", "Oxiel", "Vencedor", "Oma Arroyo", "Néstor NHV", "The Maestro", "Rafael Chirinos",
  "Gilberth Bermúdez", "Diana Amesti", "Wenzen", "Wilianny MC", "Lpk", "Joeky Santana", "Nick the Prodigy",
  "Practiko", "Jay Changer", "Garvey", "Marcos Cool", "Duvan", "Pintos", "Fanny Plaza", "JD Musik", "Ángel Doze",
  "Donki Rap", "Lyriko", "Shinny Girl", "El Chal", "Daniel Chávez", "José Pr", "Kerix", "Imer Xavier",
];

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

// Testimonios copiados de nachopeace.com (capturas). Roles tal como aparecen en el sitio.
const TESTIMONIALS = [
  { n: "TNT El César", r: "Artista / Productor / Actor / Pionero del Género Urbano",
    q: "Garantizar la máxima calidad en la producción, mezcla y masterización de mis canciones es fundamental y obligatorio. Durante los últimos 15 años, he trabajado con Nacho Peace. Su profesionalismo, rigor técnico y dominio del sonido analógico han sido cruciales para el éxito de mi música. Su experiencia y compromiso con los plazos de entrega lo convierten en un aliado clave en quien confío plenamente para mi negocio." },
  { n: "Sanz", r: "Artista",
    q: "Desde la primera vez que escuché su trabajo, me di cuenta del nivel de profesionalismo con el que producen. Fue entonces cuando decidí trabajar con ellos, y desde ese momento mis canciones empezaron a sonar realmente profesionales: un sonido envolvente, limpio y con una pegada que solo he podido encontrar en OD Records. Nacho Peace ha llevado mi música a otro nivel." },
  { n: "Alejandro Avila", r: "Productor / Ingeniero de audio", badge: "Latin Grammy winner",
    q: "Si quieres un sonido vanguardista, original y con solidez, estamos hablando de Nacho Peace, ingeniero con el que he tenido el placer de trabajar y aprender durante muchos años, y cada experiencia se pone mejor, es un persistente en mejorar, y superar las expectativas." },
  { n: "DJ Blaster", r: "DJ / Productor", badge: "Multi nominee Grammy & Billboard Music Awards",
    q: "He trabajado con Nacho Peace durante dos décadas, logrando importantes éxitos en colaboración con artistas como Alex Zurdo, Redimi2, Manny Montes, René González, Jossie Esteban, entre otros. Gracias al apoyo y la colaboración de Nacho en diversas áreas de mi trabajo, como mezcla, masterización y producción, hemos alcanzado resultados de talla mundial. Si estás buscando que tu música suene 100% profesional, llegaste al lugar correcto. No te arrepentirás." },
  { n: "Lexington", r: "Artista / Productor",
    q: "Llevo años trabajando con Nacho Peace y puedo decir con total certeza que ha sido una pieza clave en el sonido de mis proyectos, logrando un nivel de calidad que realmente marca la diferencia. Su compromiso es absoluto, su pasión se siente en cada detalle y su excelencia profesional eleva cada producción. Un verdadero profesional. Totalmente recomendado." },
  { n: "Mestre", r: "Artista",
    q: "Durante mi trayectoria en la música he aprendido la importancia de la mezcla en las canciones. Buscando ese sonido y esa calidad, me encontré con Nacho Peace, quien desde un principio fue todo un profesional y súper responsable con todos mis proyectos. Ya con varios años de trabajar juntos, hemos creado una hermandad que va más allá de la música. Agradecido siempre con él y recomendado 100 %." },
  { n: "Daniel Chavez", r: "Artista",
    q: "Siempre he buscado un productor en la cual yo pueda trabajar fácilmente y que me entienda. Nacho Peace con una creatividad extraordinaria. Sobre todo puntual, profesional, honesto, y un sonido de alta calidad. OD RECORDS always!" },
  { n: "Adryel Rey", r: "Artista / Productor",
    q: "Trabajar con Nacho Peace en el álbum Sistema fue una experiencia brutal. Cada mezcla y master reflejan su dedicación y profesionalismo. Estoy muy agradecido por el trato, el cuidado en cada canción y el excelente resultado final. Totalmente recomendado." },
  { n: "Ismael Tejada", r: "Artista",
    q: "Llevo varios años trabajando con Nacho Peace y, además de su increíble calidad y profesionalismo en mis mezclas y mastering, destaco su trato humano, paciencia y responsabilidad. No descansa hasta que el cliente queda 100% satisfecho, siempre con actitud positiva y dispuesto a hacer los ajustes necesarios. Personalmente valoro y admiro su dedicación al detalle. Lo recomiendo totalmente." },
  { n: "Materia Prima", r: "DJ / Artista / Productor",
    q: "Nacho consiguió que mis track sonaran incluso mejor que las referencias que habíamos estado utilizando como guía. La química entre mis producciones y su máster nos ha convertido en un tándem inseparable. El resultado de FREEDOM RITUAL ha recibido un feedback más que positivo, confirmando la calidad y el cuidado que aporta a cada proyecto. Trabajar con él es garantía de llevar la música a otro nivel." },
];

/* ========= UTILIDADES ========= */
const $ = (s, c = document) => c.querySelector(s);
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
const fmt = (t) => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const initials = (n) => n.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
const SPOTIFY_ICON = '<svg viewBox="0 0 24 24" width="14" height="14" fill="#1ed760" aria-hidden="true"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm5.5 17.3a.75.75 0 0 1-1 .25c-2.8-1.7-6.3-2.1-10.4-1.1a.75.75 0 1 1-.35-1.45c4.5-1 8.4-.6 11.5 1.3.35.2.5.7.25 1zm1.5-3.3a.94.94 0 0 1-1.3.3c-3.2-2-8.1-2.5-11.9-1.4a.94.94 0 1 1-.55-1.8c4.3-1.3 9.7-.7 13.4 1.6.45.3.55.9.35 1.3zm.13-3.4C15.3 8.3 9 8.1 5.4 9.2a1.12 1.12 0 1 1-.65-2.15c4.2-1.3 11.1-1 15.5 1.6a1.12 1.12 0 0 1-1.1 1.95z"/></svg>';
const PLAY_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';

document.addEventListener("DOMContentLoaded", () => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("#year").textContent = new Date().getFullYear();

  /* ===== Menú móvil ===== */
  const toggle = $(".nav-toggle"), nav = $("#main-nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false");
  }));

  /* ===== Enlace activo al hacer scroll ===== */
  const links = [...nav.querySelectorAll("a[href^='#']")].filter((a) => !a.classList.contains("nav-cta"));
  const secs = links.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach((s) => so.observe(s));
  }

  /* ===== Contadores ===== */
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

  /* ===== Ondas decorativas ===== */
  document.querySelectorAll(".wave").forEach((w) => {
    let html = "";
    for (let i = 0; i < 96; i++) {
      const h = 12 + Math.abs(Math.sin(i * 0.37) * 38 + Math.sin(i * 1.13) * 22 + Math.sin(i * 0.11) * 18);
      html += `<i style="height:${Math.min(h, 100).toFixed(0)}%"></i>`;
    }
    w.innerHTML = html;
  });

  /* ===== Franja de artistas ===== */
  const mq = $("#marquee");
  if (mq) {
    const items = CREDITS.map((n) => `<span>${esc(n)}</span>`).join("");
    mq.innerHTML = items + items;
  }

  /* ===== Testimonios: carrusel que pasa solo ===== */
  const stage = $("#tstage"), dots = $("#tdots");
  let cur = 0, timer = null, paused = false;
  stage.innerHTML = TESTIMONIALS.map((t, i) => `
    <figure class="tslide${i === 0 ? " on" : ""}" aria-hidden="${i === 0 ? "false" : "true"}">
      <div class="qmark" aria-hidden="true">“</div>
      <div class="stars" aria-label="5 estrellas">★★★★★</div>
      <blockquote>${esc(t.q)}</blockquote>
      <figcaption>
        <span class="avatar" aria-hidden="true">${esc(initials(t.n))}</span>
        <span class="who"><strong>${esc(t.n)}</strong><small>${esc(t.r)}</small>${t.badge ? `<em class="badge">${esc(t.badge)}</em>` : ""}</span>
      </figcaption>
    </figure>`).join("");
  dots.innerHTML = TESTIMONIALS.map((t, i) => `<button type="button" role="tab" aria-label="Testimonio de ${esc(t.n)}" aria-selected="${i === 0}" class="${i === 0 ? "on" : ""}"></button>`).join("");
  const slides = [...stage.children], dotEls = [...dots.children];
  function show(i) {
    cur = (i + slides.length) % slides.length;
    slides.forEach((s, k) => { s.classList.toggle("on", k === cur); s.setAttribute("aria-hidden", String(k !== cur)); });
    dotEls.forEach((d, k) => { d.classList.toggle("on", k === cur); d.setAttribute("aria-selected", String(k === cur)); });
  }
  const play = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => { if (!paused && !document.hidden) show(cur + 1); }, 8000); };
  $("#tprev").addEventListener("click", () => { show(cur - 1); play(); });
  $("#tnext").addEventListener("click", () => { show(cur + 1); play(); });
  dotEls.forEach((d, k) => d.addEventListener("click", () => { show(k); play(); }));
  const ts = $("#tslider");
  ts.addEventListener("mouseenter", () => (paused = true));
  ts.addEventListener("mouseleave", () => (paused = false));
  ts.addEventListener("focusin", () => (paused = true));
  ts.addEventListener("focusout", () => (paused = false));
  let x0 = null;
  ts.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  ts.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) { show(cur + (dx < 0 ? 1 : -1)); play(); }
  });
  play();

  /* ===== Antes / Después ===== */
  const tabs = $("#genre-tabs"), list = $("#ab-list");
  let audios = [];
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
    const act = () => A[v], playBtn = $(".play", el), bar = $("input", el), cu = $(".cur", el), du = $(".dur", el);
    const sync = () => { const a = act(); if (a.duration) { bar.value = (a.currentTime / a.duration) * 1000; cu.textContent = fmt(a.currentTime); du.textContent = fmt(a.duration); } };
    A.antes.addEventListener("timeupdate", sync); A.despues.addEventListener("timeupdate", sync);
    playBtn.addEventListener("click", () => {
      const a = act();
      if (a.paused) { audios.forEach((x) => x !== a && x.pause()); document.querySelectorAll(".ab-row .play").forEach((b) => b.classList.remove("is-on")); a.play().then(() => playBtn.classList.add("is-on")).catch(() => el.classList.add("no-audio")); }
      else { a.pause(); playBtn.classList.remove("is-on"); }
    });
    [A.antes, A.despues].forEach((a) => a.addEventListener("ended", () => playBtn.classList.remove("is-on")));
    el.querySelectorAll(".switch button").forEach((b) => b.addEventListener("click", () => {
      const was = act(), t = was.currentTime, playing = !was.paused;
      v = b.dataset.v; el.querySelectorAll(".switch button").forEach((x) => x.classList.toggle("on", x === b));
      was.pause(); const n = act(); n.currentTime = t; if (playing) n.play().catch(() => {});
    }));
    bar.addEventListener("input", () => { const a = act(); if (a.duration) a.currentTime = (bar.value / 1000) * a.duration; });
    return el;
  }
  function renderGenre(g) {
    stopAll(); audios = []; list.innerHTML = "";
    list.append(row("mezcla", "Comparación de mezcla", g), row("master", "Comparación de masterización", g));
    tabs.querySelectorAll("button").forEach((b) => { const on = b.dataset.id === g.id; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    list.querySelectorAll("[data-service]").forEach(bindService);
  }
  GENRES.forEach((g) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.id = g.id; b.textContent = g.name; b.setAttribute("role", "tab");
    b.addEventListener("click", () => renderGenre(g));
    tabs.appendChild(b);
  });

  /* ===== Discografía: destacada + carrusel ===== */
  const disco = $("#disco"), feature = $("#feature");
  function buildTrack(id, big) {
    const c = document.createElement("article");
    c.className = "track" + (big ? " feat" : "");
    c.innerHTML = `
      <div class="cover" data-state="loading">
        <span class="sp">${SPOTIFY_ICON}</span>
        <button class="tplay" type="button" aria-label="Reproducir">${PLAY_ICON}</button>
      </div>
      <div class="tinfo">
        ${big ? '<p class="eyebrow">Canción destacada</p>' : ""}
        <h3>Cargando…</h3><p class="tartist"></p><span class="role" hidden></span>
        ${big ? `<div class="fbtns"><button class="btn btn-primary" type="button" data-act="play">${PLAY_ICON} Escuchar</button><a class="btn btn-outline" href="https://open.spotify.com/track/${id}" target="_blank" rel="noopener">Abrir en Spotify</a></div>` : ""}
      </div>`;
    const openEmbed = () => {
      document.querySelectorAll(".track .embed").forEach((e) => e.remove());
      const f = document.createElement("iframe");
      f.className = "embed"; f.title = "Reproductor de Spotify";
      f.src = `https://open.spotify.com/embed/track/${id}?theme=0`;
      f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      $(".cover", c).appendChild(f);
    };
    $(".tplay", c).addEventListener("click", openEmbed);
    const pb = $("[data-act='play']", c); if (pb) pb.addEventListener("click", openEmbed);
    fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent("https://open.spotify.com/track/" + id)}`)
      .then((r) => r.json()).then((d) => {
        const cover = $(".cover", c);
        cover.style.backgroundImage = `url("${d.thumbnail_url}")`; cover.dataset.state = "ok";
        $("h3", c).textContent = d.title;
        const key = norm(d.title);
        const info = TRACK_INFO.find((t) => t.keys.some((k) => key === k || key.startsWith(k + " ")));
        if (info) {
          $(".tartist", c).textContent = info.a;
          const role = $(".role", c); role.textContent = info.r; role.hidden = false;
        }
      }).catch(() => {
        $(".cover", c).dataset.state = "fail";
        $("h3", c).textContent = "Escuchar en Spotify";
        $(".tartist", c).innerHTML = `<a href="https://open.spotify.com/track/${id}" target="_blank" rel="noopener">Abrir canción</a>`;
      });
    return c;
  }
  feature.appendChild(buildTrack(TRACK_IDS[0], true));
  TRACK_IDS.slice(1).forEach((id) => disco.appendChild(buildTrack(id, false)));
  const step = () => Math.max(220, disco.clientWidth * 0.8);
  $(".rail-prev").addEventListener("click", () => disco.scrollBy({ left: -step(), behavior: reduce ? "auto" : "smooth" }));
  $(".rail-next").addEventListener("click", () => disco.scrollBy({ left: step(), behavior: reduce ? "auto" : "smooth" }));

  /* ===== Servicios → formulario ===== */
  function bindService(a) { a.addEventListener("click", () => { $("#f-servicio").value = a.dataset.service; }); }
  document.querySelectorAll("[data-service]").forEach(bindService);
  renderGenre(GENRES[0]);

  /* ===== Formulario → correo ===== */
  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const body = `Nombre: ${f.get("nombre")}\nCorreo: ${f.get("correo")}\nServicio: ${f.get("servicio")}\n\n${f.get("mensaje")}`;
    location.href = `mailto:odrecords.ve@gmail.com?subject=${encodeURIComponent("Consulta: " + f.get("servicio"))}&body=${encodeURIComponent(body)}`;
  });

  /* ===== Aparición suave al bajar ===== */
  if (!reduce && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(".section-heading, .svc, .step, .news-card, .tslider, .feature, .rail-wrap, .bio, .contact, .strip");
    const ro = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }), { threshold: 0.12 });
    targets.forEach((t) => { t.classList.add("reveal"); ro.observe(t); });
  }
});
