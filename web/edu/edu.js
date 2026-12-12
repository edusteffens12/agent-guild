// Cambios de Edu (fork): pantalla completa para el Yard.
// Se activa con el botón en la esquina superior derecha del mapa o con la tecla F; Esc o F de nuevo para salir.
// El mapa siempre pasa a ocupar toda la ventana, y además se pide pantalla completa al navegador
// (si el navegador no la da, queda igual ocupando toda la ventana).
const stage = document.getElementById('yard-stage');
const camera = stage; // el botón va flotando en la esquina del mapa

if (stage && camera) {
  const icon = {
    enter: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
    exit: '<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>',
  };
  const btn = document.createElement('button');
  btn.id = 'yard-fullscreen';
  btn.type = 'button';
  btn.className = 'btn';
  const isOn = () => document.documentElement.classList.contains('edu-yard-full');
  const paint = () => {
    const on = isOn();
    const label = on ? 'Salir de pantalla completa (F o Esc)' : 'Pantalla completa (F)';
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.setAttribute('aria-pressed', String(on));
    btn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${on ? icon.exit : icon.enter}</svg>`;
  };
  const enter = () => {
    document.documentElement.classList.add('edu-yard-full');
    paint();
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  };
  const exit = () => {
    document.documentElement.classList.remove('edu-yard-full');
    paint();
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  };
  const toggle = () => (isOn() ? exit() : enter());
  btn.addEventListener('click', toggle);
  // Si el navegador sale de pantalla completa (Esc), salimos también del modo mapa.
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && isOn()) exit(); });
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t instanceof HTMLElement && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.closest('.xterm'))) return;
    if (e.key === 'Escape' && isOn()) { exit(); return; }
    if (e.key !== 'f' && e.key !== 'F') return;
    if (document.getElementById('yard')?.hidden) return;
    e.preventDefault();
    toggle();
  });
  paint();
  btn.classList.add("edu-fs-float");
  stage.append(btn);
}
