/* ========= DATOS (editar aquí) ========= */

// Artistas de la sección de créditos de nachopeace.com.
const CREDITS = [
    "Jolodiel", "Chiqui", "JTX", "3R", "Emma y Mánuel", "Lutherking",
    "Alberio", "Santiago", "Manny Montes", "Christian Ponce", "Ariel Kelly", "Sr. Perez (Aposento Alto)",
    "El Leo Pa", "Alex Márquez", "Nk Profeta", "TNT El César", "DJ Blaster", "Dj Pablo",
    "Gastam", "Getto", "Hell Rell", "Wolandia", "Temperamento", "Mestre",
    "Michael Pratts", "Gabriel Rodríguez EMC", "Sarah la Profeta", "Lizzy Parra", "B-On", "La Noe (Aposento Alto)",
    "Maso el Presidente", "Yanuri", "Memo El afueguember", "Michael Rodriguez", "Yariel", "Baby Nory",
    "Jay Kalyl", "Miguelito", "Bengíe", "Goyo", "Onell Díaz", "Taylor Emisario",
    "Don Beza", "Valette", "Big trueno", "Mister Chris", "Ismael Tejada", "Niko Eme",
    "Borrero", "Jaydan", "Mr. Yeizon", "Pauneto", "Lara Street Prophet", "Jennifer hurtado",
    "Talina", "Rebekah Grace", "Guerrero de Cristo", "J-Con", "Mariana Cook", "Gabby Blanco",
    "Mexicano 777", "MD Otero", "Merce", "DJ Materia Prima", "Lyam", "Infuzion",
    "Richy el bendecido", "MJ", "Lexington", "Sanz", "Yorvit Mc", "Alcia",
    "Dualldo", "Darwin Cruz", "Dímelo Tony", "Mariam Jiménez", "Joannie", "Eva nova 316",
    "Gaviria", "Azrael SK", "Vel García", "David elévate", "Yulai", "Adryel",
    "Danny D Leon", "Bigg Daddie", "Dreko el Prodigio", "Danelis", "Fathima", "Mr. Warrior",
    "Abner RVR", "El sabio", "Neshi AV", "El Mathew", "El Prezz", "Nash",
    "Dixon Carreras", "Mickey Angelo", "Mesiánico", "Davinchi", "Vianca the Grace", "Ferrer el tanque",
    "El Capellán", "J Meléndez", "Rubian", "Angelouz", "Victory", "Yorsy Frederik",
    "Sergio el Realista", "Fito Herrera", "Mr. R", "Amézquita", "Mr. Fredd", "Stydel",
    "J Melly", "Araik", "Hiram Díaz", "EFKTO", "Daffy el audio", "John Jey",
    "Rupert el dinámico", "Miguel Adrián", "Jun LP", "Jefry", "Indriago", "Emisario el apóstol",
    "Ak66", "Explícito boom", "Darknuc", "Kruzzy Co", "Over Driver", "Peter Black",
    "Portadores de Gloria", "Big Willie", "Los agentes", "Frando D", "Papo V", "Josué la Promesa",
    "Imer Xavier", "Kerix", "José Pr", "Daniel Chávez", "El Chal", "Shinny girl",
    "Lyriko", "Donki Rap", "Ángel Doze", "Jd musik", "Fanny Plaza", "Pintos",
    "Duvan", "Marcos cool", "Garvey", "Jay changer", "Practiko", "Nick the prodigy",
    "Joeky Santana", "Lpk", "Wilianny MC", "Wenzen", "Diana amesti", "Gilberth Bermúdez",
    "Rafael Chirinos", "The Maestro", "Néstor NHV", "Oma Arroyo", "Vencedor", "Oxiel",
    "Melissa herrera", "Yanel", "CsShalom", "Elikemusic", "Aromci", "Eko L Especialista",
    "Kevin Sterlink", "Roselyn Fuentes", "Sonyk On The Track", "Obedoyoque"
  ];

// Antes / Después: coloca los audios en /audio con estos nombres (mp3).
const GENRES = [
  { id: "reggaeton", name: "Reggaetón / Urbano", demo: "Demo Reggaetón Urbano" },
  { id: "hiphop", name: "Hip Hop", demo: "Demo Hip Hop" },
  { id: "trap", name: "Trap", demo: "Demo Trap" },
  { id: "merengue", name: "Merengue Urbano", demo: "Demo Merengue Urbano" },
  { id: "pop", name: "Pop Latino Urbano", demo: "Demo Pop Latino Urbano" },
  { id: "afrohouse", name: "Afrohouse", demo: "Demo Afrohouse" },
  { id: "live", name: "Sesión en Vivo", demo: "Demo Sesión en Vivo" },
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
const PHOTOS = {
  "TNT El César": "tnt-el-cesar", "Alejandro Avila": "alejandro-avila", "DJ Blaster": "dj-blaster", "Lexington": "lexington",
  "Mestre": "mestre", "Daniel Chavez": "daniel-chavez", "Adryel Rey": "adryel-rey", "Ismael Tejada": "ismael-tejada",
  "Materia Prima": "materia-prima", "Sanz": "sanz", "Mister Chris": "mister-chris",
};
const photo = (n) => (PHOTOS[n] ? `<img src="img/artistas/${PHOTOS[n]}.jpg" alt="${n}" loading="lazy" width="64" height="64">` : "");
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
  // Si se va a mostrar la intro con el logo, las cifras esperan a que termine para que se vean subir
  let introPending = false;
  introPending = !reduce && !!document.querySelector(".np-intro:not(.out)");
  const startCounters = () => { if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.5 });
    counters.forEach((c) => io.observe(c));
  } else counters.forEach(run); };
  if (introPending) { let done = false; const go = () => { if (done) return; done = true; window.removeEventListener("np-intro-done", go); startCounters(); }; window.addEventListener("np-intro-done", go); setTimeout(go, 3000); }
  else startCounters();

  /* ===== Ondas decorativas ===== */
  document.querySelectorAll(".wave").forEach((w) => {
    let html = "";
    for (let i = 0; i < 96; i++) {
      const h = 12 + Math.abs(Math.sin(i * 0.37) * 38 + Math.sin(i * 1.13) * 22 + Math.sin(i * 0.11) * 18);
      html += `<i style="height:${Math.min(h, 100).toFixed(0)}%;animation-delay:${((i * 0.137) % 1.6).toFixed(2)}s;animation-duration:${(1.1 + ((i * 37) % 9) / 10).toFixed(1)}s"></i>`;
    }
    w.innerHTML = html;
  });

  /* ===== Franja de artistas ===== */
  const mq = $("#marquee");
  if (mq) {
    const items = CREDITS.map((n) => `<span>${esc(n)}</span>`).join("");
    mq.innerHTML = items + items;
    mq.style.animationDuration = Math.round(CREDITS.length * 1.8) + "s";
    // La franja empieza a moverse (desde los más conocidos) cuando el visitante ya está llegando a ella.
    const box = mq.parentElement;
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { box.classList.add("run"); io.disconnect(); } }, { rootMargin: "0px 0px -18% 0px", threshold: 0.2 });
      io.observe(box);
    } else box.classList.add("run");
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
        <span class="avatar${PHOTOS[t.n] ? " has-img" : ""}" ${PHOTOS[t.n] ? "" : 'aria-hidden="true"'}>${PHOTOS[t.n] ? photo(t.n) : esc(initials(t.n))}</span>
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

  /* Un solo reproductor por género: Sin mezclar · Mezclado · Masterizado (cada archivo con su volumen original). */
  const STAGES = [
    { k: "antes", label: "Sin mezclar", file: "mezcla-antes" },
    { k: "mezcla", label: "Mezclado", file: "mezcla-despues" },
    { k: "master", label: "Masterizado", file: "master-despues" },
  ];
  function player(g) {
    const el = document.createElement("div");
    el.className = "ab-row ab-one";
    el.innerHTML = `
      <button class="play" type="button" aria-label="Reproducir"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button>
      <div class="ab-title"><small>Escucha el proceso completo</small><strong>${g.demo}</strong></div>
      <div class="switch switch3" role="group" aria-label="Versión">
        ${STAGES.map((x) => `<button type="button" data-v="${x.k}"${x.k === "antes" ? ' class="on"' : ""}>${x.label}</button>`).join("")}
      </div>
      <div class="timeline"><span class="cur">00:00</span><input type="range" min="0" max="1000" value="0" aria-label="Progreso" /><span class="dur">00:30</span></div>
      <a class="btn btn-ghost small" href="#contacto" data-service="Mezcla">Quiero este sonido</a>`;
    const A = {};
    STAGES.forEach((x) => { const a = new Audio(`audio/${g.id}-${x.file}.mp3?v=64`); a.preload = "metadata"; A[x.k] = a; audios.push(a); });
    let v = "antes", warmed = false;
    const act = () => A[v], playBtn = $(".play", el), bar = $("input", el), cu = $(".cur", el), du = $(".dur", el);
    const warm = () => { if (warmed) return; warmed = true; Object.values(A).forEach((a) => { a.preload = "auto"; try { a.load(); } catch (e) {} }); };
    const sync = () => { const a = act(); if (a.duration) { bar.value = (a.currentTime / a.duration) * 1000; cu.textContent = fmt(a.currentTime); du.textContent = fmt(a.duration); } };
    Object.values(A).forEach((a) => { a.addEventListener("timeupdate", sync); a.addEventListener("loadedmetadata", sync); a.addEventListener("ended", () => { playBtn.classList.remove("is-on"); a.currentTime = 0; }); });
    playBtn.addEventListener("click", () => {
      const a = act();
      if (a.paused) {
        warm();
        audios.forEach((x) => x !== a && x.pause()); document.querySelectorAll(".ab-row .play").forEach((b) => b.classList.remove("is-on"));
        a.play().then(() => playBtn.classList.add("is-on")).catch(() => el.classList.add("no-audio"));
      } else { a.pause(); playBtn.classList.remove("is-on"); }
    });
    el.querySelectorAll(".switch button").forEach((b) => b.addEventListener("click", () => {
      const was = act(), t = was.currentTime, playing = !was.paused;
      v = b.dataset.v; el.querySelectorAll(".switch button").forEach((x) => x.classList.toggle("on", x === b));
      warm(); was.pause(); const n = act();
      const go = () => { try { n.currentTime = t; } catch (e) {} if (playing) n.play().catch(() => {}); sync(); };
      if (n.readyState >= 1) go(); else n.addEventListener("loadedmetadata", go, { once: true });
    }));
    bar.addEventListener("input", () => { const a = act(); if (a.duration) a.currentTime = (bar.value / 1000) * a.duration; });
    return el;
  }
  function renderGenre(g) {
    stopAll(); audios = []; list.innerHTML = "";
    list.append(player(g));
    tabs.querySelectorAll("button").forEach((b) => { const on = b.dataset.id === g.id; b.classList.toggle("on", on); b.setAttribute("aria-selected", on); });
    list.querySelectorAll("[data-service]").forEach(bindService);
  }
  GENRES.forEach((g) => {
    const b = document.createElement("button");
    b.type = "button"; b.dataset.id = g.id; b.textContent = g.name; b.setAttribute("role", "tab");
    b.addEventListener("click", () => renderGenre(g));
    tabs.appendChild(b);
  });

  /* ===== Discografía (automática desde data/tracks.json) ===== */
  if (window.NPDisco) NPDisco.init({ grid: "#disco", limit: 12, src: "data/tracks.json" });

  /* ===== Servicios → formulario ===== */
  function bindService(a) { a.addEventListener("click", () => { $("#f-servicio").value = a.dataset.service; }); }
  document.querySelectorAll("[data-service]").forEach(bindService);
  renderGenre(GENRES[0]);

  /* ===== Formulario → llega al correo de OD Records (FormSubmit) ===== */
  $("#contact-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const form = e.target, f = new FormData(form), en = document.documentElement.lang === "en";
    if (f.get("_honey")) return; // anti-spam
    const st = $("#form-status"), btn = form.querySelector("button[type=submit]");
    const say = (t, ok) => { st.textContent = t; st.className = "form-status " + (ok ? "ok" : "err"); };
    btn.disabled = true; say(en ? "Sending…" : "Enviando…", true);
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 15000);
    try {
      const r = await fetch("https://formsubmit.co/ajax/odrecords.ve@gmail.com", {
        method: "POST", signal: ctl.signal,
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          Nombre: f.get("nombre"), Correo: f.get("correo"), Servicio: f.get("servicio"), Mensaje: f.get("mensaje"),
          _subject: (en ? "Website inquiry: " : "Consulta desde la web: ") + f.get("servicio"),
          _replyto: f.get("correo"), _template: "table", _captcha: "false",
        }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || j.success === "false" || j.success === false) { console.warn("FormSubmit:", r.status, j); throw new Error(j.message || ("HTTP " + r.status)); }
      form.reset();
      say(en ? "Message sent! We will reply as soon as possible." : "¡Mensaje enviado! Te responderemos lo antes posible.", true);
    } catch (err) {
      const why = err && err.message && err.message !== "fail" ? " (" + String(err.message).slice(0, 140) + ")" : "";
      say((en ? "We couldn't send it. Opening your email app instead…" : "No se pudo enviar. Abriendo tu correo para enviarlo desde allí…") + why, false);
      const body = en ? `Name: ${f.get("nombre")}\nEmail: ${f.get("correo")}\nService: ${f.get("servicio")}\n\n${f.get("mensaje")}` : `Nombre: ${f.get("nombre")}\nCorreo: ${f.get("correo")}\nServicio: ${f.get("servicio")}\n\n${f.get("mensaje")}`;
      location.href = `mailto:odrecords.ve@gmail.com?subject=${encodeURIComponent((en ? "Inquiry: " : "Consulta: ") + f.get("servicio"))}&body=${encodeURIComponent(body)}`;
    } finally { clearTimeout(to); btn.disabled = false; }
  });

  /* ===== Aparición suave al bajar ===== */
  if (!reduce && "IntersectionObserver" in window) {
    const targets = document.querySelectorAll(".section-heading, .svc, .step, .news-card, .tslider, .feature, .rail-wrap, .bio, .contact, .strip");
    const ro = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }), { threshold: 0.12 });
    targets.forEach((t) => { t.classList.add("reveal"); ro.observe(t); });
  }
});
