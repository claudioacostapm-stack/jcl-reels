// JCL Media: antes/después, videos al verlos, mensaje de WhatsApp desde el formulario.
{
  const $ = id => document.getElementById(id);
  const WA = '18495456433';
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Encabezado sólido al bajar
  const top = $('top');
  const fijar = () => top.classList.toggle('solida', scrollY > 30);
  addEventListener('scroll', fijar, { passive: true }); fijar();

  // Antes / después
  const comp = $('comparar'), corte = $('corte');
  const mover = () => comp.style.setProperty('--corte', corte.value + '%');
  corte.addEventListener('input', mover); mover();

  // Videos: se reproducen solo cuando se ven (y nunca con movimiento reducido)
  const videos = document.querySelectorAll('video');
  if (quieto) videos.forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
  else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); }
      else v.pause();
    }), { threshold: .25 });
    videos.forEach(v => io.observe(v));
  }

  // Formulario → mensaje de WhatsApp (el visitante lo revisa y lo envía)
  const form = $('brief'), msg = $('msg'), enviar = $('enviar');
  const lista = arr => arr.length < 2 ? arr.join('') : arr.slice(0, -1).join(', ') + ' y ' + arr.at(-1);
  function armar() {
    const nombre = $('nombre').value.trim();
    const negocio = $('negocio').value;
    const necesito = [...form.querySelectorAll('input[name=necesito]:checked')].map(i => i.value);
    const dominio = form.querySelector('input[name=dominio]:checked')?.value;
    const detalle = $('detalle').value.trim();
    let t = 'Hola JCL Media' + (nombre ? `, soy ${nombre}` : '') + '.';
    t += necesito.length ? ` Quiero ${lista(necesito)}` : ' Quiero cotizar una página web';
    t += negocio ? ` para mi negocio (${negocio.toLowerCase()}).` : '.';
    if (dominio) t += ` ${dominio}.`;
    if (detalle) t += `\n${detalle}`;
    msg.textContent = t;
    enviar.href = `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  }
  form.addEventListener('input', armar); form.addEventListener('change', armar);
  form.addEventListener('submit', e => e.preventDefault());
  armar();
}
