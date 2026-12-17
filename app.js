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
      solved: '잘 맞췄어요!',
      message: '메시지 보기',
      shuffle: '섞기',
      prayer: '기도',
      next: '다음 단계',
      again: '처음으로',
      qr: 'QR 코드',
      qrLead: '휴대폰 카메라로 찍어 보세요.',
      qrSiteName: 'KAIST CCC 인스타그램',
      qrAdd: 'QR 추가',
      qrName: '이름',
      qrNamePh: '예: 우리 교회',
      qrByLink: '링크로 만들기',
      qrByImage: 'QR 이미지 올리기',
      qrLink: '링크',
      qrPick: '눌러서 QR 이미지 선택',
      qrSave: '저장',
      qrCancel: '취소',
      qrDelete: '이 QR 삭제',
      qrEmpty: '보여줄 QR이 없어요. 새로 추가해 보세요.',
      qrDelConfirm: '이 QR을 삭제할까요?',
      qrNote: '추가한 QR은 이 기기의 이 브라우저에만 저장돼요.',
      qrErrLink: '올바른 링크를 입력해 주세요. 예: church.or.kr',
      qrErrImage: 'QR 이미지를 선택해 주세요.',
      qrErrFull: '저장 공간이 부족해요. 더 작은 이미지를 써 주세요.',
      appTitle: 'THE FOUR 앱 추가',
      appBody: '홈 화면에서 바로 열 수 있어요.',
      appAdd: '추가',
      appClose: '닫기',
      appIOS: '공유 {share} → 홈 화면에 추가',
      appMenu: '브라우저 메뉴 ⋮ → 홈 화면에 추가',
      appInAppTitle: '브라우저에서 열어 주세요',
      appKakao: '카카오톡에서는 앱을 추가할 수 없어요.',
      appInApp: '이 앱에서는 앱을 추가할 수 없어요.',
      appKakaoIOS: '오른쪽 아래 ⋯ → 다른 브라우저로 열기',
      appInAppIOS: '⋯ 메뉴 → 브라우저로 열기',
      appOpen: '브라우저로 열기',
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
      solved: 'Well done!',
      message: 'Read the message',
      shuffle: 'Shuffle',
      prayer: 'Prayer',
      next: 'Next Step',
      again: 'Start over',
      qr: 'QR code',
      qrLead: 'Scan it with a phone camera.',
      qrSiteName: 'KAIST CCC Instagram',
      qrAdd: 'Add QR',
      qrName: 'Name',
      qrNamePh: 'e.g. My church',
      qrByLink: 'From a link',
      qrByImage: 'Upload a QR image',
      qrLink: 'Link',
      qrPick: 'Tap to choose a QR image',
      qrSave: 'Save',
      qrCancel: 'Cancel',
      qrDelete: 'Delete this QR',
      qrEmpty: 'There are no QR codes yet. Add one.',
      qrDelConfirm: 'Delete this QR code?',
      qrNote: 'QR codes you add are saved only in this browser on this device.',
      qrErrLink: 'Please enter a valid link, e.g. church.org',
      qrErrImage: 'Please choose a QR image.',
      qrErrFull: 'Not enough storage. Please use a smaller image.',
      appTitle: 'THE FOUR app',
      appBody: 'Open it from your home screen.',
      appAdd: 'Add',
      appClose: 'Close',
      appIOS: 'Share {share} → Add to Home Screen',
      appMenu: 'Browser menu ⋮ → Add to Home screen',
      appInAppTitle: 'Open in your browser',
      appKakao: 'Apps can’t be added from KakaoTalk.',
      appInApp: 'Apps can’t be added from this app.',
      appKakaoIOS: 'Tap ⋯ at the bottom right → Open in another browser',
      appInAppIOS: 'Tap ⋯ → Open in browser',
      appOpen: 'Open in browser',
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
    if (installShown) renderInstall();
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- board ---------- */
  const board = $('#board');
  const slotsEl = $('#slots');
  const trayEl = $('#tray');
  const promptEl = $('#prompt');
  const shuffleBtn = $('#shuffle');
  const msgBtn = $('#openMsg');

  document.body.insertAdjacentHTML('beforeend', `
    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <defs>
        <filter id="innerShade" x="-20%" y="-20%" width="140%" height="140%">
          <feComponentTransfer in="SourceAlpha"><feFuncA type="table" tableValues="1 0"/></feComponentTransfer>
          <feGaussianBlur stdDeviation="2.4"/>
          <feOffset dy="2.4" result="s"/>
          <feFlood flood-color="#3a3f46" flood-opacity=".3"/>
          <feComposite in2="s" operator="in"/>
          <feComposite in2="SourceAlpha" operator="in"/>
          <feMerge><feMergeNode in="SourceGraphic"/><feMergeNode/></feMerge>
        </filter>
      </defs>
    </svg>`);

  const SLOT_PATH = 'M38.09 98.56A50 50 0 1 1 61.91 98.56A12 12 0 1 1 38.09 98.56Z';
  for (let i = 0; i < 4; i++) {
    slotsEl.insertAdjacentHTML('beforeend',
      `<div class="slot" data-i="${i}"><svg viewBox="0 0 100 114" aria-hidden="true"><path d="${SLOT_PATH}" fill="#e3e5e8" filter="url(#innerShade)"/></svg></div>`);
    trayEl.insertAdjacentHTML('beforeend', `<div class="spot" data-i="${i}"></div>`);
  }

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

  /* slot: which token sits in each of the four holes.
     tray: tokens lying loose in the grey tray, by position u (0 = far left, 1 = far right). */
  const places = { slot: [null, null, null, null], tray: {} };
  let locked = false;
  let solved = false;
  let lastOrder = '';

  function randomOrder() {
    let p;
    do {
      p = ORDER.slice();
      for (let i = p.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [p[i], p[j]] = [p[j], p[i]];
      }
    } while (p.join() === ORDER.join() || p.join() === lastOrder);
    lastOrder = p.join();
    return p;
  }

  function where(id) {
    const i = places.slot.indexOf(id);
    return i > -1 ? { type: 'slot', i } : { type: 'tray' };
  }

  /* position inside the board from layout, unaffected by CSS transforms */
  function offsetOf(el) {
    let x = 0, y = 0;
    while (el && el !== board) {
      x += el.offsetLeft;
      y += el.offsetTop;
      el = el.offsetParent;
    }
    return { x, y };
  }

  /* the strip of the tray a token's left edge can move along */
  function trayGeom() {
    const o = offsetOf(trayEl);
    const cs = getComputedStyle(trayEl);
    const d = tokens[ORDER[0]].offsetWidth;
    const minX = o.x + parseFloat(cs.paddingLeft);
    const maxX = o.x + trayEl.clientWidth - parseFloat(cs.paddingRight) - d;
    return { minX, maxX, y: o.y + parseFloat(cs.paddingTop), d };
  }
  const uToX = (g, u) => g.minX + u * (g.maxX - g.minX);
  const xToU = (g, x) => (g.maxX > g.minX ? (x - g.minX) / (g.maxX - g.minX) : 0);

  /* put `id` into the tray with its left edge near x; neighbours it lands on
     slide aside so that nothing overlaps and everything stays inside the tray */
  function placeInTray(id, x) {
    const g = trayGeom();
    const items = Object.keys(places.tray)
      .filter(k => k !== id)
      .map(k => ({ id: k, x: uToX(g, places.tray[k]) }));
    const clampX = Math.max(g.minX, Math.min(g.maxX, x));
    items.push({ id, x: clampX, moving: true });
    items.sort((a, b) => (a.x - b.x) || (a.moving ? -1 : 1));
    const gap = g.d + 1;
    for (let i = 0; i < items.length; i++) {
      items[i].x = Math.max(items[i].x, g.minX, i ? items[i - 1].x + gap : -Infinity);
    }
    for (let i = items.length - 1; i >= 0; i--) {
      items[i].x = Math.min(items[i].x, g.maxX, i < items.length - 1 ? items[i + 1].x - gap : Infinity);
    }
    places.tray = {};
    items.forEach(it => { places.tray[it.id] = Math.max(0, Math.min(1, xToU(g, it.x))); });
  }

  const PLACED_SCALE = 0.9;
  function put(el, x, y, s = 1) {
    el._x = x;
    el._y = y;
    el.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
  }

  function layout() {
    const g = trayGeom();
    ORDER.forEach(id => {
      const el = tokens[id];
      if (el.classList.contains('drag')) return;
      const p = where(id);
      if (p.type === 'slot') {
        const { x, y } = offsetOf(slotsEl.children[p.i]);
        put(el, x, y, PLACED_SCALE);
      } else {
        put(el, uToX(g, places.tray[id]), g.y, 1);
      }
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

  /* drop `id` into hole i; whatever was there goes where `id` came from */
  function toSlot(id, i) {
    const from = where(id);
    const occupant = places.slot[i];
    const oldX = tokens[id]._x;
    places.slot[i] = id;
    if (from.type === 'slot') {
      places.slot[from.i] = occupant;
    } else {
      delete places.tray[id];
      if (occupant) placeInTray(occupant, oldX);
    }
    layout();
    if (navigator.vibrate) navigator.vibrate(10);
    check();
  }

  function toTray(id, x) {
    const from = where(id);
    if (from.type === 'slot') places.slot[from.i] = null;
    placeInTray(id, x);
    layout();
  }

  function setSolved(v) {
    solved = v;
    board.classList.toggle('win', v);
    promptEl.dataset.t = v ? 'solved' : 'prompt';
    promptEl.textContent = T[lang][promptEl.dataset.t];
    flash(promptEl, 'swap', 450);
    msgBtn.classList.toggle('show', v);
  }

  function dealTray() {
    const p = randomOrder();
    places.slot = [null, null, null, null];
    places.tray = {};
    p.forEach((id, i) => { places.tray[id] = i / (p.length - 1); });
    return p;
  }

  function shuffle() {
    if (locked) return;
    const p = dealTray();
    if (solved) setSolved(false);
    flash(shuffleBtn, 'spin', 600);
    p.forEach((id, i) => {
      const el = tokens[id];
      el.style.transitionDelay = `${i * 50}ms`;
      clearTimeout(el._delay);
      el._delay = setTimeout(() => { el.style.transitionDelay = ''; }, 900);
    });
    layout();
  }

  function check() {
    if (places.slot.includes(null)) return;
    if (places.slot.join() === ORDER.join()) {
      locked = true;
      /* let the last token settle, then one calm wave across the four */
      setTimeout(() => {
        ORDER.forEach((id, i) => setTimeout(() => flash(tokens[id], 'cheer', 700), i * 110));
        setTimeout(() => {
          locked = false;
          setSolved(true);
          if (navigator.vibrate) navigator.vibrate([15, 50, 25]);
        }, 3 * 110 + 380);
      }, 420);
    } else {
      setTimeout(() => {
        flash(slotsEl, 'shake', 500);
        places.slot.forEach(id => flash(tokens[id], 'nope', 500));
        if (navigator.vibrate) navigator.vibrate(60);
      }, 400);
    }
  }

  /* drag & tap */
  let drag = null;

  function nearestSlot(x, y, size) {
    const cx = x + size / 2, cy = y + size / 2;
    let best = null, bestD = Infinity;
    [...slotsEl.children].forEach((s, i) => {
      const o = offsetOf(s);
      const d = Math.hypot(cx - (o.x + s.offsetWidth / 2), cy - (o.y + s.offsetWidth / 2));
      if (d < bestD) { bestD = d; best = i; }
    });
    return { i: best, hit: bestD < size * 0.75 };
  }

  function overTray(y, size) {
    return y + size / 2 > offsetOf(trayEl).y - size * 0.3;
  }

  board.addEventListener('pointerdown', e => {
    const el = e.target.closest('.token');
    if (!el || locked || solved) return;
    e.preventDefault();
    el.setPointerCapture(e.pointerId);
    el.style.transitionDelay = '';
    drag = { el, id: el.dataset.id, sx: e.clientX, sy: e.clientY, x0: el._x, y0: el._y, x: el._x, y: el._y, moved: false };
  });

  board.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      drag.el.classList.remove('nope');
      drag.el.classList.add('drag');
    }
    drag.x = drag.x0 + dx;
    drag.y = drag.y0 + dy;
    put(drag.el, drag.x, drag.y, 1.06);
    const size = drag.el.offsetWidth;
    const n = nearestSlot(drag.x, drag.y, size);
    [...slotsEl.children].forEach((s, i) => s.classList.toggle('hot', n.hit && i === n.i));
    trayEl.classList.toggle('hot', !n.hit && overTray(drag.y, size));
  });

  function endDrag() {
    if (!drag) return;
    const { el, id, moved, x, y } = drag;
    drag = null;
    $$('.slot.hot', slotsEl).forEach(s => s.classList.remove('hot'));
    trayEl.classList.remove('hot');
    el.classList.remove('drag');
    const from = where(id);

    if (!moved) {
      if (from.type === 'tray') {
        const i = places.slot.indexOf(null);
        if (i > -1) return toSlot(id, i);
        return layout();
      }
      return toTray(id, el._x);
    }

    const size = el.offsetWidth;
    const n = nearestSlot(x, y, size);
    if (n.hit) return toSlot(id, n.i);
    if (overTray(y, size)) return toTray(id, x);
    layout();
  }
  board.addEventListener('pointerup', endDrag);
  board.addEventListener('pointercancel', endDrag);

  shuffleBtn.addEventListener('click', shuffle);
  msgBtn.addEventListener('click', () => openStory());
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
          <button type="button" class="pill line" data-open="qr">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/></svg>
            ${t.qr}
          </button>
          <button type="button" class="pill text" data-again>${t.again}</button>
        </div>
      </div></section>`;
    dotsEl.innerHTML = ORDER.concat('end').map(() => '<i></i>').join('');
    if (keep) {
      track.scrollLeft = current * track.clientWidth;
      update(true);
    }
  }

  /* the page dots follow the swipe frame by frame:
     each dot grows and darkens by how close the scroll position is to its page */
  const DOT_OFF = [213, 213, 210], DOT_ON = [31, 58, 107];
  function paintDots() {
    const pos = track.scrollLeft / Math.max(1, track.clientWidth);
    $$('i', dotsEl).forEach((d, k) => {
      const t = Math.max(0, 1 - Math.abs(pos - k));
      const c = DOT_OFF.map((v, j) => Math.round(v + (DOT_ON[j] - v) * t));
      d.style.width = `${8 + 16 * t}px`;
      d.style.background = `rgb(${c.join(',')})`;
    });
    return pos;
  }

  function update(force) {
    const i = Math.round(paintDots());
    if (i === current && !force) return;
    current = i;
    $$('.slide', track).forEach((s, k) => s.classList.toggle('in', k === i));
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === ORDER.length;
  }

  let scrollFrame = 0;
  track.addEventListener('scroll', () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => { scrollFrame = 0; update(); });
  }, { passive: true });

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

  function closeStory(again) {
    story.classList.remove('open');
    story.setAttribute('aria-hidden', 'true');
    if (again) setTimeout(shuffle, 300);
  }

  story.addEventListener('click', e => {
    if (e.target.closest('[data-close]')) return closeStory(false);
    if (e.target.closest('[data-again]')) return closeStory(true);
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

  /* ---------- QR code ---------- */
  const DEFAULT_QR_URL = 'https://www.instagram.com/ccc._.kaist/';

  let qrLib = null;
  function loadQR() {
    if (window.qrcode) return Promise.resolve(window.qrcode);
    if (!qrLib) {
      qrLib = new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'vendor/qrcode.js?v=1';
        s.onload = () => resolve(window.qrcode);
        s.onerror = () => { qrLib = null; reject(new Error('qr')); };
        document.head.appendChild(s);
      });
    }
    return qrLib;
  }

  function drawQR(box, url) {
    loadQR().then(qrcode => {
      if (!box.isConnected) return;
      const qr = qrcode(0, 'M');
      qr.addData(url);
      qr.make();
      const n = qr.getModuleCount(), q = 4, size = n + q * 2;
      let d = '';
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + q} ${r + q}h1v1h-1z`;
      }
      box.innerHTML = `<svg viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges" aria-hidden="true"><rect width="${size}" height="${size}" fill="#fff"/><path d="${d}" fill="#1f3a6b"/></svg>`;
    }).catch(() => { box.textContent = url; });
  }

  function renderSheet(kind) {
    const t = T[lang];
    sheet.classList.toggle('dark', kind === 'steps');
    if (kind === 'qr') {
      renderQr();
    } else if (kind === 'prayer') {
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
    if (kind === 'qr') Object.assign(qrState, { mode: 'view', img: null, err: '' });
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

  /* ---------- QR list (added from the page, kept in this browser) ---------- */
  const QR_KEY = 'thefour.qrs';
  const QR_SEL = 'thefour.qrSel';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function loadQrs() {
    try {
      const a = JSON.parse(localStorage.getItem(QR_KEY) || '[]');
      return Array.isArray(a) ? a.filter(q => q && q.id && (q.url || q.img)) : [];
    } catch (e) { return []; }
  }
  function saveQrs(list) {
    localStorage.setItem(QR_KEY, JSON.stringify(list));
  }
  const QR_HIDE_SITE = 'thefour.qrHideSite';
  const siteHidden = () => localStorage.getItem(QR_HIDE_SITE) === '1';
  function qrItems() {
    const site = siteHidden() ? [] : [{ id: 'site', name: 'KAIST CCC', url: DEFAULT_QR_URL, site: true }];
    return site.concat(loadQrs());
  }
  const selectedQr = items => items.find(q => q.id === localStorage.getItem(QR_SEL)) || items[0];

  const qrState = { mode: 'view', type: 'link', img: null, err: '' };

  function normalizeLink(v) {
    v = v.trim();
    if (!v) return null;
    if (!/^[a-z][a-z0-9+.-]*:/i.test(v)) v = 'https://' + v;
    try {
      const u = new URL(v);
      if (!['http:', 'https:', 'mailto:', 'tel:', 'sms:'].includes(u.protocol)) return null;
      if (/^https?:$/.test(u.protocol) && !u.hostname.includes('.')) return null;
      return u.href;
    } catch (e) { return null; }
  }

  function readImage(file) {
    return new Promise((resolve, reject) => {
      const fr = new FileReader();
      fr.onerror = reject;
      fr.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const max = 640, k = Math.min(1, max / Math.max(img.width, img.height));
          const c = document.createElement('canvas');
          c.width = Math.round(img.width * k);
          c.height = Math.round(img.height * k);
          const x = c.getContext('2d');
          x.fillStyle = '#fff';
          x.fillRect(0, 0, c.width, c.height);
          x.drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL('image/png'));
        };
        img.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  function qrViewHTML(t) {
    const items = qrItems();
    if (!items.length) {
      return `<div class="card qr-card qr-empty">
        <h2>${t.qr}</h2>
        <p class="lead">${t.qrEmpty}</p>
        <button type="button" class="pill solid" data-qr-add>＋ ${t.qrAdd}</button>
      </div>`;
    }
    const sel = selectedQr(items);
    const name = sel.site ? t.qrSiteName : sel.name;
    return `<div class="card qr-card">
      <h2>${t.qr}</h2>
      <p class="lead">${t.qrLead}</p>
      <div class="qr-tabs" role="tablist">
        ${items.map(q => `<button type="button" role="tab" class="chip${q.id === sel.id ? ' on' : ''}" aria-selected="${q.id === sel.id}" data-qr-pick="${esc(q.id)}">${esc(q.name)}</button>`).join('')}
        <button type="button" class="chip add" data-qr-add>＋ ${t.qrAdd}</button>
      </div>
      <div class="qr-box" id="qrBox" role="img" aria-label="QR: ${esc(name)}">${sel.img ? `<img src="${esc(sel.img)}" alt="">` : ''}</div>
      <p class="qr-name">${esc(name)}</p>
      ${sel.url ? `<p class="qr-url">${esc(sel.url.replace(/^https?:\/\//, ''))}</p>` : ''}
      <button type="button" class="pill text qr-del" data-qr-del="${esc(sel.id)}">${t.qrDelete}</button>
    </div>`;
  }

  function qrFormHTML(t) {
    const link = qrState.type === 'link';
    return `<div class="card qr-card qr-form">
      <h2>${t.qrAdd}</h2>
      <label class="field"><span>${t.qrName}</span>
        <input id="qrName" type="text" maxlength="30" placeholder="${t.qrNamePh}" autocomplete="off"></label>
      <div class="seg" role="group">
        <button type="button" class="${link ? 'on' : ''}" data-qr-type="link">${t.qrByLink}</button>
        <button type="button" class="${link ? '' : 'on'}" data-qr-type="image">${t.qrByImage}</button>
      </div>
      ${link
        ? `<label class="field"><span>${t.qrLink}</span>
            <input id="qrLink" type="url" inputmode="url" placeholder="https://" autocomplete="off" autocapitalize="off"></label>`
        : `<label class="upload">
            <input id="qrFile" type="file" accept="image/*">
            ${qrState.img ? `<img src="${qrState.img}" alt="">` : `<span>${t.qrPick}</span>`}
          </label>`}
      <p class="err" role="alert">${qrState.err ? esc(qrState.err) : ''}</p>
      <div class="form-actions">
        <button type="button" class="pill solid" data-qr-save>${t.qrSave}</button>
        <button type="button" class="pill text" data-qr-cancel>${t.qrCancel}</button>
      </div>
      <p class="note">${t.qrNote}</p>
    </div>`;
  }

  function renderQr() {
    const t = T[lang];
    const keep = qrState.mode === 'add' && {
      name: ($('#qrName', sheetBody) || {}).value,
      link: ($('#qrLink', sheetBody) || {}).value
    };
    sheetBody.innerHTML = qrState.mode === 'add' ? qrFormHTML(t) : qrViewHTML(t);
    if (keep) {
      if (keep.name != null && $('#qrName', sheetBody)) $('#qrName', sheetBody).value = keep.name;
      if (keep.link != null && $('#qrLink', sheetBody)) $('#qrLink', sheetBody).value = keep.link;
    }
    if (qrState.mode === 'view') {
      const box = $('#qrBox', sheetBody);
      const items = qrItems();
      const sel = items.length && selectedQr(items);
      if (sel && sel.url && !sel.img) drawQR(box, sel.url);
    }
  }

  sheetBody.addEventListener('click', e => {
    if (sheetKind !== 'qr') return;
    const t = T[lang];
    const pick = e.target.closest('[data-qr-pick]');
    if (pick) { localStorage.setItem(QR_SEL, pick.dataset.qrPick); return renderQr(); }
    if (e.target.closest('[data-qr-add]')) {
      Object.assign(qrState, { mode: 'add', type: 'link', img: null, err: '' });
      renderQr();
      const n = $('#qrName', sheetBody);
      if (n) n.focus();
      return;
    }
    const typ = e.target.closest('[data-qr-type]');
    if (typ) { qrState.type = typ.dataset.qrType; qrState.err = ''; return renderQr(); }
    if (e.target.closest('[data-qr-cancel]')) { qrState.mode = 'view'; return renderQr(); }
    const del = e.target.closest('[data-qr-del]');
    if (del) {
      if (!confirm(t.qrDelConfirm)) return;
      if (del.dataset.qrDel === 'site') localStorage.setItem(QR_HIDE_SITE, '1');
      else saveQrs(loadQrs().filter(q => q.id !== del.dataset.qrDel));
      localStorage.removeItem(QR_SEL);
      return renderQr();
    }
    if (e.target.closest('[data-qr-save]')) {
      const name = ($('#qrName', sheetBody).value || '').trim();
      const item = { id: 'q' + Date.now().toString(36), name: name || (qrState.type === 'link' ? '' : 'QR') };
      if (qrState.type === 'link') {
        const url = normalizeLink($('#qrLink', sheetBody).value || '');
        if (!url) { qrState.err = t.qrErrLink; return renderQr(); }
        item.url = url;
        if (!item.name) item.name = new URL(url).hostname || url;
      } else {
        if (!qrState.img) { qrState.err = t.qrErrImage; return renderQr(); }
        item.img = qrState.img;
      }
      try {
        saveQrs(loadQrs().concat(item));
      } catch (err) {
        qrState.err = t.qrErrFull;
        return renderQr();
      }
      localStorage.setItem(QR_SEL, item.id);
      Object.assign(qrState, { mode: 'view', img: null, err: '' });
      renderQr();
    }
  });

  sheetBody.addEventListener('change', e => {
    if (e.target.id !== 'qrFile' || !e.target.files[0]) return;
    readImage(e.target.files[0]).then(url => {
      qrState.img = url;
      qrState.err = '';
      renderQr();
    }).catch(() => { qrState.err = T[lang].qrErrImage; renderQr(); });
  });

  /* ---------- add to home screen ---------- */
  const installEl = $('#install');
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  const isKakao = /KAKAOTALK/i.test(ua);
  const isInApp = isKakao || /Instagram|FBAN|FBAV|FB_IAB|Line\/|NAVER\(inapp|DaumApps|everytimeApp/i.test(ua);
  const isApp = navigator.standalone === true ||
    matchMedia('(display-mode: fullscreen), (display-mode: standalone), (display-mode: minimal-ui)').matches;
  const INSTALLED = 'thefour.installed';
  let installEvent = null;
  let installShown = false;
  const SHARE_ICO = '<svg class="ico" viewBox="0 0 24 24" aria-label="share"><path d="M12 15V3M8 7l4-4 4 4M7 10H5v11h14V10h-2"/></svg>';

  /* which card to show here: 'add' (browser can install), 'ios', 'inapp', 'menu', or null */
  function installMode() {
    if (isApp || localStorage.getItem(INSTALLED) === '1') return null;
    if (isInApp) return 'inapp';
    if (installEvent) return 'add';
    if (isIOS) return 'ios';
    if (isAndroid) return 'menu';
    return null;
  }

  function renderInstall() {
    const mode = installMode();
    if (!mode) return hideInstall();
    const t = T[lang];
    let title = t.appTitle, body = '', go = '';
    if (mode === 'add') {
      body = t.appBody;
      go = `<button type="button" class="pill solid" data-install-go>${t.appAdd}</button>`;
    } else if (mode === 'ios') {
      body = t.appIOS.replace('{share}', SHARE_ICO);
    } else if (mode === 'menu') {
      body = t.appMenu;
    } else {
      title = t.appInAppTitle;
      body = isKakao ? t.appKakao : t.appInApp;
      if (isAndroid) go = `<button type="button" class="pill solid" data-install-open>${t.appOpen}</button>`;
      else body += `<br>${isKakao ? t.appKakaoIOS : t.appInAppIOS}`;
    }
    installEl.innerHTML = `
      <img class="install-icon" src="icon-192.png" alt="">
      <div class="install-text"><b id="installTitle">${title}</b><span>${body}</span></div>
      <button type="button" class="install-close" data-install-close aria-label="${t.appClose}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>
      </button>
      ${go ? `<div class="install-actions">${go}</div>` : ''}`;
    fitStage();
  }

  /* while the card is up, lift the puzzle so the card never covers its buttons */
  function fitStage() {
    const h = installShown ? installEl.offsetHeight + 16 : 0;
    document.documentElement.style.setProperty('--install-h', h + 'px');
  }

  function showInstall() {
    if (!installMode()) return;
    installShown = true;
    renderInstall();
    installEl.classList.add('show');
    installEl.setAttribute('aria-hidden', 'false');
  }

  function hideInstall() {
    installShown = false;
    fitStage();
    installEl.classList.remove('show');
    installEl.setAttribute('aria-hidden', 'true');
  }

  /* Chrome, Edge and Samsung Internet hand us their install prompt to open from our button */
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    installEvent = e;
    if (installShown) renderInstall();
  });
  window.addEventListener('appinstalled', () => {
    localStorage.setItem(INSTALLED, '1');
    installEvent = null;
    hideInstall();
  });

  installEl.addEventListener('click', e => {
    if (e.target.closest('[data-install-close]')) return hideInstall();
    if (e.target.closest('[data-install-go]') && installEvent) {
      const ev = installEvent;
      installEvent = null;
      ev.prompt();
      Promise.resolve(ev.userChoice).then(choice => {
        if (choice && choice.outcome === 'accepted') {
          localStorage.setItem(INSTALLED, '1');
          hideInstall();
        } else if (installShown) {
          renderInstall();
        }
      }).catch(() => {});
      return;
    }
    if (e.target.closest('[data-install-open]')) {
      const here = location.href;
      if (isKakao) {
        location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(here);
      } else {
        location.href = 'intent://' + here.replace(/^https?:\/\//, '') +
          '#Intent;scheme=' + location.protocol.replace(':', '') + ';end';
      }
    }
  });

  setTimeout(showInstall, 1000);

  /* ---------- offline support ---------- */
  if ('serviceWorker' in navigator && window.isSecureContext) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    });
  }

  /* ---------- init ---------- */
  dealTray();
  setLang(lang);
  ORDER.forEach(id => { tokens[id].style.transition = 'none'; });
  layout();
  void board.offsetWidth;
  ORDER.forEach(id => { tokens[id].style.transition = ''; });
  board.classList.add('intro');
  setTimeout(() => board.classList.remove('intro'), 1400);
  if (document.fonts) document.fonts.ready.then(layout);
})();
