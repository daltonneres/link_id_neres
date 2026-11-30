// Fundo animado: os orbes de luz acompanham o scroll com efeito de mola (quicam ao parar).
(() => {
  const orbs = [...document.querySelectorAll('.bg-fx .orb')];
  if (!orbs.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // ax/ay: amplitude (vw/vh) · fx/fy: velocidade por pixel rolado · k: rigidez da mola
  const cfg = [
    { ax: 18, ay: 36, fx: .0012, fy: .0017, p: 0, k: .060 },
    { ax: 22, ay: 32, fx: .0014, fy: .0013, p: 2, k: .045 },
    { ax: 26, ay: 28, fx: .0010, fy: .0019, p: 4, k: .035 }
  ];
  const st = orbs.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
  let scrollY = window.scrollY, rodando = false;

  const passo = () => {
    let movendo = false;
    orbs.forEach((el, i) => {
      const c = cfg[i % cfg.length], s = st[i];
      const tx = Math.sin(scrollY * c.fx + c.p) * c.ax;
      const ty = Math.cos(scrollY * c.fy + c.p) * c.ay;
      s.vx = (s.vx + (tx - s.x) * c.k) * .86;
      s.vy = (s.vy + (ty - s.y) * c.k) * .86;
      s.x += s.vx;
      s.y += s.vy;
      el.style.transform = `translate3d(${s.x}vw, ${s.y}vh, 0)`;
      if (Math.abs(s.vx) + Math.abs(s.vy) > .002 || Math.abs(tx - s.x) + Math.abs(ty - s.y) > .02) movendo = true;
    });
    rodando = movendo;
    if (movendo) requestAnimationFrame(passo);
  };

  const acordar = () => { if (!rodando) { rodando = true; requestAnimationFrame(passo); } };
  addEventListener('scroll', () => { scrollY = window.scrollY; acordar(); }, { passive: true });
  acordar();
})();
