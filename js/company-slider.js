(() => {
  let dispose = () => {};
  function start() {
    dispose();
    const root = document.querySelector('.company-slider');
    if (!root) return;
    const track = root.querySelector('.company-slider-track');
    const slides = [...root.querySelectorAll('.company-slide')];
    const tabs = [...root.querySelectorAll('[data-slide-to]')];
    const play = root.querySelector('[data-slide-play]');
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const controller = new AbortController();
    const listen = (target, name, handler) =>
      target.addEventListener(name, handler, { signal: controller.signal });
    let index = 0,
      timer,
      visible = false,
      paused = preference.matches,
      hovered = false,
      touchX;
    function schedule() {
      clearTimeout(timer);
      if (visible && !paused && !hovered && !document.hidden) {
        timer = setTimeout(() => show(index + 1), 3000);
      }
    }
    function show(next, announce = false) {
      index = (next + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + index * 100 + '%)';
      slides.forEach((slide, i) => {
        slide.inert = i !== index;
        slide.setAttribute('aria-hidden', i !== index);
        tabs[i].setAttribute('aria-pressed', i === index);
      });
      if (announce) root.querySelector('[data-slide-status]').textContent = tabs[index].textContent;
      schedule();
    }
    function pause() {
      paused = true;
      play.textContent = 'Play';
      schedule();
    }
    listen(root.querySelector('[data-slide-prev]'), 'click', () => {
      pause();
      show(index - 1, true);
    });
    listen(root.querySelector('[data-slide-next]'), 'click', () => {
      pause();
      show(index + 1, true);
    });
    tabs.forEach((tab, i) =>
      listen(tab, 'click', () => {
        pause();
        show(i, true);
      }),
    );
    listen(play, 'click', () => {
      paused = !paused;
      play.textContent = paused ? 'Play' : 'Pause';
      schedule();
    });
    listen(root, 'keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      pause();
      show(index + (event.key === 'ArrowRight' ? 1 : -1), true);
    });
    listen(root, 'pointerenter', () => {
      hovered = true;
      schedule();
    });
    listen(root, 'pointerleave', () => {
      hovered = false;
      schedule();
    });
    listen(root, 'focusin', (event) => {
      if (event.target !== play) pause();
    });
    listen(root, 'touchstart', (event) => {
      touchX = event.changedTouches[0].clientX;
    });
    listen(root, 'touchend', (event) => {
      const distance = event.changedTouches[0].clientX - touchX;
      if (Math.abs(distance) > 45) {
        pause();
        show(index + (distance < 0 ? 1 : -1), true);
      }
    });
    listen(document, 'visibilitychange', schedule);
    listen(preference, 'change', () => {
      if (preference.matches) pause();
    });
    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        schedule();
      },
      { threshold: 0.2 },
    );
    observer.observe(root);
    play.textContent = paused ? 'Play' : 'Pause';
    dispose = () => {
      clearTimeout(timer);
      observer.disconnect();
      controller.abort();
    };
  }
  window.ABWCompanySlider = { start, destroy: () => dispose() };
})();
