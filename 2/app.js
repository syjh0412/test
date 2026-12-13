/* 2학기 2차 정기시험 연습실 — 입장 · 기록 저장 · 선생님 화면
   기록은 통통 입자 여행(gas-trip)과 같은 구글 시트에 종류 'final'로 저장한다. 반·번호·여권 암호도 통통 입자 여행과 같다. */
(function () {
'use strict';
var API = "https://script.google.com/macros/s/AKfycbxbvXQSs2h9tIhctngXsC4tdaWXCe8lGf3iz2iLqOJQBaazbtuyjCnONKZuI2IJFWVUMg/exec";
var KIND = 'final2n';
var app = document.getElementById('app');
var ME = null, TP = false, ROSTER = null, TCLS = null, TTIMER = null, TROWS = [];
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function post(o) { return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
function getRoster() { if (ROSTER) return Promise.resolve(ROSTER); return fetch(API + '?roster=1').then(function (r) { return r.json(); }).then(function (r) { ROSTER = (r && r.roster) || {}; return ROSTER; }); }

/* 연습실 엔진(exam.js)이 쓰는 다리 */
var pend = null, sending = false;
function flush() { if (sending || !pend || !ME) return; var body = pend; pend = null; sending = true;
  post(body).then(function (r) { if (r && r.error) throw new Error(r.error); }).catch(function () { if (!pend) pend = body; setTimeout(flush, 6000); }).then(function () { sending = false; if (pend) setTimeout(flush, 1500); }); }
window.GTX = {
  me: function () { return TP ? null : ME; },
  isTP: function () { return TP; }, isG: function () { return false; },
  getX: function () { return TP ? null : SFINAL; }, /* 서버에 남은 연습실 기록(다른 기기에서 푼 것) — 엔진이 이 기기 기록과 문항별로 합친다 */
  sync: function (key, val) { if (TP || !ME) return; pend = { cls: ME.cls, num: ME.num, name: ME.name, key: KIND, val: val }; flush(); },
  /* 실전 모드 진행 상황 신호(시트에 쓰지 않고 서버 캐시에만, 10분 보관) */
  live: function (val) { if (TP || !ME) return; post({ cls: ME.cls, num: ME.num, name: ME.name, key: 'xlive', val: val }).catch(function () { }); }
};

/* ── 학생 입장 ── */
function gate(msg) {
  clearInterval(TTIMER); TP = false; document.body.style.overflow = '';
  var old = null; try { old = JSON.parse(localStorage.getItem('2t_me') || 'null'); } catch (e) { }
  app.innerHTML = '<main class="gate"><h1>📝 정기시험 연습실 2</h1><p class="sub">이번에는 ①~⑤ 중 옳은 것을 모두 골라요. 정답은 1개일 수도, 2~3개일 수도 있어요!</p><p class="sub">1학년 과학 · 힘의 작용 · 기체의 성질 · 지구와 달</p><p class="sub" style="margin-top:-12px"><a href="https://syjh0412.github.io/shinyeun-lab/class/" style="color:#ffd66b">← 신연랩으로</a></p>' +
    '<form class="gbox" id="gf"><div class="row2"><label>반<select name="cls"><option value="">불러오는 중…</option></select></label><label>번호<select name="num" disabled><option value="">반 먼저</option></select></label></div>' +
    '<div class="who" id="who">반과 번호를 고르면 이름이 나와요</div>' +
    '<label>여권 암호 <span class="small">— 통통 입자 여행에서 쓰던 암호와 같아요. 처음이면 지금 정하세요 (2~8자)</span><input name="code" type="text" maxlength="8" autocomplete="off" autocapitalize="off" spellcheck="false"></label>' +
    '<button class="go" type="submit">연습실 입장</button><p class="gmsg" id="gmsg" role="status">' + (msg || '푼 기록은 선생님의 구글 시트에 자동으로 저장돼요.') + '</p></form>' +
    '<button class="ghost" id="gt" type="button">👩‍🏫 선생님</button><div class="gtbox" id="gtbox" hidden><label>교사 비밀번호<input id="gpin" type="password" inputmode="numeric" autocomplete="off"></label><button type="button" id="gtgo">연습실 보기</button><button type="button" id="gtst" style="margin-top:6px;background:#fff;color:#16223a;border:1.5px solid #16223a">학생 현황</button>' +
    '<label style="display:flex;align-items:center;gap:6px;font-weight:500;font-size:13px;margin-top:8px;flex:1 1 100%"><input type="checkbox" id="gkeep" style="width:auto;margin:0"> 이 기기에서 기억하기 (선생님 기기에서만)</label><p class="small" style="margin:6px 0 0;flex:1 1 100%">선생님은 잠금 없이 모든 문항·해설·실전 모드를 볼 수 있어요. 기록은 남지 않아요.</p></div></main>';
  var f = document.getElementById('gf'), who = document.getElementById('who'), m = document.getElementById('gmsg');
  function entry() { return ((ROSTER || {})[f.cls.value] || []).filter(function (x) { return String(x.num) === f.num.value; })[0]; }
  function nums() { var list = ((ROSTER || {})[f.cls.value] || []).map(function (x) { return x.num; }).sort(function (a, b) { return a - b; });
    f.num.disabled = !list.length; f.num.innerHTML = '<option value="">' + (list.length ? '선택' : '반 먼저') + '</option>' + list.map(function (n) { return '<option value="' + esc(n) + '">' + esc(n) + '번</option>'; }).join(''); }
  function draw() { var e = entry(); who.innerHTML = e ? '<b>' + esc(e.name) + '</b> <span class="small">— 내 이름 맞나요?</span><br><span class="small">' + esc(f.cls.value) + '반 ' + esc(f.num.value) + '번 · ' + (e.set ? '여권 암호를 입력하세요' : '<b class="first">첫 입장!</b> 여권 암호를 새로 정하세요') + '</span>' : (f.cls.value ? '번호를 고르세요' : '반과 번호를 고르면 이름이 나와요'); }
  getRoster().then(function (R) { var cs = Object.keys(R).filter(function (c) { return /^\d+$/.test(c) && c !== '0'; }).sort(function (a, b) { return a - b; });
    f.cls.innerHTML = '<option value="">선택</option>' + cs.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + '반</option>'; }).join('');
    if (old) { f.cls.value = old.cls; nums(); f.num.value = old.num; draw(); }
  }).catch(function () { f.cls.innerHTML = '<option value="">연결 실패</option>'; m.innerHTML = '<b>서버에 연결하지 못했어요. 인터넷을 확인하고 새로 고침해 주세요.</b>'; });
  f.cls.onchange = function () { nums(); draw(); }; f.num.onchange = draw;
  f.onsubmit = function (ev) { ev.preventDefault(); var c = f.cls.value, n = f.num.value, code = f.code.value.trim(), btn = f.querySelector('.go'), e = entry();
    if (!c || !n) { m.innerHTML = '<b>반과 번호를 고르세요.</b>'; return; }
    if (code.length < 2 || code.length > 8) { m.innerHTML = '<b>여권 암호는 2~8자예요.</b>'; return; }
    btn.disabled = true; btn.textContent = '확인 중…';
    post({ action: 'login', cls: c, num: n, name: e ? e.name : '', code: code }).then(function (r) {
      if (r.error) { btn.disabled = false; btn.textContent = '연습실 입장'; m.innerHTML = '<b>' + (/lock|Exception/i.test(String(r.error)) ? '서버가 잠시 바빠요. 3~5초 뒤에 다시 눌러 주세요.' : esc(r.error)) + '</b>'; return; }
      ME = { cls: c, num: n, name: r.name || '' }; GASX = (r.state && r.state.xm) || null; SFINAL = r.final2n || null; PW = code; try { sessionStorage.setItem('test_pw', code); } catch (x) { } CS = ''; MOONMSG = ''; try { localStorage.setItem('2t_me', JSON.stringify({ cls: c, num: n })); sessionStorage.setItem('2t_in', JSON.stringify(ME)); } catch (x) { }
      enter();
    }).catch(function () { btn.disabled = false; btn.textContent = '연습실 입장'; m.innerHTML = '<b>서버에 연결하지 못했어요. 잠시 뒤 다시 눌러 주세요.</b>'; });
  };
  document.getElementById('gt').onclick = function () { var b = document.getElementById('gtbox'); b.hidden = !b.hidden; if (!b.hidden) document.getElementById('gpin').focus(); };
  function tgo(where) { var pin = document.getElementById('gpin').value.trim(); if (!pin) { document.getElementById('gpin').focus(); return; } m.textContent = '확인 중…';
    post({ action: 'rows', pin: pin, cls: '' }).then(function (r) { if (r.error) { m.innerHTML = '<b>' + esc(r.error) + '</b>'; return; }
      try { sessionStorage.setItem('test_tpin', pin); if (document.getElementById('gkeep').checked) localStorage.setItem('test_tpin_keep', pin); } catch (x) { }
      if (where === 'stat') teacher(); else preview(); })
      .catch(function () { m.innerHTML = '<b>서버에 연결하지 못했어요.</b>'; }); }
  document.getElementById('gtgo').onclick = function () { tgo('prac'); }; document.getElementById('gtst').onclick = function () { tgo('stat'); };
  document.getElementById('gpin').onkeydown = function (e) { if (e.key === 'Enter') tgo('prac'); };
}
/* ── 잠금: 세 단원 연습(힘 탐정 · 통통 입자 여행 · 아라호 2)을 모두 마친 학생만 연다 ──
   ① 이 기기에 남은 각 앱의 연습 기록 ② 서버에 남은 기록(다른 기기에서 마친 학생): 힘 탐정은 반·번호로, 통통 입자 여행은 여권 암호로,
   아라호는 콜사인으로 읽는다(여권 암호와 같으면 자동) ③ 각 앱이 보여 주는 '완료 암호' ④ 선생님 비밀번호로 열어 주기 */
var API_FORCE = 'https://script.google.com/macros/s/AKfycbxxP2vCoD8f3q7nGbX8aga4kYP9_cX6r6vQum7YWVfRGcWcLO96vmxmXX0YEg1c7-g/exec';
var API_MOON = 'https://script.google.com/macros/s/AKfycbxNm28yoKc0w33ZKzgVZspQVUxzagBU1oewJEIJef4qILhxR93avtzHD3llbvumzJlaBA/exec';
var PW = '', CS = '', MOONMSG = '', jseq = 0;
function jsonp(api, params) { return new Promise(function (done, fail) {
  var cb = 'tcb_' + (++jseq) + '_' + Date.now(), sc, q = ['callback=' + cb];
  var timer = setTimeout(function () { clean(); fail('시간 초과'); }, 25000);
  function clean() { clearTimeout(timer); try { delete window[cb]; } catch (e) { window[cb] = undefined; } if (sc && sc.parentNode) sc.parentNode.removeChild(sc); }
  window[cb] = function (res) { clean(); if (res && res.ok) done(res); else fail((res && res.error) || '오류'); };
  for (var k in params) { if (params[k] != null) q.push(encodeURIComponent(k) + '=' + encodeURIComponent(params[k])); }
  sc = document.createElement('script'); sc.src = api + '?' + q.join('&'); sc.onerror = function () { clean(); fail('연결 실패'); }; document.head.appendChild(sc); }); }
function pj(v) { if (v && typeof v === 'object') return v; try { return JSON.parse(v || 'null'); } catch (e) { return null; } }
/* 서버에 남은 기록으로 다시 확인한다. 아직 열리지 않은 단원만 묻는다. */
function serverCheck() {
  var jobs = [], U = {}; UNITS.forEach(function (u) { U[u.k] = u; });
  if (!unitDone(U.force)) jobs.push(jsonp(API_FORCE, { action: 'examGet', cls: ME.cls, num: ME.num }).then(function (r) { var d = pj(r.json); if (d && allOk(d.exam, U.force.q)) setFlag('force'); }).catch(function () { }));
  if (!unitDone(U.gas) && PW) jobs.push(post({ action: 'login', cls: ME.cls, num: ME.num, name: ME.name || '', code: PW }).then(function (r) { var x = r && r.state && r.state.xm; if (x && allOk(x.exam, U.gas.q)) setFlag('gas'); }).catch(function () { }));
  if (!unitDone(U.moon) && (CS || PW)) jobs.push(jsonp(API_MOON, { s: 2, action: 'names' }).then(function (r) {
    var e = ((r.roster || {})[String(ME.cls)] || []).filter(function (x) { return String(x.num) === String(ME.num); })[0];
    if (!e || !e.set) { MOONMSG = '아라호에 아직 들어간 적이 없어요.'; return; } /* 콜사인을 정한 적이 없으면 묻지 않는다(여기서 새로 정해지지 않게) */
    return jsonp(API_MOON, { s: 2, action: 'login', cls: ME.cls, num: ME.num, code: CS || PW }).then(function (r2) { var st = r2.state || {}; MOONMSG = ''; if (allOk(st.exam, U.moon.q)) setFlag('moon'); else MOONMSG = '아라호 기록을 확인했어요. 아직 남은 문항이 있어요.'; })
      .catch(function (err) { MOONMSG = /콜사인/.test(String(err)) ? 'need' : ''; });
  }).catch(function () { }));
  return Promise.all(jobs);
}
var UNITS = [
  { k: 'force', unit: '힘의 작용', nm: '힘 탐정 사무소', btn: '📝 시험 연습', url: 'https://syjh0412.github.io/question/', salt: 1373, ls: function (c, n) { return 'fd_exam_' + c + '-' + n; },
    q: 'f11 f12 f13 f21 f22 f23 f31 f32 f33 f41 f42 f43 f51 f52 f53 f61 f62 f63 f71 f72 f73'.split(' ') },
  { k: 'gas', unit: '기체의 성질', nm: '통통 입자 여행', btn: '📝 정기시험 연습실', url: 'https://syjh0412.github.io/gas-trip/', salt: 2741, ls: function (c, n) { return 'gastrip_xprac_' + c + '-' + n; },
    q: 'g12 g13 g21 g23 g31 g33 g41 g42 g51 g52 g61 g63 g71 g73'.split(' ') },
  { k: 'moon', unit: '지구와 달', nm: '아라호 관제센터 시즌 2', btn: '📝 시험 연습', url: 'https://syjh0412.github.io/araho-earthmoon/', salt: 4217, ls: function (c, n) { return 'araho_s2_' + c + '_' + n; },
    q: 'x11 x1 x2 x3 x12 x13 x5 x14 x15 x7 x18 x17 x9b'.split(' ') }
];
var GASX = null, SFINAL = null;
function lsj(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
function fkey(k) { return k + '|' + Number(ME.cls) + '|' + Number(ME.num); }
function setFlag(k) { var o = lsj('g1_done') || {}; o[fkey(k)] = 1; try { localStorage.setItem('g1_done', JSON.stringify(o)); } catch (e) { } }
function allOk(ex, ids) { return !!ex && ids.every(function (id) { return ex[id] && ex[id].ok; }); }
function unitCode(u) { return String(((Number(ME.cls) * 131 + Number(ME.num) * 977 + u.salt) * 7919) % 9000 + 1000); }
function unitDone(u) {
  var f = lsj('g1_done') || {}; if (f[fkey(u.k)] || f[fkey('open')]) return true;
  var d = lsj(u.ls(ME.cls, ME.num)) || lsj(u.ls(Number(ME.cls), Number(ME.num)));
  if ((d && allOk(d.exam, u.q)) || (u.k === 'gas' && GASX && allOk(GASX.exam, u.q))) { setFlag(u.k); return true; }
  return false;
}
function lock(msg, checked) {
  document.body.style.overflow = '';
  var left = UNITS.filter(function (u) { return !unitDone(u); });
  if (!left.length) return enter();
  if (!checked) { app.innerHTML = '<main class="gate"><h1>🔎 연습 기록을 확인하고 있어요</h1><p class="sub">집이나 다른 기기에서 푼 기록도 함께 찾아요. 잠깐만요…</p></main>'; serverCheck().then(function () { lock(msg, true); }); return; }
  var n = UNITS.length - left.length;
  app.innerHTML = '<main class="gate"><h1>🔒 정기시험 연습실 2도 세 단원 연습을 마친 뒤 열려요</h1><p class="sub">' + esc(ME.cls) + '반 ' + esc(ME.num) + '번 ' + esc(ME.name || '') + ' · 세 단원 연습을 모두 마치면 열려요 (' + n + ' / 3 완료)</p>' +
    '<div class="gbox">' + UNITS.map(function (u) { var ok = left.indexOf(u) < 0;
      return '<div style="padding:10px 0;border-bottom:1px solid #e6eaf1"><div style="display:flex;align-items:center;gap:8px"><span style="font-size:20px">' + (ok ? '✅' : '🔒') + '</span><div style="flex:1"><b>' + esc(u.nm) + '</b><br><span class="small">' + esc(u.unit) + ' · ' + (ok ? '완료!' : '들어가서 ' + esc(u.btn) + '의 선택형 문항을 모두 맞혀요') + '</span></div>' +
        (ok ? '' : '<a target="_blank" rel="noopener" href="' + u.url + '" style="background:#16223a;color:#fff;text-decoration:none;border-radius:9px;padding:8px 12px;font-weight:700;font-size:14px;white-space:nowrap">하러 가기</a>') + '</div>' +
        (ok ? '' : (u.k === 'moon' && MOONMSG && MOONMSG !== 'need' ? '<div class="small" style="margin-top:6px">' + esc(MOONMSG) + '</div>' : '') +
          '<div style="display:flex;gap:6px;margin-top:8px"><input data-code="' + u.k + '" maxlength="8" placeholder="' + (u.k === 'moon' ? '다른 기기에서 마쳤다면 아라호 콜사인' : '안 열리면: 완료 암호 4자리') + '" autocomplete="off" autocapitalize="off" style="flex:1;margin:0"><button type="button" data-cgo="' + u.k + '" style="border:1.5px solid #16223a;background:#fff;border-radius:9px;padding:0 12px;font:inherit;font-weight:700;cursor:pointer">확인</button></div>') + '</div>'; }).join('') +
    '<button class="go" type="button" id="lre" style="margin-top:14px">다 했어요 · 다시 확인</button><p class="gmsg" id="lmsg" role="status">' + (msg || '조금만 더! 하나씩 끝내다 보면 어느새 여기까지 와 있을 거야 💪') + '</p></div>' +
    '<p class="sub" style="margin-top:14px"><a href="https://syjh0412.github.io/shinyeun-lab/class/" style="color:#ffd66b">← 신연랩으로</a></p>' +
    '<button class="ghost" id="lout" type="button">나가기</button> <button class="ghost" id="lt" type="button">선생님이 열어 주기</button><div class="gtbox" id="ltbox" hidden><label>교사 비밀번호<input id="lpin" type="password" inputmode="numeric" autocomplete="off"></label><button type="button" id="ltgo">열기</button></div></main>';
  var m = document.getElementById('lmsg');
  document.getElementById('lre').onclick = function () { lock('다시 확인했어요. 아직 남은 연습이 있어요. 선택형 문항을 모두 맞혀야 완료예요.'); };
  document.getElementById('lout').onclick = function () { ME = null; try { sessionStorage.removeItem('2t_in'); } catch (e) { } gate(); };
  [].forEach.call(app.querySelectorAll('[data-cgo]'), function (b) { b.onclick = function () {
    var u = UNITS.filter(function (x) { return x.k === b.dataset.cgo; })[0], v = app.querySelector('[data-code="' + u.k + '"]').value.trim();
    if (!v) return;
    if (v === unitCode(u)) { setFlag(u.k); lock('✅ ' + u.nm + ' 완료 확인!', true); return; }
    if (u.k === 'moon') { CS = v; MOONMSG = ''; m.textContent = '아라호 기록을 확인하는 중…'; serverCheck().then(function () { if (MOONMSG === 'need') { CS = ''; lock('<b>아라호 콜사인이 달라요. 아라호에 들어갈 때 쓰는 콜사인을 넣어 주세요.</b>', true); } else lock(MOONMSG ? esc(MOONMSG) : '', true); }); return; }
    m.innerHTML = '<b>완료 암호가 달라요. ' + esc(u.nm) + '에서 연습을 모두 마치면 화면 위에 암호가 나와요.</b>'; }; });
  document.getElementById('lt').onclick = function () { var b = document.getElementById('ltbox'); b.hidden = !b.hidden; if (!b.hidden) document.getElementById('lpin').focus(); };
  document.getElementById('ltgo').onclick = function () { var pin = document.getElementById('lpin').value.trim(); if (!pin) return; m.textContent = '확인 중…';
    post({ action: 'rows', pin: pin, cls: '' }).then(function (r) { if (r.error) { m.innerHTML = '<b>' + esc(r.error) + '</b>'; return; } setFlag('open'); enter(); }).catch(function () { m.innerHTML = '<b>서버에 연결하지 못했어요.</b>'; }); };
}
var GATE_OK = false, GWT = null;
function gateWait() {
  app.innerHTML = '<main class="gate"><h1>🔎 연습실 2가 열렸는지 확인하고 있어요…</h1></main>';
  post({ action: 'gateget', k: KIND }).then(function (r) {
    if (!ME) return;
    if (r && r.gate && r.gate[String(ME.cls)]) { GATE_OK = true; enter(); return; }
    app.innerHTML = '<main class="gate"><h1>🔒 아직 열리지 않았어요</h1><p class="sub">' + esc(ME.cls) + '반 정기시험 연습실 2는 <b>선생님이 열어 주시면</b> 시작할 수 있어요.<br>이 화면을 그대로 두면, 열리는 대로 자동으로 들어가요.</p>' +
      '<button class="go" id="gwre" type="button">다시 확인하기</button> <button class="ghost" id="gwout" type="button">나가기</button></main>';
    document.getElementById('gwre').onclick = function () { gateWait(); };
    document.getElementById('gwout').onclick = function () { clearTimeout(GWT); ME = null; try { sessionStorage.removeItem('2t_in'); } catch (e) { } gate(); };
    clearTimeout(GWT); GWT = setTimeout(function () { if (document.getElementById('gwre')) gateWait(); }, 10000);
  }).catch(function () { app.innerHTML = '<main class="gate"><h1>서버에 연결하지 못했어요</h1><p class="sub">인터넷을 확인하고 다시 눌러 주세요.</p><button class="go" id="gwre" type="button">다시 확인하기</button></main>'; document.getElementById('gwre').onclick = function () { gateWait(); }; });
}
function enter() {
  if (!TP && ME && !GATE_OK) return gateWait();
  if (false && !TP && ME && UNITS.some(function (u) { return !unitDone(u); })) /* 12.11 잠금 해제: 다른 기기 기록이 늦게 들어와도 누구나 들어올 수 있게 */ { if (!PW) { ME = null; try { sessionStorage.removeItem('2t_in'); } catch (e) { } return gate('세 단원 연습 기록을 확인하려면 다시 입장해 주세요.'); } return lock(); }
  app.innerHTML = ''; window.XPRAC.open();
  var x = document.getElementById('exmX'), pg = document.getElementById('exmPg');
  x.textContent = TP ? '← 선생님 화면' : '나가기';
  x.onclick = function () { window.XPRAC.close(); if (TP) teacher(); else { ME = null; try { sessionStorage.removeItem('2t_in'); } catch (e) { } gate(); } };
  if (!TP && ME && pg && !document.getElementById('exmWho')) { var s = document.createElement('span'); s.id = 'exmWho'; s.className = 'pg'; pg.parentNode.insertBefore(s, pg); }
  var w = document.getElementById('exmWho'); if (w) w.textContent = TP ? '' : ME.cls + '반 ' + ME.num + '번 ' + ME.name + ' ·';
}

/* ── 선생님 화면 ── */
function tpin() { try { return sessionStorage.getItem('test_tpin') || localStorage.getItem('test_tpin_keep') || ''; } catch (e) { return ''; } }
function tforget() { try { sessionStorage.removeItem('test_tpin'); localStorage.removeItem('test_tpin_keep'); } catch (e) { } }
function preview() { TP = true; ME = null; clearInterval(TTIMER); enter(); }
function teacher() {
  TP = true; ME = null; document.body.style.overflow = '';
  getRoster().catch(function () { return {}; }).then(function (R) {
    var cs = Object.keys(R || {}).filter(function (c) { return /^\d+$/.test(c) && c !== '0'; }).sort(function (a, b) { return a - b; });
    if (!TCLS || cs.indexOf(TCLS) < 0) TCLS = cs[0] || '1';
    app.innerHTML = '<div class="teach"><div class="ttop"><b>📝 정기시험 연습실 2 · 선생님 화면</b><small id="tstat"></small><span class="sp"></span><button class="tbtn" id="tgate">…</button><button class="tbtn" id="tre">새로 고침</button><button class="tbtn" id="tdemo">연습실 미리 보기</button><button class="tbtn" id="tout">나가기</button></div>' +
      '<div class="tabs" id="ttabs">' + cs.map(function (c) { return '<button data-c="' + esc(c) + '" class="' + (c === TCLS ? 'on' : '') + '">' + esc(c) + '반</button>'; }).join('') + '</div><div class="tbody" id="tbody"><p class="tiny">불러오는 중…</p></div></div>';
    document.getElementById('ttabs').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; TCLS = b.dataset.c; [].forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); }); load(true); };
    document.getElementById('tre').onclick = function () { load(true); };
    document.getElementById('tdemo').onclick = function () { clearInterval(TTIMER); enter(); };
    document.getElementById('tout').onclick = function () { tforget(); gate(); };
    load(true); clearInterval(TTIMER); TTIMER = setInterval(function () { load(false); }, 15000);
  });
}
function tGate(set) {
  var b = document.getElementById('tgate'); if (!b) return; var cls = TCLS;
  var req = set ? { action: 'gateset', pin: tpin(), k: KIND, cls: cls, open: b.dataset.on !== '1' } : { action: 'gateget', k: KIND };
  b.disabled = true; post(req).then(function (r) { if (!document.getElementById('tgate') || cls !== TCLS) return; if (r && r.error) { alert(r.error); }
    var on = !!(r && r.gate && r.gate[String(cls)]); b.dataset.on = on ? '1' : ''; b.disabled = false;
    b.textContent = on ? '🔓 ' + cls + '반 열림 · 닫기' : '🔒 ' + cls + '반 닫힘 · 열기'; b.style.background = on ? '#0f766e' : ''; b.style.color = on ? '#fff' : ''; })
    .catch(function () { b.disabled = false; b.textContent = '연결 실패 · 다시'; });
  b.onclick = function () { tGate(true); };
}
function load(showWait) {
  if (showWait) tGate(false);
  var body = document.getElementById('tbody'), stat = document.getElementById('tstat'); if (!body) return; var cls = TCLS;
  if (showWait) body.innerHTML = '<p class="tiny">불러오는 중…</p>';
  post({ action: 'rows', pin: tpin(), cls: cls }).then(function (r) {
    if (cls !== TCLS || !document.getElementById('tbody')) return;
    if (r.error) { body.innerHTML = '<p class="tiny"><b>' + esc(r.error) + '</b></p>'; return; }
    var open = {}; [].forEach.call(body.querySelectorAll('tr.xtd'), function (t) { if (!t.hidden) open[t.id] = 1; });
    TROWS = (r.rows || []).filter(function (x) { return x.key === KIND; });
    var XL = (r.rows || []).filter(function (x) { return x.key === 'xlive' && x.val && x.val.k === KIND; });
    body.innerHTML = window.XPRAC.teacherHTML(TROWS, (ROSTER || {})[cls] || [], XL);
    Object.keys(open).forEach(function (id) { var t = document.getElementById(id); if (t) t.hidden = false; });
    var d = new Date(); stat.textContent = cls + '반 · ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ':' + ('0' + d.getSeconds()).slice(-2) + ' 기준 · 15초마다 자동 갱신';
  }).catch(function () { if (showWait) body.innerHTML = '<p class="tiny"><b>서버에 연결하지 못했어요. ‘새로 고침’을 눌러 주세요.</b></p>'; });
}

/* ── 시작 ── */
var saved = null; try { saved = JSON.parse(sessionStorage.getItem('2t_in') || 'null'); } catch (e) { }
try { PW = sessionStorage.getItem('test_pw') || ''; } catch (e) { }
/* 새로고침해도 다른 기기에서 한 기록이 보이게: 이 탭에서 입장했던 학생이면 서버 기록을 다시 받아 합친다 */
function silentSync() {
  if (TP || !ME || !PW) return Promise.resolve();
  var who = ME.cls + '-' + ME.num;
  return post({ action: 'login', cls: ME.cls, num: ME.num, name: ME.name || '', code: PW }).then(function (r) {
    if (!r || r.error || !ME || ME.cls + '-' + ME.num !== who) return;
    GASX = (r.state && r.state.xm) || GASX; SFINAL = r.final2n || SFINAL;
    try { window.dispatchEvent(new Event('xprac:sync')); } catch (e) { }
  }).catch(function () { });
}
document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') silentSync(); });
/* 통합 현황판(hub/teacher.html)에서 '문항·학생 보기'로 열면: 잠깐 넘겨준 교사 비밀번호를 받아 그 반 선생님 화면으로 바로 연다 */
(function () { try { var h = JSON.parse(localStorage.getItem('test_tpin_hand') || 'null'); if (h && h.pin && h.exp > Date.now()) sessionStorage.setItem('test_tpin', h.pin); } catch (e) { }
  var mc = /cls=(\d+)/.exec(location.hash); if (mc) TCLS = mc[1]; })();
if (tpin()) { if (/stat/.test(location.hash)) teacher(); else preview(); }
else if (saved && saved.cls) { ME = saved; if (PW) { app.innerHTML = '<main class="gate"><h1>🔄 기록을 불러오고 있어요</h1><p class="sub">다른 기기에서 푼 것까지 함께 가져와요…</p></main>'; silentSync().then(enter); } else enter(); }
else gate();
})();
