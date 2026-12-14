{
  const b = document.getElementById('burger'), n = document.getElementById('nav');
  if (b && n) {
    b.addEventListener('click', () => { const o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o); });
    n.addEventListener('click', e => { if (e.target.closest('a')) { n.classList.remove('open'); b.setAttribute('aria-expanded', false); } });
  }
  const f = document.getElementById('inq');
  if (f) f.addEventListener('submit', e => {
    e.preventDefault();
    const em = document.getElementById('f-email');
    if (!em.value || !em.checkValidity()) { em.focus(); em.setCustomValidity(''); em.reportValidity && em.reportValidity(); return; }
    const v = id => document.getElementById(id).value.trim();
    const body = `Name: ${v('f-name')}\nEmail: ${v('f-email')}\nCompany: ${v('f-co')}\nArea: ${v('f-area')}\n\n${v('f-msg')}`;
    const url = `mailto:info@axionpia.com?subject=${encodeURIComponent('Inquiry: ' + v('f-area'))}&body=${encodeURIComponent(body)}`;
    document.getElementById('ok').style.display = 'block';
    try { window.location.href = url; } catch (_) {}
  });
  const sub = document.getElementById('sub');
  if (sub && 'IntersectionObserver' in window) {
    const links = [...sub.querySelectorAll('a')];
    const io = new IntersectionObserver(es => {
      for (const x of es) if (x.isIntersecting) {
        links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id));
        const on = sub.querySelector('a.on'); if (on) sub.scrollTo({ left: on.offsetLeft - 24, behavior: 'smooth' });
      }
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(a => { const t = document.querySelector(a.getAttribute('href')); if (t) io.observe(t); });
  }
}
{
  const cv = document.getElementById('wave');
  if (cv && cv.getContext) {
    const cx = cv.getContext('2d');
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, dpr = 1, t = 0, run = true, raf = 0;
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr;
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const COLS = 64, ROWS = 28;
    const draw = () => {
      cx.clearRect(0, 0, w, h);
      for (let r = 0; r < ROWS; r++) {
        const p = r / (ROWS - 1), k = 1 - p;
        const base = h * (0.3 + 0.62 * p ** 1.2), amp = 14 + 46 * p;
        cx.beginPath();
        for (let c = 0; c <= COLS; c++) {
          const u = c / COLS, x = w * (0.2 + 0.85 * u);
          const y = base + amp * (Math.sin(u * 6.2 + t + p * 2.4) * 0.6 + Math.sin(u * 2.3 - t * 0.7 + p * 4) * 0.4);
          c ? cx.lineTo(x, y) : cx.moveTo(x, y);
        }
        cx.strokeStyle = `rgba(${Math.round(21 + 74 * k)},${Math.round(151 + 73 * k)},${Math.round(238 + 17 * k)},${0.22 + 0.6 * p})`;
        cx.lineWidth = 0.7 + 1.1 * p;
        cx.stroke();
      }
      // drifting light nodes
      for (let i = 0; i < 14; i++) {
        const a = i * 2.39 + t * 0.15;
        const px = w * (0.45 + 0.5 * ((Math.sin(a * 0.7) + 1) / 2));
        const py = h * (0.18 + 0.3 * ((Math.cos(a * 0.5 + i) + 1) / 2));
        const g = cx.createRadialGradient(px, py, 0, px, py, 10);
        g.addColorStop(0, 'rgba(191,246,255,.9)'); g.addColorStop(1, 'rgba(95,224,255,0)');
        cx.fillStyle = g; cx.beginPath(); cx.arc(px, py, 10, 0, 7); cx.fill();
      }
    };
    const loop = () => { t += 0.012; draw(); if (run) raf = requestAnimationFrame(loop); };
    const ro = new ResizeObserver(() => { size(); draw(); });
    ro.observe(cv);
    size();
    if (still) { run = false; draw(); }
    else {
      const vis = new IntersectionObserver(es => {
        for (const e of es) { run = e.isIntersecting; cancelAnimationFrame(raf); if (run) loop(); }
      });
      vis.observe(cv);
    }
  }
}
