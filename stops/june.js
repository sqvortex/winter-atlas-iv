/* Остановка 7 — Июнь: «Дом в Майнкрафте» (05.06, 10.06, 07.07; время Лизы UTC+3).
   Одна страница: начало (5.06, «я тебя дождусь»), её фотокарточки из игры и снимки их дома — полароиды, проявляются тапом; итог. */
(() => {
  'use strict';
  const { animate } = anime;
  const K = window.StopKit;

  const card = (src, tilt, label) => `<button class="pc" data-photo="${src}" type="button" style="--tilt:${tilt}deg" aria-label="Проявить: ${label}"><img class="pc__img" decoding="async" alt=""><span class="pc__veil"></span></button>`;

  function photos(el, sh) {
    const tilts = [-3, 2.5, 2, -2.5, 1.5, -2, 3, -1.5, 2];
    const mc = [1, 2, 3, 4].map((i, k) => card(`media/jun/mc${i}.jpg`, tilts[k], `фотокарточка ${i}`)).join('');
    const house = [1, 2, 3, 4, 5].map((i, k) => card(`media/jun/house${i}.jpg`, tilts[k + 4], `наш дом, снимок ${i}`)).join('');
    el.innerHTML = `<div class="scene__pad"><div class="page jun">
      <div class="jun__0">
        <p class="page__date">5 июня 2026</p>
        <p class="page__cap">У тебя работа, у меня практика в универе. Видимся по вечерам, а днём ты пропадаешь на нашем сервере в Майнкрафте.</p>
        <div class="slips jun__s0"></div>
      </div>
      <div class="jun__a page__sec">
        <p class="page__date">10 июня 2026 · <b>16:07</b></p>
        <h2 class="page__h">Твои фотокарточки из&nbsp;игры</h2>
        <p class="page__cap jun__hint">Коснись, чтобы проявить. Ещё раз — чтобы увеличить.</p>
        <div class="cards__grid">${mc}</div>
        <div class="slips jun__s1"></div>
      </div>
      <div class="page__sec jun__b">
        <p class="page__date">Наш дом</p>
        <div class="cards__grid jun__house">${house}</div>
        <div class="slips jun__s2"></div>
      </div>
    </div></div>`;
    const s0 = [K.slip('his', '09:27', 'Ну или когда я приду полистаем'), K.slip('her', '09:28', 'я тебя дождусь'), K.slip('his', '09:28', 'Не сомневаюсь 😊')];
    s0.forEach((m) => { el.querySelector('.jun__s0').appendChild(m.el); m.el.style.opacity = 1; });
    const cd = K.coda('Помнишь, ты спросила, как найти дом? А я сейчас смотрю на эти снимки и думаю, как мне нравится говорить «наш дом».');
    el.querySelector('.jun').appendChild(cd);
    const s1 = [K.slip('her', '16:07', 'фотокарточки'), K.slip('his', '16:09', 'Выбрала играться в майнкрафт, вместо посиделок со мной 😒'), K.slip('her', '16:09', 'ты на учебе 😑')];
    const s2 = [K.slip('her', '7 июля, 12:52', 'А как найти дом'), K.slip('his', '12:53', 'Побегай по крепости этой, там где-то будет лесенка из блоков')];
    s1.forEach((m) => el.querySelector('.jun__s1').appendChild(m.el));
    s2.forEach((m) => el.querySelector('.jun__s2').appendChild(m.el));
    [...s1, ...s2].forEach((m) => { m.el.style.opacity = 1; });
    const hint = el.querySelector('.jun__hint');
    let shown = 0;
    el.querySelectorAll('.pc').forEach(c=>{
      const image=c.querySelector('.pc__img');
      const originalLabel=c.getAttribute('aria-label');
      image.onerror=()=>{
        c.classList.add('retry');
        c.setAttribute('aria-label',originalLabel.replace('Проявить','Повторить загрузку'));
      };
      image.onload=()=>{
        c.classList.remove('retry');
        c.setAttribute('aria-label',c.dataset.on ? originalLabel.replace('Проявить','Увеличить') : originalLabel);
      };
      image.src=c.dataset.photo;
      c.addEventListener('click', () => {
      if(c.classList.contains('retry')){
        image.src=c.dataset.photo;
        return;
      }
      if (c.dataset.on) {
        const cards=[...el.querySelectorAll('.pc[data-on]')];
        const photos=cards.map(card=>({src:card.dataset.photo,title:card.getAttribute('aria-label').replace('Увеличить: ','')}));
        Moments.album(el,photos,photos[cards.indexOf(c)]);
        return;
      }
      c.setAttribute('aria-label',c.getAttribute('aria-label').replace('Проявить','Увеличить'));
      c.dataset.on = '1'; shown++;
      animate(c, { scale: [1, 1.04, 1], duration: K.REDUCE ? 0 : 500, ease: 'outCubic' });
      animate(c.querySelector('.pc__veil'), { opacity: [1, 0], duration: K.REDUCE ? 0 : 1600, ease: 'inOutSine' });
      animate(c.querySelector('.pc__img'), { filter: ['sepia(1) brightness(1.6) blur(3px)', 'sepia(0) brightness(1) blur(0px)'], duration: K.REDUCE ? 0 : 2000, ease: 'outCubic' });
      hint.textContent = shown===9 ? 'Все снимки проявились. Коснись любого, чтобы увеличить.' : 'Проявлено '+shown+' из 9. Ещё одно касание увеличит снимок.';
      });
    });
    const blocks = [el.querySelector('.jun__0'), el.querySelector('.jun__a'), el.querySelector('.jun__b')];
    anime.utils.set(blocks, { opacity: 0 });
    return {
      theme: 'day',
      enter() { sh.root.classList.remove('on-photo', 'is-night'); sh.snow.set(0, true); K.reveal(blocks, 150, 900); K.codaIn(cd, null, 3200); sh.showNext(); },
    };
  }

  function open(onClose) {
    const sh = K.Shell({ title: 'Июнь 2026', steps: 1, onClose });
    K.run(sh, [photos]);
  }
  window.STOP_PAGES[6] = { open };
})();
