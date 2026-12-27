// 넘기기, 발표자 창, 실제 프로그램 연결(settings.js 의 demo 를 채웠을 때만)
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], D = window.DECK, NOTES = window.NOTES;
  const slides = $$('.slide'), main = slides.filter((s) => !s.classList.contains('qa')).length;
  let i = 0, step = 0, back = 0, notes = null, t0 = 0;

  // settings.js 의 값. 비어 있으면 채울 칸으로 보인다
  const todo = (t) => '<span class="blank">' + t + '</span>', text = (v) => Object.assign(document.createElement('i'), { textContent: v }).innerHTML;
  for (const e of $$('[data-set]')) e.innerHTML = D[e.dataset.set] ? text(D[e.dataset.set]) : todo(e.dataset.set === 'joinsBasis' ? '기준 입력' : '회사 PC에서 입력');
  for (const e of $$('[data-date]')) e.innerHTML = D[e.dataset.date] ? '(' + text(D[e.dataset.date]) + ' 기준)' : todo('기준일 입력');
  // 2장: 달마다 새 가입자와 그중 현장부서. 사람 수를 적으면 막대는 현장부서 가입자 수, '32%'처럼 비율만 적으면 막대도 비율이다. 늘지 않은 값이면 제목이 '늘고 있다'를 쓰지 않는다
  const num = (v) => parseFloat(String(v ?? '').replace(/,/g, '')), joins = (D.joins ?? []).slice(-6).map(([m, a, b]) => { const p = /%/.test(b), n = num(a), f = num(b); return { m, n: p ? NaN : n, f: p ? NaN : f, r: p ? f : n > 0 ? (f / n) * 100 : NaN }; });
  const done = joins.filter((x) => Number.isFinite(x.r)), sum = (k) => done.reduce((a, x) => a + x[k], 0), exact = done.length > 0 && done.every((x) => x.n > 0), all = !done.length ? NaN : exact ? (sum('f') / sum('n')) * 100 : done.at(-1).r, had = Number.isFinite(all), pc = (v) => Math.round(v) + '%', val = (x) => (exact ? x.f : x.r), peak = Math.max(...done.map(val), 1), up = done.length < 2 || val(done.at(-1)) > val(done[0]);
  $('[data-join-title]').textContent = up ? '최근 현장부서에서 Hi-TESS 가입이 늘고 있다' : '최근 Hi-TESS에 새로 가입한 100명 중 ' + Math.round(all) + '명은 현장부서다';
  $('[data-join-unit]').textContent = !had || exact ? '달마다 새로 가입한 현장부서 사람 수' : '달마다 새 가입자 중 현장부서 비율';
  $('[data-join-total]').innerHTML = had ? pc(all) : todo('비율 입력'); $('[data-join-share]').innerHTML = '<i style="width:' + (had ? all : 30) + '%"></i>'; $('[data-join-share]').classList.toggle('nil', !had);
  $('[data-join-count]').innerHTML = exact ? '새 가입자 ' + sum('n').toLocaleString() + '명 가운데 <b>' + sum('f').toLocaleString() + '명</b>' : had ? text(done.at(-1).m) + ' 기준' : '새 가입자 ' + todo('입력') + ' 가운데 ' + todo('입력');
  $('[data-join-bars]').innerHTML = joins.map((x, k) => { const ok = Number.isFinite(x.r); return '<p class="' + (ok ? '' : 'nil') + '" style="--h:' + (ok ? Math.max(4, Math.round((val(x) / peak) * 360)) : 200) + 'px"><b>' + (ok ? (exact ? x.f.toLocaleString() + '명' : pc(x.r)) : todo('입력')) + '</b><i class="' + (k === joins.length - 1 ? 'now' : '') + '"></i><span>' + text(x.m) + '</span></p>'; }).join('');
  const PARTS = ['왜 현장인가', '무엇부터인가', '앞으로의 Hi-TESS'];
  for (const s of $$('[data-part]')) s.insertAdjacentHTML('beforeend', '<div class="parts">' + PARTS.map((t, k) => (k + 1 === +s.dataset.part ? '<b>' + t + '</b>' : '<span>' + t + '</span>')).join('') + '</div>');
  slides.forEach((s, k) => s.insertAdjacentHTML('beforeend', '<div class="pg">' + (k < main ? k + 1 : '질의 ' + (k - main + 1)) + '</div>'));

  const steps = (s) => Math.max(0, ...$$('[data-step]', s).map((e) => +e.dataset.step));
  const last = () => (i < main ? main : slides.length) - 1, first = () => (i < main ? 0 : main);
  function paint() {
    slides.forEach((e, k) => { e.classList.toggle('on', k === i); e.inert = k !== i; for (const q of $$('[data-step]', e)) q.classList.toggle('in', k === i && +q.dataset.step <= step); });
    document.body.classList.toggle('dark', slides[i].matches('.cover'));
    try { history.replaceState(null, '', '#' + (i + 1)); } catch {} tell();
  }
  function go(d) {
    if (d > 0) { if (step < steps(slides[i])) step++; else if (i < last()) { i++; step = 0; } else return; }
    else if (step) step--; else if (i > first()) { i--; step = steps(slides[i]); } else return;
    if (!t0 && d > 0) t0 = Date.now(); paint();
  }
  const jump = (k) => { i = Math.max(0, Math.min(slides.length - 1, k)); step = 0; paint(); };
  const ask = () => { if (i < main) { back = i; jump(main); } else jump(back); };

  // 실제 프로그램: settings.js 의 demo 가 비어 있으면 버튼도 D 단축키도 없다. 채우면 발표 화면 위에 띄운다. 닫아도 보던 장에 그대로 있다
  const box = $('#livebox'), frame = $('#live');
  const live = (on) => { if (on && !D.demo) return; box.hidden = !on; if (on) { if (!t0) t0 = Date.now(); frame.src = D.demo; frame.focus(); } else { frame.src = 'about:blank'; window.focus(); } };
  $('[data-live]').hidden = !D.demo; $('[data-live]').onclick = () => live(true); $('[data-close]').onclick = () => live(false);

  // 발표자 창
  const mm = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  function open() {
    if (notes && !notes.closed) return notes.focus();
    notes = window.open('', 'toolbox-notes', 'width=900,height=760'); if (!notes) return alert('발표자 창이 막혔습니다. 브라우저에서 팝업을 허용해 주세요.');
    notes.document.open(); notes.document.write('<!doctype html><meta charset="utf-8"><title>발표자 창</title><style>*{box-sizing:border-box;margin:0}body{font:20px/1.65 "Pretendard Variable",Pretendard,"Malgun Gothic",sans-serif;color:#13171C;word-break:keep-all;display:grid;grid-template-rows:auto 1fr auto;height:100vh}header{display:flex;align-items:baseline;gap:18px;padding:16px 26px;background:#002554;color:#fff}header b{font-size:22px}#t{margin-left:auto;font-size:32px;font-weight:700;font-feature-settings:"tnum" 1}#p{color:#C5D3E6}#p.late{color:#FFC46B;font-weight:700}main{padding:22px 26px;overflow:auto}#say p{margin-bottom:14px;font-size:24px;line-height:1.6}#more{margin-top:20px;border-top:1px solid #D5DCE5;padding:14px 0 0 20px;font-size:17px;color:#5B636C}footer{display:flex;gap:10px;align-items:center;padding:12px 26px;border-top:1px solid #D5DCE5;font-size:17px;color:#5B636C}button{font:inherit;height:40px;padding:0 18px;border-radius:8px;border:1px solid #A9BAD1;background:#fff;cursor:pointer}#n{margin-left:auto}</style><header><b id="h"></b><span id="p"></span><span id="t">0:00</span></header><main><div id="say"></div><ul id="more"></ul></main><footer><button id="a">이전</button><button id="b">다음</button><button id="r">시간 다시 재기</button><span id="n"></span></footer>');
    notes.document.close(); const q = (s) => notes.document.querySelector(s); q('#a').onclick = () => go(-1); q('#b').onclick = () => go(1); q('#r').onclick = () => { t0 = Date.now(); tick(); }; notes.document.onkeydown = keys; tell();
  }
  function tell() {
    if (!notes || notes.closed) return; const q = (s) => notes.document.querySelector(s), n = NOTES[i], nx = slides[i + 1];
    q('#h').textContent = (i < main ? i + 1 + '. ' : '질의 ' + (i - main + 1) + '. ') + slides[i].dataset.name; q('#say').innerHTML = n.say.map((x) => '<p>' + text(x) + '</p>').join(''); q('#more').innerHTML = (n.more ?? []).map((x) => '<li>' + text(x) + '</li>').join(''); q('#more').style.display = n.more ? '' : 'none';
    q('#n').textContent = i < last() && nx ? '다음: ' + nx.dataset.name : i < main ? '본문 끝. Q 를 누르면 질의응답' : ''; q('main').scrollTop = 0; tick();
  }
  function tick() {
    if (!notes || notes.closed) return; const q = (s) => notes.document.querySelector(s), s = t0 ? (Date.now() - t0) / 1000 : 0, due = NOTES.slice(0, Math.min(i, main - 1) + 1).reduce((a, x) => a + x.sec, 0);
    q('#t').textContent = mm(s); q('#p').textContent = i < main ? '이 장 끝까지 ' + mm(due) : ''; q('#p').className = s > due ? 'late' : '';
  }
  setInterval(tick, 500);

  function keys(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return; const k = e.key, c = e.code, hit = (f) => { e.preventDefault(); f(); };
    if (!box.hidden) { if (k === 'Escape') hit(() => live(false)); return; }
    if ((k === ' ' || k === 'Enter') && e.target.closest?.('button')) return;
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(k)) hit(() => go(1)); else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) hit(() => go(-1));
    else if (k === 'Home') hit(() => jump(0)); else if (k === 'End') hit(() => jump(main - 1)); else if (c === 'KeyN') hit(open); else if (c === 'KeyD') hit(() => live(true)); else if (c === 'KeyQ') hit(ask);
    else if (c === 'KeyF') hit(() => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {})));
  }
  document.addEventListener('keydown', keys);
  document.addEventListener('click', (e) => { if (box.hidden && !e.target.closest('button,.livebox')) go(e.clientX > innerWidth * 0.35 ? 1 : -1); });
  const fit = () => document.documentElement.style.setProperty('--s', Math.min(innerWidth / 1920, innerHeight / 1080)); addEventListener('resize', fit); fit();
  addEventListener('hashchange', () => { const k = parseInt(location.hash.slice(1), 10) - 1; if (k >= 0 && k !== i) jump(k); });
  jump((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
