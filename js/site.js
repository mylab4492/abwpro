// Shared behaviour for every page. Plain JavaScript, no libraries.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const plain = (s) =>
    s
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();

  /* ---------- Mobile menu ---------- */
  const menu = $('.menu-button'),
    nav = $('#main-nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });

  /* ---------- Header on scroll and back-to-top button ---------- */
  const header = $('#header'),
    up = $('#up');
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('compact', scrollY > 48);
    header.style.setProperty('--progress', max > 0 ? scrollY / max : 0);
    up.hidden = scrollY < 650;
  }
  addEventListener('scroll', onScroll, { passive: true });
  up.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' }));
  onScroll();

  /* ---------- Social icons: replace the buttons with real links when ready ---------- */
  $$('[data-social]').forEach((b) =>
    b.addEventListener('click', () => {
      $('[role=status]', b.parentElement).textContent = b.dataset.social + ' link coming soon.';
    }),
  );

  /* ---------- Home and company page animation ---------- */
  window.ABWCompanySlider?.start();
  window.ABWForwardMark?.start();
  window.ABWPageMotion?.start();

  /* ---------- Company page ---------- */
  $('[data-company-jump]')?.addEventListener('click', () => $('#company-approach').scrollIntoView());
  const details = [
    [
      'Smart_Digital_Clock_Calendar',
      'What you see first matters.',
      'Time takes the largest space on the clock face. Move closer and you can read the calendar, too.',
    ],
    [
      'Rate_Display_Cafe',
      'One row, one decision.',
      'Aligned prices let customers compare items while they wait at the counter.',
    ],
    [
      'World_Clock_meridian',
      'A city beside every time.',
      'City labels make it easier to find the right time before a call.',
    ],
  ];
  $$('[data-detail]').forEach((b) =>
    b.addEventListener('click', () => {
      const [image, title, text] = details[b.dataset.detail],
        box = b.closest('.feature');
      $('img', box).src = 'assets/' + image + '.webp';
      $('img', box).alt = title;
      $('h2', box).textContent = title;
      $('p', box).textContent = text;
    }),
  );

  /* ---------- Club page: "Help me choose a role" ---------- */
  const quiz = $('#role-quiz');
  if (quiz) {
    const step = (name) => $$('[data-step]', quiz).forEach((s) => (s.hidden = s.dataset.step !== name));
    $('#open-quiz').addEventListener('click', () => {
      step('start');
      quiz.showModal();
    });
    $$('[data-go]', quiz).forEach((b) => b.addEventListener('click', () => step(b.dataset.go)));
    $('[data-close]', quiz).addEventListener('click', () => quiz.close());
  }

  /* ---------- Catalogue: search, category, industry, sort ---------- */
  const grid = $('#catalogue-grid');
  if (grid) {
    const cards = $$('.product-card', grid);
    const search = $('#product-search'),
      category = $('#category-filter');
    const sector = $('#sector'),
      sort = $('#product-sort'),
      chips = $$('[data-category].chip');
    const price = (c) => Number(c.dataset.price) || Infinity;
    function update() {
      const q = plain(search.value);
      let shown = 0;
      cards.forEach((c) => {
        const ok =
          (category.value === 'All' || c.dataset.category === category.value) &&
          (!sector.value || c.dataset.sectors.split('|').includes(sector.value)) &&
          plain(c.dataset.search).includes(q);
        c.hidden = !ok;
        if (ok) shown++;
      });
      const order = [...cards];
      if (sort.value === 'name') order.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));
      if (sort.value === 'price') order.sort((a, b) => (price(a) === price(b) ? 0 : price(a) - price(b)));
      grid.append(...order);
      chips.forEach((c) => c.setAttribute('aria-pressed', c.dataset.category === category.value));
      $('#product-count').textContent =
        shown +
        (shown === 1 ? ' product' : ' products') +
        (category.value === 'All' ? '' : ' · ' + category.value);
      $('#no-products').hidden = shown > 0;
    }
    search.addEventListener('input', update);
    [category, sector, sort].forEach((el) => el.addEventListener('change', update));
    chips.forEach((c) =>
      c.addEventListener('click', () => {
        category.value = c.dataset.category;
        update();
      }),
    );
    $('#reset-products').addEventListener('click', () => {
      search.value = sector.value = '';
      category.value = 'All';
      update();
    });
    update();
  }

  /* ---------- Find a partner ---------- */
  const partnerForm = $('#partner-search-form');
  if (partnerForm) {
    const input = $('#partner-search'),
      role = $('#partner-role'),
      info = $('#dir-location');
    const list = $('#partner-list'),
      cards = $$('.partner-card', list);
    const alias = { bangalore: 'bengaluru', delhi: 'new delhi' };
    function search() {
      const q = plain(input.value).replace(/^(\d{3})\s+(\d{3})$/, '$1$2');
      const isPin = /^\d{6}$/.test(q);
      // A PIN code finds its city, then lists exact PIN matches first.
      const city = isPin ? cards.find((c) => c.dataset.pin === q)?.dataset.city : alias[q] || q;
      let shown = 0;
      cards.forEach((c) => {
        const inCity =
          city !== undefined && (isPin ? c.dataset.city === city : c.dataset.city.includes(city));
        c.hidden = !(inCity && (role.value === 'All roles' || c.dataset.role === role.value));
        if (!c.hidden) shown++;
      });
      list.append(...cards.filter((c) => c.dataset.pin === q), ...cards.filter((c) => c.dataset.pin !== q));
      $('#no-partners').hidden = shown > 0;
      info.textContent = shown + (shown === 1 ? ' partner' : ' partners') + ' found.';
    }
    partnerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      search();
    });
    role.addEventListener('change', search);
    input.addEventListener('input', () => {
      if (!input.value.trim()) search();
    });
    $$('[data-city].city-button').forEach((b) =>
      b.addEventListener('click', () => {
        input.value = b.dataset.city;
        search();
      }),
    );
    const cities = {
      Mumbai: [19.076, 72.878],
      Pune: [18.52, 73.86],
      'New Delhi': [28.61, 77.21],
      Bengaluru: [12.97, 77.59],
      Hyderabad: [17.39, 78.49],
      Ahmedabad: [23.02, 72.57],
    };
    $('#locate').addEventListener('click', () => {
      const fail = () => (info.textContent = 'Location unavailable. Enter a city or PIN code instead.');
      if (!navigator.geolocation) return fail();
      info.textContent = 'Finding your nearest city...';
      navigator.geolocation.getCurrentPosition(
        ({ coords: c }) => {
          const [near] = Object.entries(cities)
            .map(([name, [lat, lon]]) => [
              name,
              111 * Math.hypot(lat - c.latitude, (lon - c.longitude) * Math.cos((lat * Math.PI) / 180)),
            ])
            .sort((a, b) => a[1] - b[1]);
          if (near[1] > 50)
            return (info.textContent = 'No listed city within 50 km. Enter a city or PIN code instead.');
          input.value = near[0];
          search();
        },
        fail,
        { timeout: 9000 },
      );
    });
  }

  /* ---------- Partner application form ---------- */
  const form = $('#application-form');
  if (form) {
    const asked = new URLSearchParams(location.search).get('role');
    $$('[name=role]', form).forEach((r) => {
      if (r.value === asked) r.checked = true;
    });
    // Show only the questions that apply to the chosen role.
    function showFields() {
      const role = $('[name=role]:checked', form)?.value;
      const toggle = (box, on) => {
        box.hidden = box.disabled = !on;
      };
      toggle($('#business-fields'), !!role && role !== 'Representative');
      toggle($('#stock-fields'), role === 'Dealer' || role === 'Distributor');
    }
    form.addEventListener('change', showFields);
    showFields();
    form.addEventListener('submit', (e) => {
      // Once the form tag has an action="..." address, the browser submits it normally.
      if (form.getAttribute('action')) return;
      e.preventDefault();
      $('#form-message').textContent =
        'This form is not connected yet, so nothing was sent. Please use the Contact page for now.';
    });
  }
})();
