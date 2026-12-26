// 넘기기, 발표자 창, 직접 시연
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], D = window.DECK, NOTES = window.NOTES;
  const slides = $$('.slide'), main = slides.filter((s) => !s.classList.contains('qa')).length, demo = $('.demo'), at = slides.indexOf(demo);
  let i = 0, step = 0, back = 0, notes = null, t0 = 0;

  // settings.js 의 값. 비어 있으면 채울 칸으로 보인다
  const todo = (t) => '<span class="blank">' + t + '</span>', text = (v) => Object.assign(document.createElement('i'), { textContent: v }).innerHTML;
  for (const e of $$('[data-set]')) e.innerHTML = D[e.dataset.set] ? text(D[e.dataset.set]) : todo(e.dataset.set === 'fieldRateBasis' ? '무엇의 비율인지 입력' : '회사 PC에서 입력');
  for (const e of $$('[data-date]')) e.innerHTML = D[e.dataset.date] ? '(' + text(D[e.dataset.date]) + ' 기준)' : todo('기준일 입력');
  // 6장 가입률 막대. 값이 빈 달은 점선 칸으로 보인다
  const rate = (D.fieldRate ?? []).slice(-4).map(([m, v]) => [m, parseFloat(v)]), top = Math.max(...rate.map(([, v]) => v || 0), 0.001);
  $('[data-rate]').innerHTML = rate.map(([m, v], k) => { const ok = Number.isFinite(v); return '<p class="' + (ok ? '' : 'nil') + '" style="--h:' + (ok ? Math.max(4, Math.round((v / top) * 230)) : 130) + 'px"><b>' + (ok ? v + '%' : todo('입력')) + '</b><i class="' + (k === rate.length - 1 ? 'now' : '') + '"></i><span>' + text(m) + '</span></p>'; }).join('');
  const PARTS = ['왜 현장인가', '무엇부터인가', '왜 우리인가', '무엇을 하자는가'];
  for (const s of $$('[data-part]')) s.insertAdjacentHTML('beforeend', '<div class="parts">' + PARTS.map((t, k) => (k + 1 === +s.dataset.part ? '<b>' + t + '</b>' : '<span>' + t + '</span>')).join('') + '</div>');
  slides.forEach((s, k) => s.insertAdjacentHTML('beforeend', '<div class="pg">' + (k < main ? k + 1 : '질의 ' + (k - main + 1)) + '</div>'));

  // 시연 화면을 비추는 자리: [왼쪽, 위, 폭](1280×720 화면 기준). 둘째는 누를 단추에 테두리, 셋째와 넷째는 녹화
  const CAM = [[226, 100, 1054], [592, 157, 668]], RING = [834, 417, 283, 44], W = 1160, shot = $('.cam img'), clips = $$('.cam video'), ring = $('.ring');
  function show(k, play) {
    const [x, y, w] = CAM[Math.min(k, 1)], u = W / w; shot.style.transform = 'translate(' + -x * u + 'px,' + -y * u + 'px) scale(' + 1280 / w + ')';
    ring.classList.toggle('on', k === 1); Object.assign(ring.style, { left: (RING[0] - x) * u - 8 + 'px', top: (RING[1] - y) * u - 8 + 'px', width: RING[2] * u + 16 + 'px', height: RING[3] * u + 16 + 'px' });
    clips.forEach((v, j) => { const on = k === j + 2; v.classList.toggle('on', on); v.pause(); if (on && play) { v.currentTime = 0; v.play().catch(() => {}); } else if (on && v.duration) v.currentTime = v.duration - 0.03; });
    $$('.steps li').forEach((e, j) => { e.classList.toggle('on', j <= k); e.classList.toggle('cur', j === k); });
  }

  const steps = (s) => (s === demo ? 3 : Math.max(0, ...$$('[data-step]', s).map((e) => +e.dataset.step)));
  const last = () => (i < main ? main : slides.length) - 1, first = () => (i < main ? 0 : main);
  function paint(play) {
    slides.forEach((e, k) => { e.classList.toggle('on', k === i); e.inert = k !== i; for (const q of $$('[data-step]', e)) q.classList.toggle('in', k === i && +q.dataset.step <= step); });
    if (i === at) show(step, play); else clips.forEach((v) => v.pause()); document.body.classList.toggle('dark', slides[i].matches('.cover'));
    try { history.replaceState(null, '', '#' + (i + 1)); } catch {} tell();
  }
  function go(d) {
    if (d > 0) { if (step < steps(slides[i])) step++; else if (i < last()) { i++; step = 0; } else return; }
    else if (step) step--; else if (i > first()) { i--; step = steps(slides[i]); } else return;
    if (!t0 && d > 0) t0 = Date.now(); paint(d > 0);
  }
  const jump = (k) => { i = Math.max(0, Math.min(slides.length - 1, k)); step = 0; paint(); };
  const ask = () => { if (i < main) { back = i; jump(main); } else jump(back); };

  // 직접 시연: 앱을 발표 화면 위에 띄운다
  const box = $('#livebox'), frame = $('#live');
  const live = (on) => { if (on && i !== at) return; box.hidden = !on; if (on) { clips.forEach((v) => v.pause()); frame.src = D.demo + 'library.html#app=tack-weld'; frame.focus(); } else { frame.src = 'about:blank'; window.focus(); } };
  $('[data-live]').onclick = () => live(true); $('[data-close]').onclick = () => { live(false); step = 3; paint(); };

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
