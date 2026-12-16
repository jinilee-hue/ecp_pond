// POND landing frame: ① book thumbnails → ② landing (POND menu + 3 buttons) → ③ game.
// Routes: #/ = thumbnails, #/landing/N = landing N, #/landing/N/<game> = game open over landing N.
(() => {
  'use strict';
  const C = window.POND, [DW, DH] = C.design;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

  const ICON = {
    cap: '<svg viewBox="0 0 24 24" style="fill:var(--pond-white)"><path d="M12 3.2 1.2 8.6 12 14l8.6-4.3v6.1h2V8.6z"/><path d="M5.2 12.4v3.8c0 1.8 3 3.6 6.8 3.6s6.8-1.8 6.8-3.6v-3.8L12 15.8z"/></svg>',
    go: '<svg viewBox="0 0 24 24" fill="none" style="stroke:var(--pond-white)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10.4"/><path d="M6.8 12h9.6M12.4 7.6 16.8 12l-4.4 4.4"/></svg>',
    plus: '<svg class="plus" viewBox="0 0 20 20" fill="none" style="stroke:var(--pond-plus)" stroke-width="1.5" stroke-linecap="round"><circle cx="10" cy="10" r="9"/><path d="M10 6.2v7.6M6.2 10h7.6"/></svg>',
    screen: '<svg viewBox="0 0 16 16" fill="none" style="stroke:var(--pond-white)" stroke-width="1.8" stroke-linejoin="round"><rect x="1.8" y="2.6" width="12.4" height="10.8" rx="2"/><path d="M6 10.2h4" stroke-linecap="round"/></svg>',
    ai: '<svg viewBox="-1 0 50 50" fill="none" style="stroke:var(--pond-white)" stroke-width="3"><rect x="11.5" y="11.5" width="25" height="27" rx="2.5"/><path d="M12.5 33.5h23"/><path d="M16.812 28.42Q16.58 28.056 16.795 27.525L20.525 17.827Q20.757 17.214 21.106 16.998Q21.47 16.766 21.918 16.766Q22.382 16.766 22.73 16.998Q23.095 17.23 23.327 17.827L27.057 27.442Q27.272 27.973 27.04 28.371Q26.858 28.768 26.394 28.918Q25.897 29.083 25.499 28.951Q25.035 28.818 24.819 28.255L24.239 26.68H19.564L18.934 28.321Q18.835 28.586 18.677 28.752Q18.52 28.918 18.287 28.967Q17.89 29.067 17.442 28.918Q17.011 28.768 16.812 28.42ZM21.885 20.281Q21.885 20.281 21.719 20.712Q21.719 20.712 21.421 21.507L20.293 24.491H23.509L22.366 21.507Q22.366 21.507 22.051 20.679Q21.968 20.48 21.885 20.281ZM30.227 16.743c.295 0 .55.074.765.221.216.147.323.385.323.714v10.421c0 .329-.107.567-.323.714-.215.147-.47.221-.765.221-.294 0-.55-.074-.765-.221-.215-.147-.323-.385-.323-.714V17.678c0-.329.108-.567.323-.714.216-.147.47-.221.765-.221z" stroke="none" style="fill:var(--pond-white)"/></svg>',   // from icon-gi-3.svg with GI → AI (A = NSRound ECP Bold, I = the original bar)
    pad: '<svg viewBox="0 0 24 24" fill="none" style="stroke:var(--pond-white)" stroke-width="1.8" stroke-linejoin="round"><path d="M7.2 6.5h9.6a5.2 5.2 0 0 1 5.1 6.2l-.6 3.1a2.7 2.7 0 0 1-4.6 1.4L14.8 15.4H9.2l-1.9 1.8a2.7 2.7 0 0 1-4.6-1.4l-.6-3.1a5.2 5.2 0 0 1 5.1-6.2z"/><path d="M8.2 9.6v3.4M6.5 11.3h3.4" stroke-linecap="round"/><circle cx="15.6" cy="10" r="1" style="fill:var(--pond-white)" stroke="none"/><circle cx="17.6" cy="12.4" r="1" style="fill:var(--pond-white)" stroke="none"/></svg>',
    bump: '<svg viewBox="0 0 26 84" preserveAspectRatio="none"><path d="M0 0C0 15 26 16 26 42S0 69 0 84Z" style="fill:var(--pond-teal)"/></svg>',
    chev: '<svg viewBox="0 0 24 24" fill="none" style="stroke:var(--pond-white)" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 8 12l7 7"/></svg>',
    ribbon: '<svg viewBox="0 0 42 52"><path d="M0 0H42V52L21 41 0 52Z" style="fill:var(--ribbon)"/><path d="m21 9.5 2.7 5.4 6 .9-4.4 4.2 1.1 6L21 23.2 15.6 26l1.1-6-4.4-4.2 6-.9z" style="fill:var(--pond-white)"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" fill="none" style="stroke:var(--pond-white)" stroke-width="2.4" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.6"/><path d="m15.4 15.4 4.6 4.6M10.5 7.7v5.6M7.7 10.5h5.6"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" style="stroke:var(--pond-white)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 15 6-6 6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5 8 12l7 7"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  };
  const icon = name => ICON[name] || '';
  document.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); });

  // image slot: placeholder underneath; the image covers it once it loads (missing file → placeholder stays)
  function slot(src, ph) {
    const el = h(`<div class="slot"><div class="ph">${ph}</div></div>`);
    if (src) {
      const img = new Image();
      img.alt = ''; img.decoding = 'async'; img.draggable = false;
      img.onload = () => el.classList.add('has-img');
      img.onerror = () => img.remove();
      img.src = src;
      el.appendChild(img);
    }
    return el;
  }

  // ---------- fit the 1280 × 800 design into the window ----------
  const box = $('#box'), stage = $('#stage');
  const BAR = 56;   // top bar for the prototype controls (Back / Close / landing image picker)
  function fit() {
    const W = innerWidth, H = innerHeight;
    const s = Math.min(W / DW, (H - BAR) / DH);
    const top = BAR + (H - BAR - DH * s) / 2, left = (W - DW * s) / 2;
    Object.assign(box.style, { left: left + 'px', top: top + 'px', width: DW * s + 'px', height: DH * s + 'px' });
    stage.style.zoom = s;
  }
  addEventListener('resize', fit);
  fit();

  // ---------- ① POND launcher (Zeplin Pond_Launcher_1_Main_1) ----------
  const LI = {
    logo: '<svg class="ln-logo" viewBox="0 0 92 38"><defs><linearGradient id="lnLogo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--ln-logo-a)"/><stop offset="1" style="stop-color:var(--ln-logo-b)"/></linearGradient></defs><text x="0" y="31" style="font:600 39px Fredoka, sans-serif;fill:url(#lnLogo);letter-spacing:-1px">Pond</text></svg>',
    warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3.2 1.9 20.6h20.2z"/><path d="M12 9.5v5.2M12 17.4v.4" stroke-linecap="round"/></svg>',
    wifi: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2.5 9a14 14 0 0 1 19 0M5.6 12.4a9.5 9.5 0 0 1 12.8 0M8.7 15.8a5 5 0 0 1 6.6 0"/><circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none"/><path d="M5 20 19.5 5.5" style="stroke:var(--ln-offline)"/></svg>',
    help: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8.6 8.4a3.5 3.5 0 1 1 5 3.2c-1 .5-1.6 1.3-1.6 2.4v.8"/><circle cx="12" cy="19.2" r=".6" fill="currentColor"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/></svg>',
    user: '<svg viewBox="0 0 24 24" style="fill:var(--ln-point)"><circle cx="12" cy="7.5" r="4.8"/><path d="M3 21.5c.5-5 4.4-7.6 9-7.6s8.5 2.6 9 7.6z"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" style="stroke:var(--ln-point)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="9" cy="8" r="3.6"/><path d="M2.5 20c.4-3.7 3-5.8 6.5-5.8s6.1 2.1 6.5 5.8"/><path d="M15.5 4.6a3.4 3.4 0 0 1 0 6.6M17.5 14.6c2.2.7 3.6 2.6 3.9 5.4" stroke-linecap="round"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3.5h7.5V11M20.5 3.5 11 13"/><path d="M18 14v5.5a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1H10"/></svg>',
    person: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="7.5" r="4.6"/><path d="M3.5 21.5c.5-4.8 4.2-7.4 8.5-7.4s8 2.6 8.5 7.4z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
  };
  const LN = C.launcher;
  const shelf = $('#shelf');
  shelf.innerHTML = `
    <div class="ln-bar">${LI.logo}
      <div class="ln-nav"><span class="is-on">e-Lesson</span><span>Download</span><span>Upload</span></div>
      <div class="ln-icons"><i>${LI.warn}<b class="badge">1</b></i><i>${LI.wifi}</i><i>${LI.help}</i><i>${LI.close}</i></div>
    </div>
    <div class="ln-user">${LI.user}${esc(LN.user)}</div>
    <div class="ln-select">Select Class${LI.down}</div>
    <h1 class="ln-title">${esc(LN.title)}</h1>
    <div class="ln-meta"><span>${esc(LN.course)}</span><span class="it">${LI.people}<b>${esc(LN.students)}</b></span><span class="it">${LI.share}<b>${esc(LN.shared)}</b></span><span class="ln-toggle">${LI.person}</span></div>
    <div class="books"></div>
    <div class="ln-copy">${esc(LN.copyright)}</div>
    <div class="ln-test">Test Center${LI.arrow}</div>`;
  const books = $('.books', shelf);
  let sel = C.selected || 0;
  const openThumb = i => go(`#/landing/${C.thumbs[i].landing}`);
  function select(i) {
    sel = i;
    books.querySelectorAll('.bk').forEach((el, j) => {
      el.classList.toggle('is-sel', j === i);
      el.querySelector('.book').classList.toggle('is-sel', j === i);
    });
  }
  C.thumbs.forEach((t, i) => {
    const bk = h(`<div class="bk">
      <button class="book" data-kind="${esc(t.kind)}" aria-label="${esc(t.label)}"><span class="book-sheet"></span><span class="book-cover"></span></button>
      <div class="bk-label">${esc(t.label)}</div>
      <div class="bk-acts"><button class="pv">PREVIEW</button><button class="st">START</button></div>
    </div>`);
    $('.book-cover', bk).appendChild(slot(t.img,
      `<b>${esc(t.label)}</b><em>Thumbnail ${i + 1} · 451 × 582</em><code>${esc(t.img)}</code>`));
    $('.book', bk).addEventListener('click', () => (sel === i ? openThumb(i) : select(i)));
    $('.pv', bk).addEventListener('click', () => openThumb(i));
    $('.st', bk).addEventListener('click', () => openThumb(i));
    books.appendChild(bk);
  });
  select(sel);

  // ---------- ② landing ----------
  const spread = $('#spread'), zoomBtn = $('#zoom');
  let curLanding = 0;
  function renderLanding(n) {
    if (curLanding === n) return;
    curLanding = n;
    const L = C.landings[n - 1];
    if (spreadsOf(n).length) {
      $('.page-l').replaceChildren(); $('.page-r').replaceChildren();
      renderSpread(n);
    } else {
      $('.page-full').replaceChildren();
      $('.page-l').replaceChildren(slot(L.left, `<b>${esc(L.name)} · Left</b><em>Landing ${n} · 640 × 800</em><code>${esc(L.left)}</code>`));
      $('.page-r').replaceChildren(slot(L.right, `<b>${esc(L.name)} · Right</b><em>Landing ${n} · 640 × 800</em><code>${esc(L.right)}</code>`));
    }
    buildPicker(n);
    renderButtons(n);
    setZoom(false);
  }

  // landing image candidates (spreads): one 1280 × 800 image across both pages, picked with the strip above the frame
  const PICK_KEY = 'pondLandingPick';
  let picks = {};
  try { picks = JSON.parse(localStorage.getItem(PICK_KEY)) || {}; } catch (e) { /* storage blocked */ }
  const spreadsOf = n => C.landings[n - 1].spreads || [];
  const pickOf = n => { const k = picks[n] | 0; return k < spreadsOf(n).length ? k : 0; };
  const fileName = p => p.split('/').pop().replace(/\.\w+$/, '');
  function renderSpread(n) {
    const L = C.landings[n - 1], k = pickOf(n), src = spreadsOf(n)[k];
    const full = $('.page-full'), old = [...full.children];
    const el = slot(src, `<b>${esc(L.name)} · ${k + 1}</b><em>Landing ${n} · 1280 × 800</em><code>${esc(src)}</code>`);
    full.appendChild(el);   // the previous image stays until the new one has loaded (no placeholder flash)
    const img = $('img', el), done = () => old.forEach(o => o.remove());
    if (!img) done();
    else { img.addEventListener('load', done); img.addEventListener('error', done); }
  }
  const picker = $('#picker');
  function buildPicker(n) {
    const S = spreadsOf(n);
    picker.replaceChildren();
    if (S.length < 2) return;
    S.forEach((src, k) => {
      const b = h(`<button class="pk" aria-label="${k + 1}" title="${esc(fileName(src))}"><img src="${esc(src)}" alt="" decoding="async" draggable="false"></button>`);
      b.addEventListener('click', () => setPick(k));
      picker.appendChild(b);
    });
    picker.appendChild(h('<span class="pk-name"></span>'));
    markPick();
  }
  function markPick() {
    const S = spreadsOf(curLanding), k = pickOf(curLanding);
    picker.querySelectorAll('.pk').forEach((b, j) => { b.classList.toggle('is-on', j === k); b.setAttribute('aria-pressed', j === k); });
    const nm = $('.pk-name', picker);
    if (nm) nm.textContent = `${k + 1} / ${S.length} · ${fileName(S[k])}`;
  }
  function setPick(k) {
    const S = spreadsOf(curLanding);
    if (S.length < 2) return;
    picks[curLanding] = (k + S.length) % S.length;
    try { localStorage.setItem(PICK_KEY, JSON.stringify(picks)); } catch (e) { /* storage blocked */ }
    renderSpread(curLanding);
    markPick();
  }

  const gbtns = $('#gbtns');
  C.buttons.forEach(bt => {
    const g = C.games[bt.game];
    const b = h(`<button class="gbtn" data-game="${esc(bt.game)}" aria-label="${esc(g.name)}" title="${esc(g.name)}"></button>`);
    b.addEventListener('click', () => {
      if (g.url) go(`#/landing/${curLanding}/${bt.game}`);
      else toast(`${g.name} · Coming soon`);
    });
    gbtns.appendChild(b);
  });
  // each landing has its own button set (landings[].buttons); falls back to buttons[].img
  function renderButtons(n) {
    const set = C.landings[n - 1].buttons || {};
    C.buttons.forEach((bt, i) => {
      const g = C.games[bt.game];
      gbtns.children[i].replaceChildren(slot(set[bt.game] || bt.img, `<b>${esc(g.short)}</b><em>140 × 140</em>`));
    });
  }

  function setZoom(on) { spread.classList.toggle('is-zoom', on); zoomBtn.setAttribute('aria-pressed', on); }
  zoomBtn.addEventListener('click', () => setZoom(!spread.classList.contains('is-zoom')));

  // POND menu
  const M = C.menu;
  $('#pondUnit').textContent = M.unit;
  $('#pondClass').textContent = M.classNo;
  $('#pondList').innerHTML = '<div class="pond-obj">Objective</div>' + M.objectives.map(([t, s, btn]) =>
    `<div class="pond-item">${icon('plus')}<b>${esc(t)}</b><span>${esc(s)}</span><i class="screen${btn ? ' is-' + btn : ''}">${icon(btn || 'screen')}</i></div>`).join('');
  const pond = $('#pond');
  $('#pondBump').addEventListener('click', () => {
    const hidden = pond.classList.toggle('is-hidden');
    $('#pondBump').setAttribute('aria-label', hidden ? 'Show menu' : 'Hide menu');
  });
  document.querySelectorAll('.pond-tab').forEach(tab => tab.addEventListener('click', () => {
    document.querySelectorAll('.pond-tab').forEach(t => t.classList.toggle('is-on', t === tab));
    $('#pondList').hidden = tab.dataset.tab !== 'lessons';
  }));

  let toastT = 0;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg; el.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('is-on'), 1800);
  }

  // ---------- ③ game ----------
  const layer = $('#game');
  let gameId = null, gameT = 0;
  function openGame(id) {
    if (gameId === id) return;
    gameId = id; clearTimeout(gameT);
    const g = C.games[id];
    const f = document.createElement('iframe');
    f.src = g.url; f.title = g.name; f.allow = 'autoplay; fullscreen';
    layer.replaceChildren(f);
    layer.classList.add('is-on');
    f.addEventListener('load', () => { try { f.focus(); } catch (e) { /* cross-origin */ } });
  }
  function closeGame() {
    if (!gameId) return;
    gameId = null;
    layer.classList.remove('is-on');
    clearTimeout(gameT);
    gameT = setTimeout(() => { if (!gameId) layer.replaceChildren(); }, 300);   // removing the iframe stops its sound
  }

  // ---------- routing ----------
  const back = $('#back'), close = $('#close');
  function go(hash) { if (location.hash !== hash) location.hash = hash; else route(); }
  function show(id) { ['shelf', 'landing'].forEach(s => $('#' + s).classList.toggle('is-on', s === id)); }
  function route() {
    const m = location.hash.match(/^#\/landing\/(\d+)(?:\/([\w-]+))?/);
    const n = m && +m[1];
    if (!n || !C.landings[n - 1]) { closeGame(); show('shelf'); setChrome(null); return; }
    renderLanding(n);
    show('landing');
    const id = m[2];
    if (id && C.games[id] && C.games[id].url) { openGame(id); setChrome('close'); }
    else { closeGame(); setChrome('back'); }
  }
  function setChrome(which) {
    for (const el of [back, close]) el.classList.toggle('is-on', el.id === which);
    picker.classList.toggle('is-on', which === 'back' && picker.children.length > 0);
  }
  back.addEventListener('click', () => go('#/'));
  close.addEventListener('click', () => go(`#/landing/${curLanding}`));
  addEventListener('keydown', e => {
    const onLanding = !gameId && $('#landing').classList.contains('is-on');
    if (onLanding && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { setPick(pickOf(curLanding) + (e.key === 'ArrowRight' ? 1 : -1)); return; }
    if (e.key !== 'Escape') return;
    if (gameId) go(`#/landing/${curLanding}`);
    else if ($('#landing').classList.contains('is-on')) go('#/');
  });
  addEventListener('hashchange', route);
  route();
})();
