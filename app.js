/* 2학기 2차 정기시험 연습실 — 입장 · 기록 저장 · 선생님 화면
   기록은 통통 입자 여행(gas-trip)과 같은 구글 시트에 종류 'final'로 저장한다. 반·번호·여권 암호도 통통 입자 여행과 같다. */
(function () {
'use strict';
var API = "https://script.google.com/macros/s/AKfycbxbvXQSs2h9tIhctngXsC4tdaWXCe8lGf3iz2iLqOJQBaazbtuyjCnONKZuI2IJFWVUMg/exec";
var KIND = 'final';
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
  sync: function (key, val) { if (TP || !ME) return; pend = { cls: ME.cls, num: ME.num, name: ME.name, key: KIND, val: val }; flush(); }
};

/* ── 학생 입장 ── */
function gate(msg) {
  clearInterval(TTIMER); TP = false; document.body.style.overflow = '';
  var old = null; try { old = JSON.parse(localStorage.getItem('test_me') || 'null'); } catch (e) { }
  app.innerHTML = '<main class="gate"><h1>📝 2학기 2차 정기시험 연습실</h1><p class="sub">1학년 과학 · 힘의 작용 · 기체의 성질 · 지구와 달</p><p class="sub" style="margin-top:-12px"><a href="hub/" style="color:#ffd66b">← 단원별 연습 모아 보기</a></p>' +
    '<form class="gbox" id="gf"><div class="row2"><label>반<select name="cls"><option value="">불러오는 중…</option></select></label><label>번호<select name="num" disabled><option value="">반 먼저</option></select></label></div>' +
    '<div class="who" id="who">반과 번호를 고르면 이름이 나와요</div>' +
    '<label>여권 암호 <span class="small">— 통통 입자 여행에서 쓰던 암호와 같아요. 처음이면 지금 정하세요 (2~8자)</span><input name="code" type="text" maxlength="8" autocomplete="off" autocapitalize="off" spellcheck="false"></label>' +
    '<button class="go" type="submit">연습실 입장</button><p class="gmsg" id="gmsg" role="status">' + (msg || '푼 기록은 선생님의 구글 시트에 자동으로 저장돼요.') + '</p></form>' +
    '<button class="ghost" id="gt" type="button">선생님 화면</button><div class="gtbox" id="gtbox" hidden><label>교사 비밀번호<input id="gpin" type="password" inputmode="numeric" autocomplete="off"></label><button type="button" id="gtgo">들어가기</button></div></main>';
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
      ME = { cls: c, num: n, name: r.name || '' }; try { localStorage.setItem('test_me', JSON.stringify({ cls: c, num: n })); sessionStorage.setItem('test_in', JSON.stringify(ME)); } catch (x) { }
      enter();
    }).catch(function () { btn.disabled = false; btn.textContent = '연습실 입장'; m.innerHTML = '<b>서버에 연결하지 못했어요. 잠시 뒤 다시 눌러 주세요.</b>'; });
  };
  document.getElementById('gt').onclick = function () { var b = document.getElementById('gtbox'); b.hidden = !b.hidden; if (!b.hidden) document.getElementById('gpin').focus(); };
  function tgo() { var pin = document.getElementById('gpin').value.trim(); if (!pin) return; m.textContent = '확인 중…';
    post({ action: 'rows', pin: pin, cls: '' }).then(function (r) { if (r.error) { m.innerHTML = '<b>' + esc(r.error) + '</b>'; return; } try { sessionStorage.setItem('test_tpin', pin); } catch (x) { } teacher(); })
      .catch(function () { m.innerHTML = '<b>서버에 연결하지 못했어요.</b>'; }); }
  document.getElementById('gtgo').onclick = tgo; document.getElementById('gpin').onkeydown = function (e) { if (e.key === 'Enter') tgo(); };
}
function enter() {
  app.innerHTML = ''; window.XPRAC.open();
  var x = document.getElementById('exmX'), pg = document.getElementById('exmPg');
  x.textContent = TP ? '← 선생님 화면' : '나가기';
  x.onclick = function () { window.XPRAC.close(); if (TP) teacher(); else { ME = null; try { sessionStorage.removeItem('test_in'); } catch (e) { } gate(); } };
  if (!TP && ME && pg && !document.getElementById('exmWho')) { var s = document.createElement('span'); s.id = 'exmWho'; s.className = 'pg'; pg.parentNode.insertBefore(s, pg); }
  var w = document.getElementById('exmWho'); if (w) w.textContent = TP ? '' : ME.cls + '반 ' + ME.num + '번 ' + ME.name + ' ·';
}

/* ── 선생님 화면 ── */
function tpin() { try { return sessionStorage.getItem('test_tpin') || ''; } catch (e) { return ''; } }
function teacher() {
  TP = true; ME = null; document.body.style.overflow = '';
  getRoster().catch(function () { return {}; }).then(function (R) {
    var cs = Object.keys(R || {}).filter(function (c) { return /^\d+$/.test(c) && c !== '0'; }).sort(function (a, b) { return a - b; });
    if (!TCLS || cs.indexOf(TCLS) < 0) TCLS = cs[0] || '1';
    app.innerHTML = '<div class="teach"><div class="ttop"><b>📝 정기시험 연습실 · 선생님 화면</b><small id="tstat"></small><span class="sp"></span><button class="tbtn" id="tre">새로 고침</button><button class="tbtn" id="tdemo">연습실 미리 보기</button><button class="tbtn" id="tout">나가기</button></div>' +
      '<div class="tabs" id="ttabs">' + cs.map(function (c) { return '<button data-c="' + esc(c) + '" class="' + (c === TCLS ? 'on' : '') + '">' + esc(c) + '반</button>'; }).join('') + '</div><div class="tbody" id="tbody"><p class="tiny">불러오는 중…</p></div></div>';
    document.getElementById('ttabs').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; TCLS = b.dataset.c; [].forEach.call(this.children, function (x) { x.classList.toggle('on', x === b); }); load(true); };
    document.getElementById('tre').onclick = function () { load(true); };
    document.getElementById('tdemo').onclick = function () { clearInterval(TTIMER); enter(); };
    document.getElementById('tout').onclick = function () { try { sessionStorage.removeItem('test_tpin'); } catch (e) { } gate(); };
    load(true); clearInterval(TTIMER); TTIMER = setInterval(function () { load(false); }, 30000);
  });
}
function load(showWait) {
  var body = document.getElementById('tbody'), stat = document.getElementById('tstat'); if (!body) return; var cls = TCLS;
  if (showWait) body.innerHTML = '<p class="tiny">불러오는 중…</p>';
  post({ action: 'rows', pin: tpin(), cls: cls }).then(function (r) {
    if (cls !== TCLS || !document.getElementById('tbody')) return;
    if (r.error) { body.innerHTML = '<p class="tiny"><b>' + esc(r.error) + '</b></p>'; return; }
    var open = {}; [].forEach.call(body.querySelectorAll('tr.xtd'), function (t) { if (!t.hidden) open[t.id] = 1; });
    TROWS = (r.rows || []).filter(function (x) { return x.key === KIND; });
    body.innerHTML = window.XPRAC.teacherHTML(TROWS, (ROSTER || {})[cls] || []);
    Object.keys(open).forEach(function (id) { var t = document.getElementById(id); if (t) t.hidden = false; });
    var d = new Date(); stat.textContent = cls + '반 · ' + ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ':' + ('0' + d.getSeconds()).slice(-2) + ' 기준 · 30초마다 자동 갱신';
  }).catch(function () { if (showWait) body.innerHTML = '<p class="tiny"><b>서버에 연결하지 못했어요. ‘새로 고침’을 눌러 주세요.</b></p>'; });
}

/* ── 시작 ── */
var saved = null; try { saved = JSON.parse(sessionStorage.getItem('test_in') || 'null'); } catch (e) { }
if (tpin()) teacher(); else if (saved && saved.cls) { ME = saved; enter(); } else gate();
})();
