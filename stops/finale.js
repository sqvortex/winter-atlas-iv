/* Финал «Небо над Минском».
   С карты (после ноября) сначала мост: 5 карточек с цифрами года, в собственном темпе.
   До полуночи 1.01.2027 (UTC+3) — намётка звезды и отсчёт. В полночь открывается «Наша звезда IV».
   Лиза касается неба, и нити из двух окон сплетаются в звезду. Дальше — письмо.
   Письмо: без файлов — текст на бумаге; с файлами из media/final/letter.js — фото письма от руки и голос.
   Проверка без ожидания: ?star=after (уже полночь), ?star=now (полночь через 6 секунд). */
(() => {
  'use strict';
  const { animate } = anime;
  const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const MIDNIGHT = new Date('2027-01-01T00:00:00+03:00').getTime(); // одна полночь для Минска и Нижнего Новгорода
  const q = (location.search.match(/[?&]star=(\w+)/) || [])[1];
  const T0 = Date.now();
  // ВРЕМЕННО для просмотра финала (просьба Владислава 04.12): true = будто уже наступил Новый год.
  // Перед отправкой Лизе вернуть false, тогда снова будет отсчёт до полуночи.
  const PREVIEW_NIGHT = true;
  const target = q === 'after' || (PREVIEW_NIGHT && q !== 'now') ? T0 - 1000 : q === 'now' ? T0 + 6000 : MIDNIGHT;
  const isNight = () => Date.now() >= target;

  const LETTER = {
    hi: 'Котёнок,',
    body: [
      'Помнишь, в прошлую новогоднюю ночь ты написала, что тебе не с кем праздновать? Я тогда ответил тебе всего двумя словами: «Тоже грустно». В этот раз мне захотелось сказать тебе немного больше.',
      'В этом году мне было очень хорошо с тобой. Я радовался твоим сообщениям, нашим звонкам и тому, что вечером мы снова проведём время вместе. Мне безумно нравилось, как мы постоянно прикалывались друг над другом, смеялись и могли часами разговаривать обо всём. Даже когда мы оба уже засыпали, всё равно не хотелось завершать звонок.',
      'Мне было очень легко с тобой. Я мог рассказывать тебе о чём угодно, делиться своими мыслями и просто быть собой. Для меня это очень много значило.',
      'Пока я собирал эту карту, я столько раз улыбался, перечитывая наши сообщения. Вспоминал, как мы представляли, что обнимаем друг друга, как строили наш дом в Майнкрафте и как радостно мне было снова увидеть твоё «привет». Столько маленьких моментов, которые до сих пор вызывают у меня очень тёплые чувства.',
      'Мне очень хотелось сохранить их и поделиться ими с тобой. Спасибо тебе за всё то время, которое мы провели вместе. Оно действительно безумно ценно для меня.',
      'Я хочу пожелать тебе, чтобы в новом году у тебя всё получалось. Чтобы ты меньше уставала, чаще улыбалась и чтобы в твоей жизни было как можно больше дней, которые тебе самой захочется вспоминать.',
      'С Новым годом, котёнок.',
    ],
    sign: 'Владик.',
  };

  // Цифры года — только проверенные: Конспект\*.md, «Итоговая таблица.md», app.js (1 077 км по гаверсинусу).
  // 31 044 — сообщения в экспортах Telegram 19.12.2025 16:07 – 23.11.2026 17:14 (UTC+3), без дублей по id+дате.
  const FACTS = [
    { n: 1077, unit: 'км', cap: 'от Нижнего Новгорода до&nbsp;Минска по&nbsp;прямой', photo: 'media/final/zakat.jpg', r: -3 },
    { n: 31044, unit: 'сообщения', cap: 'с 19 декабря 2025 по&nbsp;23&nbsp;ноября 2026', photo: 'media/final/leto.jpg', r: 2.5 },
    { n: 28, unit: 'утренних пожеланий', cap: 'от тебя в&nbsp;апреле' },
    { n: 80, unit: 'дней тумана', cap: 'с 12 июля по&nbsp;30&nbsp;сентября. Первой «привет» написала ты' },
    { t: '8 ч 2 мин', unit: 'на звонке', cap: 'самый длинный разговор, 17&nbsp;ноября', photo: 'media/final/sviter.jpg', r: -2 },
  ];
  const fmtN = (v) => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F');

  const el = (t, a, p) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); if (p) p.appendChild(n); return n; };
  const grainURL = window.atlasGrainURL;

  let root = null, ui = null;

  function build() {
    root = document.createElement('div');
    root.id = 'finale'; root.hidden = true; root.tabIndex = -1;
    root.setAttribute('role', 'dialog'); root.setAttribute('aria-modal', 'true'); root.setAttribute('aria-labelledby', 'fnH');
    root.innerHTML = `
      <div class="fn-grain" aria-hidden="true"></div>
      <canvas class="fn-snow" aria-hidden="true"></canvas>
      <button class="fn-close" type="button" aria-label="Вернуться к карте"><svg viewBox="0 0 24 24"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></button>
      <section class="fn-bridge" hidden aria-live="polite">
        <div class="fn-bcards"></div>
        <button class="fn-btn fn-bnext" type="button" hidden disabled>Дальше</button>
        <ol class="fn-bdots" aria-hidden="true">${FACTS.map(() => '<li></li>').join('')}</ol>
      </section>
      <main class="fn-page">
        <header class="fn-head"><h1 id="fnH"></h1><p class="fn-sub"></p></header>
        <div class="fn-space"><div class="fn-sky"><svg viewBox="-210 -210 420 420" aria-hidden="true"></svg></div></div>
        <div class="iv-stage"><canvas aria-label="Две красные нити из окон Минска и Нижнего Новгорода сплетаются в звезду"></canvas>
<button class="iv-start" type="button" disabled aria-label="Коснись звезды"></button>
<button class="iv-again" type="button" aria-label="Смотреть сначала" hidden><svg viewBox="0 0 24 24"><path d="M4 10a8.6 8.6 0 1 1 1 7M4 4v6h6"/></svg></button>
</div><footer class="fn-foot" aria-live="polite"></footer>
      </main>
      <div class="fn-letter" role="dialog" aria-modal="true" aria-label="Новогоднее письмо" hidden inert aria-hidden="true">
        <div class="fn-veil"></div>
        <article class="fn-sheet" role="document" aria-label="Письмо">
          <div class="fn-grain" aria-hidden="true"></div>
          <div class="fn-lmedia"></div>
          <p class="fn-hi">${LETTER.hi}</p>
          <div class="fn-lvoice"></div>
          ${LETTER.body.map((p,i) => `<p${i===LETTER.body.length-1 ? ' class="fn-love"' : ''}>${p}</p>`).join('')}
          <p class="fn-sign">${LETTER.sign}</p>
          <button class="fn-sheet-close" type="button">Закрыть письмо</button>
        </article>
      </div>`;
    document.body.appendChild(root);
    const g = grainURL();
    root.querySelectorAll('.fn-grain').forEach((n) => { n.style.backgroundImage = `url(${g})`; });

    // The full countdown SVG is only visible before midnight.
    const dial = isNight() ? {} : buildDial();
    function buildDial() {
    const svg = root.querySelector('.fn-sky svg');
    const R = 190;
    const ringMarks = el('g',{class:'sky-dial'},svg);
    for(let i=0;i<144;i++) {
      el('path',{d:`M0 -197v${i%6 ? 3 : 7}`,transform:`rotate(${i*2.5})`},ringMarks);
    }
    el('circle', { r: R + 8, class: 'fn-rim2' }, svg);
    el('circle', { r: R, class: 'fn-rim' }, svg);
    [38, 76, 114, 152].forEach((r) => el('circle', { r, class: 'fn-grat' }, svg));
    for (let h = 0; h < 24; h += 2) {
      const a = h / 24 * Math.PI * 2 - Math.PI / 2;
      el('line', { x1: Math.cos(a) * 20, y1: Math.sin(a) * 20, x2: Math.cos(a) * R, y2: Math.sin(a) * R, class: 'fn-grat' }, svg);
      el('text', { x: Math.cos(a) * (R + 18), y: Math.sin(a) * (R + 18) + 3, 'text-anchor': 'middle', class: 'fn-deg' }, svg).textContent = h + 'ʰ';
    }
    // звёзды: постоянный рисунок (сид 2026), размер — как звёздная величина
    let s = 2026; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 230; i++) {
      const r = Math.sqrt(rnd()) * (R - 6), a = rnd() * Math.PI * 2, m = rnd();
      const x = Math.cos(a) * r, y = Math.sin(a) * r; if (Math.hypot(x, y) < 66) continue;
      if (m > .962) el('path',{class:'sky-glint',transform:`translate(${x} ${y})`,d:'M0 -5L.8 -.8L4 0L.8 .8L0 5L-.8 .8L-4 0L-.8 -.8Z'},svg);
      el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: m > .97 ? 2.2 : m > .85 ? 1.4 : m > .55 ? .9 : .55, class: 'fn-st', opacity: m > .55 ? 1 : .6 }, svg);
    }

    // 07.12: созвездие года. 12 звёзд-месяцев по спирали от правого края к центру; через них нить года приходит к звезде.
    // Туман (июль–сентябрь) — тусклые звёзды, нить там тонким пунктиром.
    const MONTHS = ['дек', 'янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя'], FOG = [7, 8, 9];
    const defs = el('defs', {}, svg);
    const gl = el('radialGradient', { id: 'fnGlow', r: '.5' }, defs);
    [[0, '#FFE9D6', .6], [.35, '#E8566C', .2], [1, '#E8566C', 0]].forEach(([o, c, a]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, gl));
    const sg = el('radialGradient', { id: 'fnSG', r: '.5' }, defs);
    [[0, '#fff', .9], [1, '#fff', 0]].forEach(([o, c, a]) => el('stop', { offset: o, 'stop-color': c, 'stop-opacity': a }, sg));
    const mpts = MONTHS.map((_, i) => { const t = i / 11, a = (20 - t * 330) * Math.PI / 180, r = 156 - t * 76; return [Math.cos(a) * r, Math.sin(a) * r]; });
    const glow = el('circle', { r: 84, fill: 'url(#fnGlow)', opacity: 0 }, svg);
    const segG = el('g', {}, svg), segs = [];
    const path = [...mpts, [0, 0]];
    for (let i = 0; i < path.length - 1; i++) {
      const fog = FOG.includes(i) || FOG.includes(i + 1) && i !== 6;
      const ln = el('line', { x1: path[i][0].toFixed(1), y1: path[i][1].toFixed(1), x2: path[i][0].toFixed(1), y2: path[i][1].toFixed(1), class: fog ? 'fn-seg is-fog' : 'fn-seg' }, segG);
      segs.push({ ln, a: path[i], b: path[i + 1], fog });
    }
    const mstars = mpts.map(([x, y], i) => {
      const g = el('g', { class: 'fn-mstar' + (FOG.includes(i) ? ' is-fog' : '') }, svg);
      const halo = el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 11, fill: 'url(#fnSG)', opacity: 0 }, g);
      el('path', { transform:`translate(${x} ${y})`,class:'fn-ray',d:'M0 -10L1.5 -1.5L8 0L1.5 1.5L0 10L-1.5 1.5L-8 0L-1.5 -1.5Z'},g);
      const core = el('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: FOG.includes(i) ? 2 : 2.4, class: 'fn-mcore' }, g);
      const l = Math.hypot(x, y) || 1;
      const t = el('text', { x: (x + (i === 0 ? 2 : x / l * 24)).toFixed(1), y: (y + (i === 0 ? 21 : y / l * 21) + 4).toFixed(1), 'text-anchor': 'middle', class: 'fn-mlab' }, g);
      t.textContent = MONTHS[i];
      return { g, halo, core, fog: FOG.includes(i) };
    });
    // звезда: 4 длинных луча и 4 коротких, гладь с разделом
    const C = { x: 0, y: 0 }, W = 11;
    const rays = []; for (let k = 0; k < 8; k++) rays.push({ a: k * Math.PI / 4 - Math.PI / 2, L: k % 2 ? 30 : 62, w: k % 2 ? W * .7 : W });
    const pts = []; rays.forEach((r) => { const aL = r.a - Math.PI / 8; pts.push([C.x + Math.cos(aL) * r.w, C.y + Math.sin(aL) * r.w], [C.x + Math.cos(r.a) * r.L, C.y + Math.sin(r.a) * r.L]); });
    const starD = 'M' + pts.map((p) => p.map((v) => v.toFixed(2)).join(' ')).join('L') + 'Z';

    // намётка: пунктир по контуру, по ней игла и пойдёт
    const baste = el('path', { d: starD, class: 'fn-baste' }, svg);
    // гладь с разделом: каждый луч — две половины, стежки косо от средней линии к краю, от центра к кончику.
    // Стежок — нитка (основа + блик), половины чуть разного тона, как свет на шёлке.
    const satin = el('g', { class: 'fn-satin' }, svg), stitches = [];
    rays.forEach((r, ri) => {
      const tip = [C.x + Math.cos(r.a) * r.L, C.y + Math.sin(r.a) * r.L];
      [-1, 1].forEach((side) => {
        const aS = r.a + side * Math.PI / 8, base = [C.x + Math.cos(aS) * r.w, C.y + Math.sin(aS) * r.w], n = Math.round(r.L / 1.5);
        const lit = side < 0;
        for (let i = 0; i < n; i++) {
          const t = i / n, t2 = Math.min(1, t + .09);
          const ax = C.x + (tip[0] - C.x) * t2, ay = C.y + (tip[1] - C.y) * t2;
          const ex = base[0] + (tip[0] - base[0]) * t, ey = base[1] + (tip[1] - base[1]) * t;
          const g = el('g', { opacity: 0, 'data-a': ri }, satin);
          el('line', { x1: ax.toFixed(2), y1: ay.toFixed(2), x2: ex.toFixed(2), y2: ey.toFixed(2), class: lit ? 'fn-s1' : 'fn-s2' }, g);
          // блик: тонкая светлая линия вдоль стежка, ближе к началу
          const hx = ax + (ex - ax) * .12, hy = ay + (ey - ay) * .12, kx = ax + (ex - ax) * .72, ky = ay + (ey - ay) * .72;
          el('line', { x1: hx.toFixed(2), y1: (hy - .45).toFixed(2), x2: kx.toFixed(2), y2: (ky - .45).toFixed(2), class: lit ? 'fn-h1' : 'fn-h2' }, g);
          stitches.push({ g, x1: ax, y1: ay, x2: ex, y2: ey });
        }
      });
    });
    // контур — стебельчатый шов тонкой ниткой; в центре — узелок
    const edge = el('path', { d: starD, class: 'fn-edge', opacity: 0 }, svg);
    const knot = el('g', { class: 'fn-knot', opacity: 0 }, el('g', { transform: `translate(${C.x} ${C.y})` }, svg));
    el('circle', { r: 4.6, class: 'fn-knot-c' }, knot);
    el('path', { d: 'M-2.6 -1.2a2.8 2.8 0 0 1 3.8 -1.8M-1.4 2.4a2.8 2.8 0 0 0 3.6 -1.2', class: 'fn-knot-t' }, knot);
    const ring = el('circle', { cx: mpts[0][0], cy: mpts[0][1], r: 8, class: 'fn-ring', opacity: 0 }, svg);
    const hit = el('circle', { cx: 0, cy: 0, r: 200, class: 'fn-hit' }, svg);
    // нить приходит с карты пути справа и доходит до звезды декабря; игла лежит у её конца
    const tail = el('path', { class: 'fn-tail', d: `M 240 214 C 214 180, 190 120, ${mpts[0][0].toFixed(1)} ${mpts[0][1].toFixed(1)}` }, svg);
    const needle = el('g', {}, svg);
    el('path', { class: 'fn-needle-body', d: 'M 0 0 L 2.6 -16 L 2.4 -92 L -2.4 -92 L -2.6 -16 Z' }, needle);
    el('ellipse', { class: 'fn-needle-eye', cx: 0, cy: -84, rx: 1.1, ry: 4.2 }, needle);
    const NEEDLE_REST = { x: mpts[0][0] - 4, y: mpts[0][1] - 8, r: -150 };
    const placeNeedle = (x, y, r) => needle.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r}) scale(.62)`);
    placeNeedle(NEEDLE_REST.x, NEEDLE_REST.y, NEEDLE_REST.r);

    return { baste, stitches, edge, knot, ring, hit, tail, needle, placeNeedle, NEEDLE_REST, segs, mstars, glow };
    }
    ui = {
      h: root.querySelector('#fnH'), sub: root.querySelector('.fn-sub'), foot: root.querySelector('.fn-foot'),
      snowCv: root.querySelector('.fn-snow'), letter: root.querySelector('.fn-letter'), veil: root.querySelector('.fn-veil'), sheet: root.querySelector('.fn-sheet'),
      ...dial,
      bridge: root.querySelector('.fn-bridge'), bcards: root.querySelector('.fn-bcards'), bdots: [...root.querySelectorAll('.fn-bdots li')],
      bnext: root.querySelector('.fn-bnext'),
      page: root.querySelector('.fn-page'), sky: root.querySelector('.fn-sky'),
    };
    root.querySelector('.fn-close').addEventListener('click', close);
    root.querySelector('.fn-sheet-close').addEventListener('click', closeLetter);
    ui.bnext.addEventListener('click', () => {
      if (bridgeOn && !ui.bnext.disabled) nextFact();
    });
    ui.bnext.addEventListener('keydown', e => { if (e.repeat && ['Enter',' '].includes(e.key)) e.preventDefault(); });
    letterMedia();
    ui.veil.addEventListener('click', closeLetter);
    addEventListener('keydown', (e) => { if (!root.hidden && !document.querySelector('#fork:not([hidden])') && e.key === 'Escape') { e.stopPropagation(); ui.letter.classList.contains('is-open') ? closeLetter() : close(); } }, true);
  }

  // ---------- снег ночью ----------
  let snowRaf = 0;
  function snow(on) {
    cancelAnimationFrame(snowRaf); const cv = ui.snowCv, ctx = cv.getContext('2d');
    if (!on || REDUCE) { ctx.clearRect(0, 0, cv.width, cv.height); return; }
    const dpr = Math.min(devicePixelRatio || 1, 2); let W = 0, H = 0;
    const fit = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; };
    fit();
    const fl = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), z: .3 + Math.random() * .7, ph: Math.random() * 6.28 }));
    let a = 0;
    const frame = (t) => {
      if (W !== cv.clientWidth) fit();
      a = Math.min(1, a + .01);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      for (const f of fl) {
        f.y += (.25 + f.z * .7) / H; f.x += Math.sin(t / 1600 + f.ph) * .00025 * f.z;
        if (f.y > 1.02) { f.y = -.02; f.x = Math.random(); }
        ctx.fillStyle = `rgba(220,230,234,${(.25 + f.z * .45) * a})`;
        ctx.beginPath(); ctx.arc(f.x * W, f.y * H, .4 + f.z * 1.3, 0, 6.283); ctx.fill();
      }
      snowRaf = requestAnimationFrame(frame);
    };
    snowRaf = requestAnimationFrame(frame);
  }

  // ---------- состояния ----------
  let timer = 0;
  const plural = (d) => (d % 10 === 1 && d % 100 !== 11 ? 'день' : [2, 3, 4].includes(d % 10) && ![12, 13, 14].includes(d % 100) ? 'дня' : 'дней');
  const pad = (n) => String(n).padStart(2, '0');

  let phase = '';
  function resetStar() {
    ui.stitches.forEach((st) => st.g.setAttribute('opacity', 0));
    ui.segs.forEach((g) => { g.ln.setAttribute('x2', g.a[0].toFixed(1)); g.ln.setAttribute('y2', g.a[1].toFixed(1)); });
    ui.mstars.forEach((m) => { m.halo.setAttribute('opacity', 0); m.g.classList.remove('is-lit'); });
    ui.glow.setAttribute('opacity', 0); ui.glow.style.opacity = '';
    [ui.edge, ui.knot, ui.ring].forEach((n) => { n.setAttribute('opacity', 0); n.style.opacity = ''; });
    [ui.baste, ui.tail, ui.needle].forEach((n) => { n.style.opacity = ''; });
    ui.placeNeedle(ui.NEEDLE_REST.x, ui.NEEDLE_REST.y, ui.NEEDLE_REST.r);
  }
  function showBefore() {
    phase = 'before';
    root.classList.remove('is-night');
    ui.h.textContent = 'Небо над Минском';
    ui.sub.textContent = '1 января 2027, 00:00';
    ui.foot.innerHTML = '<div class="fn-count"><span class="fn-cd"></span><small class="fn-cdu"></small></div><p class="fn-cap">Звезда загорится, когда в Минске и Нижнем Новгороде наступит Новый год</p>';
    const cd = ui.foot.querySelector('.fn-cd'), cdu = ui.foot.querySelector('.fn-cdu');
    const tick = () => {
      let ms = target - Date.now();
      if (ms <= 0) { clearInterval(timer); timer = 0; ready(true); return; }
      const d = Math.floor(ms / 864e5); ms -= d * 864e5;
      const h = Math.floor(ms / 36e5), m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
      if (d > 0) { cd.textContent = d; cdu.textContent = `${plural(d)} ${pad(h)}:${pad(m)}:${pad(s)}`; }
      else { cd.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`; cdu.textContent = ''; }
    };
    tick(); timer = setInterval(tick, 250);
    resetStar();
    snow(false);
  }


  let movie, picture, layers, generation = 0;
  // Fetch once, without competing with voice or video in the current scene.
  function warm() {
    if (picture || !isNight()) return;
    picture = new Image();
    picture.fetchPriority='low';
    picture.decoding='async';
    picture.src='media/final/star-iv.webp';
  }
  function preload() {
    warm();
    if (!picture || layers) return;
    const source=picture;
    source.fetchPriority='high';
    layers=(async()=>{
      try { await source.decode(); }
      catch {
        if (picture!==source) return null;
        source.src='media/final/star-iv.png';
        await source.decode();
      }
      if (picture!==source) return null;
      return window.prepareStarIV(source,()=>picture!==source);
    })().catch(()=>null);
  }
  async function ready() {
    const id = ++generation;
    window.BGM?.cue(root,.32,1700);
    phase = 'ready';
    root.classList.add('is-night','iv');
    ui.h.textContent = 'Полночь';
    ui.sub.textContent = 'Минск и Нижний Новгород';
    const start = root.querySelector('.iv-start'), again = root.querySelector('.iv-again');
    again.hidden = true;
    start.disabled = true;
    start.setAttribute('aria-label','Коснись звезды');
    start.removeAttribute('aria-expanded');
    ui.foot.hidden = false;
    start.hidden = false;
    ui.foot.textContent = 'Загружаем небо…';
    function play() {
      start.hidden = true;
      ui.foot.hidden = false;
      ui.foot.getAnimations().forEach(a=>a.cancel());
      again.hidden = false;
      phase = 'sewing';
      ui.foot.replaceChildren();
      movie.play();
    }
    try {
      preload();
      const plates=await layers;
      if (id !== generation) return;
      if (!plates) throw new Error('Пейзаж не загрузился');
      movie = createStarIV(root.querySelector('.iv-stage canvas'),plates,()=>{
        phase = 'done';
        showAfterText();
        start.hidden = false;
        start.setAttribute('aria-label','Показать или скрыть переход к письму');
        start.setAttribute('aria-expanded','true');
        start.onclick = () => {
          ui.foot.getAnimations().forEach(a=>a.finish());
          ui.foot.hidden = !ui.foot.hidden;
          start.setAttribute('aria-expanded',String(!ui.foot.hidden));
        };
      },(level,ms)=>window.BGM?.cue(root,level,ms));
      ui.foot.replaceChildren();
      start.onclick = again.onclick = play;
      start.disabled = false;
    } catch (error) {
      if (id !== generation) return;
      start.hidden = true;
      ui.foot.innerHTML = '<p>Не удалось открыть небо</p><button class="fn-btn">Попробовать снова</button><button class="fn-btn">Открыть письмо</button>';
      ui.foot.firstElementChild.nextElementSibling.onclick = () => { picture=layers=null; ready(); };
      ui.foot.lastElementChild.onclick = openLetter;
      window.FORK?.attach(ui.foot,ui.letter);
    }
  }

  function showAfterText() {
    ui.h.textContent = 'С Новым годом, котёнок';
    ui.sub.textContent = 'Наша звезда';
    ui.foot.innerHTML = '<p class="fn-cap fn-cap--c">В прошлый Новый год я&nbsp;ответил тебе двумя словами. В&nbsp;этот раз написал письмо.</p><button class="fn-btn" type="button">Открыть письмо</button>';
    ui.foot.querySelector('.fn-btn').addEventListener('click', openLetter);
    if (window.FORK) window.FORK.attach(ui.foot, ui.letter); // скрытая глава (stops/fork.js): строка-намёк после письма
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      ui.foot.animate([{opacity:0,visibility:'hidden',},{opacity:1,visibility:'visible'}], {delay:2100,duration:900,fill:'backwards'});
  }

  function openLetter() {
    movie?.pause(true);
    window.BGM?.cue(root,.41,1700);
    ui.page.inert = true;
    root.querySelector('.fn-close').disabled = true;
    ui.letter.hidden = false;
    ui.letter.inert = false;
    ui.letter.classList.add('is-open'); ui.letter.setAttribute('aria-hidden', 'false'); ui.sheet.scrollTop = 0;
    animate(ui.veil, { opacity: [0, 1], duration: REDUCE ? 0 : 500 });
    animate(ui.sheet, { translateY: ['105%', '0%'], duration: REDUCE ? 0 : 900, ease: 'outQuart' });
    ui.sheet.tabIndex = -1; ui.sheet.focus({ preventScroll: true });
  }
  function restorePage() {
    movie?.pause(false);
    ui.page.inert = false;
    root.querySelector('.fn-close').disabled = false;
    ui.letter.inert = true;
    ui.letter.classList.remove('is-open');
    ui.letter.hidden = true;
    ui.letter.setAttribute('aria-hidden', 'true');
  }
  function closeLetter() {
    window.BGM?.cue(root,.73,2100);
    if (ui.letterVoice && ui.letterVoice.pause) ui.letterVoice.pause();
    animate(ui.veil, { opacity: 0, duration: REDUCE ? 0 : 400 });
    animate(ui.sheet, { translateY: '105%', duration: REDUCE ? 0 : 600, ease: 'inQuart' }).then(() => { restorePage();
      if (!root.hidden && !root.dataset.departing) ui.foot.querySelector('.fn-btn')?.focus({preventScroll:true});
    });
  }

  // ---------- мост: цифры года ----------
  let bridgeOn = false, bridgeAt = -1, bridgeDone = null, bridgeGeneration = 0, bridgeAnimations = [];
  function bridge() {
    return new Promise((res) => {
      bridgeDone = res; bridgeOn = true; bridgeAt = -1;
      ui.bridge.hidden = false; ui.page.inert = true; ui.page.style.opacity = 0;
      root.classList.remove('is-night');
      ui.bdots.forEach((d) => d.classList.remove('is-on'));
      nextFact();
    });
  }
  function factCard(f) {
    const c = document.createElement('article');
    c.className = 'fn-bcard' + (f.photo ? ' has-photo' : '');
    c.innerHTML = `${f.photo ? `<figure class="fn-print" style="--r:${f.r || 0}deg"><img src="${f.photo}" alt=""></figure>` : ''}
      <p class="fn-bnum">${f.t ? f.t : '0'}</p><p class="fn-bunit">${f.unit}</p><p class="fn-bcap">${f.cap}</p>`;
    return c;
  }
  function nextFact() {
    const id = ++bridgeGeneration;
    const focusNext = document.activeElement === ui.bnext;
    ui.bnext.disabled = true; ui.bnext.hidden = true;
    bridgeAnimations.forEach(a => a.pause()); bridgeAnimations = [];
    const old = ui.bcards.lastElementChild;
    while (ui.bcards.firstElementChild !== old) ui.bcards.firstElementChild.remove();
    if (old) old.setAttribute('aria-hidden','true');
    if (old) animate(old, { opacity: 0, translateX: REDUCE ? 0 : -28, duration: REDUCE ? 0 : 420, ease: 'inQuad', onComplete: () => old.remove() });
    bridgeAt++;
    if (bridgeAt >= FACTS.length) { endBridge(); return; }
    const f = FACTS[bridgeAt], c = factCard(f);
    window.BGM?.cue(root,[.74,.81,.9,.29,.84][bridgeAt],1400);
    ui.bcards.appendChild(c);
    ui.bdots.forEach((d, i) => d.classList.toggle('is-on', i <= bridgeAt));
    const parts = [...c.children];
    let remaining = f.t ? 1 : 2;
    const ready = () => {
      if (--remaining || !bridgeOn || id !== bridgeGeneration) return;
      // Даже без движения новая карточка сначала получает собственный кадр.
      requestAnimationFrame(() => {
        if (!bridgeOn || id !== bridgeGeneration) return;
        ui.bnext.textContent = bridgeAt === FACTS.length - 1 ? 'К звезде' : 'Дальше';
        ui.bnext.hidden = false; ui.bnext.disabled = false;
        if (focusNext) ui.bnext.focus({preventScroll:true});
      });
    };
    bridgeAnimations.push(animate(parts, { opacity: [0, 1], translateY: [14, 0], duration: REDUCE ? 0 : 700, delay: (_, i) => (REDUCE ? 0 : 260 + i * 120), ease: 'outCubic', onComplete: ready }));
    if (!f.t) {
      const num = c.querySelector('.fn-bnum'), o = { v: 0 };
      bridgeAnimations.push(animate(o, { v: f.n, duration: REDUCE ? 0 : 1300, delay: REDUCE ? 0 : 380, ease: 'outQuart', onUpdate: () => { const value = fmtN(o.v); if (num.textContent !== value) num.textContent = value; }, onComplete: () => { num.textContent = fmtN(f.n); ready(); } }));
    }
  }
  function endBridge() {
    bridgeOn = false; bridgeSeen = true; ui.page.inert = false;
    animate(ui.bridge, { opacity: [1, 0], duration: REDUCE ? 0 : 600, ease: 'inQuad', onComplete: () => { ui.bridge.hidden = true; ui.bridge.style.opacity = ''; } });
    animate(ui.page, { opacity: [0, 1], duration: REDUCE ? 0 : 900, delay: REDUCE ? 0 : 300, ease: 'outSine' });
    if (bridgeDone) { const r = bridgeDone; bridgeDone = null; r(); }
  }

  // ---------- письмо: фото от руки и голос (media/final/letter.js), без файлов — текст ----------
  function letterMedia() {
    const m = window.LETTER_MEDIA;
    if (!m) return;
    if (m.photo) {
      const f = document.createElement('figure');
      f.className = 'fn-lphoto';
      f.innerHTML = `<img src="${m.photo}" alt="Письмо от руки">`;
      root.querySelector('.fn-lmedia').appendChild(f);
      ui.sheet.classList.add('has-photo');
    }
    if (m.voice && m.words && window.StopKit) {
      const v = window.StopKit.voice({ src: m.voice, words: m.words, dur: m.dur, time: 'голосовое' });
      root.querySelector('.fn-lvoice').appendChild(v.el);
      ui.letterVoice = v;
    }
  }

  let onClose = null;
  function sky() {
    if (isNight()) { ui.h.textContent = ''; ui.sub.textContent = ''; ui.foot.innerHTML = ''; ready(false); }
    else showBefore();
  }
  function open(cb) {
    if (!root) build();
    if (!root.hidden) return;
    preload();
    onClose = cb || null;
    delete root.dataset.departing;
    root.hidden = false;
    window.BGM?.cue(root,.67,1300);
    animate(root, { opacity: [0, 1], duration: REDUCE ? 0 : 900, ease: 'outSine' });
    root.focus({ preventScroll: true });
    // мост с цифрами года — один раз за визит; ?star=… — сразу небо (проверка финала)
    if (!q && !bridgeSeen) { bridge().then(sky); }
    else { ui.page.style.opacity = ''; sky(); }
  }
  let bridgeSeen = false;
  function close() {
    if (!root || root.hidden || root.dataset.departing) return;
    root.dataset.departing = '1';
    window.BGM?.release(root);
    clearInterval(timer); timer = 0;
    ++generation; movie?.pause(true);
    if (bridgeOn) {
      bridgeOn = false; ++bridgeGeneration;
      bridgeAnimations.forEach(a => a.pause()); bridgeAnimations = [];
      bridgeDone = null; ui.bridge.hidden = true; ui.bcards.innerHTML = ''; ui.page.style.opacity = '';
    }

    if (ui.letterVoice) ui.letterVoice.pause && ui.letterVoice.pause();
    animate(root, { opacity: 0, duration: REDUCE ? 0 : 500, ease: 'inSine' }).then(() => {
      root.hidden = true; snow(false);
      movie?.destroy(); movie = picture = layers = null;
      root.querySelector('.iv-start').onclick = root.querySelector('.iv-again').onclick = null;
      root.classList.remove('iv');
      ui.foot.replaceChildren();
      restorePage(); ui.sheet.style.transform = ''; ui.veil.style.opacity = 0;
      if (onClose) onClose();
    });
  }

  window.FINALE = { open, close, warm };
  // для проверки: ?star=after или ?star=now сразу открывают финал
  if (q) (window.LOCK_GATE || Promise.resolve()).then(() => setTimeout(() => open(), 300));
})();
