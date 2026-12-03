/* =========================================================
   Península · Presentación interactiva
   Navegación tipo "deck" jerárquico:
   Intro → Portafolio (trayectoria, desarrollos) → Desarrollo (menú) → Secciones (slides)
   Teclado: ← → slides · Esc / ↑ subir un nivel · 1-5 secciones · F pantalla completa
   ========================================================= */
(() => {
  'use strict';
  const D = window.PLP;
  const B = D.brelia;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Formatos ---------- */
  const fmtMXN = n => '$' + Math.round(n).toLocaleString('es-MX');
  const fmtM = n => '$' + (n / 1e6).toFixed(2) + ' M';
  const fmtK = n => '$' + Math.round(n / 1000).toLocaleString('es-MX') + ' k';
  const bedsLabel = b => `${b} Rec.`;

  /* ---------- Estructura de navegación ---------- */
  const SECTIONS = [
    { id: 'intro', label: 'Introducción', num: '01', img: 'assets/brelia/r-hero.webp', sub: 'Concepto, ubicación y entorno' },
    { id: 'amenidades', label: 'Amenidades', num: '02', img: 'assets/brelia/amen-alberca.webp', sub: 'Espacios para vivir, convivir y descansar' },
    // Histórico de obra retirado de la presentación (historicoSlides() sigue en el código por si se requiere)
    { id: 'precios', label: 'Precios', num: '03', img: 'assets/brelia/int-sala.webp', sub: 'Inventario disponible y valor' },
    { id: 'galeria', label: 'Galería', num: '04', img: 'assets/brelia/r-aerea.webp', sub: 'Renders, obra e interiores' },
  ];

  const state = { view: 'portfolio', section: null, slide: 0, step: 0 };
  let slides = [];           // slides del deck actual
  let mountHooks = [];       // callbacks tras render

  /* =========================================================
     BUILDERS · cada slide = { html, onEnter? }
     ========================================================= */
  const a = (d = 0, type = '') => `data-anim="${type}" style="--d:${d}"`;

  /* ---------- PORTAFOLIO ---------- */
  function portfolioSlides() {
    return [
      {
        name: 'Trayectoria',
        html: `
        <div class="slide__inner trayectoria">
          <div class="bg-lines" aria-hidden="true"></div>
          <div class="marquee" aria-hidden="true" ${a(4, 'fade')}>
            ${[0, 1].map(c => {
              const imgs = D.developments.filter((_, i) => i % 2 === c).map(d => `<img src="${d.img}" alt="">`).join('');
              return `<div class="marquee__col">${imgs}${imgs}</div>`;
            }).join('')}
          </div>
          <p class="kicker" ${a(0)}>01 · La trayectoria</p>
          <h1 class="display" ${a(1)}>Arquitectura que trasciende.<br><em>Patrimonio que trasciende.</em></h1>
          <p class="lead" ${a(2)}>Portafolio inmobiliario con visión patrimonial, constructiva y financiera en destinos urbanos y costeros de México.</p>
          <div class="stats">
            ${D.company.stats.map((s, i) => `
              <div class="stat" ${a(3 + i)}>
                <span class="stat__num" data-count="${s.value}" data-prefix="${s.prefix}">0</span>
                <span class="stat__label">${s.label}</span>
              </div>`).join('')}
          </div>
          <div class="milestones" ${a(7)}>
            ${[['2003', 'Inicios'], ['2005', 'Consolidación'], ['2006–2008', 'Expansión regional'], ['2015–2020', 'Diversificación'], ['Hoy', 'Lifestyle Properties']]
              .map(([y, t]) => `<div class="milestone"><span class="milestone__dot"></span><b>${y}</b><span>${t}</span></div>`).join('')}
          </div>
        </div>`,
      },
      {
        name: 'Desarrollos',
        html: `
        <div class="slide__inner portfolio">
          <div class="portfolio__head">
            <div>
              <p class="kicker" ${a(0)}>02 · El patrimonio tangible</p>
              <h2 class="title" ${a(1)}>Nuestros desarrollos</h2>
            </div>
            <p class="pick-hint" ${a(2)}><span class="keys"><i>←</i><i>↑</i><i>↓</i><i>→</i></span> elige un desarrollo · <b>Siguiente</b> para abrirlo</p>
          </div>
          <div class="dev-grid" id="devGrid">
            ${D.developments.map((d, i) => `
              <button class="dev-card ${d.active ? 'is-active-dev' : 'is-soon'}" data-dev="${d.id}" data-tag="${d.tag}" ${a(2 + i * 0.5, 'zoom')}>
                <img src="${d.img}" alt="" loading="lazy">
                <span class="dev-card__shade"></span>
                <span class="dev-card__tag">${d.active ? 'Disponible para presentar' : 'Stand by'}</span>
                <span class="dev-card__info">
                  <b>${d.name}</b>
                  <small>${d.city}</small>
                </span>
                <span class="dev-card__cta">${d.active ? 'Explorar <i>→</i>' : 'Próximamente'}</span>
              </button>`).join('')}
          </div>
        </div>`,
        picker: true,
        onEnter(el) {
          const cards = $$('[data-dev]', el);
          el._pick = makePicker(cards, card => {
            if (card.dataset.dev === 'brelia') go({ view: 'brelia', section: 'menu', slide: 0, step: 0 });
            else {
              toast(`${card.querySelector('b').textContent}: presentación en preparación`);
              card.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], { duration: 380 });
            }
          });
        },
      },
    ];
  }

  /* ---------- BRELIA · MENÚ ---------- */
  function menuSlides() {
    return [{
      name: 'Menú',
      html: `
      <div class="hub">
        <div class="hub__bg">
          ${SECTIONS.map((s, i) => `<img src="${s.img}" data-hub-bg="${i}" class="${i === 0 ? 'is-on' : ''}" alt="">`).join('')}
        </div>
        <div class="hub__shade"></div>
        <div class="hub__left">
          <img class="hub__logo" src="assets/brelia/logo-brelia.png" alt="Brelia Residences" ${a(0, 'mask')}>
          <p class="hub__loc" ${a(2)}>Jardines del Bosque · Guadalajara, Jalisco</p>
          <div class="hub__facts" ${a(3)}>
            <span><b>Desde</b>${fmtM(Math.min(...B.units.map(u => u.price)))}</span>
            <span><b>Disponibles</b>${B.units.length} unidades</span>
            <span><b>Amenidades</b>De primer nivel</span>
          </div>
        </div>
        <nav class="hub__menu">
          ${SECTIONS.map((s, i) => `
            <button class="hub__item" data-section="${s.id}" data-idx="${i}" ${a(1 + i, 'left')}>
              <span class="hub__num">${s.num}</span>
              <span class="hub__label">${s.label}<small>${s.sub}</small></span>
              <span class="hub__arrow">→</span>
            </button>`).join('')}
        </nav>
      </div>`,
      onEnter(el) {
        // ↑ ↓ eligen sección (cambia el fondo) · Enter la abre · Siguiente sigue el orden normal
        el._pick = makePicker($$('.hub__item', el), btn => go({ view: 'brelia', section: btn.dataset.section, slide: 0, step: 0 }), {
          onSelect: btn => $$('[data-hub-bg]', el).forEach(img => img.classList.toggle('is-on', img.dataset.hubBg === btn.dataset.idx)),
          vertical: true,
        });
      },
    }];
  }

  /* ---------- BRELIA · INTRODUCCIÓN ---------- */
  function introSlides() {
    return [
      {
        name: 'Portada',
        html: `
        <div class="cover">
          <img class="cover__img kenburns" src="assets/brelia/r-hero.webp" alt="">
          <div class="cover__shade"></div>
          <div class="cover__content">
            <p class="kicker" ${a(0)}>Preventa · Guadalajara, Jalisco</p>
            <img class="cover__logo" src="assets/brelia/logo-brelia.png" alt="Brelia Residences" ${a(1, 'mask')}>
            <h2 class="cover__title" ${a(2)}>Un entorno de vida <em>único</em></h2>
            <p class="cover__sub" ${a(3)}>Complejo residencial de usos mixtos en la zona más dinámica del área metropolitana.</p>
          </div>
        </div>`,
      },
      {
        name: 'Concepto',
        html: `
        <div class="slide__inner split">
          <div class="split__text">
            <p class="kicker" ${a(0)}>El proyecto</p>
            <h2 class="title" ${a(1)}>Diseño y funcionalidad en <em>perfecta armonía</em></h2>
            <p class="lead" ${a(2)}>Brelia Residences se desarrolla sobre una superficie de 3,977 m² con amplias áreas verdes. Su arquitectura simétrica y estilizada, de acabados únicos, se rodea de cercanías emblemáticas y grandes accesos viales de la ciudad.</p>
            <div class="facts">
              <div class="fact" ${a(3)}><span data-count="3977" data-sep="1">0</span><small>m² de superficie</small></div>
              <div class="fact" ${a(4)}><span data-count="2">0</span><small>Torres residenciales</small></div>
              <div class="fact" ${a(5)}><span>Premium</span><small>Amenidades</small></div>
              <div class="fact" ${a(6)}><span>Mixto</span><small>Residencial + comercial</small></div>
            </div>
            <div class="pillars" ${a(7)}>
              <div><b>Exclusividad y estilo</b><span>La tranquilidad y vanguardia de tu hogar.</span></div>
              <div><b>Amenidades extraordinarias</b><span>La mejor experiencia de cuidado y recreación.</span></div>
              <div><b>Ubicación incomparable</b><span>Cercanías y plusvalía en el corazón de la ciudad.</span></div>
            </div>
          </div>
          <div class="split__media collage">
            <figure class="collage__a" ${a(2, 'zoom')}><img src="assets/brelia/r-vertical.webp" alt=""></figure>
            <figure class="collage__b" ${a(4, 'zoom')}><img src="assets/brelia/r-lobby-ext.webp" alt=""></figure>
            <figure class="collage__c" ${a(6, 'zoom')}><img src="assets/brelia/r-planta.webp" alt=""></figure>
          </div>
        </div>`,
      },
      {
        name: 'Ubicación',
        html: `
        <div class="slide__inner location">
          <div class="location__map" ${a(1, 'zoom')}>
            <iframe title="Mapa Brelia" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=20.6608,-103.3926&z=15&output=embed"></iframe>
            <div class="location__pin"><span></span>Brelia Residences</div>
          </div>
          <div class="location__text">
            <p class="kicker" ${a(0)}>Ubicación</p>
            <h2 class="title" ${a(1)}>En el corazón de <em>Guadalajara</em></h2>
            <p class="lead" ${a(2)}>${B.address}</p>
            <div class="nearby">
              ${B.nearby.map((n, i) => `
                <figure class="nearby__item" ${a(3 + i * 0.6, 'zoom')}>
                  <img src="${n.img}" alt="" loading="lazy"><figcaption>${n.name}</figcaption>
                </figure>`).join('')}
            </div>
          </div>
        </div>`,
      },
    ];
  }

  /* ---------- BRELIA · AMENIDADES ---------- */
  function amenidadesSlides() {
    const groups = B.amenityGroups;
    const overview = {
      name: 'Experiencias',
      html: `
      <div class="slide__inner amen-over">
        <div class="amen-over__head">
          <div>
            <p class="kicker" ${a(0)}>Amenidades</p>
            <h2 class="title" ${a(1)}>Amenidades pensadas <em>para cada momento</em></h2>
          </div>
          <p class="lead small" ${a(2)}>Presiona siguiente para recorrerlas o elige una.</p>
        </div>
        <div class="amen-tiles">
          ${groups.map((g, i) => `
            <button class="amen-tile" data-goto-step="${groups.slice(0, i).reduce((s, g) => s + g.items.length, 0)}" ${a(2 + i, 'rise')}>
              <img src="${g.items[0].img}" alt="" loading="lazy">
              <span class="amen-tile__shade"></span>
              <span class="amen-tile__num">0${i + 1}</span>
              <span class="amen-tile__txt"><small>${g.kicker}</small><b>${g.title}</b><i>${g.items.length} imágenes →</i></span>
            </button>`).join('')}
        </div>
        <ul class="amen-chips">
          ${B.amenityList.map((n, i) => `<li ${a(6 + i * 0.25, 'fade')}>${n}</li>`).join('')}
        </ul>
      </div>`,
      onEnter(el) { $$('[data-goto-step]', el).forEach(b => b.addEventListener('click', () => go({ ...state, slide: 1, step: +b.dataset.gotoStep }))); },
    };
    /* Un solo "reproductor": cada imagen es un paso que avanza con Siguiente.
       El menú de experiencias queda siempre visible a la izquierda. */
    const flat = [];
    groups.forEach((g, gi) => g.items.forEach((it, ii) => flat.push({ ...it, gi, ii })));
    const firstOf = gi => flat.findIndex(f => f.gi === gi);
    const player = {
      name: 'Recorrido',
      steps: flat.length,
      html: `
      <div class="slide__inner amen">
        <nav class="amen__menu" ${a(0, 'fade')}>
          <p class="kicker">Amenidades</p>
          ${groups.map((g, gi) => `
            <div class="amen__group" data-g="${gi}">
              <button class="amen__gbtn" data-step-go="${firstOf(gi)}"><span>0${gi + 1}</span>${g.title}</button>
              <div class="amen__gbody"><div>
                <p>${g.desc}</p>
                <ol>${g.items.map((it, ii) => `<li data-it="${gi}-${ii}"><button data-step-go="${firstOf(gi) + ii}">${it.name}</button></li>`).join('')}</ol>
              </div></div>
            </div>`).join('')}
        </nav>
        <div class="carousel" ${a(1, 'zoom')}>
          ${flat.map((it, k) => `
            <figure class="carousel__slide" data-k="${k}">
              <img src="${it.img}" alt="${it.name}" ${k > 2 ? 'loading="lazy"' : ''}>
              <figcaption><b>${it.name}</b><span class="badge ${it.real ? 'badge--real' : ''}">${it.real ? 'Fotografía real' : 'Imagen conceptual'}</span></figcaption>
            </figure>`).join('')}
          <span class="carousel__count" id="amenCount"></span>
        </div>
      </div>`,
      onEnter(el) {
        $$('[data-step-go]', el).forEach(b => b.addEventListener('click', () => go({ ...state, step: +b.dataset.stepGo })));
        $$('.carousel__slide img', el).forEach(img => img.addEventListener('click', () => lightbox(flat.map(f => [f.img, f.name]), state.step)));
      },
      onStep(el, k) {
        const cur = flat[k];
        $$('.carousel__slide', el).forEach(f => f.classList.toggle('is-on', +f.dataset.k === k));
        $$('.amen__group', el).forEach(g => { g.classList.toggle('is-on', +g.dataset.g === cur.gi); g.classList.toggle('is-done', +g.dataset.g < cur.gi); });
        $$('[data-it]', el).forEach(li => { const [gi, ii] = li.dataset.it.split('-').map(Number); li.classList.toggle('is-on', gi === cur.gi && ii === cur.ii); li.classList.toggle('is-past', gi === cur.gi && ii < cur.ii); });
        const n = groups[cur.gi].items.length;
        $('#amenCount', el).textContent = `${groups[cur.gi].title} · ${cur.ii + 1} / ${n}`;
      },
    };
    return [overview, player];
  }

  /* ---------- BRELIA · HISTÓRICO ---------- */
  function historicoSlides() {
    const T = B.timeline;
    return [
      {
        name: 'Línea de tiempo',
        html: `
        <div class="slide__inner timeline">
          <div class="timeline__stage">
            <div class="timeline__media" id="tlMedia"></div>
            <div class="timeline__text">
              <p class="kicker" ${a(0)}>Histórico de obra</p>
              <div id="tlText"></div>
              <div class="timeline__sub" id="tlSub"></div>
            </div>
          </div>
          <div class="timeline__bar" ${a(3, 'fade')}>
            <div class="timeline__track"><span id="tlFill"></span></div>
            ${T.map((t, i) => `<button class="timeline__pt" data-tl="${i}" style="--x:${(i / (T.length - 1)) * 100}%"><span class="timeline__dot"></span><b>${t.date}</b><small>${t.title}</small></button>`).join('')}
          </div>
        </div>`,
        steps: B.timeline.length,
        onEnter(el) { initTimeline(el); },
        onStep(el, k) { el._tl.set(k); },
      },
      {
        name: 'Proyecto vs. realidad',
        html: `
        <div class="slide__inner compare-wrap">
          <div class="compare-wrap__head">
            <p class="kicker" ${a(0)}>Histórico</p>
            <h2 class="title" ${a(1)}>Del proyecto <em>a la realidad</em></h2>
            <p class="lead small" ${a(2)}>Arrastra para comparar el render de 2023 con la vista aérea de septiembre 2026.</p>
          </div>
          <div class="compare" id="compare" ${a(2, 'zoom')}>
            <img src="assets/brelia/obra-2026-09a.webp" alt="Realidad 2026">
            <div class="compare__top"><img src="assets/brelia/r-aerea.webp" alt="Render 2023"></div>
            <span class="compare__lbl l">Render · 2023</span>
            <span class="compare__lbl r">Realidad · Sep 2026</span>
            <div class="compare__handle"><span>⟷</span></div>
          </div>
        </div>`,
        onEnter(el) { initCompare($('#compare', el)); },
      },
      {
        name: 'Registro aéreo',
        html: `
        <div class="slide__inner film">
          <div class="film__head">
            <div>
              <p class="kicker" ${a(0)}>Histórico</p>
              <h2 class="title" ${a(1)}>Registro aéreo de <em>avance</em></h2>
            </div>
            <p class="lead small" ${a(2)}>Desliza o arrastra · clic para ampliar</p>
          </div>
          <div class="film__strip" data-drag>
            ${B.avance.map((src, i) => `<button class="film__item" data-lb="${i}" ${a(2 + i * 0.4, 'rise')}><img src="${src}" alt="" loading="lazy"><span>${String(i + 1).padStart(2, '0')}</span></button>`).join('')}
          </div>
        </div>`,
        onEnter(el) {
          const items = B.avance.map((s, i) => [s, `Avance de obra · ${String(i + 1).padStart(2, '0')}`]);
          $$('[data-lb]', el).forEach(b => b.addEventListener('click', e => { if (dragMoved) return; lightbox(items, +b.dataset.lb); }));
          initDragScroll($('[data-drag]', el));
        },
      },
    ];
  }

  /* ---------- BRELIA · PRECIOS ---------- */
  function preciosSlides() {
    const U = B.units;
    const prices = U.map(u => u.price);
    const avgPpm2 = U.reduce((s, u) => s + u.ppm2, 0) / U.length;
    const types = [1, 2, 3].map(b => {
      const us = U.filter(u => u.beds === b);
      return { beds: b, n: us.length, min: Math.min(...us.map(u => u.price)), max: Math.max(...us.map(u => u.price)), m2min: Math.min(...us.map(u => u.m2)), m2max: Math.max(...us.map(u => u.m2)), photo: ['assets/brelia/int-recamara.webp', 'assets/brelia/int-sala.webp', 'assets/brelia/int-cocina.webp'][b - 1] };
    });
    const maxP = Math.max(...prices);

    return [
      {
        name: 'Resumen',
        html: `
        <div class="slide__inner prices">
          <div class="prices__head">
            <p class="kicker" ${a(0)}>Precios · Inventario disponible</p>
            <h2 class="title" ${a(1)}>Lista de precios <em>Brelia</em></h2>
          </div>
          <div class="kpis">
            <div class="kpi" ${a(2)}><small>Desde</small><b data-count="${Math.min(...prices) / 1e6}" data-dec="2" data-prefix="$" data-suffix=" M">0</b><span>MXN</span></div>
            <div class="kpi" ${a(3)}><small>Hasta</small><b data-count="${maxP / 1e6}" data-dec="2" data-prefix="$" data-suffix=" M">0</b><span>MXN</span></div>
            <div class="kpi" ${a(4)}><small>Unidades disponibles</small><b data-count="${U.length}">0</b><span>departamentos</span></div>
            <div class="kpi" ${a(5)}><small>Precio promedio m²</small><b data-count="${Math.round(avgPpm2)}" data-sep="1" data-prefix="$">0</b><span>MXN / m²</span></div>
          </div>
          <div class="types">
            ${types.map((t, i) => `
              <button class="type" data-type="${t.beds}" ${a(6 + i, 'rise')}>
                <div class="type__plan type__plan--photo"><img src="${t.photo}" alt="" loading="lazy"></div>
                <div class="type__body">
                  <b>${t.beds} Recámara${t.beds > 1 ? 's' : ''}</b>
                  <span>${t.m2min.toFixed(0)}–${t.m2max.toFixed(0)} m² · ${t.n} disponibles</span>
                  <div class="type__range"><i style="--from:${(t.min / maxP) * 100}%;--to:${(t.max / maxP) * 100}%"></i></div>
                  <em>${fmtM(t.min)} – ${fmtM(t.max)}</em>
                </div>
              </button>`).join('')}
          </div>
          <p class="disclaimer" ${a(9, 'fade')}>Precios en MXN publicados en peninsula.mx (consulta: diciembre 2026). Sujetos a cambio y disponibilidad sin previo aviso. Fotos del departamento muestra, ilustrativas.</p>
        </div>`,
        onEnter(el) {
          $$('[data-type]', el).forEach(b => b.addEventListener('click', () => { invFilter = b.dataset.type; go({ ...state, slide: 1 }); }));
        },
      },
      {
        name: 'Inventario',
        html: `
        <div class="slide__inner inventory">
          <div class="inventory__head">
            <div>
              <p class="kicker" ${a(0)}>Precios</p>
              <h2 class="title" ${a(1)}>Inventario <em>disponible</em></h2>
            </div>
            <div class="inventory__tools" ${a(2)}>
              <div class="chips" data-filter-group="inv">
                <button class="chip" data-filter="all">Todas</button>
                <button class="chip" data-filter="1">1 Rec.</button>
                <button class="chip" data-filter="2">2 Rec.</button>
                <button class="chip" data-filter="3">3 Rec.</button>
              </div>
            </div>
          </div>
          <div class="units" id="units"></div>
          <p class="disclaimer">Clic en una unidad para ver detalle · Precios MXN sujetos a cambio · Fotos ilustrativas del departamento muestra.</p>
        </div>`,
        onEnter(el) { initInventory(el); },
      },
      {
        name: 'Mapa de valor',
        html: `
        <div class="slide__inner value">
          <div class="value__head">
            <div>
              <p class="kicker" ${a(0)}>Precios</p>
              <h2 class="title" ${a(1)}>Mapa de <em>valor</em></h2>
              <p class="lead small" ${a(2)}>Precio vs. superficie de cada unidad disponible. Pasa el cursor o haz clic en un punto.</p>
            </div>
            <div class="legend" ${a(3)}>
              <span><i class="b1"></i>1 Rec.</span><span><i class="b2"></i>2 Rec.</span><span><i class="b3"></i>3 Rec.</span>
            </div>
          </div>
          <div class="chart" id="chart" ${a(3, 'fade')}></div>
        </div>`,
        onEnter(el) { drawChart($('#chart', el)); },
      },
    ];
  }

  /* ---------- BRELIA · GALERÍA ---------- */
  function galeriaSlides() {
    return [{
      name: 'Galería',
      html: `
      <div class="slide__inner gallery">
        <div class="gallery__head">
          <div>
            <p class="kicker" ${a(0)}>Galería</p>
            <h2 class="title" ${a(1)}>Brelia en <em>imágenes</em></h2>
          </div>
          <div class="chips" data-filter-group="gal" ${a(2)}>
            <button class="chip is-on" data-filter="all">Todas</button>
            <button class="chip" data-filter="render">Renders</button>
            <button class="chip" data-filter="real">Obra real</button>
            <button class="chip" data-filter="interior">Interiores</button>
          </div>
        </div>
        <div class="masonry" id="masonry">
          ${B.gallery.map(([src, cat], i) => `
            <button class="masonry__item" data-cat="${cat}" data-i="${i}" ${a(2 + (i % 8) * 0.4, 'rise')}>
              <img src="${src}" alt="" loading="lazy">
              <span>${catLabel(cat)}</span>
            </button>`).join('')}
        </div>
      </div>`,
      onEnter(el) {
        bindFilter(el, 'gal', (f, it) => f === 'all' || it.dataset.cat === f, '#masonry [data-cat]');
        $$('.masonry__item', el).forEach(b => b.addEventListener('click', () => {
          const vis = $$('.masonry__item', el).filter(x => !x.classList.contains('is-hidden'));
          const items = vis.map(x => [B.gallery[+x.dataset.i][0], catLabel(B.gallery[+x.dataset.i][1])]);
          lightbox(items, vis.indexOf(b));
        }));
      },
    }];
  }
  const catLabel = c => ({ render: 'Render conceptual', real: 'Fotografía real', interior: 'Departamento muestra' }[c]);

  const BUILDERS = { menu: menuSlides, intro: introSlides, amenidades: amenidadesSlides, historico: historicoSlides, precios: preciosSlides, galeria: galeriaSlides };

  /* =========================================================
     ROUTER / RENDER
     ========================================================= */
  const stage = $('#stage');
  let currentKey = '';

  function deckKey(s) { return s.view + '/' + (s.section || ''); }

  function buildDeck(s) {
    if (s.view === 'portfolio') return portfolioSlides();
    return BUILDERS[s.section]();
  }

  /* go(): cambia de deck, slide o paso. Un slide puede tener `steps` (pasos internos
     que avanzan con Siguiente) y `onStep(el, k)` para pintarlos. */
  function go(next, { replace = false } = {}) {
    const key = deckKey(next);
    const sameDeck = key === currentKey;
    let delay = 0;
    if (!sameDeck) {
      slides = buildDeck(next);
      next.slide = Math.max(0, Math.min(next.slide, slides.length - 1));
    } else {
      next.slide = Math.max(0, Math.min(next.slide, slides.length - 1));
    }
    const nSteps = slides[next.slide].steps || 1;
    next.step = Math.max(0, Math.min(next.step ?? 0, nSteps - 1));
    if (sameDeck && next.slide === state.slide && next.step === state.step) return;
    const sameSlide = sameDeck && next.slide === state.slide;
    const dir = next.slide >= state.slide ? 1 : -1;
    if (!sameDeck) { delay = renderDeck(next); currentKey = key; }
    Object.assign(state, next);

    if (sameSlide) applyStep();
    else {
      const target = state.slide, myKey = key;
      if (delay) setTimeout(() => { if (currentKey === myKey && state.slide === target) showSlide(target, dir); }, delay);
      else showSlide(state.slide, dir);
    }
    updateChrome();
    const parts = [state.view];
    if (state.view === 'brelia' && state.section !== 'menu') parts.push(state.section);
    if (state.slide || state.step) parts.push(state.slide);
    if (state.step) parts.push(state.step);
    const hash = '#/' + parts.join('/');
    if (location.hash !== hash) history[replace ? 'replaceState' : 'pushState'](null, '', hash);
  }

  function applyStep() {
    const el = $('.deck:not(.deck--out) .slide.is-active', stage);
    const sl = slides[state.slide];
    if (el && sl.onStep && el._entered) sl.onStep(el, state.step);
  }

  function renderDeck(s) {
    const old = $('.deck', stage);
    const deck = document.createElement('div');
    deck.className = 'deck deck--' + (s.section || s.view);
    deck.innerHTML = slides.map((sl, i) => `<section class="slide" data-slide="${i}" aria-label="${sl.name}">${sl.html}</section>`).join('');
    // Cortina: cubre, cambia de deck, descubre
    const HALF = old ? 520 : 0;
    stage.appendChild(deck);
    if (old) {
      $$('.deck', stage).forEach(d => { if (d !== deck && d !== old) d.remove(); });
      $$('.curtain', stage).forEach(c => c.remove());
      deck.classList.add('deck--wait');
      old.classList.add('deck--out');
      const c = document.createElement('div');
      c.className = 'curtain';
      c.innerHTML = '<img src="assets/iso-plp-white.png" alt="">';
      stage.appendChild(c);
      setTimeout(() => { old.remove(); deck.classList.remove('deck--wait'); }, HALF);
      setTimeout(() => c.remove(), 1300);
    }
    return HALF;
  }

  function showSlide(i, dir) {
    const deck = $('.deck:not(.deck--out)', stage);
    $$('.slide', deck).forEach((el, k) => {
      el.classList.toggle('is-active', k === i);
      el.classList.toggle('is-before', k < i);
      el.classList.toggle('is-after', k > i);
      el.setAttribute('aria-hidden', k !== i);
      if (k === i) {
        el.scrollTop = 0;
        el.classList.remove('is-anim'); void el.offsetWidth; el.classList.add('is-anim');
        if (!el._entered && slides[k].onEnter) slides[k].onEnter(el);
        el._entered = true;
        runCounters(el);
        if (slides[k].onShow) slides[k].onShow(el);
        if (slides[k].onStep) slides[k].onStep(el, state.step);
      }
    });
  }

  function updateChrome() {
    // regreso rápido a desarrollos (solo dentro de un desarrollo)
    $('#crumbs').innerHTML = state.view === 'brelia'
      ? `<button data-go="portfolio" class="back-link">← Desarrollos</button>` : '';

    // pestañas de sección
    $('#tabs').innerHTML = state.view === 'brelia'
      ? `<button data-go="menu" class="${state.section === 'menu' ? 'is-on' : ''}">Brelia</button>` +
        SECTIONS.map(s => `<button data-section="${s.id}" class="${state.section === s.id ? 'is-on' : ''}">${s.label}</button>`).join('')
      : '';

    // etiqueta inferior: dónde estoy
    const sec = SECTIONS.find(s => s.id === state.section);
    const where = state.view === 'portfolio' ? 'Península' : (sec ? sec.label : 'Brelia Residences');
    const sl = slides[state.slide];
    const stepTxt = sl.steps ? ` · ${state.step + 1}/${sl.steps}` : '';
    $('#count').innerHTML = sl.picker
      ? `<b>${where}</b> Elige un desarrollo con las flechas`
      : `<b>${where}</b> ${sl.name}${stepTxt}`;
    $('#btnNext span').textContent = sl.picker ? 'Abrir' : 'Siguiente';

    // progreso global (incluye pasos)
    const frac = (state.slide + ((state.step + 1) / (sl.steps || 1))) / slides.length;
    let p;
    if (state.view === 'portfolio') p = frac * 0.15;
    else {
      const si = SECTIONS.findIndex(s => s.id === state.section);
      p = si < 0 ? 0.18 : 0.2 + (si + frac) / SECTIONS.length * 0.8;
    }
    $('#progress').style.width = (p * 100).toFixed(1) + '%';
    document.body.dataset.view = state.view + '-' + (state.section || 'root');
  }

  /* ---------- navegación lineal: todo se recorre con Siguiente / Anterior ---------- */
  const ORDER = () => ['menu', ...SECTIONS.map(s => s.id)];
  function next() {
    const sl = slides[state.slide];
    // En el menú de desarrollos, Siguiente abre el desarrollo seleccionado
    if (sl.picker) { const el = activeSlide(); if (el && el._pick) el._pick.open(); return; }
    if (sl.steps && state.step < sl.steps - 1) return go({ ...state, step: state.step + 1 });
    if (state.slide < slides.length - 1) return go({ ...state, slide: state.slide + 1, step: 0 });
    const order = ORDER(), i = order.indexOf(state.section);
    if (i < order.length - 1) return go({ view: 'brelia', section: order[i + 1], slide: 0, step: 0 });
    bump(1);
  }
  function activeSlide() { return $('.deck:not(.deck--out) .slide.is-active', stage); }

  /* Selector navegable con flechas (sin mouse). Se mueve al vecino más cercano
     en la dirección de la flecha, según la posición real en pantalla. */
  function makePicker(items, onOpen, { onSelect, vertical = false } = {}) {
    let sel = 0;
    const select = i => {
      sel = Math.max(0, Math.min(items.length - 1, i));
      items.forEach((it, k) => it.classList.toggle('is-selected', k === sel));
      onSelect && onSelect(items[sel]);
    };
    const move = (dx, dy) => {
      if (vertical) { if (dy) select(sel + dy); return; }
      const c = items[sel].getBoundingClientRect(), cx = c.left + c.width / 2, cy = c.top + c.height / 2;
      let best = -1, bestScore = Infinity;
      items.forEach((it, k) => {
        if (k === sel) return;
        const r = it.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
        const ddx = x - cx, ddy = y - cy;
        const along = dx ? ddx * dx : ddy * dy;
        if (along <= 4) return;
        const across = dx ? Math.abs(ddy) : Math.abs(ddx);
        const score = along + across * 2.2;
        if (score < bestScore) { bestScore = score; best = k; }
      });
      if (best >= 0) select(best);
      else if (dx) select(sel + dx); // fin de fila: pasa al siguiente/anterior
    };
    items.forEach((it, k) => {
      // mousemove (no mouseenter) para que un mouse quieto no "robe" la selección de las flechas
      it.addEventListener('mousemove', () => { if (sel !== k) select(k); });
      it.addEventListener('click', () => { select(k); onOpen(items[k]); });
    });
    select(0);
    return { move, select, open: () => onOpen(items[sel]) };
  }

  function lastOf(deck) { const s = deck.length - 1; return { slide: s, step: (deck[s].steps || 1) - 1 }; }
  function prev() {
    if (state.step > 0) return go({ ...state, step: state.step - 1 });
    if (state.slide > 0) return go({ ...state, slide: state.slide - 1, step: (slides[state.slide - 1].steps || 1) - 1 });
    if (state.view === 'brelia') {
      const order = ORDER(), i = order.indexOf(state.section);
      if (i > 0) return go({ view: 'brelia', section: order[i - 1], ...lastOf(BUILDERS[order[i - 1]]()) });
      return go({ view: 'portfolio', section: null, slide: 1, step: 0 });
    }
    bump(-1);
  }
  function up() {
    if (state.view === 'brelia' && state.section !== 'menu') return go({ view: 'brelia', section: 'menu', slide: 0, step: 0 });
    if (state.view === 'brelia') return go({ view: 'portfolio', section: null, slide: 1, step: 0 });
    if (state.slide > 0) return go({ ...state, slide: 0, step: 0 });
  }
  function bump(d) {
    const el = $('.slide.is-active');
    if (!el) return;
    el.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-d * 18}px)` }, { transform: 'translateX(0)' }], { duration: 350, easing: 'ease-out' });
  }

  function parseHash() {
    const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (p[0] === 'brelia') {
      const sec = SECTIONS.some(s => s.id === p[1]) ? p[1] : 'menu';
      return sec === 'menu' ? { view: 'brelia', section: 'menu', slide: 0, step: 0 } : { view: 'brelia', section: sec, slide: +p[2] || 0, step: +p[3] || 0 };
    }
    return { view: 'portfolio', section: null, slide: +p[1] || 0, step: 0 };
  }

  /* =========================================================
     COMPONENTES
     ========================================================= */

  /* --- contadores animados --- */
  function runCounters(el) {
    $$('[data-count]', el).forEach(n => {
      const to = parseFloat(n.dataset.count), dec = +(n.dataset.dec || 0);
      const pre = n.dataset.prefix || '', suf = n.dataset.suffix || '', sep = n.dataset.sep;
      const delay = 350, dur = 1500, t0 = performance.now() + delay;
      const fmt = v => pre + (sep ? Math.round(v).toLocaleString('es-MX') : v.toFixed(dec)) + suf;
      n.textContent = fmt(0);
      const tick = t => {
        const k = Math.min(1, Math.max(0, (t - t0) / dur));
        const e = 1 - Math.pow(1 - k, 4);
        n.textContent = fmt(to * e);
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      clearTimeout(n._fin);
      n._fin = setTimeout(() => { n.textContent = fmt(to); }, delay + dur + 150);
    });
  }

  /* --- filtros con chips --- */
  function bindFilter(el, group, test, itemsSel, initial) {
    const wrap = $(`[data-filter-group="${group}"]`, el);
    const apply = f => {
      $$('.chip', wrap).forEach(c => c.classList.toggle('is-on', c.dataset.filter === f));
      $$(itemsSel, el).forEach(it => {
        const show = test(f, it);
        it.classList.toggle('is-hidden', !show);
      });
    };
    $$('.chip', wrap).forEach(c => c.addEventListener('click', () => apply(c.dataset.filter)));
    if (initial) apply(initial);
    return apply;
  }

  /* --- timeline --- */
  function initTimeline(el) {
    const T = B.timeline;
    const media = $('#tlMedia', el), text = $('#tlText', el), sub = $('#tlSub', el), fill = $('#tlFill', el);
    media.innerHTML = T.map((t, i) => t.imgs.map(([src, cap], k) =>
      `<figure data-m="${i}-${k}"><img src="${src}" alt="" loading="lazy"><figcaption>${cap}</figcaption></figure>`).join('')).join('');
    let cur = 0, sk = 0, timer;
    const showImg = (i, k) => {
      sk = k;
      $$('figure', media).forEach(f => f.classList.toggle('is-on', f.dataset.m === `${i}-${k}`));
      $$('i', sub).forEach((b, n) => b.classList.toggle('is-on', n === k));
    };
    const set = i => {
      cur = i;
      const t = T[i];
      text.innerHTML = `<span class="timeline__date">${t.date}</span><h2 class="title">${t.title}</h2><p class="lead small">${t.desc}</p>`;
      text.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,.7,.1,1)' });
      sub.innerHTML = t.imgs.length > 1 ? t.imgs.map(() => `<i></i>`).join('') : '';
      showImg(i, 0);
      $$('.timeline__pt', el).forEach((b, n) => { b.classList.toggle('is-on', n === i); b.classList.toggle('is-past', n < i); });
      fill.style.width = (i / (T.length - 1)) * 100 + '%';
      restart();
    };
    // auto-rotación de imágenes dentro del hito
    const restart = () => {
      clearInterval(timer);
      timer = setInterval(() => {
        if (!el.classList.contains('is-active')) return;
        const n = T[cur].imgs.length;
        if (n > 1) showImg(cur, (sk + 1) % n);
      }, 3800);
    };
    $$('.timeline__pt', el).forEach(b => b.addEventListener('click', () => go({ ...state, step: +b.dataset.tl })));
    $$('figure', media).forEach(f => f.addEventListener('click', () => lightbox(T[cur].imgs, sk)));
    el._tl = { set, get cur() { return cur; }, n: T.length };
  }

  /* --- comparador --- */
  function initCompare(c) {
    const top = $('.compare__top', c), handle = $('.compare__handle', c);
    const set = p => { p = Math.max(0, Math.min(100, p)); top.style.clipPath = `inset(0 ${100 - p}% 0 0)`; handle.style.left = p + '%'; };
    let drag = false;
    const pos = e => { const r = c.getBoundingClientRect(); const x = (e.touches ? e.touches[0].clientX : e.clientX) - r.left; set(x / r.width * 100); };
    c.addEventListener('pointerdown', e => { drag = true; c.setPointerCapture(e.pointerId); pos(e); });
    c.addEventListener('pointermove', e => drag && pos(e));
    c.addEventListener('pointerup', () => drag = false);
    c.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
    c.addEventListener('touchend', e => e.stopPropagation());
    // animación de entrada: barrido
    set(100);
    const t0 = performance.now() + 600;
    const tick = t => { const k = Math.min(1, Math.max(0, (t - t0) / 1600)); set(100 - 50 * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  /* --- scroll por arrastre --- */
  let dragMoved = false;
  function initDragScroll(s) {
    let down = false, x0 = 0, sl = 0;
    s.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; dragMoved = false; x0 = e.clientX; sl = s.scrollLeft; });
    window.addEventListener('pointermove', e => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 5) dragMoved = true; s.scrollLeft = sl - dx; });
    window.addEventListener('pointerup', () => { down = false; setTimeout(() => dragMoved = false, 0); });
    s.addEventListener('wheel', e => { if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { s.scrollLeft += e.deltaY; e.preventDefault(); } }, { passive: false });
    s.addEventListener('touchstart', e => e.stopPropagation(), { passive: true });
    s.addEventListener('touchend', e => e.stopPropagation());
  }

  /* --- inventario --- */
  let invFilter = 'all';
  function initInventory(el) {
    const grid = $('#units', el);
    const render = () => {
      const list = B.units.filter(u => invFilter === 'all' || u.beds === +invFilter).sort((x, y) => x.price - y.price);
      grid.innerHTML = list.map((u, i) => `
        <button class="unit" data-unit="${u.id}" style="--d:${i * 0.35}">
          <span class="unit__id">${u.id}</span>
          <span class="unit__plan unit__plan--photo"><img src="${u.photo}" alt="" loading="lazy"></span>
          <span class="unit__price">${fmtM(u.price)}</span>
          <span class="unit__specs">${u.beds} Rec · ${u.baths} Baños · ${u.parking} Cajón${u.parking > 1 ? 'es' : ''}</span>
          <span class="unit__m2">${u.m2.toFixed(2)} m² <i>${fmtK(u.ppm2)}/m²</i></span>
        </button>`).join('');
      $$('.chip', el).forEach(c => c.classList.toggle('is-on', c.dataset.filter === invFilter));
      $$('[data-unit]', grid).forEach(b => b.addEventListener('click', () => unitModal(b.dataset.unit)));
    };
    $$('[data-filter-group="inv"] .chip', el).forEach(c => c.addEventListener('click', () => { invFilter = c.dataset.filter; render(); }));
    render();
    slides[state.slide].onShow = () => render(); // refresca filtro cuando se entra desde "Resumen"
  }

  function unitModal(id) {
    const u = B.units.find(x => x.id === id);
    openModal(`
      <div class="unit-modal">
        <div class="unit-modal__photo">
          <img id="umMain" src="${u.photo}" alt="Departamento muestra">
          <div class="unit-modal__thumbs">${B.interiors.map(src => `<button data-src="${src}" class="${src === u.photo ? 'is-on' : ''}"><img src="${src}" alt=""></button>`).join('')}</div>
        </div>
        <div class="unit-modal__info">
          <p class="kicker">Brelia Residences · Unidad</p>
          <h3 class="display">${u.id}</h3>
          <p class="unit-modal__price">${fmtMXN(u.price)} <small>MXN</small></p>
          <dl>
            <div><dt>Recámaras</dt><dd>${u.beds}</dd></div>
            <div><dt>Baños</dt><dd>${u.baths}</dd></div>
            <div><dt>Cajones</dt><dd>${u.parking}</dd></div>
            <div><dt>Superficie</dt><dd>${u.m2.toFixed(2)} m²</dd></div>
            <div><dt>Precio por m²</dt><dd>${fmtMXN(u.ppm2)}</dd></div>
          </dl>
          <p class="disclaimer">Precio de lista publicado. Sujeto a cambio y disponibilidad. Fotos del departamento muestra, ilustrativas.</p>
        </div>
      </div>`, 'wide light');
    $$('.unit-modal__thumbs button').forEach(b => b.addEventListener('click', () => {
      $('#umMain').src = b.dataset.src;
      $$('.unit-modal__thumbs button').forEach(x => x.classList.toggle('is-on', x === b));
    }));
  }

  /* --- gráfica precio vs m² (SVG) --- */
  function drawChart(host) {
    const U = B.units;
    const W = 1000, H = 520, m = { l: 80, r: 30, t: 20, b: 56 };
    const x0 = 70, x1 = 145, y0 = 4.5e6, y1 = 9.5e6;
    const X = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r);
    const Y = v => H - m.b - (v - y0) / (y1 - y0) * (H - m.t - m.b);
    const xt = [70, 80, 90, 100, 110, 120, 130, 140], yt = [5e6, 6e6, 7e6, 8e6, 9e6];
    host.innerHTML = `
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Precio contra superficie">
        ${yt.map(v => `<line class="grid" x1="${m.l}" x2="${W - m.r}" y1="${Y(v)}" y2="${Y(v)}"/><text class="ax" x="${m.l - 12}" y="${Y(v) + 4}" text-anchor="end">$${v / 1e6} M</text>`).join('')}
        ${xt.map(v => `<text class="ax" x="${X(v)}" y="${H - m.b + 24}" text-anchor="middle">${v} m²</text>`).join('')}
        <text class="ax ax--t" x="${W - m.r}" y="${H - 8}" text-anchor="end">Superficie</text>
        ${U.map((u, i) => `<circle class="pt b${u.beds}" data-u="${u.id}" cx="${X(u.m2)}" cy="${Y(u.price)}" r="9" style="--d:${i}"/>`).join('')}
      </svg>
      <div class="tip" id="tip" hidden></div>`;
    const tip = $('#tip', host);
    $$('.pt', host).forEach(p => {
      const u = U.find(x => x.id === p.dataset.u);
      p.addEventListener('mouseenter', () => {
        const r = host.getBoundingClientRect(), b = p.getBoundingClientRect();
        tip.innerHTML = `<b>${u.id}</b> · ${u.beds} Rec<br>${fmtM(u.price)} · ${u.m2} m²<br><small>${fmtMXN(u.ppm2)}/m²</small>`;
        tip.style.left = (b.left - r.left + b.width / 2) + 'px';
        tip.style.top = (b.top - r.top) + 'px';
        tip.hidden = false;
      });
      p.addEventListener('mouseleave', () => tip.hidden = true);
      p.addEventListener('click', () => unitModal(u.id));
    });
  }

  /* --- modal & lightbox --- */
  const modal = $('#modal'), modalBody = $('#modalBody');
  let lbState = null;
  function openModal(html, cls = '') {
    modalBody.className = 'modal__body ' + cls;
    modalBody.innerHTML = html;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
  }
  function closeModal() {
    modal.classList.remove('is-open');
    lbState = null;
    setTimeout(() => { modal.hidden = true; modalBody.innerHTML = ''; }, 300);
  }
  $$('[data-close]', modal).forEach(b => b.addEventListener('click', closeModal));

  function lightbox(items, i) {
    lbState = { items, i };
    openModal(`
      <div class="lb">
        <div class="lb__stage"><img id="lbImg" alt=""></div>
        <div class="lb__bar"><span id="lbCap"></span><span id="lbNum"></span></div>
        <button class="lb__nav prev" data-lb-step="-1" aria-label="Anterior"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button class="lb__nav next" data-lb-step="1" aria-label="Siguiente"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>`, 'full');
    $$('[data-lb-step]', modalBody).forEach(b => b.addEventListener('click', () => lbStep(+b.dataset.lbStep)));
    let x0 = null;
    modalBody.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    modalBody.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) lbStep(dx < 0 ? 1 : -1); x0 = null; });
    lbShow();
  }
  function lbShow() {
    const { items, i } = lbState;
    const img = $('#lbImg');
    img.classList.remove('is-in'); void img.offsetWidth;
    img.src = items[i][0];
    img.classList.add('is-in');
    $('#lbCap').textContent = items[i][1] || '';
    $('#lbNum').textContent = `${i + 1} / ${items.length}`;
  }
  function lbStep(d) { if (!lbState) return; lbState.i = (lbState.i + d + lbState.items.length) % lbState.items.length; lbShow(); }

  /* --- toast --- */
  let toastT;
  function toast(msg) {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('is-on'), 2400);
  }

  /* =========================================================
     EVENTOS GLOBALES
     ========================================================= */
  document.addEventListener('click', e => {
    const g = e.target.closest('[data-go]');
    if (g) {
      if (g.dataset.go === 'portfolio') go({ view: 'portfolio', section: null, slide: 1 });
      if (g.dataset.go === 'menu') go({ view: 'brelia', section: 'menu', slide: 0 });
      return;
    }
    const s = e.target.closest('.topbar [data-section]');
    if (s) return go({ view: 'brelia', section: s.dataset.section, slide: 0 });
  });
  $('#btnNext').addEventListener('click', next);
  $('#btnPrev').addEventListener('click', prev);

  const toggleFull = () => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.();
  };

  document.addEventListener('keydown', e => {
    if (e.target.matches('input, select, textarea')) return;
    if (!$('#intro').classList.contains('is-gone')) {
      if (['Enter', ' ', 'ArrowRight'].includes(e.key)) { e.preventDefault(); enter(); }
      return;
    }
    if (lbState) {
      if (e.key === 'ArrowRight') lbStep(1);
      else if (e.key === 'ArrowLeft') lbStep(-1);
      else if (e.key === 'Escape') closeModal();
      return;
    }
    if (modal.classList.contains('is-open')) { if (e.key === 'Escape') closeModal(); return; }

    // Selectores con flechas (menú de desarrollos y menú de Brelia)
    const act = activeSlide(), sl = slides[state.slide];
    const DIRS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (act && act._pick) {
      if (sl.picker && DIRS[e.key]) { e.preventDefault(); act._pick.move(...DIRS[e.key]); return; }
      if (!sl.picker && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); act._pick.move(...DIRS[e.key]); return; }
      if (e.key === 'Enter') { e.preventDefault(); act._pick.open(); return; }
    }

    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case ' ': case 'Enter': e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': case 'Backspace': e.preventDefault(); prev(); break;
      case 'Escape': up(); break;
      case 'Home': go({ view: 'portfolio', section: null, slide: 0 }); break;
      case 'f': case 'F': toggleFull(); break;
      case 'm': case 'M': case '0': go({ view: 'brelia', section: 'menu', slide: 0 }); break;
      default:
        if (/^[1-9]$/.test(e.key) && SECTIONS[+e.key - 1]) go({ view: 'brelia', section: SECTIONS[+e.key - 1].id, slide: 0 });
    }
  });

  // swipe en el escenario
  let sx = null, sy = null;
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? next : prev)();
    sx = null;
  });

  window.addEventListener('popstate', () => go(parseHash(), { replace: true }));

  /* ---------- INTRO ---------- */
  function enter() {
    const intro = $('#intro');
    if (intro.classList.contains('is-gone')) return;
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    intro.classList.add('is-leaving');
    $('#app').hidden = false;
    const start = location.hash.length > 2 ? parseHash() : { view: 'portfolio', section: null, slide: 0 };
    go(start, { replace: true });
    setTimeout(() => intro.classList.add('is-gone'), 900);
  }
  $('#introEnter').addEventListener('click', enter);

  // si se abre con un hash (ej. #/brelia/precios) saltar intro
  if (location.hash.length > 2) { $('#intro').classList.add('is-gone'); $('#app').hidden = false; go(parseHash(), { replace: true }); }

  /* ---------- Puntero de presentación ----------
     Punto luminoso que sigue al mouse (como un láser). Se oculta al quedarse quieto
     o al usar el teclado, para que no se perciba como un mouse. */
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const p = document.createElement('div');
    p.className = 'pointer';
    p.innerHTML = '<span class="pointer__ring"></span><span class="pointer__dot"></span>';
    document.body.appendChild(p);
    let tx = 0, ty = 0, x = 0, y = 0, idle;
    const HOT = 'button, a, [data-lb], .carousel__slide img, .timeline__media figure, .compare, .masonry__item, .pt';
    const loop = () => { x += (tx - x) * .35; y += (ty - y) * .35; p.style.transform = 'translate(' + x + 'px, ' + y + 'px)'; requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
    document.addEventListener('mousemove', e => {
      tx = e.clientX; ty = e.clientY;
      p.classList.add('is-on');
      p.classList.toggle('is-hot', !!e.target.closest(HOT));
      clearTimeout(idle); idle = setTimeout(() => p.classList.remove('is-on'), 2200);
    });
    document.addEventListener('mousedown', () => p.classList.add('is-down'));
    document.addEventListener('mouseup', () => p.classList.remove('is-down'));
    document.addEventListener('keydown', () => p.classList.remove('is-on'));
    document.addEventListener('mouseleave', () => p.classList.remove('is-on'));
  }

  // precarga ligera de imágenes clave
  window.addEventListener('load', () => {
    ['assets/brelia/r-hero.webp', 'assets/brelia/r-aerea.webp', ...SECTIONS.map(s => s.img)].forEach(src => { const i = new Image(); i.src = src; });
  });
})();
