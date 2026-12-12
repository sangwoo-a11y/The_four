(() => {
  'use strict';

  const ORDER = ['heart', 'divide', 'cross', 'question'];

  const SYM = {
    heart: '<path fill="currentColor" d="M50 86C23 66 11 52 11 36.5 11 24.6 20.4 15 32 15c7.9 0 14.2 4.2 18 10.8C53.8 19.2 60.1 15 68 15c11.6 0 21 9.6 21 21.5C89 52 77 66 50 86z"/>',
    divide: '<rect fill="currentColor" x="14" y="43" width="72" height="14" rx="7"/><circle fill="currentColor" cx="50" cy="23" r="9.5"/><circle fill="currentColor" cx="50" cy="77" r="9.5"/>',
    cross: '<rect fill="currentColor" x="42" y="10" width="16" height="80" rx="6"/><rect fill="currentColor" x="21" y="30" width="58" height="16" rx="6"/>',
    question: '<path fill="none" stroke="currentColor" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" d="M31 35c0-11.5 8.6-19 19.5-19C61.6 16 70 23.4 70 33.5c0 9-6 13.4-12.2 17.4C53 54 50.5 56.8 50.5 63"/><circle fill="currentColor" cx="50.5" cy="82" r="9"/>'
  };
  const sym = (id) => `<svg viewBox="0 0 100 100" aria-hidden="true">${SYM[id]}</svg>`;

  const T = {
    ko: {
      prompt: '심볼의 순서를 맞춰 보세요!',
      shuffle: '섞기',
      prayer: '기도',
      next: '다음 단계',
      again: '처음으로',
      cards: {
        heart: {
          body: ['사람들은 누구나 사랑을 이야기합니다. 음악이나 책, 영화들은 끊임없이 사랑을 노래합니다. 우리는 늘 진정한 사랑을 갈망하지만, 불완전한 세상 속에서 우리의 사랑은 완전하지 못합니다. 그렇다면 진정한 사랑은 어디에서 찾을 수 있을까요? 성경은 하나님이 사랑 그 자체라고 말합니다.<sup>요한일서 4:16</sup> 하나님은 아주 오래전부터 당신을 알고 계셨습니다. 그분은 어떠한 조건 없이 당신을 있는 그대로 사랑하고 계십니다.'],
          ask: ['당신이 가장 사랑받는다고 느꼈던 순간은 언제인가요?', '이러한 사랑에 대해 들어본 적이 있나요?']
        },
        divide: {
          body: ['우리는 하나님과 나누어졌기에 그 사랑을 모른 채 살아갑니다. 하나님을 신뢰하지 않으며 자신에게 그분이 필요하다는 사실조차 깨닫지 못합니다. 성경은 이것이 죄 때문이라고 말합니다.<sup>로마서 3:23</sup> 죄는 하나님에 대하여 무관심하게 만들고, 이기적인 마음을 품게 합니다. 서로 상처를 주고받으며 사람들과의 관계도 깨뜨립니다. 이렇듯 죄는 우리의 삶을 서서히 망가뜨립니다.'],
          ask: ['당신이 상처를 주거나 받은 경험이 있나요?', '요즘 당신을 힘들게 하는 것은 무엇인가요?']
        },
        cross: {
          body: ['우리의 힘으로 죄의 문제를 해결할 수 없어 괴로워할 때, 하나님도 함께 아파하셨습니다. 하나님은 우리와 나누어진 관계를 회복하기 위해 자신의 하나뿐인 아들 예수님을 이 세상에 보내주셨습니다.<sup>요한복음 3:16</sup> 죄의 대가는 죽음이기에,<sup>로마서 6:23</sup> 아무 죄 없는 예수님이 우리를 대신하여 십자가에서 죽으심으로 그 값을 치르셨습니다. 또한 죄를 이기고 다시 살아나셔서 우리를 죄로부터 자유롭게 하셨습니다.'],
          ask: ['그러나, 이 사실을 아는 것만으로는 충분하지 않습니다.']
        },
        question: {
          body: ['이 특별하고 소중한 이야기는 당신의 믿음을 필요로 합니다. 당신은 이것을 믿을 수도 있고, 그렇지 않을 수도 있습니다. 마음의 문을 열지 않는다면 당신과 전혀 상관없는 이야기가 됩니다. 그러나 이 사실을 믿고 기도한다면, 예수님이 당신의 삶에 들어오실 것입니다.<sup>요한복음 1:12</sup> 그분은 우리를 결코 떠나지 않으며, 끝까지 사랑하실 것입니다. 예수님은 당신을 기다리고 계십니다.'],
          ask: ['이 이야기를 듣고 어떤 생각이 드나요?', '예수님에 대해 더 알고 싶나요?']
        }
      },
      prayerTitle: '당신은 바로 지금 기도로<br>예수님을 받아들일 수 있습니다.',
      prayerLead: '이렇게 기도해 보세요.',
      prayerText: '예수님, 저를 사랑해 주셔서 감사합니다. 또한 십자가에서 죽으시고, 내 죄의 대가를 치러주시니 감사합니다. 저는 이제 그 사실을 믿고 마음의 문을 열어 예수님을 나의 구원자로 받아들이려 합니다. 저의 삶에 들어와 주시고, 당신의 사랑을 더 알아가도록 도와주세요. 예수님의 이름으로 기도합니다. 아멘',
      stepsLead: '하나님의 사랑에 대해 더 알기 원한다면',
      steps: [
        ['하나님께 기도하세요.', '기도는 하나님과 이야기하는 것입니다.'],
        ['하나님의 말씀인 성경을 읽으세요.', '요한복음부터 읽으면 도움이 됩니다.'],
        ['하나님의 말씀을 올바로 전하는 교회에 출석하세요.', '좋은 공동체는 당신의 믿음을 성장하게 할 것입니다.']
      ]
    },
    en: {
      prompt: 'Put the symbols in order!',
      shuffle: 'Shuffle',
      prayer: 'Prayer',
      next: 'Next Step',
      again: 'Start over',
      cards: {
        heart: {
          title: 'God loves me so much',
          body: ['God totally loves you! His love is boundless and unconditional.', 'The love of God has shown itself through Jesus Christ. This loving God can be experienced, He is real and He wants nothing more than for you to experience His love personally and to discover the purpose of your life in your relationship with Him.']
        },
        divide: {
          title: 'I live apart from God',
          body: ['Unfortunately, we do not experience God’s love because we ignore Him. We search everywhere for meaning and fulfilment – but not with God. We don’t trust Him and do not think that He wants the best for us.', 'Going our own way and the selfish actions that result from it are what the Bible calls sin. Sin damages and destroys our relationships with others. Sin keeps us from living the fulfilling life that God intends for us.']
        },
        cross: {
          title: 'Jesus gave everything for me',
          body: ['Our sin and our selfish actions do not stop God from loving us. He even became a human being in Jesus Christ and gave His life for us. He took our place on the cross, bearing all the consequences of sin Himself.', 'Jesus died – but He rose to life again. He offers us peace with God and a personal relationship with Him. Through faith in Jesus, we can experience God’s love daily, discover our purpose, and have eternal life after death.']
        },
        question: {
          title: 'Will I choose to follow Jesus?',
          body: ['God has already done everything to show us how much He loves us. Through Jesus Christ, He offers us fulfillment and eternal life. We can talk to God directly – we call it “prayer” – to ask for forgiveness for living our lives without Him.', 'We can choose to live with God by trusting Jesus Christ from now on.'],
          ask: ['How will you decide?']
        }
      },
      prayerTitle: 'How you could pray',
      prayerLead: '',
      prayerText: 'Dear God, thank You for loving me and wanting the best for my life. I realize that I have been living without You. I’m really sorry. Thank you, Jesus Christ, for forgiving all my selfish thoughts and actions by dying and rising from the dead for me. I want to trust You, and I ask You now to come into my life. Be my God. Be my Saviour. And be my friend. Let me experience Your love, and help me love You and my neighbours as much as I love myself. Help me to recognize and live out Your good intentions for my life. Amen.',
      stepsLead: '',
      steps: [
        ['Pray', 'Talk to God every day. You can talk to Him about everything. That is prayer.'],
        ['Read', 'Read the Bible. It is God’s message for us, and we get to know Him better through His word.'],
        ['Meet', 'Meet together with other people who believe in Jesus, too. Look for a church or a Christian community where you feel comfortable and can grow in your faith with others.'],
        ['Share', 'Tell others what you experience with God, and share what Jesus has done for them (e.g. with THE FOUR).']
      ]
    }
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- language ---------- */
  let lang = localStorage.getItem('thefour.lang') ||
    ((navigator.language || 'ko').toLowerCase().startsWith('ko') ? 'ko' : 'en');

  function setLang(l) {
    lang = l;
    localStorage.setItem('thefour.lang', l);
    document.documentElement.lang = l;
    $$('.lang button').forEach(b => b.classList.toggle('on', b.dataset.lang === l));
    $$('[data-t]').forEach(el => { el.textContent = T[l][el.dataset.t]; });
    buildStory(true);
    if (sheetKind) renderSheet(sheetKind);
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- board ---------- */
  const board = $('#board');
  const slotsEl = $('#slots');
  const trayEl = $('#tray');

  document.body.insertAdjacentHTML('beforeend', `
    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <defs>
        <linearGradient id="pearl" x1="0" y1="0" x2=".35" y2="1">
          <stop offset="0" stop-color="#ffffff"/>
          <stop offset=".55" stop-color="#e3ebf9"/>
          <stop offset="1" stop-color="#b8c9ec"/>
        </linearGradient>
        <linearGradient id="bevel" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="114">
          <stop offset="0" stop-color="#6e5500" stop-opacity=".55"/>
          <stop offset=".45" stop-color="#9a7c00" stop-opacity=".25"/>
          <stop offset=".75" stop-color="#fffbe0" stop-opacity=".6"/>
          <stop offset="1" stop-color="#fffef2" stop-opacity="1"/>
        </linearGradient>
        <filter id="innerShade" x="-20%" y="-20%" width="140%" height="140%">
          <feComponentTransfer in="SourceAlpha" result="inv"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer>
          <feGaussianBlur in="inv" stdDeviation="1.2"/>
          <feOffset dy="1.6" result="s1"/>
          <feFlood flood-color="#14171c" flood-opacity=".55"/>
          <feComposite in2="s1" operator="in" result="c1"/>
          <feGaussianBlur in="inv" stdDeviation="5"/>
          <feOffset dy="7" result="s2"/>
          <feFlood flood-color="#14171c" flood-opacity=".42"/>
          <feComposite in2="s2" operator="in" result="c2"/>
          <feMerge><feMergeNode in="c2"/><feMergeNode in="c1"/></feMerge>
          <feComposite in2="SourceAlpha" operator="in"/>
        </filter>
      </defs>
    </svg>`);

  const SLOT_PATH = 'M38.09 98.56A50 50 0 1 1 61.91 98.56A12 12 0 1 1 38.09 98.56Z';
  for (let i = 0; i < 4; i++) {
    slotsEl.insertAdjacentHTML('beforeend',
      `<div class="slot" data-i="${i}"><div class="well"></div><svg viewBox="0 0 100 114" aria-hidden="true">
        <path d="${SLOT_PATH}" fill="#000" filter="url(#innerShade)"/>
        <path d="${SLOT_PATH}" fill="none" stroke="url(#bevel)" stroke-width="2.6"/>
      </svg></div>`);
    trayEl.insertAdjacentHTML('beforeend', `<div class="spot" data-i="${i}"></div>`);
  }

  board.insertAdjacentHTML('afterbegin', '<div class="sheen" aria-hidden="true"></div>');

  const tokens = {};
  ORDER.forEach((id, k) => {
    const el = document.createElement('div');
    el.className = 'token';
    el.dataset.id = id;
    el.style.setProperty('--k', k);
    el.innerHTML = sym(id);
    board.appendChild(el);
    tokens[id] = el;
  });

  const places = { slot: [null, null, null, null], tray: [null, null, null, null] };
  let locked = false;

  function randomOrder() {
    let p;
    do {
      p = ORDER.slice();
      for (let i = p.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [p[i], p[j]] = [p[j], p[i]];
      }
    } while (p.join() === ORDER.join() || p.join() === places.tray.join());
    return p;
  }

  function where(id) {
    for (const type of ['slot', 'tray']) {
      const i = places[type].indexOf(id);
      if (i > -1) return { type, i };
    }
    return null;
  }

  function placeEl(p) {
    return p.type === 'slot' ? slotsEl.children[p.i] : trayEl.children[p.i];
  }

  function offsetOf(el) {
    const b = board.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - b.left, y: r.top - b.top };
  }

  const tf = (x, y, rx = 0, ry = 0, s = 1) =>
    `translate(${x}px, ${y}px) perspective(${PERSP}px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${s})`;
  const PERSP = 520;

  function layout() {
    ORDER.forEach(id => {
      const el = tokens[id];
      if (el.classList.contains('drag')) return;
      const p = where(id);
      const { x, y } = offsetOf(placeEl(p));
      el.style.transform = tf(x, y, 0, 0, p.type === 'slot' ? 0.93 : 1);
      el.classList.toggle('placed', p.type === 'slot');
    });
  }

  function flash(el, cls, ms) {
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    clearTimeout(el['_' + cls]);
    el['_' + cls] = setTimeout(() => el.classList.remove(cls), ms);
  }

  function move(id, target) {
    const from = where(id);
    const occupant = places[target.type][target.i];
    places[target.type][target.i] = id;
    places[from.type][from.i] = occupant;
    layout();
    if (target.type === 'slot') {
      const slot = slotsEl.children[target.i];
      setTimeout(() => { flash(slot, 'ping', 700); flash(tokens[id], 'seat', 450); }, 260);
      if (navigator.vibrate) navigator.vibrate(12);
    }
    check();
  }

  const shuffleBtn = $('#shuffle');
  function shuffle() {
    if (locked) return;
    const p = randomOrder();
    places.slot = [null, null, null, null];
    places.tray = p;
    board.classList.remove('win');
    flash(shuffleBtn, 'spin', 600);
    p.forEach((id, i) => {
      const el = tokens[id];
      el.style.transitionDelay = `${i * 60}ms`;
      clearTimeout(el._delay);
      el._delay = setTimeout(() => { el.style.transitionDelay = ''; }, 900);
    });
    layout();
  }

  function check() {
    if (places.slot.includes(null)) return;
    if (places.slot.join() === ORDER.join()) {
      locked = true;
      setTimeout(() => board.classList.add('win'), 350);
      ORDER.forEach((id, i) => setTimeout(() => {
        const el = tokens[id];
        flash(el, 'glow', 1000);
        const ring = document.createElement('div');
        ring.className = 'ring';
        const o = offsetOf(slotsEl.children[i]);
        ring.style.left = `${o.x}px`;
        ring.style.top = `${o.y}px`;
        board.appendChild(ring);
        setTimeout(() => ring.remove(), 1100);
        const r = el.getBoundingClientRect();
        burst(r.left + r.width / 2, r.top + r.height / 2, r.width);
      }, 450 + i * 160));
      if (navigator.vibrate) navigator.vibrate([20, 60, 20, 60, 40]);
      setTimeout(() => openStory(), 2100);
    } else {
      setTimeout(() => {
        flash(slotsEl, 'shake', 500);
        places.slot.forEach(id => flash(tokens[id], 'nope', 500));
        if (navigator.vibrate) navigator.vibrate(60);
      }, 380);
    }
  }

  /* drag & tap */
  let drag = null;

  board.addEventListener('pointerdown', e => {
    const el = e.target.closest('.token');
    if (!el || locked) return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    const start = offsetOf(el);
    el.style.transitionDelay = '';
    drag = { el, id: el.dataset.id, sx: e.clientX, sy: e.clientY, x0: start.x, y0: start.y,
      dx: 0, dy: 0, lx: e.clientX, ly: e.clientY, vx: 0, vy: 0, rx: 0, ry: 0, moved: false, raf: 0 };
  });

  function nearestSlot(el) {
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    let best = null, bestD = Infinity;
    [...slotsEl.children].forEach((s, i) => {
      const sr = s.getBoundingClientRect();
      const d = Math.hypot(cx - (sr.left + sr.width / 2), cy - (sr.top + sr.width / 2));
      if (d < bestD) { bestD = d; best = i; }
    });
    return { i: best, d: bestD, w: r.width, cx, cy };
  }

  function dragFrame() {
    if (!drag || !drag.moved) return;
    drag.vx *= 0.82;
    drag.vy *= 0.82;
    const clamp = v => Math.max(-22, Math.min(22, v));
    drag.ry += (clamp(drag.vx * 1.6) - drag.ry) * 0.25;
    drag.rx += (clamp(-drag.vy * 1.6) - drag.rx) * 0.25;
    drag.el.style.transform = tf(drag.x0 + drag.dx, drag.y0 + drag.dy, drag.rx, drag.ry, 1.1);
    const n = nearestSlot(drag.el);
    [...slotsEl.children].forEach((s, i) => s.classList.toggle('hot', i === n.i && n.d < n.w * 0.75));
    drag.raf = requestAnimationFrame(dragFrame);
  }

  board.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      drag.el.classList.remove('seat', 'nope');
      drag.el.classList.add('drag');
      drag.raf = requestAnimationFrame(dragFrame);
    }
    drag.vx += (e.clientX - drag.lx) * 0.35;
    drag.vy += (e.clientY - drag.ly) * 0.35;
    drag.lx = e.clientX;
    drag.ly = e.clientY;
    drag.dx = dx;
    drag.dy = dy;
  });

  function endDrag(e) {
    if (!drag) return;
    const { el, id, moved, raf } = drag;
    drag = null;
    cancelAnimationFrame(raf);
    $$('.slot.hot', slotsEl).forEach(s => s.classList.remove('hot'));
    el.classList.remove('drag');
    const from = where(id);

    if (!moved) {
      if (from.type === 'tray') {
        const i = places.slot.indexOf(null);
        if (i > -1) return move(id, { type: 'slot', i });
      } else {
        return move(id, { type: 'tray', i: places.tray.indexOf(null) });
      }
      return layout();
    }

    const { i: best, d: bestD, cx, cy } = nearestSlot(el);
    const r = el.getBoundingClientRect();
    if (bestD < r.width * 0.75) return move(id, { type: 'slot', i: best });

    const tr = trayEl.getBoundingClientRect();
    if (from.type === 'slot' && cy > tr.top - r.height * 0.3) {
      let ti = 0, td = Infinity;
      [...trayEl.children].forEach((s, i) => {
        if (places.tray[i]) return;
        const sr = s.getBoundingClientRect();
        const d = Math.abs(cx - (sr.left + sr.width / 2));
        if (d < td) { td = d; ti = i; }
      });
      return move(id, { type: 'tray', i: ti });
    }
    layout();
  }
  board.addEventListener('pointerup', endDrag);
  board.addEventListener('pointercancel', endDrag);

  shuffleBtn.addEventListener('click', shuffle);

  /* ---------- celebration particles ---------- */
  const fx = document.createElement('canvas');
  fx.className = 'fx';
  document.body.appendChild(fx);
  const ctx = fx.getContext('2d');
  const parts = [];
  let fxRaf = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLORS = ['#ffffff', '#ffffff', '#fff7b0', '#4f74dc', '#2d49a3', '#f4e13c'];

  function sizeFx() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    fx.width = innerWidth * dpr;
    fx.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function burst(x, y, size) {
    if (reduced) return;
    if (!fxRaf) sizeFx();
    for (let k = 0; k < 26; k++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (0.35 + Math.random() * 0.75) * size * 0.09;
      parts.push({
        x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - size * 0.04,
        r: size * (0.025 + Math.random() * 0.04), life: 1, decay: 0.012 + Math.random() * 0.014,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
        star: Math.random() < 0.45, c: COLORS[(Math.random() * COLORS.length) | 0]
      });
    }
    if (!fxRaf) fxRaf = requestAnimationFrame(tick);
  }

  function star(r) {
    ctx.beginPath();
    for (let k = 0; k < 8; k++) {
      const rr = k % 2 ? r * 0.38 : r;
      const a = k * Math.PI / 4;
      ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
    }
    ctx.closePath();
    ctx.fill();
  }

  function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (let k = parts.length - 1; k >= 0; k--) {
      const p = parts[k];
      p.vy += 0.16;
      p.vx *= 0.97;
      p.vy *= 0.97;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vr;
      p.life -= p.decay;
      if (p.life <= 0) { parts.splice(k, 1); continue; }
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life * 1.6);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      ctx.shadowColor = 'rgba(255,255,255,.8)';
      ctx.shadowBlur = p.c === '#ffffff' ? 8 : 0;
      if (p.star) star(p.r * 1.6);
      else { ctx.beginPath(); ctx.arc(0, 0, p.r * 0.7, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
    fxRaf = parts.length ? requestAnimationFrame(tick) : 0;
    if (!fxRaf) ctx.clearRect(0, 0, innerWidth, innerHeight);
  }
  window.addEventListener('resize', layout);

  /* ---------- story ---------- */
  const story = $('#story');
  const track = $('#track');
  const dotsEl = $('#dots');
  const prevBtn = $('#prev');
  const nextBtn = $('#next');
  let current = 0;

  function cardHTML(id) {
    const c = T[lang].cards[id];
    return `<section class="slide"><div class="card">
      <div class="art"><div class="disc">${sym(id)}</div></div>
      <div class="copy">
        ${c.title ? `<h2>${c.title}</h2>` : ''}
        ${c.body.map(p => `<p>${p}</p>`).join('')}
        ${c.ask ? `<p class="ask">${c.ask.join('<br>')}</p>` : ''}
      </div></div></section>`;
  }

  function buildStory(keep) {
    const t = T[lang];
    track.innerHTML = ORDER.map(cardHTML).join('') + `
      <section class="slide"><div class="end">
        <div class="row4">${ORDER.map(id => `<div class="disc">${sym(id)}</div>`).join('')}</div>
        <div class="choices">
          <button type="button" class="pill solid" data-open="prayer">${t.prayer}</button>
          <button type="button" class="pill line" data-open="steps">${t.next}</button>
          <button type="button" class="pill text" data-again>${t.again}</button>
        </div>
      </div></section>`;
    dotsEl.innerHTML = ORDER.concat('end').map(() => '<i></i>').join('');
    if (keep) {
      track.scrollLeft = current * track.clientWidth;
      update(true);
    }
  }

  function update(force) {
    const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    if (i === current && !force) return;
    current = i;
    $$('.slide', track).forEach((s, k) => s.classList.toggle('in', k === i));
    $$('i', dotsEl).forEach((d, k) => d.classList.toggle('on', k === i));
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === ORDER.length;
  }

  let scrollTimer;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => update(), 60);
  });

  function go(i) {
    track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
  }
  prevBtn.addEventListener('click', () => go(Math.max(0, current - 1)));
  nextBtn.addEventListener('click', () => go(Math.min(ORDER.length, current + 1)));

  function openStory() {
    current = 0;
    story.classList.add('open');
    story.setAttribute('aria-hidden', 'false');
    track.scrollLeft = 0;
    $$('.slide', track).forEach(s => s.classList.remove('in'));
    requestAnimationFrame(() => update(true));
  }

  function closeStory() {
    story.classList.remove('open');
    story.setAttribute('aria-hidden', 'true');
    locked = false;
    setTimeout(shuffle, 300);
  }

  story.addEventListener('click', e => {
    if (e.target.closest('[data-close]') || e.target.closest('[data-again]')) return closeStory();
    const o = e.target.closest('[data-open]');
    if (o) openSheet(o.dataset.open);
  });

  document.addEventListener('keydown', e => {
    if (!story.classList.contains('open') || sheetKind) return;
    if (e.key === 'ArrowRight') nextBtn.click();
    if (e.key === 'ArrowLeft') prevBtn.click();
  });

  /* ---------- sheet (prayer / next step) ---------- */
  const sheet = $('#sheet');
  const sheetBody = $('#sheetBody');
  let sheetKind = null;

  function renderSheet(kind) {
    const t = T[lang];
    sheet.classList.toggle('dark', kind === 'steps');
    if (kind === 'prayer') {
      sheetBody.innerHTML = `<div class="card">
        <h2>${t.prayerTitle}</h2>
        ${t.prayerLead ? `<p class="lead">${t.prayerLead}</p>` : '<p class="lead"></p>'}
        <p class="prayer">${t.prayerText}</p></div>`;
    } else {
      sheetBody.innerHTML = `<div class="card">
        <h2>NEXT STEP</h2>
        ${t.stepsLead ? `<p class="lead">${t.stepsLead}</p>` : '<p class="lead"></p>'}
        <ol class="steps">${t.steps.map((s, i) => `<li><span class="n">${i + 1}</span><b>${s[0]}</b><span>${s[1]}</span></li>`).join('')}</ol>
      </div>`;
    }
  }

  function openSheet(kind) {
    sheetKind = kind;
    renderSheet(kind);
    sheetBody.scrollTop = 0;
    sheet.classList.add('open');
    sheet.setAttribute('aria-hidden', 'false');
  }

  sheet.addEventListener('click', e => {
    if (!e.target.closest('[data-back]')) return;
    sheetKind = null;
    sheet.classList.remove('open');
    sheet.setAttribute('aria-hidden', 'true');
  });

  /* ---------- init ---------- */
  places.tray = randomOrder();
  setLang(lang);
  board.classList.add('intro');
  setTimeout(() => board.classList.remove('intro'), 2200);
  requestAnimationFrame(() => {
    ORDER.forEach(id => { tokens[id].style.transition = 'none'; });
    layout();
    void board.offsetWidth;
    ORDER.forEach(id => { tokens[id].style.transition = ''; });
  });
  if (document.fonts) document.fonts.ready.then(layout);
})();
