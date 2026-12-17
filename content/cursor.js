(() => {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cursor = document.getElementById('site-cursor');
  if (!cursor) return;
  document.documentElement.classList.add('has-site-cursor');

  let point = null;
  let framePending = false;

  function render() {
    framePending = false;
    if (!point) return;

    cursor.style.left = `${point.x}px`;
    cursor.style.top = `${point.y}px`;
    const target = point.target instanceof Element ? point.target : null;
    const editable = target?.closest('input, textarea, select, [contenteditable]');
    cursor.classList.toggle('is-visible', !editable);
    cursor.classList.toggle('is-interactive', !!target?.closest('a, button, summary, [role="button"]'));
  }

  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    point = { x: event.clientX, y: event.clientY, target: event.target };
    if (!framePending) {
      framePending = true;
      requestAnimationFrame(render);
    }
  }, { passive: true });

  document.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse') cursor.classList.add('is-pressed');
  });
  document.addEventListener('pointerup', () => cursor.classList.remove('is-pressed'));
  document.addEventListener('pointercancel', () => cursor.classList.remove('is-pressed'));
  document.addEventListener('pointerleave', () => cursor.classList.remove('is-visible'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Tab') cursor.classList.remove('is-visible');
  });
})();
