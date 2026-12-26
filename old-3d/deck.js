// 넘기기, 3D 무대, 움직임, 발표자 창, 직접 시연
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], D = window.DECK, NOTES = window.NOTES, EASE = 'cubic-bezier(.16,1,.3,1)';
  const slides = $$('.slide'), main = slides.filter((s) => !s.classList.contains('qa')).length, by = (n) => slides.findIndex((s) => s.dataset.name === n), demo = $('.demo'), at = slides.indexOf(demo), stage = $('#stage'), gl = $('#gl');
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches || /[?&]still/.test(location.search); let i = 0, step = 0, back = 0, notes = null, t0 = 0, anims = [], S = null;

  // settings.js 의 값. 비어 있으면 채울 칸으로 보인다
  const todo = (t) => '<span class="todo">' + t + '</span>', text = (v) => Object.assign(document.createElement('i'), { textContent: v }).innerHTML;
  for (const e of $$('[data-set]')) e.innerHTML = D[e.dataset.set] ? text(D[e.dataset.set]) : todo('회사 PC에서 입력');
  for (const e of $$('[data-date]')) e.innerHTML = D[e.dataset.date] ? '(' + text(D[e.dataset.date]) + ' 기준)' : e.dataset.date === 'signupsDate' || D.fieldSignups ? todo('기준일 입력') : '';
  for (const e of $$('[data-unit]')) e.innerHTML = '<u></u>'.repeat(+e.dataset.unit); // 자료 1건 = 한 칸

  // ---- 움직임 도구. 끝 모습은 늘 CSS 가 갖고 있고, 움직임은 그 앞에만 붙는다
  const an = (els, kf, { d = 700, delay = 0, gap = 0, ease = EASE } = {}) => [els].flat().forEach((e, k) => { if (e) anims.push(e.animate(kf, { duration: d, delay: delay + k * gap, easing: ease, fill: 'backwards' })); });
  const rise = [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }], slit = [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], lift = [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], fade = [{ opacity: 0 }, { opacity: 1 }];
  const draw = (p, o) => { const L = p.getTotalLength(), dash = p.getAttribute('stroke-dasharray') || p.parentNode.getAttribute('stroke-dasharray'); an(p, dash ? fade : [{ opacity: 1, strokeDasharray: '0 ' + L }, { opacity: 1, strokeDasharray: L + ' 0' }], { d: 420, ease: 'ease-in-out', ...o }); if (!dash) an(p, [{ visibility: 'hidden' }, { visibility: 'hidden' }], { d: o.delay || 1 }); };
  function count(e, d, delay = 0) { const to = +e.dataset.count, from = +(e.dataset.from || 0), s = performance.now() + delay, f = (n) => Math.round(n).toLocaleString('ko-KR'); cancelAnimationFrame(e.raf); e.textContent = f(from); const go = () => { const u = Math.min(1, Math.max(0, (performance.now() - s) / d)); e.textContent = f(from + (to - from) * u); if (u < 1) e.raf = requestAnimationFrame(go); }; go(); }
  const still = (e) => { cancelAnimationFrame(e.raf); e.textContent = (+e.dataset.count).toLocaleString('ko-KR'); };

  // 장마다 들어올 때(0)와 → 를 눌렀을 때(1, 2)의 움직임
  const MOVE = {
    '지금 쓰는 사람': (s, k) => { if (k === 0) count($('[data-count="664"]', s), 1500, 550); if (k === 1) count($('[data-count="1377"]', s), 1750, 550); if (k === 2) an($('.so', s), rise, { delay: 1500 }), an($('.seat', s), fade, { delay: 1500 }); },
    '현장의 첫 방문': (s, k) => {
      const group = $$('[data-step]', s), own = (q) => $$(q, s).filter((e) => !!e.closest('[data-step]') === !!k), nd = own('.nd'), ph = own('.fork path');
      if (!k) { an($('.field', s), rise, { delay: 250 }); nd.forEach((e, j) => an(e, slit, { delay: 450 + j * 420, d: 520 })); ph.forEach((e, j) => draw(e, { delay: 780 + j * 420 })); an(own('.lb,.cap'), fade, { delay: 1900, gap: 300 }); }
      else { nd.forEach((e, j) => an(e, slit, { delay: 420 + j * 560, d: 620 })); ph.forEach((e, j) => draw(e, { delay: j * 620 })); }
    },
    '사고 기록에서 찾은 질문': (s, k) => { if (k) $$('.acc tr', s).forEach((r, j) => an([...r.children], [{ opacity: 0, transform: 'translateX(-14px)' }, { opacity: 1, transform: 'none' }], { delay: 520 + j * 90, gap: 60, d: 600 })); else an($('.only0', s), fade, { delay: 2300 }); },
    'ToolBox가 하는 일': (s) => { an($$('.three img,.three video', s), lift, { delay: 260, gap: 190, d: 900 }); an($$('figcaption', s), rise, { delay: 620, gap: 190 }); an($('.so', s), fade, { delay: 1500 }); },
    '답할 수 있는 범위': (s) => { an($$('.range tbody tr', s), fade, { delay: 260, gap: 150 }); an($$('.range td:last-child', s), slit, { delay: 800, gap: 200 }); an($$('.ui p,.ui img', s), [{ opacity: 0, transform: 'scale(.94)' }, { opacity: 1, transform: 'none' }], { delay: 1000, gap: 130 }); },
    '개발 현황': (s) => { an($$('.wall figure', s), [{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], { delay: 220, gap: 42, d: 560 }); an($$('.ev p', s), fade, { delay: 500, gap: 160 }); an($$('.ev u', s), [{ opacity: 0 }, { opacity: 1 }], { delay: 600, gap: 7, d: 160 }); an($$('.seg18 i', s), slit, { delay: 1500, gap: 260 }); an($$('.state li', s), rise, { delay: 1900, gap: 120 }); },
    '운영 방향': (s) => { an($('.web', s), slit, { delay: 220, d: 800 }); $$('.map path', s).forEach((p, j) => draw(p, { delay: 760 + j * 140, d: 360 })); an($$('.pr', s), [{ opacity: 0, transform: 'translateY(-18px)' }, { opacity: 1, transform: 'none' }], { delay: 980, gap: 140 }); an($$('.opt tbody tr', s), rise, { delay: 1300, gap: 150 }); },
    '90일 시범과 요청': (s) => { an($('.dawn img', s), [{ transform: 'scale(1.1)' }, { transform: 'none' }], { d: 9000, ease: 'cubic-bezier(.2,.6,.2,1)' }); an($$('.plan li', s), rise, { delay: 260, gap: 170 }); an($('.test', s), rise, { delay: 900 }); an($$('.req>div', s), rise, { delay: 1150, gap: 220 }); },
  };

  // ---- 표지 영상: 0~3초 전경에 다가가 멈추고, → 를 누르면 판 앞까지 내려간다
  const film = $('#film'), CUT = 3; let watch = 0;
  function play(v, from, to) { cancelAnimationFrame(watch); if (v.readyState && Math.abs(v.currentTime - from) > 0.12) v.currentTime = from; v.play().catch(() => {}); if (to) { const w = () => { if (v.currentTime >= to - 0.02) v.pause(); else watch = requestAnimationFrame(w); }; watch = requestAnimationFrame(w); } }
  const hold = (v, t) => { cancelAnimationFrame(watch); v.pause(); const f = () => { v.currentTime = Math.min(t, (v.duration || t) - 0.03); }; if (v.readyState) f(); else v.addEventListener('loadedmetadata', f, { once: true }); };
  function cover(live) { const c = slides[0]; c.classList.toggle('dive', step === 1); $('.q', c).classList.toggle('now', !live); if (step) live ? play(film, CUT) : hold(film, 99); else live ? play(film, 0, CUT) : hold(film, CUT); }

  // ---- 시연 화면을 비추는 자리: [그림, 왼쪽, 위, 폭](1280×720 화면 기준), 둘째 단계는 누를 단추에 테두리. 셋째, 넷째는 녹화
  const CAM = [[226, 100, 1054], [592, 157, 668]], RING = [834, 417, 283, 44], W = 1210; const shot = $('.cam img'), clips = $$('.cam video'), ring = $('.ring');
  function show(k, live) {
    const [x, y, w] = CAM[Math.min(k, 1)], u = W / w, o = W / 1280; shot.style.transform = 'translate(' + -x * u + 'px,' + -y * u + 'px) scale(' + u / o + ')';
    ring.classList.toggle('on', k === 1); if (k === 1) Object.assign(ring.style, { left: (RING[0] - x) * u - 10 + 'px', top: (RING[1] - y) * u - 10 + 'px', width: RING[2] * u + 20 + 'px', height: RING[3] * u + 20 + 'px' });
    clips.forEach((v, j) => { const on = k === j + 2; v.classList.toggle('on', on); if (on && live) { v.currentTime = 0; v.play().catch(() => {}); } else if (on) hold(v, 99); else v.pause(); });
    $$('.steps li').forEach((e, j) => { e.classList.toggle('on', j <= k); e.classList.toggle('cur', j === k); });
  }

  // ---- 3D 무대. 못 쓰는 PC 나 인쇄에서는 미리 찍어 둔 그림(img/gl2-*.webp, gl4-*.webp)을 깐다
  const box0 = (e) => { const a = stage.getBoundingClientRect(), b = e.getBoundingClientRect(), z = 1920 / a.width; return { x: (b.x - a.x) * z, y: (b.y - a.y) * z, w: b.width * z, h: b.height * z }; };
  const flat = (s, k) => { s.classList.add('flat'); s.style.backgroundImage = 'url(img/' + s.dataset.still + '-' + k + '.webp)'; };
  const rows = () => $$('.acc .bar').map((e) => { const b = box0(e); return b.y + b.h / 2; });
  function world(live) { const s = slides[i]; if (!s.classList.contains('gl')) return; if (s.dataset.still === 'gl4') $('.only0').classList.toggle('gone', step > 0); if (!S) return flat(s, step); gl.classList.add('on'); S.show(true); if (s.dataset.still === 'gl2') { S.use(step, !live); const [x, y] = S.seat(13); Object.assign($('.seat').style, { left: x - 190 + 'px', top: y - 92 + 'px' }); } else { S.sort(step, !live, rows(), box0($('.acc .bar')).x); } }
  const rest = () => { if (S && !slides[i].classList.contains('gl')) { gl.classList.remove('on'); S.show(false); } };

  // 장 넘김: 흰 장은 밀고 들어오고, 3D 장은 앞 장이 걷히며 드러난다
  let settle = null;
  function wipe(p, n, dir) {
    const done = () => { p.classList.remove('out'); p.style.zIndex = n.style.zIndex = ''; if (p !== n && slides[i] !== p) for (const q of $$('[data-step]', p)) q.classList.remove('in'); };
    if (p === n || !dir || calm || (p.classList.contains('gl') && n.classList.contains('gl'))) { done(); return rest(); }
    const under = n.classList.contains('gl'), plain = (s) => !s.matches('.gl,.cover,.ask'), off = dir > 0 ? ['inset(0 0 0 100%)', 'inset(0 100% 0 0)'] : ['inset(0 100% 0 0)', 'inset(0 0 0 100%)'], top = under ? p : n;
    p.classList.add('out'); top.style.zIndex = 2; (under ? n : p).style.zIndex = 1;
    const a = plain(p) && plain(n) ? n.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }) : top.animate([{ clipPath: under ? 'inset(0 0 0 0)' : off[0] }, { clipPath: under ? off[1] : 'inset(0 0 0 0)' }], { duration: 640, easing: 'cubic-bezier(.65,0,.1,1)' });
    settle = done; a.onfinish = () => { if (settle === done) { settle = null; done(); rest(); } }; anims.push(a);
  }

  const steps = (s) => (s === demo ? 3 : Math.max(0, ...$$('[data-step]', s).map((e) => +e.dataset.step)));
  const chev = (d) => '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="' + d + '"/></svg>';
  slides.forEach((s, k) => s.insertAdjacentHTML('beforeend', '<div class="pg"><span>' + (k < main ? k + 1 + ' / ' + main : '질의 ' + (k - main + 1) + ' / ' + (slides.length - main)) + '</span><button type="button" data-go="-1" aria-label="이전">' + chev('M12.5 4.5 7 10l5.5 5.5') + '</button><button type="button" data-go="1" aria-label="다음">' + chev('M7.5 4.5 13 10l-5.5 5.5') + '</button></div>'));
  const last = () => (i < main ? main : slides.length) - 1, first = () => (i < main ? 0 : main);
  // live: 앞으로 넘겨서 움직임을 보여 줄 때. 되돌아가면 끝 모습만 보인다
  function paint(from = i, dir = 0) {
    if (settle) { const f = settle; settle = null; f(); } for (const a of anims.splice(0)) try { a.finish(); } catch {}
    const s = slides[i], live = dir > 0 && !calm, turned = from !== i;
    slides.forEach((e, k) => { e.classList.toggle('on', k === i); e.inert = k !== i; if (k !== from || k === i || !dir) for (const q of $$('[data-step]', e)) q.classList.toggle('in', k === i && +q.dataset.step <= step); });
    if (turned && dir > 0 && S) S.reset(); $$('[data-count]', s).forEach(still); world(live); wipe(slides[from], s, turned ? dir : 0);
    if (i === 0) cover(live || (!dir && !step && !calm)); else if (turned && from === 0) setTimeout(() => i && film.pause(), 700);
    if (i === at) show(step, live); else clips.forEach((v) => v.pause()); for (const v of $$('.loop')) s.contains(v) && !calm ? v.play().catch(() => {}) : v.pause();
    if (live) MOVE[s.dataset.name]?.(s, step); document.body.classList.toggle('dark', i === 0 || s.classList.contains('gl'));
    $('[data-go="-1"]', s).disabled = i === first() && !step; $('[data-go="1"]', s).disabled = i === last() && step === steps(s);
    try { history.replaceState(null, '', '#' + (i + 1)); } catch {} tell();
  }
  function go(d) {
    const from = i; if (d > 0) { if (step < steps(slides[i])) step++; else if (i < last()) { i++; step = 0; } else return; }
    else if (step) step--; else if (i > first()) { i--; step = steps(slides[i]); } else return;
    if (!t0 && d > 0) t0 = Date.now(); paint(from, d);
  }
  const jump = (k, dir = 0) => { const from = i; i = Math.max(0, Math.min(slides.length - 1, k)); step = 0; paint(from, dir); };
  const ask = () => { if (i < main) { back = i; jump(main, 1); } else jump(back); };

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
    q('#h').textContent = (i < main ? i + 1 + '. ' : '질의응답. ') + slides[i].dataset.name; q('#say').innerHTML = n.say.map((x) => '<p>' + text(x) + '</p>').join(''); q('#more').innerHTML = (n.more ?? []).map((x) => '<li>' + text(x) + '</li>').join(''); q('#more').style.display = n.more ? '' : 'none';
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
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b && !b.disabled) go(+b.dataset.go); });
  const fit = () => document.documentElement.style.setProperty('--s', Math.min(innerWidth / 1920, innerHeight / 1080)); addEventListener('resize', fit); fit();
  addEventListener('hashchange', () => { const k = parseInt(location.hash.slice(1), 10) - 1; if (k >= 0 && k !== i) jump(k); });
  addEventListener('beforeprint', () => { for (const s of $$('.slide.gl')) flat(s, steps(s)); }); addEventListener('afterprint', () => { if (S) for (const s of $$('.slide.gl')) { s.classList.remove('flat'); s.style.backgroundImage = ''; } });
  // 첫 화면이 뜨기 전에 3D 를 한 번 그려 두면 2장으로 넘어갈 때 멈칫하지 않는다
  if (!/[?&]flat/.test(location.search)) S = window.Stage?.get(gl) ?? null; if (S) { S.use(0, true); S.show(true); }
  const start = (parseInt(location.hash.slice(1), 10) || 1) - 1; setTimeout(() => { if (S) { S.show(false); S.reset(); } i = Math.max(0, Math.min(slides.length - 1, start)); paint(i, 0); }, S ? 350 : 0); slides[Math.max(0, Math.min(slides.length - 1, start))].classList.add('on');
})();
