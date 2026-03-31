/* ============================================================
   DIARIO NECOCHEA — script.js
   Funciones: fecha automática, ticker, menú hamburguesa
   ============================================================ */

/* ── Fecha automática ─────────────────────────────────────────── */
(function setDates() {
  const DAYS   = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
  const MONTHS = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];

  const now = new Date();
  const day   = DAYS[now.getDay()];
  const date  = now.getDate();
  const month = MONTHS[now.getMonth()];
  const year  = now.getFullYear();

  // Header utility bar
  const dateEl = document.getElementById('currentDate');
  if (dateEl) {
    dateEl.textContent = `${day}, ${date} de ${month} de ${year}`;
  }

  // Footer copyright year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = year;

  // Farmacias de turno date
  const pharmDateEl = document.getElementById('pharmacyDate');
  if (pharmDateEl) {
    pharmDateEl.textContent = `Turno del ${day} ${date} de ${month}`;
  }
})();

/* ── Ticker de noticias ───────────────────────────────────────── */
(function initTicker() {
  const track = document.getElementById('tickerTrack');
  if (!track) return;

  // Duplicar contenido para loop continuo
  const originalContent = track.innerHTML;
  track.innerHTML = originalContent + originalContent;

  let position = 0;
  let speed = 0.5; // píxeles por frame
  let animId;
  const singleWidth = track.scrollWidth / 2;

  function step() {
    position += speed;
    if (position >= singleWidth) {
      position = 0;
    }
    track.style.transform = `translateX(-${position}px)`;
    animId = requestAnimationFrame(step);
  }

  // Respetar preferencia de movimiento reducido
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    animId = requestAnimationFrame(step);
  }

  // Pausar al pasar el cursor
  const wrapper = track.closest('.ticker-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', () => cancelAnimationFrame(animId));
    wrapper.addEventListener('mouseleave', () => { animId = requestAnimationFrame(step); });
  }
})();

/* ── Menú hamburguesa ─────────────────────────────────────────── */
(function initNav() {
  const toggle = document.getElementById('navToggle');
  const list   = document.getElementById('navList');
  if (!toggle || !list) return;

  toggle.addEventListener('click', function () {
    const isOpen = list.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);

    // Animar las 3 líneas → X
    const spans = toggle.querySelectorAll('span');
    if (isOpen) {
      spans[0].style.transform = 'translateY(7px) rotate(45deg)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'translateY(-7px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity   = '';
      spans[2].style.transform = '';
    }
  });

  // Cerrar al hacer clic fuera
  document.addEventListener('click', function (e) {
    if (!toggle.contains(e.target) && !list.contains(e.target)) {
      list.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      const spans = toggle.querySelectorAll('span');
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  // Cerrar al seleccionar una opción
  list.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function () {
      // Marcar activo
      list.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      this.classList.add('active');
      // Cerrar en mobile
      list.classList.remove('open');
    });
  });
})();

/* ── Newsletter submit ────────────────────────────────────────── */
(function initNewsletter() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const input = form.querySelector('.newsletter-input');
    const btn   = form.querySelector('.newsletter-btn');
    if (!input.value || !input.value.includes('@')) {
      input.style.borderColor = '#c8102e';
      input.focus();
      return;
    }
    input.style.borderColor = '';
    btn.textContent = '¡Suscripto!';
    btn.style.background = '#1a7a3a';
    btn.disabled = true;
    input.disabled = true;
    input.value = '';
  });
})();
