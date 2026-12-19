(() => {
  'use strict';

  /* ============================================================
     DADOS DOS PLANETAS
     ============================================================ */
  const PLANETS = [
    {
      id: 'mercurio',
      name: 'Mercúrio',
      type: 'Planeta rochoso',
      color: '#b4a48f',
      rotation: '58,6 dias',
      rotationNote: '≈ 1 408 horas · um dia muito longo',
      translation: '88 dias',
      translationNote: '0,24 ano terrestre',
      temperature: '167 °C',
      temperatureNote: 'de −173 °C a 427 °C',
      mass: '0,055',
      massNote: '5,5% da massa da Terra',
      distance: '57,9 milhões',
      distanceNote: 'km do Sol · 0,39 UA',
      diameter: '4 879 km',
      diameterNote: '0,38× o diâmetro da Terra',
      tilt: 0.03,
      scale: 0.82,
      spin: 0.07,
      rings: false
    },
    {
      id: 'venus',
      name: 'Vénus',
      type: 'Planeta rochoso',
      color: '#e2bd76',
      rotation: '243 dias',
      rotationNote: 'retrógrado · ≈ 5 832 horas',
      translation: '224,7 dias',
      translationNote: '0,62 ano terrestre',
      temperature: '464 °C',
      temperatureNote: 'o planeta mais quente',
      mass: '0,815',
      massNote: '81,5% da massa da Terra',
      distance: '108,2 milhões',
      distanceNote: 'km do Sol · 0,72 UA',
      diameter: '12 104 km',
      diameterNote: '0,95× o diâmetro da Terra',
      tilt: 177.4,
      scale: 0.98,
      spin: -0.03,
      rings: false
    },
    {
      id: 'terra',
      name: 'Terra',
      type: 'Planeta rochoso',
      color: '#5aa2e8',
      rotation: '23 h 56 min',
      rotationNote: '1 dia sideral',
      translation: '365,25 dias',
      translationNote: '1 ano terrestre',
      temperature: '15 °C',
      temperatureNote: 'média global à superfície',
      mass: '1',
      massNote: 'planeta de referência',
      distance: '149,6 milhões',
      distanceNote: 'km do Sol · 1 UA',
      diameter: '12 742 km',
      diameterNote: 'o nosso planeta',
      tilt: 23.4,
      scale: 1,
      spin: 0.22,
      rings: false
    },
    {
      id: 'marte',
      name: 'Marte',
      type: 'Planeta rochoso',
      color: '#d4683f',
      rotation: '24 h 37 min',
      rotationNote: '≈ 1 dia marciano',
      translation: '687 dias',
      translationNote: '1,88 anos terrestres',
      temperature: '−65 °C',
      temperatureNote: 'média global',
      mass: '0,107',
      massNote: '10,7% da massa da Terra',
      distance: '227,9 milhões',
      distanceNote: 'km do Sol · 1,52 UA',
      diameter: '6 779 km',
      diameterNote: '0,53× o diâmetro da Terra',
      tilt: 25.2,
      scale: 0.88,
      spin: 0.21,
      rings: false
    },
    {
      id: 'jupiter',
      name: 'Júpiter',
      type: 'Gigante gasoso',
      color: '#d9a468',
      rotation: '9 h 56 min',
      rotationNote: 'o dia mais curto do Sistema Solar',
      translation: '11,86 anos',
      translationNote: '≈ 4 333 dias',
      temperature: '−110 °C',
      temperatureNote: 'no topo das nuvens',
      mass: '317,8',
      massNote: '317,8× a massa da Terra',
      distance: '778,5 milhões',
      distanceNote: 'km do Sol · 5,20 UA',
      diameter: '139 820 km',
      diameterNote: '10,97× o diâmetro da Terra',
      tilt: 3.1,
      scale: 1.32,
      spin: 0.45,
      rings: false
    },
    {
      id: 'saturno',
      name: 'Saturno',
      type: 'Gigante gasoso',
      color: '#e5cf95',
      rotation: '10 h 42 min',
      rotationNote: 'rápido, apesar do tamanho',
      translation: '29,46 anos',
      translationNote: '≈ 10 759 dias',
      temperature: '−140 °C',
      temperatureNote: 'no topo das nuvens',
      mass: '95,2',
      massNote: '95,2× a massa da Terra',
      distance: '1,43 mil milhões',
      distanceNote: 'km do Sol · 9,54 UA',
      diameter: '116 460 km',
      diameterNote: '9,14× o diâmetro da Terra',
      tilt: 26.7,
      scale: 1.05,
      spin: 0.38,
      rings: true
    },
    {
      id: 'urano',
      name: 'Úrano',
      type: 'Gigante gelado',
      color: '#8fe0e4',
      rotation: '17 h 14 min',
      rotationNote: 'retrógrado · roda «deitado»',
      translation: '84 anos',
      translationNote: '84,01 anos terrestres',
      temperature: '−195 °C',
      temperatureNote: 'atmosfera gelada',
      mass: '14,5',
      massNote: '14,5× a massa da Terra',
      distance: '2,87 mil milhões',
      distanceNote: 'km do Sol · 19,19 UA',
      diameter: '50 724 km',
      diameterNote: '3,98× o diâmetro da Terra',
      tilt: 97.8,
      scale: 1.1,
      spin: -0.12,
      rings: false
    },
    {
      id: 'neptuno',
      name: 'Neptuno',
      type: 'Gigante gelado',
      color: '#5b7fe0',
      rotation: '16 h 6 min',
      rotationNote: 'dia curto e ventos fortes',
      translation: '164,8 anos',
      translationNote: '≈ 60 190 dias',
      temperature: '−200 °C',
      temperatureNote: 'ventos até 2 100 km/h',
      mass: '17,1',
      massNote: '17,1× a massa da Terra',
      distance: '4,50 mil milhões',
      distanceNote: 'km do Sol · 30,07 UA',
      diameter: '49 244 km',
      diameterNote: '3,86× o diâmetro da Terra',
      tilt: 28.3,
      scale: 1.08,
      spin: 0.17,
      rings: false
    }
  ];

  const RINGS = {
    mercurio: [],
    venus: [],
    terra: [],
    marte: [],
    jupiter: [
      { name: 'Halo', note: 'Anel interior e difuso, feito de poeiras finas.' },
      { name: 'Principal', note: 'O anel mais visível de Júpiter.' },
      { name: 'Amalteia', note: 'Anel exterior largo e ténue, ligado à lua Amalteia.' },
      { name: 'Tebe', note: 'O anel mais exterior e ténue de Júpiter.' }
    ],
    saturno: [
      { name: 'Anel D', note: 'O mais interior de todos, muito ténue.', radii: [1.10, 1.16, 0.18] },
      { name: 'Anel C', note: 'Ténue, entre os anéis D e B.', radii: [1.16, 1.30, 0.32] },
      { name: 'Anel B', note: 'O mais largo e brilhante de Saturno.', radii: [1.30, 1.48, 0.8] },
      { name: 'Divisão de Cassini', note: 'A grande fenda entre os anéis B e A.', radii: [1.48, 1.51, 0.06] },
      { name: 'Anel A', note: 'Contém a Divisão de Encke, uma fenda estreita.', radii: [1.51, 1.63, 0.5] },
      { name: 'Anel F', note: 'Estreito, ondulado e com pequenas estruturas.', radii: [1.67, 1.69, 0.4] },
      { name: 'Anel G', note: 'Anel ténue de poeiras, além do F.', radii: [1.73, 1.77, 0.16] },
      { name: 'Anel E', note: 'Enorme e difuso, o mais exterior dos anéis principais.', radii: [1.80, 1.90, 0.08] }
    ],
    urano: [
      { name: 'Anel 6', note: 'Anel fino e escuro.' },
      { name: 'Anel 5', note: 'Anel fino e escuro.' },
      { name: 'Anel 4', note: 'Anel fino e escuro.' },
      { name: 'Anel α', note: 'Anel fino e escuro.' },
      { name: 'Anel β', note: 'Anel fino e escuro.' },
      { name: 'Anel η', note: 'Anel fino e escuro.' },
      { name: 'Anel γ', note: 'Anel fino e escuro.' },
      { name: 'Anel δ', note: 'Anel fino e escuro.' },
      { name: 'Anel λ', note: 'Anel fino e escuro.' },
      { name: 'Anel ε', note: 'O anel mais brilhante de Úrano.' },
      { name: 'Anel ν', note: 'Anel fino e escuro.' },
      { name: 'Anel μ', note: 'Anel fino e escuro.' }
    ],
    neptuno: [
      { name: 'Galle', note: 'Anel interior, largo e ténue.' },
      { name: 'Le Verrier', note: 'Anel estreito e ténue.' },
      { name: 'Lassell', note: 'Anel estreito, com arcos brilhantes.' },
      { name: 'Arago', note: 'Anel fino de poeiras.' },
      { name: 'Adams', note: 'O mais marcado, com os arcos Liberté, Égalité e Fraternité.' }
    ]
  };

  const PLANET_DETAILS = {
    mercurio: {
      estrutura: 'Núcleo metálico enorme (cerca de 85% do raio), manto fino e crosta rochosa.',
      superficie: 'Cheia de crateras, com escarpas e planícies vulcânicas; quase sem proteção atmosférica.',
      atmosfera: 'Exosfera muito ténue de oxigénio, sódio e hidrogénio.',
      magnetosfera: 'Campo magnético fraco (≈1% do terrestre), pequeno e assimétrico.'
    },
    venus: {
      estrutura: 'Núcleo de ferro, manto rochoso espesso e crosta basáltica.',
      superficie: 'Vulcões, planaltos e planícies basálticas; 464 °C e pressão 92× a da Terra.',
      atmosfera: 'Muito densa: 96% dióxido de carbono e nuvens de ácido sulfúrico; efeito de estufa extremo.',
      magnetosfera: 'Não tem campo magnético próprio; o vento solar forma uma cauda magnética induzida.'
    },
    terra: {
      estrutura: 'Núcleo interno sólido, núcleo externo líquido, manto e crosta.',
      superficie: '71% oceanos e 29% continentes, com crosta dividida em placas tectónicas.',
      atmosfera: '78% azoto e 21% oxigénio; protege a vida e regula a temperatura.',
      magnetosfera: 'Campo dipolar forte, gerado pelo núcleo líquido, que desvia o vento solar.'
    },
    marte: {
      estrutura: 'Núcleo de ferro e níquel, manto rochoso e crosta espessa.',
      superficie: 'Desertos de óxido de ferro, vulcões como o Olympus Mons e o canhão Valles Marineris.',
      atmosfera: 'Muito ténue: 95% dióxido de carbono, com menos de 1% da pressão terrestre.',
      magnetosfera: 'Sem campo magnético global; partes da crosta antiga continuam magnetizadas.'
    },
    jupiter: {
      estrutura: 'Núcleo rochoso denso, hidrogénio metálico líquido e manto de hidrogénio.',
      superficie: 'Não tem superfície sólida: nuvens em faixas e a Grande Mancha Vermelha.',
      atmosfera: 'Cerca de 90% hidrogénio e 10% hélio, com amónia e água nas nuvens.',
      magnetosfera: 'A maior do Sistema Solar, milhares de vezes mais forte que a da Terra.'
    },
    saturno: {
      estrutura: 'Núcleo rochoso, hidrogénio metálico e hélio; é o menos denso dos planetas.',
      superficie: 'Não tem superfície sólida: faixas de nuvens douradas e o grande sistema de anéis.',
      atmosfera: '96% hidrogénio e 3% hélio, com ventos muito rápidos.',
      magnetosfera: 'Campo magnético quase alinhado com o eixo de rotação e auroras nos polos.'
    },
    urano: {
      estrutura: 'Núcleo rochoso, manto gelado de água, amónia e metano, e atmosfera de hidrogénio.',
      superficie: 'Não tem superfície sólida; o metano nas nuvens dá-lhe a cor azul-esverdeada.',
      atmosfera: '83% hidrogénio, 15% hélio e metano; tem a atmosfera mais fria do Sistema Solar.',
      magnetosfera: 'Campo inclinado cerca de 59° em relação ao eixo de rotação, o que é muito invulgar.'
    },
    neptuno: {
      estrutura: 'Núcleo rochoso e manto gelado, semelhante ao de Úrano.',
      superficie: 'Não tem superfície sólida; azul intenso com manchas escuras e nuvens brancas.',
      atmosfera: '80% hidrogénio, 19% hélio e metano; ventos até 2 100 km/h.',
      magnetosfera: 'Campo fortemente inclinado em relação ao eixo, com auroras já detetadas.'
    }
  };

  const DETAIL_TOPICS = [
    { id: 'estrutura', label: 'Estrutura' },
    { id: 'superficie', label: 'Superfície' },
    { id: 'atmosfera', label: 'Atmosfera' },
    { id: 'magnetosfera', label: 'Magnetosfera' }
  ];
  let activeDetail = 0;

  const MOON_SETS = {
    mercurio: [],
    venus: [],
    terra: ['Lua'],
    marte: ['Fobos', 'Deimos'],
    jupiter: ['Io', 'Europa', 'Ganímedes', 'Calisto', 'Amalteia', 'Himalia', 'Elara', 'Pasífae'],
    saturno: ['Mimas', 'Encélado', 'Tétis', 'Dione', 'Reia', 'Titã', 'Hipérion', 'Jápeto', 'Febe'],
    urano: ['Miranda', 'Ariel', 'Úmbriel', 'Titânia', 'Oberon', 'Puck', 'Sycorax'],
    neptuno: ['Naiad', 'Galatea', 'Proteu', 'Tritão', 'Nereida']
  };

  const MOON_SIZES = {
    'Lua': 0.06, 'Fobos': 0.035, 'Deimos': 0.028,
    'Io': 0.045, 'Europa': 0.042, 'Ganímedes': 0.055, 'Calisto': 0.052, 'Amalteia': 0.028,
    'Mimas': 0.032, 'Encélado': 0.036, 'Tétis': 0.04, 'Dione': 0.042, 'Reia': 0.046, 'Titã': 0.062,
    'Miranda': 0.032, 'Ariel': 0.042, 'Úmbriel': 0.04, 'Titânia': 0.048, 'Oberon': 0.046,
    'Proteu': 0.032, 'Tritão': 0.05, 'Nereida': 0.028
  };

  // raios médios reais (km) - usados para dar proporções plausíveis
  const MOON_RADII = {
    'Lua': 1737, 'Fobos': 11.1, 'Deimos': 6.2,
    'Io': 1821.6, 'Europa': 1560.8, 'Ganímedes': 2634.1, 'Calisto': 2410.3, 'Amalteia': 83.5,
    'Himalia': 85, 'Elara': 43, 'Pasífae': 30,
    'Mimas': 198.2, 'Encélado': 252.1, 'Tétis': 531.1, 'Dione': 561.4, 'Reia': 763.8,
    'Titã': 2574.7, 'Hipérion': 135, 'Jápeto': 734.5, 'Febe': 106.5,
    'Miranda': 235.8, 'Ariel': 578.9, 'Úmbriel': 584.7, 'Titânia': 788.9, 'Oberon': 761.4,
    'Puck': 81, 'Sycorax': 75,
    'Naiad': 33, 'Galatea': 88, 'Proteu': 210, 'Tritão': 1353.4, 'Nereida': 170
  };

  function moonRadius(name) {
    return MOON_RADII[name] || 6;
  }

  function moonSize(name) {
    if (MOON_SIZES[name]) return MOON_SIZES[name];
    return clamp(0.016 + 0.052 * Math.pow(moonRadius(name) / 2575, 0.6), 0.014, 0.07);
  }

  const IRREGULAR_MOONS = ['Fobos', 'Deimos', 'Amalteia', 'Himalia', 'Elara', 'Pasífae', 'Hipérion', 'Febe', 'Puck', 'Sycorax', 'Naiad', 'Galatea', 'Proteu', 'Nereida'];

  function isIrregularMoon(name) {
    return IRREGULAR_MOONS.includes(name) || moonRadius(name) < 150;
  }

  const STAT_KEYS = ['rotation', 'translation', 'temperature', 'mass', 'distance', 'diameter'];
  const RING_INNER = 1.12;
  const RING_OUTER = 1.6;

  /* ============================================================
     UTILITÁRIOS
     ============================================================ */
  const $ = (selector) => document.querySelector(selector);
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  function hexToRgba(hex, alpha) {
    let h = hex.replace('#', '');
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const n = parseInt(h, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }

  function hashString(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6D2B79F5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ============================================================
     INTERFACE
     ============================================================ */
  const tabsEl = $('#planet-tabs');
  const tabButtons = PLANETS.map((planet, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'planet-tab';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', 'false');
    button.innerHTML = `<span class="dot" style="--dot:${planet.color}"></span><span>${planet.name}</span>`;
    button.addEventListener('click', () => selectPlanet(index));
    tabsEl.appendChild(button);
    return button;
  });

  const detailTabsEl = $('#details-tabs');
  const detailButtons = DETAIL_TOPICS.map((topic, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'detail-tab';
    button.setAttribute('role', 'tab');
    button.textContent = topic.label;
    button.addEventListener('click', () => {
      activeDetail = index;
      updateDetails(currentPlanet);
    });
    detailTabsEl.appendChild(button);
    return button;
  });

  let currentIndex = 2; // começa na Terra
  let currentPlanet = PLANETS[currentIndex];
  let ringIndex = 0;
  let selectedMoonName = null;
  let moonViewName = null;

  // Objetos globais para nuvens e atmosfera (acessíveis por update3D e animate)
  const cloudMeshes = {};
  const atmosphereMeshes = {};
  let currentCloudMesh = null;
  let currentAtmMesh = null;

  function pulse(el) {
    el.classList.remove('swap');
    void el.offsetWidth;
    el.classList.add('swap');
  }

  function moonsOf(planet) {
    const all = (window.SOLAR_MOONS && window.SOLAR_MOONS[planet.id]) || [];
    // remove as que só têm designação provisória (ex.: S2023_S_61)
    return all.filter((name) => !/^S\d{4}/.test(name));
  }

  function selectPlanet(index) {
    currentIndex = (index + PLANETS.length) % PLANETS.length;
    const planet = PLANETS[currentIndex];
    currentPlanet = planet;
    selectedMoonName = null;
    exitMoonViewUI();

    const root = document.documentElement.style;
    root.setProperty('--accent', planet.color);
    root.setProperty('--accent-soft', hexToRgba(planet.color, 0.22));
    root.setProperty('--accent-faint', hexToRgba(planet.color, 0.09));

    tabButtons.forEach((button, i) => {
      button.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
    });

    $('#planet-name').textContent = planet.name;
    $('#planet-type').textContent = planet.type;
    $('#selection-label').textContent = 'Clica no planeta ou numa lua para ver o nome';

    STAT_KEYS.forEach((key) => {
      const valueEl = $('#stat-' + key);
      const noteEl = $('#note-' + key);
      valueEl.textContent = planet[key];
      noteEl.textContent = planet[key + 'Note'] || '';
      pulse(valueEl);
      pulse(noteEl);
    });

    renderMoons(planet);
    renderRings(planet);
    updateDetails(planet);
    update3D(planet);
  }

  function updateDetails(planet) {
    const info = PLANET_DETAILS[planet.id] || {};
    $('#details-planet').textContent = planet.name;
    detailButtons.forEach((button, index) => {
      button.setAttribute('aria-selected', index === activeDetail ? 'true' : 'false');
    });
    const textEl = $('#details-text');
    textEl.textContent = info[DETAIL_TOPICS[activeDetail].id] || 'Sem informação disponível.';
    pulse(textEl);
  }

  /* ---- satélites ---- */

  function renderMoons(planet) {
    const moons = moonsOf(planet);
    $('#moons-planet').textContent = planet.name;
    $('#moons-count').textContent = moons.length;

    const copy = $('#moons-copy');
    if (!moons.length) {
      copy.textContent = `${planet.name} não tem satélites naturais.`;
    } else {
      const resumo = moons.length === 1
        ? `${planet.name} tem 1 satélite natural.`
        : `${planet.name} tem ${moons.length} satélites naturais com nome oficial.`;
      copy.textContent = `${resumo} Clica num nome para o veres em 3D.`;
    }

    const toggle = $('#moons-toggle');
    const box = $('#moons-box');
    const list = $('#moons-list');
    const filter = $('#moons-filter');

    list.innerHTML = '';
    moons.forEach((name) => {
      const li = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'moon-pill';
      button.dataset.name = name;
      button.textContent = name;
      button.addEventListener('click', () => selectMoon(name));
      li.appendChild(button);
      list.appendChild(li);
    });

    toggle.hidden = moons.length === 0;
    toggle.setAttribute('aria-expanded', 'false');
    $('#moons-toggle-label').textContent = 'Mostrar os nomes';
    box.hidden = true;
    filter.value = '';
    list.querySelectorAll('li').forEach((li) => { li.hidden = false; });
  }

  function selectMoon(name) {
    selectedMoonName = name;
    const inScene = moonGroup && moonGroup.children.some((moon) => moon.userData.name === name);
    if (!inScene) buildMoons(currentPlanet);
    highlightMoon(name);
    showSelection({ kind: 'moon', name });
    openMoonView(name);
  }

  function exitMoonViewUI() {
    moonViewName = null;
    const stage = document.querySelector('.stage');
    if (stage) stage.classList.remove('moon-mode');
    const bar = $('#moon-view-bar');
    if (bar) bar.hidden = true;
  }

  function showSelection(picked) {
    const label = $('#selection-label');
    if (picked.kind === 'moon') {
      label.textContent = `${picked.name} · satélite de ${currentPlanet.name}`;
      document.querySelectorAll('.moon-pill').forEach((pill) => {
        pill.classList.toggle('selected', pill.dataset.name === picked.name);
      });
    } else {
      label.textContent = `${picked.name} · ${currentPlanet.type.toLowerCase()}`;
    }
    pulse(label);
  }

  /* ---- anéis ---- */

  function renderRings(planet) {
    const rings = RING_DETAILS[planet.id] || [];
    $('#rings-planet').textContent = planet.name;
    $('#rings-count').textContent = rings.length;
    ringIndex = -1; // -1 = todos os anéis

    const chips = $('#ring-chips');
    chips.innerHTML = '';
    if (rings.length) {
      const all = document.createElement('button');
      all.type = 'button';
      all.className = 'ring-chip';
      all.textContent = 'Todos';
      all.addEventListener('click', () => {
        ringIndex = -1;
        updateRingView(planet);
      });
      chips.appendChild(all);
    }
    rings.forEach((ring, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'ring-chip';
      button.textContent = ring.name;
      button.addEventListener('click', () => {
        ringIndex = i;
        updateRingView(planet);
      });
      chips.appendChild(button);
    });

    updateRingView(planet);
  }

  function updateRingView(planet) {
    const rings = RING_DETAILS[planet.id] || [];
    const nameEl = $('#ring-name');
    const noteEl = $('#ring-note');
    const prev = $('#ring-prev');
    const next = $('#ring-next');

    if (!rings.length) {
      nameEl.textContent = 'Sem anéis';
      noteEl.textContent = `${planet.name} não tem sistema de anéis.`;
      prev.disabled = true;
      next.disabled = true;
    } else if (ringIndex < 0) {
      nameEl.textContent = 'Todos os anéis';
      noteEl.textContent = 'Usa as setas ou clica num anel para o isolar no 3D.';
      prev.disabled = false;
      next.disabled = false;
    } else {
      ringIndex = (ringIndex + rings.length) % rings.length;
      nameEl.textContent = rings[ringIndex].name;
      noteEl.textContent = rings[ringIndex].note || '';
      prev.disabled = rings.length < 2;
      next.disabled = rings.length < 2;
    }

    document.querySelectorAll('.ring-chip').forEach((chip, i) => {
      const ativo = rings.length > 0 && ((ringIndex < 0 && i === 0) || (ringIndex >= 0 && i === ringIndex + 1));
      chip.classList.toggle('active', ativo);
    });

    if (!rings.length) return;
    if (ringIndex < 0) showAllRings();
    else showRingDetail(planet, rings[ringIndex]);
  }

  $('#ring-prev').addEventListener('click', () => {
    const total = (RINGS[currentPlanet.id] || []).length;
    if (!total) return;
    ringIndex = ringIndex < 0 ? total - 1 : ringIndex - 1;
    updateRingView(currentPlanet);
  });

  $('#ring-next').addEventListener('click', () => {
    const total = (RINGS[currentPlanet.id] || []).length;
    if (!total) return;
    ringIndex = ringIndex < 0 ? 0 : ringIndex + 1;
    updateRingView(currentPlanet);
  });

  $('#moon-back').addEventListener('click', closeMoonView);

  $('#moons-toggle').addEventListener('click', () => {
    const box = $('#moons-box');
    const willOpen = box.hidden;
    box.hidden = !willOpen;
    $('#moons-toggle').setAttribute('aria-expanded', String(willOpen));
    $('#moons-toggle-label').textContent = willOpen ? 'Ocultar os nomes' : 'Mostrar os nomes';
    if (willOpen) $('#moons-filter').focus();
  });

  $('#moons-filter').addEventListener('input', (event) => {
    const query = event.target.value.trim().toLowerCase();
    document.querySelectorAll('#moons-list li').forEach((li) => {
      const name = li.querySelector('.moon-pill').textContent.toLowerCase();
      li.hidden = Boolean(query) && !name.includes(query);
    });
  });

  /* ============================================================
     TEXTURAS PROCEDURAIS (fallback sem imagens)
     ============================================================ */
  function makePlanetCanvas(planet) {
    const W = 1024;
    const H = 512;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const rand = mulberry32(hashString(planet.id));

    const blob = (x, y, rx, ry, color, alpha, angle) => {
      ctx.fillStyle = color;
      ctx.globalAlpha = alpha;
      for (const offset of [-W, 0, W]) {
        if (x + offset + rx < 0 || x + offset - rx > W) continue;
        ctx.beginPath();
        ctx.ellipse(x + offset, y, rx, ry, angle || 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const bands = (stops, count) => {
      const gradient = ctx.createLinearGradient(0, 0, 0, H);
      stops.forEach((color, i) => gradient.addColorStop(i / (stops.length - 1), color));
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < count; i++) {
        const y = rand() * H;
        const thickness = 4 + rand() * 30;
        ctx.globalAlpha = 0.06 + rand() * 0.18;
        ctx.fillStyle = stops[Math.floor(rand() * stops.length)];
        const amp = 1 + rand() * 5;
        const freq = 0.003 + rand() * 0.012;
        const phase = rand() * Math.PI * 2;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 10) {
          const yy = y + Math.sin(x * freq + phase) * amp;
          if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
        }
        for (let x = W; x >= 0; x -= 10) {
          const yy = y + thickness + Math.sin(x * freq + phase) * amp;
          ctx.lineTo(x, yy);
        }
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    if (planet.id === 'mercurio') {
      const gradient = ctx.createLinearGradient(0, 0, 0, H);
      gradient.addColorStop(0, '#8f867a');
      gradient.addColorStop(0.5, '#7b7266');
      gradient.addColorStop(1, '#8f867a');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 18; i++) {
        blob(rand() * W, rand() * H, 40 + rand() * 150, 30 + rand() * 90,
          rand() < 0.5 ? '#6f665b' : '#a49a8b', 0.1 + rand() * 0.12);
      }

      for (let i = 0; i < 170; i++) {
        const x = rand() * W;
        const y = rand() * H;
        const r = 2 + Math.pow(rand(), 2) * 20;
        const crater = (xx) => {
          ctx.fillStyle = 'rgba(48,43,38,0.20)';
          ctx.beginPath(); ctx.arc(xx, y, r, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(255,246,232,0.13)';
          ctx.beginPath(); ctx.arc(xx - r * 0.18, y - r * 0.18, r * 0.8, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(40,36,32,0.16)';
          ctx.beginPath(); ctx.arc(xx + r * 0.12, y + r * 0.12, r * 0.62, 0, Math.PI * 2); ctx.fill();
        };
        crater(x);
        if (x < r) crater(x + W);
        if (x > W - r) crater(x - W);
      }
    }

    else if (planet.id === 'venus') {
      bands(['#d9b26a', '#efd9a6', '#cf9f52', '#e9cd92', '#c9974a', '#e2c184'], 46);
      for (let i = 0; i < 34; i++) {
        blob(rand() * W, rand() * H, 90 + rand() * 220, 12 + rand() * 34,
          rand() < 0.5 ? '#f7e7bd' : '#b8843d', 0.06 + rand() * 0.1, (rand() - 0.5) * 0.2);
      }
    }

    else if (planet.id === 'terra') {
      const gradient = ctx.createLinearGradient(0, 0, 0, H);
      gradient.addColorStop(0, '#123c6b');
      gradient.addColorStop(0.5, '#1f6aa8');
      gradient.addColorStop(1, '#123c6b');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 20; i++) {
        blob(rand() * W, rand() * H, 60 + rand() * 140, 30 + rand() * 70, '#0e3560', 0.12);
      }

      const continent = (nx, ny, size, color) => {
        const cx = nx * W;
        const cy = ny * H;
        const n = 46 + Math.floor(rand() * 40);
        for (let i = 0; i < n; i++) {
          const angle = rand() * Math.PI * 2;
          const dist = Math.pow(rand(), 0.55) * size;
          blob(
            cx + Math.cos(angle) * dist * 1.7,
            cy + Math.sin(angle) * dist * 0.9,
            size * (0.08 + rand() * 0.17),
            size * (0.05 + rand() * 0.12),
            color,
            0.35 + rand() * 0.4
          );
        }
      };

      continent(0.17, 0.3, 62, '#3d7a3f');
      continent(0.29, 0.62, 34, '#4b8144');
      continent(0.5, 0.34, 46, '#4f8041');
      continent(0.55, 0.55, 64, '#5b8b47');
      continent(0.68, 0.33, 80, '#487a3c');
      continent(0.8, 0.62, 30, '#6d8a4a');
      continent(0.4, 0.18, 26, '#c9d6c2');

      for (let i = 0; i < 10; i++) {
        blob(0.52 * W + (rand() - 0.5) * 120, 0.5 * H + (rand() - 0.5) * 70,
          10 + rand() * 26, 6 + rand() * 16, '#b89a5e', 0.2);
        blob(0.8 * W + (rand() - 0.5) * 60, 0.62 * H + (rand() - 0.5) * 40,
          8 + rand() * 20, 5 + rand() * 12, '#b89a5e', 0.2);
      }

      ctx.fillStyle = 'rgba(238,246,255,0.92)';
      ctx.beginPath(); ctx.ellipse(W / 2, 0, W * 0.62, H * 0.055, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(238,246,255,0.95)';
      ctx.beginPath(); ctx.ellipse(W / 2, H, W * 0.7, H * 0.085, 0, 0, Math.PI * 2); ctx.fill();

      for (let i = 0; i < 90; i++) {
        blob(rand() * W, rand() * H, 30 + rand() * 110, 4 + rand() * 12,
          '#ffffff', 0.05 + rand() * 0.09);
      }
    }

    else if (planet.id === 'marte') {
      const gradient = ctx.createLinearGradient(0, 0, 0, H);
      gradient.addColorStop(0, '#a34a2c');
      gradient.addColorStop(0.5, '#b95c36');
      gradient.addColorStop(1, '#a34a2c');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, W, H);

      for (let i = 0; i < 26; i++) {
        blob(rand() * W, rand() * H, 30 + rand() * 120, 18 + rand() * 70,
          rand() < 0.55 ? '#7d3620' : '#d98455', 0.1 + rand() * 0.14);
      }

      for (let i = 0; i < 70; i++) {
        const x = rand() * W;
        const y = rand() * H;
        const r = 2 + rand() * 10;
        blob(x, y, r, r, '#5f2a18', 0.18);
        blob(x - r * 0.2, y - r * 0.2, r * 0.75, r * 0.75, '#e09a6b', 0.12);
      }

      ctx.fillStyle = 'rgba(244,240,232,0.9)';
      ctx.beginPath(); ctx.ellipse(W / 2, 0, W * 0.35, H * 0.05, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(W / 2, H, W * 0.3, H * 0.04, 0, 0, Math.PI * 2); ctx.fill();
    }

    else if (planet.id === 'jupiter') {
      bands(['#9c6b43', '#e6d4ad', '#b27f4e', '#f0e3c4', '#c08a55', '#e9d5ac', '#a5703f'], 60);

      for (let i = 0; i < 50; i++) {
        blob(rand() * W, rand() * H, 40 + rand() * 130, 4 + rand() * 16,
          rand() < 0.5 ? '#f4e8c8' : '#8d5c36', 0.06 + rand() * 0.1);
      }

      const sx = W * 0.66;
      const sy = H * 0.63;
      const spot = ctx.createRadialGradient(sx, sy, 4, sx, sy, 80);
      spot.addColorStop(0, 'rgba(176,74,50,0.95)');
      spot.addColorStop(0.55, 'rgba(196,104,72,0.8)');
      spot.addColorStop(0.8, 'rgba(226,178,146,0.35)');
      spot.addColorStop(1, 'rgba(230,200,170,0)');
      ctx.save();
      ctx.beginPath(); ctx.ellipse(sx, sy, 92, 40, 0, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = spot;
      ctx.fillRect(sx - 100, sy - 50, 200, 100);
      ctx.restore();
    }

    else if (planet.id === 'saturno') {
      bands(['#b89a5e', '#e6d2a0', '#cdb277', '#ead7a8', '#d0b076', '#f0e2bb', '#ad8d52'], 48);
      for (let i = 0; i < 24; i++) {
        blob(rand() * W, rand() * H, 60 + rand() * 160, 3 + rand() * 12,
          rand() < 0.5 ? '#f7ecd0' : '#9a7a45', 0.05 + rand() * 0.08);
      }
    }

    else if (planet.id === 'urano') {
      bands(['#8fd8dc', '#a8e6e8', '#7ccfd6', '#9fe0e3', '#86d3d8'], 18);
    }

    else if (planet.id === 'neptuno') {
      bands(['#2b4bb0', '#4169d6', '#2b4bb0', '#4a72dc', '#1f3896'], 30);

      const sx = W * 0.34;
      const sy = H * 0.56;
      const spot = ctx.createRadialGradient(sx, sy, 2, sx, sy, 52);
      spot.addColorStop(0, 'rgba(16,32,84,0.85)');
      spot.addColorStop(0.6, 'rgba(26,46,110,0.5)');
      spot.addColorStop(1, 'rgba(30,52,120,0)');
      ctx.save();
      ctx.beginPath(); ctx.ellipse(sx, sy, 62, 28, 0, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = spot;
      ctx.fillRect(sx - 70, sy - 35, 140, 70);
      ctx.restore();

      for (let i = 0; i < 12; i++) {
        blob(rand() * W, H * 0.3 + rand() * H * 0.4, 20 + rand() * 50, 3 + rand() * 7,
          '#dce6ff', 0.1 + rand() * 0.1);
      }
    }

    return canvas;
  }

  function makeRingCanvas() {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const cx = size / 2;
    const cy = size / 2;
    const outer = size / 2 - 2;
    const inner = outer * (RING_INNER / RING_OUTER);

    for (let r = inner; r < outer; r += 0.6) {
      const t = (r - inner) / (outer - inner);
      let alpha = 0.1 + 0.45 * Math.abs(Math.sin(t * Math.PI * 9 + 1.2)) * (0.55 + 0.45 * Math.sin(t * 45));
      if (t > 0.55 && t < 0.62) alpha *= 0.1; // Divisão de Cassini
      if (t < 0.04) alpha *= t / 0.04;
      if (t > 0.96) alpha *= (1 - t) / 0.04;
      const shade = 205 + Math.round(30 * Math.sin(t * 30));
      ctx.strokeStyle = `rgba(${shade + 15}, ${shade}, ${shade - 70}, ${alpha})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    return canvas;
  }

  function makeGlowCanvas() {
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(size / 2, size / 2, size * 0.24, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, 'rgba(255,255,255,0)');
    gradient.addColorStop(0.45, 'rgba(255,255,255,0.08)');
    gradient.addColorStop(0.62, 'rgba(255,255,255,0.5)');
    gradient.addColorStop(0.8, 'rgba(255,255,255,0.1)');
    gradient.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    return canvas;
  }

  /* ============================================================
     TEXTURAS DAS LUAS
     ============================================================ */
  const MOON_LOOKS = {
    'Io': { style: 'volcanic', base: ['#7a4a14', '#d9b13f'], spots: ['#f0d876', '#c4641f', '#6b3a10'] },
    'Europa': { style: 'icy', base: ['#b9ad9c', '#ece7db'], spots: ['#a86a4c', '#d8cdbd', '#f5f1e8'] },
    'Ganímedes': { style: 'rocky', base: ['#5c554b', '#a99d8a'], spots: ['#c0b5a2', '#4a433a'] },
    'Calisto': { style: 'rocky', base: ['#3f382f', '#7a6f60'], spots: ['#9b8f7c', '#2b251f'] },
    'Titã': { style: 'haze', base: ['#b9772a', '#e0a54a'], spots: ['#c98a32', '#f0c26a'] },
    'Encélado': { style: 'icy', base: ['#c9d6dd', '#f4f8fa'], spots: ['#9fb4c0', '#ffffff'] },
    'Mimas': { style: 'rocky', base: ['#8e8a82', '#c5c1b8'], spots: ['#6d6962', '#e0ddd6'] },
    'Tétis': { style: 'icy', base: ['#b9b6ae', '#e6e2d9'], spots: ['#8f8b83', '#f2efe8'] },
    'Dione': { style: 'icy', base: ['#a8a49b', '#dcd8ce'], spots: ['#7c786f', '#efece4'] },
    'Reia': { style: 'icy', base: ['#b0aca3', '#e2ded5'], spots: ['#85817a', '#f2efe8'] },
    'Hipérion': { style: 'spongy', base: ['#7a6340', '#c2a56b'], spots: ['#5e4a2d', '#dcc28c'] },
    'Jápeto': { style: 'two-tone', base: ['#2e2923', '#cdc4b4'], spots: ['#4a4238', '#e8e2d6'] },
    'Febe': { style: 'rocky', base: ['#423d37', '#7a7268'], spots: ['#2b2723', '#948b7f'] },
    'Miranda': { style: 'icy', base: ['#8f8b84', '#d6d2c9'], spots: ['#6a665f', '#eeeae2'] },
    'Ariel': { style: 'icy', base: ['#a6a29a', '#dedad1'], spots: ['#7e7a72', '#f0ede6'] },
    'Úmbriel': { style: 'rocky', base: ['#3f3b36', '#6e6961'], spots: ['#8a857c', '#2c2824'] },
    'Titânia': { style: 'rocky', base: ['#7c756b', '#b8b0a3'], spots: ['#5f584f', '#d0c8bb'] },
    'Oberon': { style: 'rocky', base: ['#6f685e', '#a89f92'], spots: ['#544d44', '#c3baac'] },
    'Puck': { style: 'rocky', base: ['#4a453f', '#837c71'], spots: ['#2f2b27', '#a0988c'] },
    'Sycorax': { style: 'rocky', base: ['#4a322a', '#7d5a4a'], spots: ['#331f19', '#9a7160'] },
    'Tritão': { style: 'cantaloupe', base: ['#8d7d78', '#c9b8b2'], spots: ['#a89590', '#e2d6d0'] },
    'Nereida': { style: 'rocky', base: ['#55514a', '#8a847a'], spots: ['#3a3732', '#a6a096'] },
    'Proteu': { style: 'rocky', base: ['#3c3a36', '#6b675f'], spots: ['#272522', '#858076'] },
    'Fobos': { style: 'rocky', base: ['#4c433a', '#8b7c6c'], spots: ['#6c5d4d', '#a99a86', '#332d27'] },
    'Deimos': { style: 'smooth', base: ['#5a4c3f', '#93826c'], spots: ['#7a6a57', '#b0a08a'] },
    'Amalteia': { style: 'rocky', base: ['#6b3a2c', '#a56a50'], spots: ['#4c2a20', '#c08a6c'] },
    'Himalia': { style: 'rocky', base: ['#4c4842', '#7c766c'], spots: ['#332f2b', '#938c80'] },
    'Elara': { style: 'rocky', base: ['#4c4842', '#7c766c'], spots: ['#332f2b', '#938c80'] },
    'Pasífae': { style: 'rocky', base: ['#4a3f3a', '#7a6a60'], spots: ['#312824', '#927d70'] },
    'Naiad': { style: 'rocky', base: ['#4a4742', '#7c776e'], spots: ['#302e2b', '#948e84'] },
    'Galatea': { style: 'rocky', base: ['#4a4742', '#7c776e'], spots: ['#302e2b', '#948e84'] }
  };

  const moonTextureCache = new Map();

  function moonHash(x, y, seed) {
    let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 1442695041);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function moonNoise(x, y, period, seed) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = xf * xf * (3 - 2 * xf);
    const v = yf * yf * (3 - 2 * yf);
    const wrap = (i) => ((i % period) + period) % period;
    const a = moonHash(wrap(xi), yi, seed);
    const b = moonHash(wrap(xi + 1), yi, seed);
    const c = moonHash(wrap(xi), yi + 1, seed);
    const d = moonHash(wrap(xi + 1), yi + 1, seed);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  }

  function moonFbm(x, y, period, seed, octaves) {
    let value = 0;
    let amp = 0.5;
    let freq = 1;
    let total = 0;
    for (let i = 0; i < octaves; i++) {
      value += moonNoise(x * freq, y * freq, period * freq, seed + i * 17) * amp;
      total += amp;
      amp *= 0.5;
      freq *= 2;
    }
    return value / total;
  }

  function makeMoonCanvas(name, width) {
    const W = width || 1024;
    const H = Math.round(W / 2);
    const S = W / 1024;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const rand = mulberry32(hashString('lua-' + name));
    const seed = hashString('lua-' + name) % 100000;

    const look = MOON_LOOKS[name] || {
      style: 'rocky',
      base: ['#555049', '#8c867c'],
      spots: ['#3a3631', '#a8a196']
    };
    const spots = look.spots;
    const pick = () => spots[Math.floor(rand() * spots.length)];

    const rgb = (hex) => [
      parseInt(hex.slice(1, 3), 16),
      parseInt(hex.slice(3, 5), 16),
      parseInt(hex.slice(5, 7), 16)
    ];
    const c0 = rgb(look.base[0]);
    const c1 = rgb(look.base[1]);

    // 1. base com ruído contínuo ao nível do pixel
    const image = ctx.createImageData(W, H);
    const pixels = image.data;
    for (let y = 0; y < H; y++) {
      const ny = (y / H) * 5;
      for (let x = 0; x < W; x++) {
        const nx = (x / W) * 10;
        const large = moonFbm(nx, ny, 10, seed, 3);
        const fine = moonNoise(nx * 6, ny * 6, 60, seed + 31);
        const micro = moonNoise(nx * 14, ny * 14, 140, seed + 71);
        const t = clamp(0.12 + large * 0.95 + (fine - 0.5) * 0.18 + (micro - 0.5) * 0.07, 0, 1);
        const i = (y * W + x) * 4;
        pixels[i] = c0[0] + (c1[0] - c0[0]) * t;
        pixels[i + 1] = c0[1] + (c1[1] - c0[1]) * t;
        pixels[i + 2] = c0[2] + (c1[2] - c0[2]) * t;
        pixels[i + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);

    // 2. manchas suaves
    const softSpot = (x, y, radius, color, alpha, squash) => {
      for (const offset of [-W, 0, W]) {
        const cx = x + offset;
        if (cx + radius < 0 || cx - radius > W) continue;
        const gradient = ctx.createRadialGradient(cx, y, 0, cx, y, radius);
        gradient.addColorStop(0, hexToRgba(color, alpha));
        gradient.addColorStop(0.55, hexToRgba(color, alpha * 0.55));
        gradient.addColorStop(1, hexToRgba(color, 0));
        ctx.save();
        ctx.translate(cx, y);
        ctx.scale(1, squash || 1);
        ctx.translate(-cx, -y);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(cx, y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    for (let i = 0; i < 24; i++) {
      softSpot(rand() * W, rand() * H, (40 + rand() * 170) * S, pick(), 0.1 + rand() * 0.16, 0.5 + rand() * 0.8);
    }

    // 3. crateras com rebordo, sombra e ejecta
    if (look.style !== 'haze') {
      const crater = (x, y, radius) => {
        for (const offset of [-W, 0, W]) {
          const cx = x + offset;
          if (cx + radius * 1.8 < 0 || cx - radius * 1.8 > W) continue;

          let gradient = ctx.createRadialGradient(cx, y, radius * 0.55, cx, y, radius * 1.8);
          gradient.addColorStop(0, 'rgba(255,250,240,0.10)');
          gradient.addColorStop(1, 'rgba(255,250,240,0)');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(cx, y, radius * 1.8, 0, Math.PI * 2);
          ctx.fill();

          gradient = ctx.createRadialGradient(cx - radius * 0.22, y - radius * 0.22, 0, cx, y, radius);
          gradient.addColorStop(0, 'rgba(22,20,18,0.30)');
          gradient.addColorStop(0.7, 'rgba(22,20,18,0.20)');
          gradient.addColorStop(0.84, 'rgba(255,250,240,0.20)');
          gradient.addColorStop(1, 'rgba(255,250,240,0)');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(cx, y, radius, 0, Math.PI * 2);
          ctx.fill();

          if (radius > 9) {
            ctx.fillStyle = 'rgba(255,250,240,0.10)';
            ctx.beginPath();
            ctx.arc(cx, y, radius * 0.16, 0, Math.PI * 2);
            ctx.fill();
          }

          // raios de ejecta nas crateras maiores
          if (offset === 0 && radius > 8 * S) {
            ctx.strokeStyle = 'rgba(255,250,240,0.09)';
            for (let k = 0; k < 7; k++) {
              const angle = rand() * Math.PI * 2;
              const length = radius * (1.6 + rand() * 2.6);
              ctx.lineWidth = Math.max(0.5, radius * 0.05);
              ctx.beginPath();
              ctx.moveTo(cx + Math.cos(angle) * radius, y + Math.sin(angle) * radius);
              ctx.lineTo(cx + Math.cos(angle) * length, y + Math.sin(angle) * length);
              ctx.stroke();
            }
          }
        }
      };

      const craterCount = look.style === 'icy' ? 50 : look.style === 'smooth' ? 35 : 150;
      for (let i = 0; i < craterCount; i++) {
        const x = rand() * W;
        const y = rand() * H;
        const radius = (1.2 + Math.pow(rand(), 3) * (look.style === 'icy' ? 9 : 16)) * S;
        crater(x, y, radius);
      }
      if (name === 'Fobos') {
        crater(W * 0.4, H * 0.5, 95 * S); // cratera Stickney
      }
      if (name === 'Mimas') {
        crater(W * 0.62, H * 0.44, 105 * S); // cratera Herschel
      }

      // cristas e escarpas
      for (let i = 0; i < 12; i++) {
        let x = rand() * W;
        let y = rand() * H;
        ctx.strokeStyle = rand() < 0.5 ? 'rgba(255,250,240,0.06)' : 'rgba(20,18,16,0.08)';
        ctx.lineWidth = Math.max(1, (1 + rand() * 3) * S);
        ctx.beginPath();
        ctx.moveTo(x, y);
        const steps = 8 + Math.floor(rand() * 10);
        for (let s = 0; s < steps; s++) {
          x += (rand() - 0.5) * 70 * S;
          y += (rand() - 0.5) * 40 * S;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    // 4. fissuras geladas
    if (look.style === 'icy') {
      for (let i = 0; i < 55; i++) {
        let x = rand() * W;
        let y = rand() * H;
        let angle = rand() * Math.PI * 2;
        const points = [[x, y]];
        const steps = 6 + Math.floor(rand() * 12);
        for (let s = 0; s < steps; s++) {
          angle += (rand() - 0.5) * 1.1;
          x += Math.cos(angle) * (9 + rand() * 22) * S;
          y += Math.sin(angle) * (9 + rand() * 22) * S;
          points.push([x, y]);
        }
        ctx.globalAlpha = 0.14 + rand() * 0.24;
        ctx.strokeStyle = spots[0];
        ctx.lineWidth = Math.max(0.5, (0.7 + rand() * 1.6) * S);
        ctx.beginPath();
        points.forEach(([px, py], idx) => {
          if (idx === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        });
        ctx.stroke();
        ctx.globalAlpha = 0.08 + rand() * 0.12;
        ctx.strokeStyle = spots[spots.length - 1];
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        points.forEach(([px, py], idx) => {
          const off = 1.6 * S;
          if (idx === 0) ctx.moveTo(px + off, py + off); else ctx.lineTo(px + off, py + off);
        });
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // 5. caldeiras vulcânicas (Io)
    if (look.style === 'volcanic') {
      for (let i = 0; i < 70; i++) {
        const x = rand() * W;
        const y = rand() * H;
        const radius = (4 + Math.pow(rand(), 2) * 30) * S;
        softSpot(x, y, radius, pick(), 0.3 + rand() * 0.4, 0.55 + rand() * 0.7);
        if (rand() < 0.5) {
          ctx.fillStyle = 'rgba(28,18,8,0.35)';
          ctx.beginPath();
          ctx.ellipse(x, y, radius * 0.28, radius * 0.2, rand() * Math.PI, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // 5b. terreno "cantaloupe" (Tritão)
    if (look.style === 'cantaloupe') {
      for (let i = 0; i < 280; i++) {
        const x = rand() * W;
        const y = rand() * H;
        const radius = (6 + rand() * 22) * S;
        softSpot(x, y, radius, pick(), 0.12 + rand() * 0.16, 0.8);
        ctx.strokeStyle = 'rgba(255,250,240,0.08)';
        ctx.lineWidth = Math.max(0.4, S);
        ctx.beginPath();
        ctx.arc(x, y, radius * 0.8, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    // 5c. superfície esponjosa (Hipérion)
    if (look.style === 'spongy') {
      for (let i = 0; i < 170; i++) {
        const x = rand() * W;
        const y = rand() * H;
        const radius = (4 + rand() * 18) * S;
        ctx.fillStyle = 'rgba(40,30,18,0.35)';
        ctx.beginPath(); ctx.ellipse(x, y, radius, radius * 0.7, rand() * Math.PI, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,230,190,0.12)';
        ctx.beginPath(); ctx.ellipse(x - radius * 0.2, y - radius * 0.2, radius * 0.7, radius * 0.5, rand() * Math.PI, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 5d. riscas de tigre no polo sul de Encélado
    if (name === 'Encélado') {
      for (let i = 0; i < 4; i++) {
        ctx.strokeStyle = 'rgba(130,168,196,0.55)';
        ctx.lineWidth = (2 + rand() * 2) * S;
        ctx.beginPath();
        for (let x = W * 0.28; x <= W * 0.72; x += 6 * S) {
          const y = H * 0.86 + i * 10 * S + Math.sin(x * 0.02 + i) * 4 * S;
          if (x === W * 0.28) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }

    // 6. atmosfera espessa (Titã)
    if (look.style === 'haze') {
      for (let i = 0; i < 45; i++) {
        softSpot(rand() * W, rand() * H, (80 + rand() * 220) * S, pick(), 0.05 + rand() * 0.07, 0.07 + rand() * 0.1);
      }
    }

    // 7. contraste bicolor (Jápeto)
    if (look.style === 'two-tone') {
      const overlay = ctx.createLinearGradient(0, 0, W, 0);
      overlay.addColorStop(0, 'rgba(26,22,18,0.88)');
      overlay.addColorStop(0.42, 'rgba(26,22,18,0.5)');
      overlay.addColorStop(0.5, 'rgba(26,22,18,0)');
      overlay.addColorStop(1, 'rgba(26,22,18,0)');
      ctx.fillStyle = overlay;
      ctx.fillRect(0, 0, W, H);
    }

    // 8. sulcos de Fobos
    if (name === 'Fobos') {
      ctx.strokeStyle = 'rgba(30,26,22,0.3)';
      for (let i = 0; i < 14; i++) {
        ctx.lineWidth = Math.max(0.6, (1 + rand() * 2) * S);
        ctx.beginPath();
        const yBase = H * (0.34 + i * 0.022 + rand() * 0.02);
        for (let x = 0; x <= W; x += 8 * S) {
          const yy = yBase + Math.sin(x * 0.01 + i) * 6 * S;
          if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
        }
        ctx.stroke();
      }
    }

    // 9. grão fino
    const grain = Math.round(9000 * S * S);
    for (let i = 0; i < grain; i++) {
      ctx.fillStyle = rand() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
      ctx.beginPath();
      ctx.arc(rand() * W, rand() * H, Math.max(0.4, (0.4 + rand() * 1.2) * S), 0, Math.PI * 2);
      ctx.fill();
    }

    return canvas;
  }

  function getMoonTexture(name, quality) {
    const key = name + ':' + (quality || 'hi');
    if (moonTextureCache.has(key)) return moonTextureCache.get(key);
    let texture;
    const mapaReal = window.MOON_TEXTURES && window.MOON_TEXTURES[name];
    const uri = mapaReal || (name === 'Lua' && window.SOLAR_TEXTURES && window.SOLAR_TEXTURES.lua);
    if (uri) {
      texture = new THREE.TextureLoader().load(uri);
    } else {
      texture = new THREE.CanvasTexture(makeMoonCanvas(name, quality === 'lo' ? 256 : 1536));
      texture.wrapS = THREE.RepeatWrapping;
    }
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    moonTextureCache.set(key, texture);
    return texture;
  }

  /* ============================================================
     CENA 3D
     ============================================================ */
  let renderer = null;
  let scene = null;
  let camera = null;
  let planetGroup = null;
  let planetMesh = null;
  let ringMesh = null;
  let ringDetailMesh = null;
  let glowSprite = null;
  let moonGroup = null;
  let moonHits = [];
  let moonTime = 0;
  let spinSpeed = 0.2;
  let targetScale = 1;
  let sphereGeometry = null;
  const textureCache = new Map();
  const moonGeometry = typeof THREE !== 'undefined' ? new THREE.SphereGeometry(1, 24, 18) : null;
  const irregularGeometryCache = new Map();

  function getMoonGeometry(name) {
    if (!isIrregularMoon(name)) return moonGeometry;
    if (irregularGeometryCache.has(name)) return irregularGeometryCache.get(name);

    const seed = hashString('forma-' + name);
    const rand = mulberry32(seed);
    const geometry = new THREE.IcosahedronGeometry(1, 3);
    const attribute = geometry.attributes.position;
    const vertex = new THREE.Vector3();
    const shape = [1, 0.76 + rand() * 0.2, 0.6 + rand() * 0.22];

    for (let i = 0; i < attribute.count; i++) {
      vertex.fromBufferAttribute(attribute, i).normalize();
      const lump =
        0.82 +
        0.12 * Math.sin(vertex.x * 2.7 + seed) * Math.cos(vertex.y * 3.1 - seed * 0.13) +
        0.08 * Math.sin(vertex.z * 3.9 + seed * 0.7) * Math.cos(vertex.x * 2.9 + seed * 0.3) +
        0.05 * Math.sin((vertex.x + vertex.y + vertex.z) * 5.7 + seed);
      vertex.multiplyScalar(lump);
      vertex.x *= shape[0];
      vertex.y *= shape[1];
      vertex.z *= shape[2];
      attribute.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }
    geometry.computeVertexNormals();
    irregularGeometryCache.set(name, geometry);
    return geometry;
  }

  const orbit = {
    theta: 0.7,
    phi: 1.15,
    radius: 4.8,
    targetRadius: 4.8,
    velTheta: 0,
    velPhi: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    downX: 0,
    downY: 0
  };

  function getTexture(planet) {
    if (textureCache.has(planet.id)) return textureCache.get(planet.id);
    let texture;
    const uri = window.SOLAR_TEXTURES && window.SOLAR_TEXTURES[planet.id];
    if (uri) {
      texture = new THREE.TextureLoader().load(uri);
    } else {
      texture = new THREE.CanvasTexture(makePlanetCanvas(planet));
      texture.wrapS = THREE.RepeatWrapping;
    }
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    textureCache.set(planet.id, texture);
    return texture;
  }

  function makeRingTextureFromImage(image) {
    const SIZE = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = SIZE;
    canvas.height = SIZE;
    const ctx = canvas.getContext('2d');

    const strip = document.createElement('canvas');
    strip.width = image.width;
    strip.height = image.height;
    const stripCtx = strip.getContext('2d');
    stripCtx.drawImage(image, 0, 0);
    const pixels = stripCtx.getImageData(0, Math.floor(image.height / 2), image.width, 1).data;

    const out = ctx.createImageData(SIZE, SIZE);
    const cx = SIZE / 2;
    const cy = SIZE / 2;
    const outer = SIZE / 2 - 2;
    const inner = outer * (RING_INNER / RING_OUTER);

    for (let y = 0; y < SIZE; y++) {
      for (let x = 0; x < SIZE; x++) {
        const dx = x - cx;
        const dy = y - cy;
        const r = Math.sqrt(dx * dx + dy * dy);
        const t = (r - inner) / (outer - inner);
        const i = (y * SIZE + x) * 4;
        if (t < 0 || t > 1) {
          out.data[i + 3] = 0;
          continue;
        }
        const src = Math.min(image.width - 1, Math.max(0, Math.floor(t * (image.width - 1))));
        const alpha = pixels[src * 4 + 3];
        const shade = pixels[src * 4];
        out.data[i] = 235;
        out.data[i + 1] = 218;
        out.data[i + 2] = 184;
        out.data[i + 3] = Math.round(alpha * (0.5 + 0.5 * (shade / 255)));
      }
    }
    ctx.putImageData(out, 0, 0);
    return new THREE.CanvasTexture(canvas);
  }

  function initRingTexture() {
    const procedural = new THREE.CanvasTexture(makeRingCanvas());
    procedural.encoding = THREE.sRGBEncoding;
    ringMesh.material.map = procedural;
    ringMesh.material.needsUpdate = true;

    const uri = window.SOLAR_TEXTURES && window.SOLAR_TEXTURES.saturnoAneis;
    if (!uri) return;
    const image = new Image();
    image.onload = () => {
      if (!ringMesh) return;
      const texture = makeRingTextureFromImage(image);
      texture.encoding = THREE.sRGBEncoding;
      texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
      ringMesh.material.map = texture;
      ringMesh.material.needsUpdate = true;
    };
    image.src = uri;
  }

  function resizeStage() {
    const wrap = $('#canvas-wrap');
    if (!wrap || !renderer) return;
    const width = wrap.clientWidth;
    const height = wrap.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.fov = camera.aspect < 1 ? 55 : 42;
    camera.updateProjectionMatrix();
  }

  const raycaster = typeof THREE !== 'undefined' ? new THREE.Raycaster() : null;
  const pointer = typeof THREE !== 'undefined' ? new THREE.Vector2() : null;

  function pickObject(clientX, clientY) {
    if (!renderer || !raycaster) return null;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const targets = [planetMesh, ...moonHits];
    const hits = raycaster.intersectObjects(targets, false);
    if (!hits.length) return null;
    const hit = hits[0].object;
    if (hit === planetMesh) return { kind: 'planet', name: currentPlanet.name };
    return { kind: 'moon', name: hit.userData.moonName };
  }

  function bindPointerControls() {
    const el = renderer.domElement;
    el.style.touchAction = 'none';

    el.addEventListener('pointerdown', (event) => {
      orbit.dragging = true;
      orbit.lastX = event.clientX;
      orbit.lastY = event.clientY;
      orbit.downX = event.clientX;
      orbit.downY = event.clientY;
      orbit.velTheta = 0;
      orbit.velPhi = 0;
      try { el.setPointerCapture(event.pointerId); } catch (error) { /* alguns navegadores recusam eventos sintéticos */ }
      el.classList.add('dragging');
    });

    el.addEventListener('pointermove', (event) => {
      if (orbit.dragging) {
        const dx = event.clientX - orbit.lastX;
        const dy = event.clientY - orbit.lastY;
        orbit.lastX = event.clientX;
        orbit.lastY = event.clientY;
        orbit.theta -= dx * 0.006;
        orbit.phi = clamp(orbit.phi - dy * 0.006, 0.35, Math.PI - 0.35);
        orbit.velTheta = -dx * 0.0015;
        orbit.velPhi = -dy * 0.0015;
      } else {
        const picked = pickObject(event.clientX, event.clientY);
        el.style.cursor = picked ? 'pointer' : '';
      }
    });

    const endDrag = (event) => {
      if (!orbit.dragging) return;
      orbit.dragging = false;
      el.classList.remove('dragging');
      try {
        if (el.hasPointerCapture(event.pointerId)) el.releasePointerCapture(event.pointerId);
      } catch (error) { /* ignorar */ }
      const moved = Math.hypot(event.clientX - orbit.downX, event.clientY - orbit.downY);
      if (moved < 6 && !moonViewName) {
        const picked = pickObject(event.clientX, event.clientY);
        if (picked && picked.kind === 'moon') selectMoon(picked.name);
        else if (picked) showSelection(picked);
      }
    };
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);

    el.addEventListener('wheel', (event) => {
      event.preventDefault();
      orbit.targetRadius = clamp(orbit.targetRadius + event.deltaY * 0.0018, 3.2, 8);
    }, { passive: false });

    el.addEventListener('dblclick', () => {
      orbit.targetRadius = 4.8;
      orbit.theta = 0.7;
      orbit.phi = 1.15;
    });
  }

  let lastFrame = 0;

  function animate(now) {
    requestAnimationFrame(animate);
    const dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;
    moonTime += dt;

    if (!orbit.dragging) {
      if (!reduceMotion) orbit.theta += 0.08 * dt;
      orbit.theta += orbit.velTheta;
      orbit.phi = clamp(orbit.phi + orbit.velPhi, 0.35, Math.PI - 0.35);
      const decay = Math.pow(0.02, dt);
      orbit.velTheta *= decay;
      orbit.velPhi *= decay;
    }

    orbit.radius += (orbit.targetRadius - orbit.radius) * Math.min(1, dt * 6);

    const sinPhi = Math.sin(orbit.phi);
    camera.position.set(
      orbit.radius * sinPhi * Math.sin(orbit.theta),
      orbit.radius * Math.cos(orbit.phi),
      orbit.radius * sinPhi * Math.cos(orbit.theta)
    );
    camera.lookAt(0, 0, 0);

    if (planetMesh && !reduceMotion) {
      planetMesh.rotation.y += spinSpeed * dt;
    }

    // Rotaciona nuvens independentemente
    if (currentCloudMesh) {
      const atm = PLANET_ATMOSPHERE[currentPlanet.id];
      if (atm && atm.hasAtmosphere) {
        currentCloudMesh.rotation.y += atm.cloudSpeed * dt;
      }
    }

    // Atualiza view vector da atmosfera para fresnel
    if (currentAtmMesh) {
      const viewDir = new THREE.Vector3();
      camera.getWorldDirection(viewDir);
      currentAtmMesh.material.uniforms.viewVector.value.copy(viewDir).negate();
    }

    if (moonGroup) {
      moonGroup.children.forEach((moon) => {
        const d = moon.userData;
        const angle = d.phase + moonTime * d.speed;
        moon.position.set(
          Math.cos(angle) * d.orbitRadius,
          Math.sin(angle * 0.7 + d.phase) * d.bob,
          Math.sin(angle) * d.orbitRadius
        );
      });
    }

    if (planetGroup) {
      const current = planetGroup.scale.x;
      const next = current + (targetScale - current) * Math.min(1, dt * 8);
      planetGroup.scale.setScalar(next);
    }

    renderer.render(scene, camera);
  }

  function buildMoons(planet) {
    if (!moonGroup) return;

    moonGroup.children.slice().forEach((child) => {
      child.traverse((o) => {
        if (o.material) o.material.dispose();
      });
    });
    moonGroup.clear();
    moonHits = [];

    const available = moonsOf(planet);
    const wanted = (MOON_SETS[planet.id] || []).filter((name) => available.includes(name));
    if (selectedMoonName && available.includes(selectedMoonName) && !wanted.includes(selectedMoonName)) {
      wanted.push(selectedMoonName);
    }
    const rand = mulberry32(hashString(planet.id + '-luas'));

    wanted.forEach((name, i) => {
      const size = moonSize(name);
      const material = new THREE.MeshStandardMaterial({
        map: getMoonTexture(name, 'lo'),
        roughness: 1,
        metalness: 0
      });
      const mesh = new THREE.Mesh(getMoonGeometry(name), material);
      mesh.scale.setScalar(size);
      mesh.userData = {
        name,
        baseSize: size,
        orbitRadius: 1.75 + i * 0.115,
        speed: 0.3 / (1 + i * 0.3),
        phase: rand() * Math.PI * 2,
        bob: (rand() - 0.5) * 0.14
      };

      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(1, 8, 6),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.scale.setScalar(0.11 / size);
      hit.userData = { moonName: name };
      mesh.add(hit);
      moonHits.push(hit);

      moonGroup.add(mesh);
    });

    if (selectedMoonName) highlightMoon(selectedMoonName);
  }

  function highlightMoon(name) {
    if (!moonGroup) return;
    const accent = new THREE.Color(currentPlanet.color);
    moonGroup.children.forEach((moon) => {
      const selected = moon.userData.name === name;
      moon.scale.setScalar(moon.userData.baseSize * (selected ? 1.5 : 1));
      if (moon.material) {
        moon.material.emissive.copy(accent);
        moon.material.emissiveIntensity = selected ? 0.6 : 0;
      }
    });
  }

  function openMoonView(name) {
    if (!planetMesh) return;
    moonViewName = name;

    const stage = document.querySelector('.stage');
    if (stage) stage.classList.add('moon-mode');
    const bar = $('#moon-view-bar');
    if (bar) bar.hidden = false;
    $('#moon-view-name').textContent = name;
    $('#moon-view-note').textContent = name === 'Lua' ? 'Textura real da Lua' : 'Superfície ilustrativa';

    planetMesh.geometry = isIrregularMoon(name) ? getMoonGeometry(name) : sphereGeometry;
    const moonTexture = getMoonTexture(name, 'hi');
    const moonLook = MOON_LOOKS[name];
    const semRelevo = moonLook && moonLook.style === 'haze';
    planetMesh.material.map = moonTexture;
    planetMesh.material.bumpMap = semRelevo ? null : moonTexture;
    planetMesh.material.bumpScale = semRelevo ? 0 : 0.025;
    planetMesh.material.needsUpdate = true;
    planetGroup.rotation.z = 0;
    ringMesh.visible = false;
    if (ringDetailMesh) ringDetailMesh.visible = false;
    if (moonGroup) moonGroup.visible = false;
    glowSprite.material.color.set('#8f9bb3');
    glowSprite.scale.set(3, 3, 1);
    targetScale = 1.02;
    spinSpeed = 0.16;
  }

  function closeMoonView() {
    if (!moonViewName) return;
    exitMoonViewUI();
    update3D(currentPlanet);
  }

  const RING_COLORS = {
    jupiter: '#b7a99a',
    saturno: '#e8d7ae',
    urano: '#a9c3c8',
    neptuno: '#93a6cc'
  };

  // Dados detalhados dos anéis com texturas reais
  const RING_DETAILS = {
    saturno: [
      { name: 'Anel D', inner: 1.11, outer: 1.18, color: '#c8c0b8', opacity: 0.15, note: 'O mais interior, muito ténue e poeirento.' },
      { name: 'Anel C', inner: 1.18, outer: 1.32, color: '#d4ccc0', opacity: 0.35, note: 'Anel crepe, ténue mas visível.' },
      { name: 'Anel B', inner: 1.32, outer: 1.48, color: '#e8e0d0', opacity: 0.95, note: 'O mais largo e brilhante, 95% da massa dos anéis.' },
      { name: 'Divisão de Cassini', inner: 1.48, outer: 1.51, color: '#2a2520', opacity: 0.05, note: 'Grande fenda de 4.800 km entre B e A.' },
      { name: 'Anel A', inner: 1.51, outer: 1.63, color: '#e0d8c8', opacity: 0.85, note: 'Contém a Divisão de Encke e estrutura de ondas.' },
      { name: 'Anel F', inner: 1.67, outer: 1.69, color: '#d8d0c0', opacity: 0.6, note: 'Estreito, trançado, pastoreado por Prometeu e Pandora.' },
      { name: 'Anel G', inner: 1.73, outer: 1.77, color: '#b8b0a0', opacity: 0.12, note: 'Anel ténue de poeira fina.' },
      { name: 'Anel E', inner: 1.80, outer: 1.90, color: '#a8a0a0', opacity: 0.06, note: 'O mais exterior, muito largo e difuso, alimentado por Encélado.' }
    ],
    jupiter: [
      { name: 'Halo', inner: 1.05, outer: 1.12, color: '#a8a0a0', opacity: 0.08, note: 'Anel interior muito ténue de poeira fina.' },
      { name: 'Anel Principal', inner: 1.12, outer: 1.18, color: '#c8c0b8', opacity: 0.4, note: 'O mais brilhante, partículas de ~10 μm.' },
      { name: 'Gossamer Amalteia', inner: 1.18, outer: 1.35, color: '#b8b0a8', opacity: 0.12, note: 'Anel exterior ténue ligado a Amalteia.' },
      { name: 'Gossamer Tebe', inner: 1.35, outer: 1.42, color: '#b0a8a0', opacity: 0.08, note: 'O mais exterior, muito ténue.' }
    ],
    urano: [
      { name: 'Anel 6', inner: 1.08, outer: 1.10, color: '#4a4540', opacity: 0.15, note: 'Anel interior muito escuro.' },
      { name: 'Anel 5', inner: 1.10, outer: 1.12, color: '#4a4540', opacity: 0.15, note: 'Anel muito estreito e escuro.' },
      { name: 'Anel 4', inner: 1.12, outer: 1.14, color: '#4a4540', opacity: 0.18, note: 'Anel estreito e escuro.' },
      { name: 'Anel α', inner: 1.14, outer: 1.16, color: '#504a45', opacity: 0.25, note: 'Anel estreito e mais brilhante.' },
      { name: 'Anel β', inner: 1.16, outer: 1.18, color: '#504a45', opacity: 0.25, note: 'Anel estreito e escuro.' },
      { name: 'Anel η', inner: 1.18, outer: 1.20, color: '#4a4540', opacity: 0.18, note: 'Anel estreito.' },
      { name: 'Anel γ', inner: 1.20, outer: 1.22, color: '#4a4540', opacity: 0.15, note: 'Anel estreito.' },
      { name: 'Anel δ', inner: 1.22, outer: 1.24, color: '#4a4540', opacity: 0.15, note: 'Anel estreito.' },
      { name: 'Anel λ', inner: 1.24, outer: 1.26, color: '#4a4540', opacity: 0.12, note: 'Anel muito ténue.' },
      { name: 'Anel ε', inner: 1.26, outer: 1.28, color: '#58524a', opacity: 0.35, note: 'O mais brilhante e largo de Úrano.' },
      { name: 'Anel ν', inner: 1.28, outer: 1.30, color: '#4a4540', opacity: 0.12, note: 'Anel ténue exterior.' },
      { name: 'Anel μ', inner: 1.30, outer: 1.32, color: '#4a4540', opacity: 0.1, note: 'O mais exterior conhecido.' }
    ],
    neptuno: [
      { name: 'Galle', inner: 1.08, outer: 1.12, color: '#3a4550', opacity: 0.15, note: 'Anel interior largo e ténue.' },
      { name: 'Le Verrier', inner: 1.12, outer: 1.14, color: '#404855', opacity: 0.18, note: 'Anel estreito com arcos brilhantes.' },
      { name: 'Lassell', inner: 1.14, outer: 1.18, color: '#384250', opacity: 0.12, note: 'Anel estreito com estrutura em arcos.' },
      { name: 'Arago', inner: 1.18, outer: 1.20, color: '#3a4550', opacity: 0.1, note: 'Anel muito ténue de poeira.' },
      { name: 'Adams', inner: 1.20, outer: 1.22, color: '#454d58', opacity: 0.35, note: 'O mais marcante, com arcos: Liberté, Égalité, Fraternité.' }
    ]
  };

  // Configurações de atmosfera e nuvens por planeta
  const PLANET_ATMOSPHERE = {
    mercurio: { hasAtmosphere: false, cloudOpacity: 0 },
    venus: { hasAtmosphere: true, cloudOpacity: 0.85, cloudColor: '#f5f0e8', cloudScale: 1.015, cloudSpeed: 0.002 },
    terra: { hasAtmosphere: true, cloudOpacity: 0.45, cloudColor: '#ffffff', cloudScale: 1.02, cloudSpeed: 0.005 },
    marte: { hasAtmosphere: true, cloudOpacity: 0.15, cloudColor: '#f5f0e0', cloudScale: 1.012, cloudSpeed: 0.003 },
    jupiter: { hasAtmosphere: true, cloudOpacity: 0.95, cloudColor: '#f5e8d0', cloudScale: 1.008, cloudSpeed: 0.008 },
    saturno: { hasAtmosphere: true, cloudOpacity: 0.9, cloudColor: '#f0e5d0', cloudScale: 1.006, cloudSpeed: 0.006 },
    urano: { hasAtmosphere: true, cloudOpacity: 0.7, cloudColor: '#c8e8f0', cloudScale: 1.008, cloudSpeed: 0.004 },
    neptuno: { hasAtmosphere: true, cloudOpacity: 0.85, cloudColor: '#8fa8d0', cloudScale: 1.007, cloudSpeed: 0.01 }
  };

  // Função mantida para compatibilidade, mas agora usa dados diretos do RING_DETAILS
  function ringRadii(planet, ring, index, total) {
    if (ring.inner !== undefined && ring.outer !== undefined) {
      return [ring.inner, ring.outer, ring.opacity || 0.22];
    }
    const start = 1.12;
    const end = 1.42;
    const step = (end - start) / Math.max(1, total);
    const inner = start + index * step;
    return [inner, inner + step * 0.72, 0.22];
  }

  function makeRingBandCanvas(inner, outer, color, alpha) {
    const size = 512;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    const cx = size / 2;
    const cy = size / 2;
    const outerPx = size / 2 - 2;
    const innerPx = outerPx * (inner / outer);

    for (let rad = innerPx; rad < outerPx; rad += 0.5) {
      const t = (rad - innerPx) / (outerPx - innerPx);
      // Variação de brilho ao longo do anel
      let a = alpha * (0.4 + 0.6 * Math.abs(Math.sin(t * Math.PI * 8 + 0.5)) * (0.5 + 0.5 * Math.sin(t * Math.PI * 23)));
      // Divisão de Cassini e outras fendas
      if (t > 0.52 && t < 0.58) a *= 0.03; // Cassini
      if (t > 0.72 && t < 0.74) a *= 0.15; // Encke
      if (t > 0.88 && t < 0.90) a *= 0.2;  // Keeler
      if (t < 0.03) a *= t / 0.03;
      if (t > 0.97) a *= (1 - t) / 0.03;
      
      const baseColor = parseInt(color.slice(1), 16);
      const r = (baseColor >> 16) & 255;
      const g = (baseColor >> 8) & 255;
      const b = baseColor & 255;
      
      // Variação sutil de cor
      const cr = Math.min(255, r + Math.round(20 * Math.sin(t * Math.PI * 11)));
      const cg = Math.min(255, g + Math.round(15 * Math.sin(t * Math.PI * 13)));
      const cb = Math.min(255, b + Math.round(10 * Math.sin(t * Math.PI * 17)));
      
      ctx.strokeStyle = `rgba(${cr},${cg},${cb},${a})`;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.stroke();
    }
    return canvas;
  }

  // Gera normal map a partir de height map (canvas)
  function generateNormalMap(heightCanvas, strength = 1.0) {
    const W = heightCanvas.width;
    const H = heightCanvas.height;
    const ctx = heightCanvas.getContext('2d');
    const imgData = ctx.getImageData(0, 0, W, H);
    const data = imgData.data;
    const normalCanvas = document.createElement('canvas');
    normalCanvas.width = W;
    normalCanvas.height = H;
    const nctx = normalCanvas.getContext('2d');
    const nData = nctx.createImageData(W, H);
    const nPixels = nData.data;

    const getHeight = (x, y) => {
      const xi = Math.max(0, Math.min(W - 1, x));
      const yi = Math.max(0, Math.min(H - 1, y));
      const i = (yi * W + xi) * 4;
      return (data[i] + data[i + 1] + data[i + 2]) / (3 * 255);
    };

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const hL = getHeight(x - 1, y);
        const hR = getHeight(x + 1, y);
        const hU = getHeight(x, y - 1);
        const hD = getHeight(x, y + 1);

        const dx = (hR - hL) * strength;
        const dy = (hD - hU) * strength;
        const dz = 1.0;

        const len = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const nx = (dx / len) * 0.5 + 0.5;
        const ny = (dy / len) * 0.5 + 0.5;
        const nz = (dz / len) * 0.5 + 0.5;

        const i = (y * W + x) * 4;
        nPixels[i] = nx * 255;
        nPixels[i + 1] = ny * 255;
        nPixels[i + 2] = nz * 255;
        nPixels[i + 3] = 255;
      }
    }
    nctx.putImageData(nData, 0, 0);
    return normalCanvas;
  }

  // Gera specular/roughness map
  function generateSpecularMap(heightCanvas) {
    const W = heightCanvas.width;
    const H = heightCanvas.height;
    const ctx = heightCanvas.getContext('2d');
    const imgData = ctx.getImageData(0, 0, W, H);
    const data = imgData.data;
    const specCanvas = document.createElement('canvas');
    specCanvas.width = W;
    specCanvas.height = H;
    const sctx = specCanvas.getContext('2d');
    const sData = sctx.createImageData(W, H);
    const sPixels = sData.data;

    for (let i = 0; i < data.length; i += 4) {
      const h = (data[i] + data[i + 1] + data[i + 2]) / (3 * 255);
      // Áreas mais claras (mais altas) = mais especular/menos rough
      const specular = 0.3 + h * 0.4;
      const roughness = 0.9 - h * 0.5;
      const metalness = h * 0.1;

      const idx = (i / 4) * 4;
      sPixels[idx] = roughness * 255;      // R = roughness
      sPixels[idx + 1] = metalness * 255;  // G = metalness
      sPixels[idx + 2] = specular * 255;   // B = specular
      sPixels[idx + 3] = 255;
    }
    const sc = specCanvas.getContext('2d');
    sc.putImageData(sData, 0, 0);
    return specCanvas;
  }

  // Gera camada de nuvens atmosféricas
  function makeCloudCanvas(planet, width) {
    const W = width || 2048;
    const H = Math.round(W / 2);
    const S = W / 2048;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    const rand = mulberry32(hashString('nuvens-' + planet.id));

    const atm = PLANET_ATMOSPHERE[planet.id];
    if (!atm || !atm.hasAtmosphere) return canvas;

    // Base transparente
    ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.fillRect(0, 0, W, H);

    const cloudColor = atm.cloudColor;
    const opacity = atm.cloudOpacity;

    // Método eficiente: blobs de nuvem com ruído
    const parseColor = (hex) => {
      const r = parseInt(hex.slice(1,3),16);
      const g = parseInt(hex.slice(3,5),16);
      const b = parseInt(hex.slice(5,7),16);
      return {r,g,b};
    };
    const baseColor = parseColor(cloudColor);

    // Camadas de nuvens grandes
    ctx.fillStyle = `rgba(${baseColor.r},${baseColor.g},${baseColor.b},${opacity * 0.4})`;
    for (let i = 0; i < 80 * S; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const rx = (60 + rand() * 300) * S;
      const ry = (30 + rand() * 120) * S;
      ctx.globalAlpha = 0.25 + rand() * 0.35;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    // Camadas médias
    ctx.fillStyle = `rgba(${baseColor.r},${baseColor.g},${baseColor.b},${opacity * 0.6})`;
    for (let i = 0; i < 150 * S; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const rx = (20 + rand() * 150) * S;
      const ry = (10 + rand() * 60) * S;
      ctx.globalAlpha = 0.15 + rand() * 0.25;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    // Detalhes finos brilhantes
    ctx.fillStyle = `rgba(255,255,255,${opacity * 0.3})`;
    for (let i = 0; i < 80 * S; i++) {
      const x = rand() * W;
      const y = rand() * H;
      const r = (5 + rand() * 40) * S;
      ctx.globalAlpha = 0.08 + rand() * 0.15;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    return canvas;
  }

  function clearRingDetail() {
    if (!ringDetailMesh) return;
    planetGroup.remove(ringDetailMesh);
    ringDetailMesh.geometry.dispose();
    if (ringDetailMesh.material.map) ringDetailMesh.material.map.dispose();
    ringDetailMesh.material.dispose();
    ringDetailMesh = null;
  }

  function showRingDetail(planet, ring) {
    if (!planetGroup || !renderer) return;
    clearRingDetail();
    const rings = RING_DETAILS[planet.id] || [];
    const index = rings.indexOf(ring);
    const inner = ring.inner;
    const outer = ring.outer;
    const texture = new THREE.CanvasTexture(
      makeRingBandCanvas(inner, outer, ring.color, ring.opacity)
    );
    texture.encoding = THREE.sRGBEncoding;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;

    ringDetailMesh = new THREE.Mesh(
      new THREE.RingGeometry(inner, outer, 200, 1),
      new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide, depthWrite: false, opacity: 0.95 })
    );
    ringDetailMesh.rotation.x = -Math.PI / 2;
    planetGroup.add(ringDetailMesh);

    if (ringMesh) ringMesh.visible = false;
    if (moonGroup) moonGroup.visible = false;

    const label = $('#selection-label');
    if (label) {
      label.textContent = `${ring.name} · ${planet.name}`;
      pulse(label);
    }
  }

  function showAllRings() {
    if (!planetGroup) return;
    clearRingDetail();
    if (ringMesh) ringMesh.visible = !!currentPlanet.rings;
    if (moonGroup) moonGroup.visible = true;
    const label = $('#selection-label');
    if (label) label.textContent = 'Clica no planeta ou numa lua para ver o nome';
  }

  function initThree() {
    const wrap = $('#canvas-wrap');

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    wrap.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.4));

    const key = new THREE.DirectionalLight(0xfff5e8, 1.35);
    key.position.set(4, 3, 5);
    scene.add(key);

    const fill = new THREE.DirectionalLight(0x6f8dff, 0.3);
    fill.position.set(-5, -2, -3);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0xffffff, 0.5);
    rim.position.set(-2, 4, -5);
    scene.add(rim);

    // campo de estrelas
    const starCount = 700;
    const positions = new Float32Array(starCount * 3);
    const starRand = mulberry32(42);
    for (let i = 0; i < starCount; i++) {
      const r = 18 + starRand() * 45;
      const theta = starRand() * Math.PI * 2;
      const u = starRand() * 2 - 1;
      const s = Math.sqrt(1 - u * u);
      positions[i * 3] = r * s * Math.cos(theta);
      positions[i * 3 + 1] = r * u;
      positions[i * 3 + 2] = r * s * Math.sin(theta);
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    scene.add(new THREE.Points(starGeometry, new THREE.PointsMaterial({
      color: 0xcfd8ff,
      size: 0.09,
      transparent: true,
      opacity: 0.8,
      depthWrite: false
    })));

    planetGroup = new THREE.Group();
    scene.add(planetGroup);

    sphereGeometry = new THREE.SphereGeometry(1, 96, 64);
    planetMesh = new THREE.Mesh(
      sphereGeometry,
      new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0.02 })
    );
    planetGroup.add(planetMesh);

    moonGroup = new THREE.Group();
    planetGroup.add(moonGroup);

    ringMesh = new THREE.Mesh(
      new THREE.RingGeometry(RING_INNER, RING_OUTER, 180, 1),
      new THREE.MeshBasicMaterial({
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        opacity: 0.92
      })
    );
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.visible = false;
    planetGroup.add(ringMesh);
    initRingTexture();

    const glowTexture = new THREE.CanvasTexture(makeGlowCanvas());
    glowSprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glowTexture,
      color: 0xffffff,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    glowSprite.scale.set(3.2, 3.2, 1);
    scene.add(glowSprite);

    PLANETS.forEach((planet) => {
      const atm = PLANET_ATMOSPHERE[planet.id];
      if (atm && atm.hasAtmosphere) {
        // Camada de nuvens
        const cloudCanvas = makeCloudCanvas(planet, 2048);
        const cloudTexture = new THREE.CanvasTexture(cloudCanvas);
        cloudTexture.encoding = THREE.sRGBEncoding;
        cloudTexture.wrapS = THREE.RepeatWrapping;
        cloudTexture.wrapT = THREE.RepeatWrapping;

        const cloudGeometry = new THREE.SphereGeometry(planet.scale * 1.02, 64, 64);
        const cloudMaterial = new THREE.MeshStandardMaterial({
          map: cloudTexture,
          transparent: true,
          opacity: atm.cloudOpacity,
          side: THREE.DoubleSide,
          depthWrite: false,
          blending: THREE.NormalBlending
        });
        const cloudMesh = new THREE.Mesh(cloudGeometry, cloudMaterial);
        cloudMesh.userData = { planetId: planet.id, speed: atm.cloudSpeed, scale: atm.cloudScale };
        planetGroup.add(cloudMesh);
        cloudMeshes[planet.id] = cloudMesh;

        // Atmosfera (fresnel glow)
        const atmGeometry = new THREE.SphereGeometry(planet.scale * 1.035, 48, 48);
        const atmMaterial = new THREE.ShaderMaterial({
          uniforms: {
            glowColor: { value: new THREE.Color(planet.color) },
            viewVector: { value: new THREE.Vector3(0, 0, 1) }
          },
          vertexShader: `
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              vNormal = normalize(normalMatrix * normal);
              vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
              vViewDir = normalize(-mvPosition.xyz);
              gl_Position = projectionMatrix * mvPosition;
            }
          `,
          fragmentShader: `
            uniform vec3 glowColor;
            varying vec3 vNormal;
            varying vec3 vViewDir;
            void main() {
              float intensity = pow(1.0 - dot(vNormal, vViewDir), 2.5);
              gl_FragColor = vec4(glowColor, intensity * 0.35);
            }
          `,
          transparent: true,
          side: THREE.BackSide,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        });
        const atmMesh = new THREE.Mesh(atmGeometry, atmMaterial);
        planetGroup.add(atmMesh);
        atmosphereMeshes[planet.id] = atmMesh;
      }
    });

    // pré-carrega as texturas reais
    PLANETS.forEach((planet) => getTexture(planet));

    resizeStage();
    if (window.ResizeObserver) {
      new ResizeObserver(resizeStage).observe(wrap);
    } else {
      window.addEventListener('resize', resizeStage);
    }

    bindPointerControls();
    requestAnimationFrame(animate);
  }

  function update3D(planet) {
    if (!planetMesh) return;
    if (sphereGeometry) planetMesh.geometry = sphereGeometry;

    // Textura base
    planetMesh.material.map = getTexture(planet);
    
    // Normal map e specular map para texturas procedurais
    const uri = window.SOLAR_TEXTURES && window.SOLAR_TEXTURES[planet.id];
    if (!uri) {
      const heightCanvas = makePlanetCanvas(planet);
      const normalCanvas = generateNormalMap(heightCanvas, 0.8);
      const specCanvas = generateSpecularMap(heightCanvas);
      
      const normalTexture = new THREE.CanvasTexture(normalCanvas);
      normalTexture.encoding = THREE.sRGBEncoding;
      normalTexture.wrapS = THREE.RepeatWrapping;
      normalTexture.wrapT = THREE.RepeatWrapping;
      
      const specTexture = new THREE.CanvasTexture(specCanvas);
      specTexture.encoding = THREE.sRGBEncoding;
      specTexture.wrapS = THREE.RepeatWrapping;
      specTexture.wrapT = THREE.RepeatWrapping;
      
      planetMesh.material.normalMap = normalTexture;
      planetMesh.material.normalScale = new THREE.Vector2(0.8, 0.8);
      planetMesh.material.roughnessMap = specTexture;
      planetMesh.material.metalnessMap = specTexture;
    } else {
      planetMesh.material.normalMap = null;
      planetMesh.material.roughnessMap = null;
      planetMesh.material.metalnessMap = null;
    }
    planetMesh.material.needsUpdate = true;

    targetScale = planet.scale;
    spinSpeed = planet.spin;
    planetGroup.rotation.z = planet.tilt * Math.PI / 180;
    const isolado = ringIndex >= 0;
    ringMesh.visible = planet.rings && !isolado;
    if (ringDetailMesh) ringDetailMesh.visible = isolado;
    glowSprite.material.color.set(planet.color);
    glowSprite.scale.set(3.2 * planet.scale, 3.2 * planet.scale, 1);
    if (moonGroup) moonGroup.visible = !isolado;

    // Gerencia nuvens e atmosfera
    Object.values(cloudMeshes).forEach(m => m.visible = false);
    Object.values(atmosphereMeshes).forEach(m => m.visible = false);
    
    const atm = PLANET_ATMOSPHERE[planet.id];
    if (atm && atm.hasAtmosphere) {
      if (cloudMeshes[planet.id]) {
        cloudMeshes[planet.id].visible = true;
        cloudMeshes[planet.id].scale.setScalar(atm.cloudScale);
        currentCloudMesh = cloudMeshes[planet.id];
      }
      if (atmosphereMeshes[planet.id]) {
        atmosphereMeshes[planet.id].visible = true;
        currentAtmMesh = atmosphereMeshes[planet.id];
      }
    }

    buildMoons(planet);
  }

  function showFallback() {
    const wrap = $('#canvas-wrap');
    if (!wrap) return;
    const note = document.createElement('p');
    note.className = 'stage-fallback';
    note.textContent = 'Não foi possível iniciar o modelo 3D neste navegador. Ainda podes consultar todos os dados dos planetas nos cartões abaixo.';
    wrap.appendChild(note);
  }

  /* ============================================================
     ARRANQUE
     ============================================================ */
  if (typeof THREE !== 'undefined') {
    try {
      initThree();
    } catch (error) {
      console.error('Falha ao iniciar o 3D:', error);
      showFallback();
    }
  } else {
    showFallback();
  }

  selectPlanet(currentIndex);

  document.addEventListener('keydown', (event) => {
    const target = event.target;
    if (target && target.matches && target.matches('input, textarea')) return;
    if (event.key === 'Escape' && moonViewName) {
      closeMoonView();
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      selectPlanet(currentIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      selectPlanet(currentIndex - 1);
    }
  });

  // expõe os dados para depuração no console
  window.__planetExplorer = {
    planets: PLANETS,
    rings: RINGS,
    get current() { return currentPlanet; },
    get moons() { return moonsOf(currentPlanet); },
    get moonView() { return moonViewName; },
    get ring() { return ringIndex; },
    get ring3D() {
      return {
        anelIsolado: ringDetailMesh ? ringDetailMesh.visible : null,
        sistemaCompleto: ringMesh ? ringMesh.visible : null,
        luas: moonGroup ? moonGroup.visible : null
      };
    },
    get moons3D() {
      if (!moonGroup || !camera) return [];
      const vec = new THREE.Vector3();
      return moonGroup.children.map((moon) => {
        moon.getWorldPosition(vec);
        const projected = vec.clone().project(camera);
        return {
          name: moon.userData.name,
          x: Math.round((projected.x + 1) / 2 * 1000) / 1000,
          y: Math.round((1 - projected.y) / 2 * 1000) / 1000,
          vertices: moon.geometry.attributes.position.count
        };
      });
    }
  };
})();
