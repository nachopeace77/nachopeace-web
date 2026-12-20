/* Al recargar, la página siempre empieza arriba (salvo que la dirección lleve un #ancla). */
try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
if (!location.hash) window.scrollTo(0, 0);
window.addEventListener("pageshow", (e) => { if (e.persisted && !location.hash) window.scrollTo(0, 0); });
/* Ventana "Cotizar Proyecto": tarjeta con la foto de Nacho y accesos a Escríbenos (formulario) y WhatsApp. */
(() => {
  "use strict";
  const cta = document.querySelector(".nav-cta");
  if (!cta) return;
  const root = (document.querySelector('link[rel="stylesheet"][href*="styles.css"]') || {}).getAttribute
    ? document.querySelector('link[rel="stylesheet"][href*="styles.css"]').getAttribute("href").replace(/styles\.css.*$/, "") : "";
  const formHref = cta.getAttribute("href") || "#contacto";

  const wrap = document.createElement("div");
  wrap.className = "qm"; wrap.hidden = true;
  wrap.innerHTML = `
    <div class="qm-card" role="dialog" aria-modal="true" aria-labelledby="qm-title">
      <button class="qm-x" type="button" aria-label="Cerrar">×</button>
      <div class="qm-photo"><img src="${root}img/nacho-cara.jpg" alt="Nacho Peace" width="240" height="240" decoding="async"></div>
      <div class="qm-body">
        <p class="qm-eyebrow">Tu ingeniero de mezcla y mastering</p>
        <h2 id="qm-title">Nacho Peace</h2>
        <p class="qm-svc" hidden><b>Servicio:</b> <span></span></p>
        <p class="qm-lead">Cada canción se trabaja con el máximo cuidado.</p>
        <p class="qm-sub">Cuéntanos tu proyecto y te responderemos con un presupuesto y los pasos a seguir.</p>
        <div class="qm-actions">
          <a class="btn btn-primary qm-write" href="${formHref}">Escríbenos</a>
          <a class="btn btn-outline qm-wa" href="https://wa.me/584146335812" target="_blank" rel="noopener">WhatsApp</a>
        </div>
        <p class="qm-note"><span class="qm-dot" aria-hidden="true"></span>Entrega de 2 a 5 días hábiles según el servicio solicitado</p>
        <p class="qm-express">*Entrega Express 24h–48h disponible bajo pedido.</p>
      </div>
    </div>`;
  document.body.appendChild(wrap);

  const x = wrap.querySelector(".qm-x");
  let last = null;
  const svcEl = wrap.querySelector(".qm-svc");
  function open(service) {
    if (service) { svcEl.querySelector("span").textContent = service; svcEl.hidden = false; } else svcEl.hidden = true;
    last = document.activeElement; wrap.hidden = false; document.body.classList.add("qm-lock"); requestAnimationFrame(() => wrap.classList.add("on")); x.focus(); }
  function close() { wrap.classList.remove("on"); document.body.classList.remove("qm-lock"); setTimeout(() => { wrap.hidden = true; }, 180); if (last && last.focus) last.focus(); }

  // Los botones "Solicitar …" de los servicios abren esta misma tarjeta (y dejan el servicio elegido en el formulario).
  document.querySelectorAll(".svc [data-service]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a.dataset.service); }));
  // Cualquier botón con data-quote (p. ej. "Trabajamos tu proyecto" en Bio) abre la misma tarjeta.
  document.querySelectorAll("[data-quote]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(); }));
  cta.addEventListener("click", (e) => { e.preventDefault(); const nav = document.getElementById("main-nav"); if (nav) { nav.classList.remove("is-open"); const tg = document.querySelector(".nav-toggle"); if (tg) tg.setAttribute("aria-expanded", "false"); } open(); });
  x.addEventListener("click", close);
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  document.addEventListener("keydown", (e) => { if (!wrap.hidden && e.key === "Escape") close(); });
  wrap.querySelector(".qm-write").addEventListener("click", (e) => {
    close();
    if (formHref.startsWith("#")) {
      e.preventDefault();
      const t = document.querySelector(formHref);
      setTimeout(() => { if (t) t.scrollIntoView({ behavior: "smooth", block: "start" }); }, 200);
    }
  });
})();

/* Al llegar desde otra página a una sección (por ejemplo ../#contacto), mantener la sección en su lugar
   mientras termina de cargar lo de arriba (canciones, testimonios, etc.). Se detiene si el visitante se mueve. */
(() => {
  const id = decodeURIComponent((location.hash || "").slice(1)); if (!id) return;
  const el = document.getElementById(id); if (!el) return;
  let stop = false; const end = () => { stop = true; };
  ["wheel", "touchstart", "keydown", "mousedown"].forEach((ev) => addEventListener(ev, end, { once: true, passive: true }));
  const off = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 84;
  const fix = () => { if (stop) return; const y = el.getBoundingClientRect().top + scrollY - off(); if (Math.abs(scrollY - y) > 2) scrollTo({ top: y, behavior: "instant" }); };
  const t0 = performance.now(); const loop = () => { fix(); if (!stop && performance.now() - t0 < 4000) requestAnimationFrame(loop); };
  requestAnimationFrame(loop); addEventListener("load", () => setTimeout(fix, 50));
})();
