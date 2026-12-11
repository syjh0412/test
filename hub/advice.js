/* 학생 기록으로 시험 준비 처방 만들기 — 학생 '내 현황'과 선생님 현황판이 함께 쓴다 (gen/advice_gen.py가 만든다) */
(function(){
var META={"t05": {"u": "힘의 작용", "tp": "마찰력"}, "t01": {"u": "힘의 작용", "tp": "힘의 표현"}, "t07": {"u": "힘의 작용", "tp": "알짜힘"}, "t03": {"u": "힘의 작용", "tp": "중력 · 질량과 무게"}, "t09": {"u": "힘의 작용", "tp": "여러 가지 힘"}, "t02": {"u": "힘의 작용", "tp": "두 힘의 평형"}, "t06": {"u": "힘의 작용", "tp": "부력"}, "t08": {"u": "힘의 작용", "tp": "운동 상태의 변화"}, "t04": {"u": "힘의 작용", "tp": "탄성력"}, "t11": {"u": "기체의 성질", "tp": "기체의 압력"}, "t15": {"u": "기체의 성질", "tp": "온도와 부피 · 입자 모형"}, "t10": {"u": "기체의 성질", "tp": "압력"}, "t17": {"u": "기체의 성질", "tp": "압력·온도와 부피 종합"}, "t12": {"u": "기체의 성질", "tp": "압력과 부피 · 입자 모형"}, "t14": {"u": "기체의 성질", "tp": "온도와 부피 · 자료 해석"}, "t16": {"u": "기체의 성질", "tp": "온도와 부피 · 생활 속 현상"}, "t13": {"u": "기체의 성질", "tp": "압력과 부피 · 바깥 압력이 변할 때"}, "t13b": {"u": "기체의 성질", "tp": "압력과 부피 · 감압 용기"}, "t20": {"u": "지구와 달", "tp": "달의 위상"}, "t18": {"u": "지구와 달", "tp": "자전과 일주 운동"}, "t22": {"u": "지구와 달", "tp": "월식"}, "t19": {"u": "지구와 달", "tp": "공전과 연주 운동"}, "t21": {"u": "지구와 달", "tp": "일식"}, "p01": {"u": "힘의 작용", "tp": "힘의 표현"}, "p02": {"u": "힘의 작용", "tp": "두 힘의 평형"}, "p03": {"u": "힘의 작용", "tp": "중력 · 질량과 무게"}, "p04": {"u": "힘의 작용", "tp": "탄성력"}, "p05": {"u": "힘의 작용", "tp": "마찰력"}, "p06": {"u": "힘의 작용", "tp": "부력"}, "p07": {"u": "힘의 작용", "tp": "알짜힘"}, "p08": {"u": "힘의 작용", "tp": "운동 상태의 변화"}, "p09": {"u": "힘의 작용", "tp": "여러 가지 힘 · 힘의 평형"}, "p10": {"u": "기체의 성질", "tp": "압력"}, "p11": {"u": "기체의 성질", "tp": "기체의 압력"}, "p12": {"u": "기체의 성질", "tp": "압력과 부피 · 입자 모형"}, "p13": {"u": "기체의 성질", "tp": "압력과 부피 · 감압 용기"}, "p14": {"u": "기체의 성질", "tp": "온도와 부피 · 자료 해석"}, "p15": {"u": "기체의 성질", "tp": "온도와 부피 · 입자 모형"}, "p16": {"u": "기체의 성질", "tp": "온도와 부피 · 생활 속 현상"}, "p17": {"u": "기체의 성질", "tp": "압력·온도와 부피 종합"}, "p18": {"u": "지구와 달", "tp": "자전과 일주 운동"}, "p19": {"u": "지구와 달", "tp": "공전과 연주 운동"}, "p20": {"u": "지구와 달", "tp": "달의 위상"}, "p21": {"u": "지구와 달", "tp": "일식"}, "p22": {"u": "지구와 달", "tp": "월식"}, "m01": {"u": "힘의 작용", "tp": "힘의 표현", "mask": 13}, "m02": {"u": "힘의 작용", "tp": "두 힘의 평형", "mask": 18}, "m03": {"u": "힘의 작용", "tp": "중력 · 질량과 무게", "mask": 28}, "m04": {"u": "힘의 작용", "tp": "탄성력", "mask": 3}, "m05": {"u": "힘의 작용", "tp": "마찰력", "mask": 24}, "m06": {"u": "힘의 작용", "tp": "부력", "mask": 6}, "m07": {"u": "힘의 작용", "tp": "알짜힘", "mask": 25}, "m08": {"u": "힘의 작용", "tp": "운동 상태의 변화", "mask": 7}, "m09": {"u": "힘의 작용", "tp": "여러 가지 힘 · 힘의 평형", "mask": 26}, "m10": {"u": "기체의 성질", "tp": "압력", "mask": 5}, "m11": {"u": "기체의 성질", "tp": "기체의 압력", "mask": 16}, "m12": {"u": "기체의 성질", "tp": "압력과 부피 · 입자 모형", "mask": 1}, "m13": {"u": "기체의 성질", "tp": "압력과 부피 · 감압 용기", "mask": 10}, "m14": {"u": "기체의 성질", "tp": "온도와 부피 · 자료 해석", "mask": 14}, "m15": {"u": "기체의 성질", "tp": "온도와 부피 · 입자 모형", "mask": 17}, "m16": {"u": "기체의 성질", "tp": "온도와 부피 · 생활 속 현상", "mask": 12}, "m17": {"u": "기체의 성질", "tp": "압력·온도와 부피 종합", "mask": 21}, "m18": {"u": "지구와 달", "tp": "자전과 일주 운동", "mask": 6}, "m19": {"u": "지구와 달", "tp": "공전과 연주 운동", "mask": 19}, "m20": {"u": "지구와 달", "tp": "달의 위상", "mask": 12}, "m21": {"u": "지구와 달", "tp": "일식", "mask": 16}, "m22": {"u": "지구와 달", "tp": "월식", "mask": 11}};
var APPS=[
 {k:"force",nm:"힘 탐정 사무소",u:"힘의 작용",q:"f11 f12 f13 f21 f22 f23 f31 f32 f33 f41 f42 f43 f51 f52 f53 f61 f62 f63 f71 f72 f73".split(" "),n:["n1","n2","n3"]},
 {k:"gas",nm:"통통 입자 여행",u:"기체의 성질",q:"g12 g13 g21 g23 g31 g33 g41 g42 g51 g52 g61 g63 g71 g73".split(" "),n:["n1","n2"]},
 {k:"moon",nm:"아라호 2",u:"지구와 달",q:"x11 x1 x2 x3 x12 x13 x5 x14 x15 x7 x18 x17 x9b".split(" "),n:["n4","n2"]},
 {k:"final",nm:"정기시험 연습실",q:"t01 t02 t03 t04 t05 t06 t07 t08 t09 t10 t11 t12 t13b t14 t15 t16 t17 t18 t19 t20 t21 t22".split(" "),n:["e1","e2"],fin:1},
 {k:"final2n",nm:"연습실 2",q:"m01 m02 m03 m04 m05 m06 m07 m08 m09 m10 m11 m12 m13 m14 m15 m16 m17 m18 m19 m20 m21 m22".split(" "),n:["e1","e2"],fin:1,paper:1},
 {k:"final2",nm:"연습실 3",q:"p01 p02 p03 p04 p05 p06 p07 p08 p09 p10 p11 p12 p13 p14 p15 p16 p17 p18 p19 p20 p21 p22".split(" "),n:["e1","e2"],fin:1}
];
var TIPS=[
 [/힘의 표현/,"화살표 길이 = 힘의 크기, 시작점 = 작용점"],
 [/평형/,"정지해 있으면 알짜힘 0 — 두 힘은 크기 같고 방향 반대"],
 [/질량|무게|중력/,"질량은 어디서나 같고, 달에서 1/6이 되는 건 무게뿐"],
 [/탄성/,"늘어난 길이 ∝ 매단 무게, 정지하면 탄성력 = 무게"],
 [/마찰/,"비교는 한 가지 조건만 다른 것끼리"],
 [/부력/,"부력 = 공기 중 무게 − 물속 눈금"],
 [/알짜힘|여러 가지 힘/,"같은 방향은 더하고, 반대 방향은 빼기(큰 쪽 방향)"],
 [/운동 상태/,"속력이 일정해도 방향이 바뀌면 알짜힘이 있다"],
 [/기체의 압력/,"기체 압력 = 입자가 벽에 충돌해서 생김, 모든 방향"],
 [/압력과 부피|감압/,"온도 일정 → 압력 × 부피 = 일정 (반비례)"],
 [/온도와 부피/,"압력 일정 → 온도↑ 부피↑, 입자 크기는 그대로"],
 [/압력·온도|종합/,"무엇이 일정한지(온도? 압력?) 먼저 찾기"],
 [/^압력$/,"압력 = 힘 ÷ 면적, 같은 힘이면 면적이 좁을수록 크다"],
 [/자전|일주/,"1시간 15°, 북쪽 하늘은 북극성 중심 시계 반대 방향"],
 [/공전|연주/,"한밤중 남쪽 하늘 = 태양 반대쪽 별자리"],
 [/위상/,"상현은 오른쪽 반달, 하현은 왼쪽 반달"],
 [/일식/,"일식: 태양–달–지구(삭), 달 그림자 닿는 곳에서만"],
 [/월식/,"월식: 태양–지구–달(망), 밤인 곳 어디서나, 왼쪽부터 어두워짐"]
];
function tip(tp){for(var i=0;i<TIPS.length;i++)if(TIPS[i][0].test(tp))return TIPS[i][1];return "";}
function pj(x){if(!x)return null;if(typeof x==="object")return x;try{return JSON.parse(x);}catch(e){return null;}}
function make(R){
  var A=[],T={},U={},gv=0,miss=0,pick=0,es={done:0,tot:0},best=null,anyFin=false,firstSum=0;
  APPS.forEach(function(a){var r=pj(R&&R[a.k])||{},ex=r.exam||{},e=r.essay||{},xf=r.xfull||{},d=0,any=Object.keys(ex).length>0||!!xf.n;
    a.q.forEach(function(id){var v=ex[id];if(!v)return;if(v.ok||v.gv)d++;if(v.gv)gv++;
      var bad=!!(v.gv||(v.t>1)||(!v.ok&&v.t));var m=META[id];var key=m?m.tp:a.u;var uu=m?m.u:a.u;
      if(v.t||v.ok||v.gv){T[key]=T[key]||{n:0,b:0,u:uu};T[key].n++;if(bad)T[key].b++;U[uu]=U[uu]||{n:0,b:0};U[uu].n++;if(bad)U[uu].b++;}});
    if(a.paper&&xf.a1){a.q.forEach(function(id){var m=META[id];if(!m||xf.a1[id]==null)return;var c=xf.a1[id],ans=m.mask;
      for(var i=0;i<5;i++){var on=!!(c>>i&1),ok=!!(ans>>i&1);if(ok&&!on)miss++;if(!ok&&on)pick++;}
      T[m.tp]=T[m.tp]||{n:0,b:0,u:m.u};T[m.tp].n++;if(c!==ans)T[m.tp].b++;});}
    var ed=a.n.filter(function(id){return e[id]&&e[id].ok;}).length;if(a.fin){es.done+=ed;es.tot+=a.n.length;}
    if(a.fin&&xf.n){anyFin=true;if(best==null||xf.best>best)best=xf.best;}
    var done=a.paper?!!xf.n:(d>=a.q.length||(a.fin&&!!xf.n));
    A.push({a:a,d:d,any:any||d>0||ed>0,done:done,ed:ed});});
  var L=[],sh=[];
  var notS=A.filter(function(x){return !x.any;}),half=A.filter(function(x){return x.any&&!x.done;});
  if(notS.length){var f=notS[0];L.push({ic:"🚀",t:"<b>먼저 할 일:</b> 아직 시작 전 — "+notS.map(function(x){return x.a.nm;}).join(", ")+". "+(f.a.u?f.a.u+" 문제가 시험에 꼭 나와요. ":"")+"오늘 <b>"+f.a.nm+"</b>부터!"});sh.push("미시작 "+notS.map(function(x){return x.a.nm;}).join("·"));}
  if(half.length){var h=half.filter(function(x){return !x.a.paper;});if(h.length)L.push({ic:"🏁",t:"<b>끝까지:</b> "+h.map(function(x){return x.a.nm+" "+x.d+"/"+x.a.q.length;}).join(", ")+" — 남은 문항만 마저 풀면 돼요."});}
  var W=Object.keys(T).map(function(k){var o=T[k];return{k:k,u:o.u,b:o.b,n:o.n,r:o.b/o.n};}).filter(function(o){return o.b>=1&&!/^(힘의 작용|기체의 성질|지구와 달)$/.test(o.k);})
    .sort(function(a,b){return b.b-a.b||b.r-a.r;}).slice(0,3);
  if(W.length){L.push({ic:"🎯",t:"<b>약한 곳:</b> "+W.map(function(o){return "<b>"+o.k+"</b>";}).join(", ")+"에서 처음에 자주 틀렸어요.<ul>"+W.map(function(o){var t=tip(o.k);return t?"<li>"+o.k+" — "+t+"</li>":"";}).join("")+"</ul>1장 정리 카드에서 이 부분을 읽고, 연습실의 해당 문항을 다시 풀어 봐요."});sh.push("약점 "+W.map(function(o){return o.k;}).join("·"));}
  else{var UW=Object.keys(U).map(function(k){return{k:k,r:U[k].b/U[k].n,b:U[k].b};}).filter(function(o){return o.b>=2;}).sort(function(a,b){return b.r-a.r;})[0];
    if(UW){L.push({ic:"🎯",t:"<b>약한 단원:</b> "+UW.k+"에서 처음에 틀린 문항이 많았어요. 1장 정리 카드의 "+UW.k+" 칸을 다시 읽어 봐요."});sh.push("약점 "+UW.k);}}
  if(miss>=4&&miss>=pick+3){L.push({ic:"✋",t:"<b>푸는 습관:</b> 연습실 2에서 <b>옳은 문장을 빠뜨린 경우가 "+miss+"번</b>이었어요. 정답 개수를 미리 정하지 말고, ①~⑤를 끝까지 ○/✕로 판단해요."});sh.push("옳은 것 빠뜨림 "+miss);}
  else if(pick>=4&&pick>=miss+3){L.push({ic:"✋",t:"<b>푸는 습관:</b> 연습실 2에서 <b>틀린 문장을 옳다고 고른 경우가 "+pick+"번</b>이었어요. ‘같다/크다/일정’과 조건(무엇이 일정한가)에 밑줄 치고 판단해요."});sh.push("틀린 것 고름 "+pick);}
  if(gv>=3){L.push({ic:"🔁",t:"<b>해설 보고 넘어간 문항이 "+gv+"개</b> 있어요. ‘처음부터 다시 풀기’로 이번엔 스스로 맞혀 봐요."});sh.push("해설 넘김 "+gv);}
  if(es.tot&&es.done===0){L.push({ic:"✍️",t:"<b>논술을 아직 하나도 안 했어요.</b> 논술은 부분 점수가 있어요! ‘압력 × 부피 = 일정’ 식 세우기, ‘1시간에 15°’ 계산만 연습해도 점수가 나와요."});sh.push("논술 0");}
  else if(es.tot&&es.done<2){L.push({ic:"✍️",t:"<b>논술:</b> 아직 "+es.done+"문항만 했어요. 연습실 논술형 연습에서 근거 → 식 → 답(단위) 순서로 써 봐요."});}
  if(anyFin){var goal=Math.min(100,Math.ceil((best+8)/5)*5);L.push({ic:"📈",t:"<b>실전 최고 "+best+"점</b> → 다음 목표 <b>"+goal+"점</b>! 틀린 문항만 다시 풀기로 한 번 더."});sh.push("실전 최고 "+best);}
  else{L.push({ic:"⏱️",t:"<b>실전 모드</b>를 아직 안 풀었어요. 연습실에서 시간을 재고 시험처럼 한 번 풀어 봐요."});sh.push("실전 아직");}
  var nd=A.filter(function(x){return x.done;}).length,head;
  if(nd===A.length&&!W.length)head="🌟 여섯 곳을 모두 끝냈어요! 이제 틀렸던 문항만 다시 보면 돼요.";
  else if(nd>=4)head="💪 거의 다 왔어요. 아래 "+Math.min(L.length,3)+"가지만 챙기면 준비 끝!";
  else if(nd>=1)head="🌱 좋은 출발이에요. 아래 순서대로 하나씩 해 봐요.";
  else head="🚀 지금 시작해도 충분해요! 첫 번째부터 차근차근.";
  return{head:head,lines:L.slice(0,5),short:sh.join(" · ")||"잘 하고 있어요",done:nd,tot:A.length};
}
window.HubAdvice={make:make};
})();
