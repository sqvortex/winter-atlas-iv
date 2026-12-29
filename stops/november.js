/* Ноябрь. Время Лизы, UTC+3. */
(() => {
  'use strict';
  const { animate, utils, stagger } = anime;
  const K = window.StopKit;
  const W = window.NOV_WORDS;
  const D = (n) => (K.REDUCE ? 0 : n);

  function nearby(el, sh) {
    const cord = 'M153 144C177 158 137 174 124 162S146 146 169 158C200 175 220 171 245 150S297 132 336 145';
    el.innerHTML = `<div class="scene__pad nv-start"><div class="nv-near">
      <style>
        .nv-start > .season-art{display:none}
        .nv-near{max-width:412px;margin:auto;display:flex;flex-direction:column;justify-content:center;min-height:100%;gap:clamp(10px,2vh,20px);padding:10px 0}
        .nv-near .page__date{margin:0;text-align:center}
        .nv-near .slip{max-width:96%}
        .nv-near svg{width:100%;max-height:30vh;flex:none}
        .nv-near .slip:last-child .slip__text{color:var(--thread);font-size:23px}
        @media(max-height:680px){
          .nv-near .slip .slip__text{font-size:17px}
          .nv-near .slip{padding:9px 12px}
          .nv-near svg{max-height:23vh}
          .nv-near .slips{gap:12px}
        }
      </style>
      <p class="page__date">5 ноября · 13:11</p>
      <svg viewBox="0 0 360 202" role="img" aria-label="На столе под лампой лежат наушники. Рядом свободное кресло.">
        <defs>
          <linearGradient id="nv-wall" x2="0" y2="1"><stop stop-color="#777492"/><stop offset="1" stop-color="#ddaca1"/></linearGradient>
          <radialGradient id="nv-glow"><stop stop-color="#fff5c3"/><stop offset=".45" stop-color="#ffd88b" stop-opacity=".75"/><stop offset="1" stop-color="#ffc675" stop-opacity="0"/></radialGradient>
          <linearGradient id="nv-wood" x2=".8" y2=".6"><stop stop-color="#f8d59c"/><stop offset="1" stop-color="#ca8b69"/></linearGradient>
          <path id="nv-back" d="M5 154V84Q36 28 99 30Q189 -18 261 23Q322 25 355 86V163Q301 199 176 195T5 154"/>
          <clipPath id="nv-cut"><use href="#nv-back"/></clipPath>
        </defs>
        <g clip-path="url(#nv-cut)" stroke-linejoin="round" stroke-linecap="round">
          <use href="#nv-back" fill="url(#nv-wall)"/>
          <path fill="#f3dcc3" d="M192 0h122v102H192z"/>
          <path fill="#696c8a" d="M198 0h50v94h-50zm56 0h54v94h-54z"/>
          <path fill="#4a536e" d="M198 94V66l21-18 17 18v28m21 0V58h36v36"/>
          <path stroke="#ffda91" stroke-width="5" d="M208 72v5m11-5v5m47-9v5m10-5v5"/>
          <path d="M251 0v98M192 50h120" stroke="#f8dec5" stroke-width="5"/>
          <path d="M189 0h25q-23 42-9 99h-24V0m110 0q22 58-7 101h40V0" fill="#c6a0a1"/>
          <circle cx="105" cy="99" r="115" fill="url(#nv-glow)"/>
          <path d="M215 133l4-45q2-12 15-12l68-4q14 0 16 15l4 55" stroke="#654856" stroke-width="3" fill="#99717b"/>
          <path d="M223 128l3-38q1-7 10-7l65-4q9 0 10 10l5 37" stroke="#f2bc9e" stroke-dasharray="3 4" fill="none"/>
          <path fill="#905642" d="M0 130h360v70H0z"/>
          <path fill="url(#nv-wood)" d="M0 117h360v59L0 190z"/>
          <path stroke="#a36045" opacity=".38" d="M0 180l91-3m70-2 154-6M15 154l61-2m156-26 96-1m-305 44 31-1"/>
          <ellipse cx="106" cy="127" rx="120" ry="56" fill="url(#nv-glow)"/>
          <ellipse cx="52" cy="129" rx="27" ry="6" fill="#90593e"/>
          <ellipse cx="52" cy="126" rx="26" ry="5" fill="#586461"/>
          <path d="M51 125 35 70 76 41 93 47" fill="none" stroke="#514d50" stroke-width="6"/>
          <circle cx="35" cy="70" r="5" stroke="#514d50" stroke-width="2" fill="#e1ae70"/>
          <g transform="rotate(18 95 59)">
            <path d="M64 68 81 45Q96 33 109 45L126 68Z" fill="#48716b" stroke="#3b5350"/>
            <ellipse cx="95" cy="68" rx="31" ry="6" fill="#ffd482"/>
            <ellipse cx="95" cy="68" rx="12" ry="6" fill="#fffad4"/>
          </g>
          <ellipse cx="126" cy="145" rx="56" ry="8" fill="#854830" opacity=".26"/>
          <g fill="none">
            <path d="M91 132C70 79 174 69 162 133" stroke="#433842" stroke-width="11"/>
            <path d="M89 127C72 81 171 69 163 128" stroke="#ae8171" stroke-width="3"/>
            <path d="M97 139q-3 16-28 15" stroke="#483c45" stroke-width="3"/>
            <path d="M66 154h9" stroke="#483c45" stroke-width="7"/>
          </g>
          ${[1,-1].map(side=>`<g transform="translate(${side===1?98:154} 135) rotate(${-side*20}) scale(${side} 1)">
            <rect x="-14" y="-17" width="21" height="34" rx="9" fill="#4b4049"/>
            <rect x="-11" y="-14" width="13" height="28" rx="6" fill="#ad7964"/>
            <rect x="1" y="-19" width="13" height="38" rx="6" fill="#343040"/>
            <path stroke="#d7a47f" d="M-8 -8V7"/>
          </g>`).join('')}
          <path d="${cord}" stroke="#63483e" fill="none" stroke-width="1.8"/>
          <path class="nv-cord" d="${cord}" stroke="var(--thread)" fill="none" stroke-width="2.6"/>
          <path d="M336 145l9 3" stroke="#493e47" stroke-width="5"/>
          <path d="M345 148l7 2" stroke="#ffd28a" stroke-width="2"/>
        </g>
      </svg><div class="slips"></div></div></div>`;
    const slips = ['А так ты рядом у меня под ручкой и я могу хоть шептать в микро и ты будешь слышать','Прям тут']
      .map(line=>K.slip('his','13:11',line).el);
    el.querySelector('.slips').append(...slips);
    const wire=el.querySelector('.nv-cord'), length=Math.ceil(wire.getTotalLength());
    wire.style.strokeDasharray=length;
    wire.style.strokeDashoffset=length;
    utils.set(slips,{opacity:0});
    let draw;
    return {theme:'night',enter(){
      sh.snow.set(0,false);
      K.reveal(slips,320,2400);
      draw=animate(wire,{strokeDashoffset:0,delay:D(3500),duration:D(1750),ease:'inOutSine',onComplete:()=>sh.showNext()});
    },leave(){draw?.pause();}};
  }

  function move(el,sh) {
    el.innerHTML=`<div class="scene__pad"><div class="nv-move">
      <style>
        .nv-move{max-width:412px;margin:auto;display:flex;flex-direction:column;justify-content:center;min-height:100%;gap:clamp(10px,2vh,20px);padding:10px 0}
        .nv-move .page__date{margin:0;text-align:center}
        .nv-move .slip{max-width:96%}
        .nv-menu{font-variant-numeric:lining-nums;margin:10px auto 0;background:#fff7e6;border:1px dashed #bb906f;border-radius:4px;padding:12px 19px;font:italic 18px/1.3 var(--serif);color:#773249;box-shadow:0 4px 8px #63341810}
        .nv-note{width:min(94%,420px);height:min(78dvh,690px);margin:auto;border:1px solid #ba9676;border-radius:12px;background:#fff6e8;color:#403345;overflow:hidden;padding:0}
        .nv-note::backdrop{background:#30223470}
        .nv-note header{display:flex;align-items:center;justify-content:space-between;padding:6px 6px 6px 18px;font:italic 19px var(--serif);border-bottom:1px dashed #ca967d}
        .nv-note button{width:44px;height:44px;color:#793248;font:24px var(--serif)}
        .nv-note .thread{height:calc(100% - 58px);overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;padding:16px 18px 30px}
        .nv-note .msg{opacity:1;flex:none}
        .nv-note .datesep{margin:4px 0}
        @media(max-height:650px){.nv-move .slip__text{font-size:17px}.nv-move .slips{gap:12px}.nv-menu{font-size:16px;padding:12px}}
      </style>
      <p class="page__date">11 ноября</p><div class="slips"></div>
      <button type="button" class="nv-menu" aria-haspopup="dialog">Что на ужин? · 11–12 ноября</button>
      </div></div>
      <dialog class="nv-note" aria-label="Переписка об ужине">
        <header>Что на ужин?<button type="button" aria-label="Закрыть переписку" autofocus>×</button></header>
        <div class="thread" tabindex="0"></div>
      </dialog>`;
    const slips=[K.slip('her','17:56','Я все равно переезжаю к тебе'),K.slip('her','17:56','Мне просто компык поставить'),K.slip('his','17:57','Мы будем гулять')].map(m=>m.el);
    el.querySelector('.slips').append(...slips);
    const note=el.querySelector('dialog'), thread=note.querySelector('.thread'), menu=el.querySelector('.nv-menu');
    const groups=[
    { sep: '11 ноября', msgs: [
      K.T('his', '17:57', 'Мы не будем играть в каспухтер если что'),
      K.T('her', '18:00', 'Вообщем хочу на ужин ребра свиные барбекю'),
      K.T('her', '18:00', 'Сделаешь?'),
      K.T('his', '18:01', 'Я не рожден для готовки'),
      K.T('his', '18:01', 'У меня в холодильнике десяток яиц и 4 пачки пельменей с чибупицами'),
      K.T('her', '18:02', 'Хочу дранники еще'),
      K.T('her', '18:03', 'А еще хочу чтобы ты подстрелил утку и сделал гуляшик'),
      K.T('her', '18:03', 'И жульен хочу'),
    ] },
    { sep: '12 ноября', msgs: [
      K.T('his', '16:26', 'И мне нужен шеф повар из нижнего Новгорода'),
      K.T('his', '16:27', 'Который гуляет'),
      K.T('his', '16:27', 'И смотрит красивый город Минск'),
    ] },
  ];
    for(const group of groups){
      const date=document.createElement('p');
      date.className='datesep';date.textContent=group.sep;
      thread.append(date,...group.msgs.map(m=>m.el));
    }
    menu.onclick=()=>{note.showModal();thread.scrollTop=0;};
    note.querySelector('button').onclick=()=>note.close();
    note.addEventListener('click',e=>{if(e.target===note)note.close();});
    utils.set([...slips,menu],{opacity:0});
    menu.disabled=true;
    let reveal;
    return {theme:'night',enter(){
      sh.snow.set(.12,false);
      K.reveal(slips,150,850);
      reveal=animate(menu,{opacity:[0,1],duration:D(500),delay:D(2250),onComplete:()=>{menu.disabled=false;sh.showNext('К ночи 16 ноября');}});
    },leave(){reveal?.pause();note.close();}};
  }

  function call(el, sh) {
    el.innerHTML = `<div class="ncall">
      <div class="ncall__body">
        <p class="page__date">16 ноября 2026</p>
        <p class="ncall__who">Владислав</p>
        <p class="ncall__state">входящий звонок</p>
        <p class="ncall__time">00:00:00</p>
        <p class="ncall__clock">04:52</p>
        <button type="button" class="ncall__hint">Ответить</button>
        <label class="night-dial" hidden><input type="range" min="0" value="0" aria-label="Время на звонке"><span>Можно перемотать до утра</span></label>
      </div>
      <div class="ncall__dark" hidden></div>
      <div class="ncall__end" hidden role="status"><svg aria-hidden="true" viewBox="0 0 180 65" width="180" height="65">
          <g stroke="#965539" fill="none" stroke-width="1.25" stroke-linecap="round">
          <path d="M56 46a34 34 0 0 1 68 0" fill="#ffcc7c"/>
          <path d="M12 46h156M36 52h57m7 0h44M66 59h47M90 1v6M61 7l4 7m-24 8 8 5m70-20-4 7m24 8-8 5"/>
          </g></svg><small>10:25 · 16 ноября</small>Мы уснули, не положив трубку.
          <span style="display:block;margin:20px auto 0;font:italic 400 clamp(16px,4.6vw,21px)/1.4 var(--serif);color:var(--thread)">5 часов 33 минуты 11 секунд</span></div>
    </div>`;
    const root = el.querySelector('.ncall'), timer = el.querySelector('.ncall__time'), clock = el.querySelector('.ncall__clock');
    const hint = el.querySelector('.ncall__hint'), state = el.querySelector('.ncall__state'), dark = el.querySelector('.ncall__dark'), end = el.querySelector('.ncall__end');
    const body = el.querySelector('.ncall__body');
    const pad2 = (v) => String(v).padStart(2, '0');
    let picked = false, pulse = null, journey, ended=false;
    const label=root.querySelector('.night-dial'),dial=label.querySelector('input');
    const total=5*3600+33*60+11, from=4*3600+51*60+52, o={s:0};
    dial.max=total;
    function paint(){
      const s=Math.round(o.s),c=Math.round((from+s)/60)*60;
      dial.value=s;
      const duration=[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(pad2).join(':');
      timer.textContent=duration;
      clock.textContent=pad2(Math.floor(c/3600))+':'+pad2(Math.floor(c/60)%60);
      dial.setAttribute('aria-valuetext',duration);
      dial.style.setProperty('--hour',s/total);
      root.style.setProperty('--dawn',s/total);
    }
    function finish(){
      if(ended||sh.closed)return;
      window.BGM?.cue(sh.root,.72,2600);
      o.s=total;paint();
      ended=true;
      body.inert=true;
      label.hidden=true;
      dark.hidden=end.hidden=false;
      root.classList.add('is-morning');root.style.cursor='default';
      animate(dark,{opacity:[0,1],duration:D(900),ease:'inOutSine'});
      animate(end,{opacity:[0,1],translateY:[8,0],duration:D(850),delay:D(360),ease:'outCubic'});
      K.later(()=>{ if(!sh.closed) sh.showNext(); },850);
    }
    function roll(){
      journey?.pause();
      if(o.s>=total||K.REDUCE){o.s=total;paint();finish();return;}
      journey=animate(o,{s:total,duration:Math.max(500,9000*(1-o.s/total)),ease:'linear',onUpdate:paint,onComplete:finish});
    }
    let pointer=null;
    function scrub(e){
      const r=dial.getBoundingClientRect();
      o.s=total*Math.max(0,Math.min(1,(e.clientX-r.left-8)/(r.width-16)));
      paint();
    }
    dial.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||ended)return;
      e.preventDefault();journey?.pause();pointer=e.pointerId;
      dial.setPointerCapture(pointer);scrub(e);
    });
    dial.addEventListener('pointermove',e=>{if(pointer===e.pointerId)scrub(e);});
    const release=e=>{
      if(pointer!==e.pointerId||ended)return;
      if(e.type==='pointerup')scrub(e);
      pointer=null;roll();
    };
    ['pointerup','pointercancel','lostpointercapture'].forEach(evt=>dial.addEventListener(evt,release));
    dial.addEventListener('input',()=>{
      if(pointer!==null||ended)return;
      journey?.pause();o.s=Number(dial.value);paint();
    });
    dial.addEventListener('change',()=>{if(pointer===null&&!ended)roll();});
    function pick() {
      if (picked) return; picked = true;
      AtlasProgress.earn('call');
      if (pulse) pulse.pause();
      K.haptic();
      root.classList.add('is-connected');
      hint.hidden=true;
      label.hidden=false;
      state.textContent='на связи';
      window.BGM?.cue(sh.root,.28,2400);
      paint();roll();
      if(!ended)dial.focus({preventScroll:true});
    }
    root.addEventListener('click',pick,{once:true});
    return {
      theme: 'night',
      enter() {
        sh.root.classList.remove('on-photo'); sh.root.classList.add('is-night'); sh.snow.set(0, false);
        window.BGM?.cue(sh.root,.52,1450);
        animate(body, { opacity: [0, 1], translateY: [10, 0], duration: D(800), ease: 'outCubic' });
        if (!K.REDUCE) pulse = animate(hint, { opacity: [0.88, 1, 0.88], duration: 2000, loop: true, ease: 'inOutSine' });
      },
      leave() { pulse?.pause();journey?.pause();ended=true; },
    };
  }

  function morning(el, sh) {
    const R = 82, C = R + 30, S = C * 2;   // 07.12: кружок меньше, сидит в правом нижнем углу экрана звонка
    const st = Array.from({ length: 40 }, (_, i) => {
      const n = 40, a1 = (i / n) * Math.PI * 2 - Math.PI / 2, a2 = a1 + (Math.PI * 2 / n) * 0.55, r = R + 14;
      const p = (a) => `${(C + r * Math.cos(a)).toFixed(1)} ${(C + r * Math.sin(a)).toFixed(1)}`;
      return `<path class="hoop__st" d="M${p(a1)}A${r} ${r} 0 0 1 ${p(a2)}"/>`;
    }).join('');
    el.innerHTML = `<div class="scene__pad"><div class="page nov3">
      <p class="page__cap nov3__lead">А на следующую ночь — ещё дольше.</p>
      <p class="page__date">17 ноября 2026</p>
      <figure class="nov3__shot nov3__call"><img src="media/nov/call-full.png" alt="Звонок с Лизой, 8:02:34"><svg class="nov3__x" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true"><path d="M6 2l12 12M18 2L6 14M282 2l12 12M294 2l-12 12"/></svg>
      <div class="hoop" style="width:${S}px;height:${S}px">
        <video class="hoop__v" src="media/nov/dog.mp4" playsinline preload="metadata" style="width:${2 * R}px;height:${2 * R}px"></video>
        <svg class="hoop__svg" viewBox="0 0 ${S} ${S}" aria-hidden="true">
          <circle class="hoop__band" cx="${C}" cy="${C}" r="${R + 14}"/>
          <circle class="hoop__rim" cx="${C}" cy="${C}" r="${R + 22}"/>
          <circle class="hoop__rim" cx="${C}" cy="${C}" r="${R + 6}"/>
          ${st}
          <circle class="hoop__pr" cx="${C}" cy="${C}" r="${R - 5}" transform="rotate(-90 ${C} ${C})"/>
          <g transform="translate(${C} ${C})"><g class="hoop__btn"><circle r="24"/><path d="M-6 -9L10 0L-6 9Z"/></g></g>
        </svg>
        <button class="hoop__hit" type="button" aria-label="Включить видео со звуком"></button>
      </div></figure>
      <p class="page__cap nov3__len">Звонок длиной 8 часов 2 минуты</p>
      <p class="page__cap nov3__time">Коснись кружка, чтобы включить звук</p>
      <div class="slips nov3__v"></div>
      <div class="page__sec nov3__m"><p class="page__date">18 ноября, утро</p><div class="slips"></div></div>
    </div></div>`;
    const mor = [K.slip('his', '03:50', 'Ну се, не могу уснуть без тебя'), K.slip('her', '12:23', 'А я седня проснулась рядом не было звонка с тобой, растроилась🙄')];
    mor.forEach((m) => { el.querySelector('.nov3__m .slips').appendChild(m.el); m.el.style.opacity = 1; });
    const cd = K.coda('За тысячу километров друг от друга мы с тобой научились засыпать рядом.');
    el.querySelector('.nov3').appendChild(cd);
    const v = el.querySelector('video'), btn = el.querySelector('.hoop__btn'), pr = el.querySelector('.hoop__pr'), tEl = el.querySelector('.nov3__time');
    const voice = K.slip('his', '12:35', null, { src: 'media/nov/01', words: W['01'], dur: 9 });
    el.querySelector('.nov3__v').appendChild(voice.el); voice.el.style.opacity = 1;
    const PR = 2 * Math.PI * (R - 5); pr.style.strokeDasharray = PR; pr.style.strokeDashoffset = PR;
    let raf = 0;
    const fmt = (s) => `0:${String(Math.floor(s)).padStart(2, '0')}`;
    const tick = () => { const d = v.duration || 10.8; pr.style.strokeDashoffset = PR * (1 - Math.min(1, v.currentTime / d)); tEl.textContent = `${fmt(v.currentTime)} / ${fmt(d)}`; if (!v.paused) raf = requestAnimationFrame(tick); };
    const mediaButton = el.querySelector('.hoop__hit');
    function retryVideo() {
      if (!el.isConnected) return;
      cancelAnimationFrame(raf);
      window.BGM?.duck(false,v);
      mediaButton.textContent = 'Повторить';
      mediaButton.setAttribute('aria-label','Повторить загрузку видео');
      tEl.textContent = 'Видео не загрузилось. Коснись кружка ещё раз.';
    }
    v.addEventListener('error',retryVideo);
    v.addEventListener('play', () => {
      mediaButton.textContent = '';
      mediaButton.setAttribute('aria-label','Поставить видео на паузу');
      K.takeControl(el.querySelector('.scene__pad'));
      v.scrollIntoView({block:'nearest', behavior: K.REDUCE ? 'instant' : 'smooth'});
      window.BGM && window.BGM.duck(true, v); animate(btn, { opacity: 0, scale: 0.8, duration: D(350), ease: 'inQuad' }); tick(); });
    v.addEventListener('pause', () => { mediaButton.setAttribute('aria-label','Продолжить видео'); window.BGM && window.BGM.duck(false, v); cancelAnimationFrame(raf); animate(btn, { opacity: 1, scale: 1, duration: D(350), ease: 'outCubic' }); });
    v.addEventListener('ended', () => { mediaButton.setAttribute('aria-label','Посмотреть ещё раз'); pr.style.strokeDashoffset = 0; tEl.textContent = 'Посмотреть ещё раз'; });
    el.querySelector('.hoop__hit').addEventListener('click', () => {
      K.stopAllVoices();
      animate(el.querySelector('.hoop'), { scale: [1, 0.975, 1], duration: D(380), ease: 'outQuad' });
      if (v.error) v.load();
      if (v.paused) { v.muted = false; v.play().catch(err => {
        if (err.name !== 'AbortError') retryVideo();
      }); } else v.pause();
    });
    voice.voice.audio.addEventListener('play', () => { if (!v.paused) v.pause(); });
    const shot = el.querySelector('.nov3__shot'), date = el.querySelector('.page__date'), cap = el.querySelector('.nov3__len');
    const hoop = el.querySelector('.hoop'), rest = [tEl, el.querySelector('.nov3__v'), el.querySelector('.nov3__m')], lead = el.querySelector('.nov3__lead');
    const sts = el.querySelectorAll('.hoop__st');
    utils.set([lead, date, shot, cap, hoop, ...rest], { opacity: 0 }); utils.set(sts, { opacity: 0 });
    return {
      theme: 'night',
      enter() {
        sh.root.classList.remove('on-photo'); sh.root.classList.add('is-night'); sh.snow.set(0.1, false);
        window.BGM?.cue(sh.root,.65,1450);
        window.FINALE?.warm();
        K.reveal([lead, date, shot], 150, 250);
        animate(hoop, { opacity: [0, 1], scale: [0.6, 1], duration: D(800), delay: D(1400), ease: 'outBack(1.4)' });
        K.reveal([cap], 2000, 0);
        // край прошивается: стежки ложатся по кругу
        animate(sts, { opacity: [0, 1], duration: D(140), delay: stagger(D(30), { start: D(1300) }) });
        K.reveal(rest, 2200, 700);
        // утро и итог ниже экрана: лист медленно доезжает до них
        
        K.codaIn(cd, null, 2400);
        sh.showNext();
      },
      leave() { v.pause(); cancelAnimationFrame(raf); K.stopAllVoices(); },
    };
  }

  window.STOP_PAGES[11] = { open(onClose) {
    const sh = K.Shell({ title: 'Ноябрь 2026', steps: 4, onClose, cls: 'is-night' });
    K.run(sh, [nearby, move, call, morning]);
  } };
})();
