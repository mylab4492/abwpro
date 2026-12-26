(() => {
  let dispose = () => {};
  function start() {
    dispose();
    const stage = document.querySelector('.home-page .sculpture-stage');
    if (!stage) return;
    const layer = stage.querySelector('.mark-interaction');
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const controller = new AbortController();
    const listen = (target, name, handler) =>
      target.addEventListener(name, handler, { signal: controller.signal });
    let frame, pulseTimer, origin, key;
    function reset() {
      cancelAnimationFrame(frame);
      clearTimeout(pulseTimer);
      origin = key = null;
      stage.classList.remove('mark-holding', 'mark-pulse');
      layer.style.cssText = '';
    }
    function move(clientX, clientY) {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = stage.getBoundingClientRect();
        const x = Math.max(-1, Math.min(1, ((clientX - box.left) / box.width) * 2 - 1));
        const y = Math.max(-1, Math.min(1, ((clientY - box.top) / box.height) * 2 - 1));
        layer.style.setProperty('--mark-lit', '.65');
        if (preference.matches) return;
        layer.style.setProperty('--mark-light-x', 50 - x * 33 + '%');
        layer.style.setProperty('--mark-light-y', 50 + y * 30 + '%');
        layer.style.setProperty('--mark-hotspot', 50 + x * 33 + '%');
        layer.style.setProperty('--mark-rx', -y * 4 + 'deg');
        layer.style.setProperty('--mark-ry', x * 5 + 'deg');
        layer.style.setProperty('--mark-grow', 1.01 + 0.02 * (1 - Math.min(1, Math.hypot(x, y))));
      });
    }
    function hold() {
      clearTimeout(pulseTimer);
      stage.classList.remove('mark-pulse');
      stage.classList.add('mark-holding');
    }
    function release() {
      origin = key = null;
      layer.style.setProperty('--held-scale', parseFloat(getComputedStyle(layer).scale) || 1);
      stage.classList.remove('mark-holding');
      stage.classList.add('mark-pulse');
      pulseTimer = setTimeout(() => stage.classList.remove('mark-pulse'), 780);
    }
    listen(stage, 'pointerdown', (event) => {
      if (!event.isPrimary || event.button !== 0 || key) return;
      origin = { id: event.pointerId, x: event.clientX, y: event.clientY };
      hold();
      move(event.clientX, event.clientY);
    });
    listen(stage, 'pointermove', (event) => {
      if (!event.isPrimary) return;
      if (event.pointerType !== 'mouse') {
        if (event.pointerId !== origin?.id) return;
        const dx = event.clientX - origin.x,
          dy = event.clientY - origin.y;
        if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) return reset();
      }
      move(event.clientX, event.clientY);
    });
    listen(stage, 'pointerup', (event) => {
      if (event.pointerId !== origin?.id) return;
      release();
      if (event.pointerType !== 'mouse') clearTilt();
    });
    function clearTilt() {
      cancelAnimationFrame(frame);
      for (const prop of ['rx', 'ry', 'grow', 'lit', 'light-x', 'light-y', 'hotspot'])
        layer.style.removeProperty('--mark-' + prop);
    }
    listen(stage, 'pointerleave', (event) => {
      if (key || !event.isPrimary) return;
      if (origin) reset();
      else clearTilt();
    });
    listen(stage, 'pointercancel', reset);
    listen(stage, 'keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      if (!event.repeat && !origin && !key) {
        key = event.key;
        hold();
      }
    });
    listen(stage, 'keyup', (event) => {
      if (event.key === key) release();
    });
    listen(stage, 'blur', reset);
    listen(window, 'blur', reset);
    // Sample only the exit at the top, never the initial arrival on small screens.
    let observer;
    function watchExit() {
      observer?.disconnect();
      stage.style.removeProperty('--mark-visibility');
      stage.style.removeProperty('--mark-drift');
      stage.style.removeProperty('--mark-turn');
      if (preference.matches || !('IntersectionObserver' in window)) return;
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[entries.length - 1];
          const progress =
            entry.boundingClientRect.top < 80 ? Math.min(1, (1 - entry.intersectionRatio) / 0.88) : 0;
          stage.style.setProperty('--mark-visibility', 1 - progress);
          stage.style.setProperty('--mark-drift', 3 * progress + '%');
          stage.style.setProperty('--mark-turn', -3 * progress + 'deg');
        },
        { rootMargin: '-80px 0px 0px', threshold: Array.from({ length: 41 }, (_, i) => i / 40) },
      );
      observer.observe(stage);
    }
    watchExit();
    listen(preference, 'change', () => {
      reset();
      watchExit();
    });
    dispose = () => {
      observer?.disconnect();
      controller.abort();
      reset();
    };
  }
  window.ABWForwardMark = { start, destroy: () => dispose() };
})();
