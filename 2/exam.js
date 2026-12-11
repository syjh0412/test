/* ═══════════════════════════════════════════════════════════════════════
   📝 2026학년도 2학기 2차 정기시험 연습실 2 (고천중 1학년 과학)
   힘의 작용 · 기체의 성질 · 지구와 달 — 선택형 22문항 + 논술형 2문항
   · 통통 입자 여행(gas-trip)의 정기시험 연습실 엔진을 그대로 쓰되, 조건 찾기 단계를 빼고
     문항마다 '개념 도움'(풀기 전)과 '핵심 개념 정리 + 보기별 해설'(푼 뒤)을 보여 준다.
   · 그림은 힘 탐정 사무소(question)·아라호 2(araho-earthmoon)·통통 입자 여행의 연습실 그림을 옮겨 왔다.
   · 실제 시험과 형식은 같고 자료·수치는 다른 연습 문항이다. 이 파일은 build 스크립트가 만든다.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
'use strict';
var G = window.GTX || {};
var TEACHER = false, GUEST = false, me = null;
function xWho() { G = window.GTX || {}; TEACHER = !!(G.isTP && G.isTP()); GUEST = !!(G.isG && G.isG()) && !TEACHER; me = G.me ? G.me() : null; if (me && String(me.cls) === '0') me = null; }
function $(id) { return document.getElementById(id); }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function xEnsure() {
  if ($('exm')) return;
  var d = document.createElement('div'); d.id = 'exm'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', '정기시험 연습실');
  d.innerHTML = '<div class="th"><b>📝 정기시험 연습실 2</b><span class="pg" id="exmPg"></span><button id="exmX" type="button">닫기</button></div><div class="bd" id="exmBd"></div>';
  document.body.appendChild(d);
  $('exmX').addEventListener('click', exmClose);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && $('exm') && $('exm').classList.contains('on')) exmClose(); });
}

/* ── 그림 도구 (교과서·시험지처럼 흰 종이 위 검은 선, 회색 물체) ── */
var XFONT="Pretendard,'Apple SD Gothic Neo','Malgun Gothic',sans-serif";
function xsvg(w,h,body,mw){return '<svg viewBox="0 0 '+w+' '+h+'" width="'+(mw||w)+'" style="max-width:100%;height:auto;display:block;margin:0 auto" font-family="'+XFONT+'">'+body+'</svg>';}
function xt(x,y,s,o){o=o||{};return '<text x="'+(+x).toFixed(1)+'" y="'+(+y).toFixed(1)+'" font-size="'+(o.size||15)+'" text-anchor="'+(o.anchor||'middle')+'" font-weight="'+(o.bold?700:400)+'" fill="'+(o.fill||'#111')+'">'+s+'</text>';}
function xArrow(x1,y1,x2,y2,o){o=o||{};var w=o.w||3,hl=o.head||12,hw=o.hw||7,a=Math.atan2(y2-y1,x2-x1),bx=x2-hl*Math.cos(a),by=y2-hl*Math.sin(a),
 px=-Math.sin(a)*hw,py=Math.cos(a)*hw,c=o.color||'#111';
 return '<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+bx.toFixed(1)+'" y2="'+by.toFixed(1)+'" stroke="'+c+'" stroke-width="'+w+'"/>'+
  '<path d="M'+x2.toFixed(1)+','+y2.toFixed(1)+' L'+(bx+px).toFixed(1)+','+(by+py).toFixed(1)+' L'+(bx-px).toFixed(1)+','+(by-py).toFixed(1)+'z" fill="'+c+'"/>';}
function xGrid(x0,y0,cols,rows,c){var b='';for(var i=0;i<=cols;i++)b+='<line x1="'+(x0+i*c)+'" y1="'+y0+'" x2="'+(x0+i*c)+'" y2="'+(y0+rows*c)+'" stroke="#b5b5b5" stroke-width="1"/>';
 for(var j=0;j<=rows;j++)b+='<line x1="'+x0+'" y1="'+(y0+j*c)+'" x2="'+(x0+cols*c)+'" y2="'+(y0+j*c)+'" stroke="#b5b5b5" stroke-width="1"/>';return b;}
function xBox(x,y,w,h,lab,size){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#d4d4d4" stroke="#111" stroke-width="1.6"/>'+(lab?xt(x+w/2,y+h/2+(size||15)*0.36,lab,{size:size||15}):'');}
function xGround(x1,x2,y){var b='<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" stroke="#111" stroke-width="2"/>';return b;}
function xSpring(x1,y,x2,n,amp,vert){ /* 지그재그 용수철: 가로(x1→x2, 높이 y) 또는 세로(vert: x=y, y1=x1→y2=x2) */
 var pts=[],L=x2-x1,i;pts.push([x1,0]);pts.push([x1+L*0.06,0]);
 for(i=0;i<n;i++){var t=0.06+0.88*(i+0.5)/n;pts.push([x1+L*t,(i%2?1:-1)*amp]);}
 pts.push([x1+L*0.94,0]);pts.push([x2,0]);
 return '<polyline fill="none" stroke="#111" stroke-width="1.6" points="'+pts.map(function(p){return vert?(y+p[1]).toFixed(1)+','+p[0].toFixed(1):p[0].toFixed(1)+','+(y+p[1]).toFixed(1);}).join(' ')+'"/>';}
function xGraph(g){ /* 교과서식 그래프: 원점 0, 눈금, 점선 보조선, 직선 */
 var W=g.W||380,H=g.H||270,L=58,T=18,PW=W-L-30,PH=H-T-52,X=function(v){return L+PW*v/g.xmax;},Y=function(v){return T+PH-PH*v/g.ymax;};
 var b='';
 (g.xt||[]).forEach(function(v){b+='<line x1="'+X(v)+'" y1="'+T+'" x2="'+X(v)+'" y2="'+(T+PH)+'" stroke="#e1e1e1"/>';});
 (g.yt||[]).forEach(function(v){b+='<line x1="'+L+'" y1="'+Y(v)+'" x2="'+(L+PW)+'" y2="'+Y(v)+'" stroke="#e1e1e1"/>';});
 (g.guides||[]).forEach(function(p){b+='<path d="M'+L+','+Y(p[1]).toFixed(1)+' H'+X(p[0]).toFixed(1)+' V'+(T+PH)+'" fill="none" stroke="#777" stroke-dasharray="4 4"/>';});
 b+='<line x1="'+L+'" y1="'+(T+PH)+'" x2="'+(L+PW+12)+'" y2="'+(T+PH)+'" stroke="#111" stroke-width="1.6"/><line x1="'+L+'" y1="'+(T+PH)+'" x2="'+L+'" y2="'+(T-6)+'" stroke="#111" stroke-width="1.6"/>';
 (g.xt||[]).forEach(function(v){b+='<line x1="'+X(v)+'" y1="'+(T+PH)+'" x2="'+X(v)+'" y2="'+(T+PH+5)+'" stroke="#111"/>'+(v?xt(X(v),T+PH+20,v,{size:14}):'');});
 (g.yt||[]).forEach(function(v){if(v===0)return;b+='<line x1="'+(L-5)+'" y1="'+Y(v)+'" x2="'+L+'" y2="'+Y(v)+'" stroke="#111"/>'+xt(L-8,Y(v)+5,v,{size:14,anchor:'end'});});
 b+=xt(L-8,T+PH+20,'0',{size:14,anchor:'end'});
 (g.lines||[]).forEach(function(l){b+='<line x1="'+X(l.p[0][0])+'" y1="'+Y(l.p[0][1])+'" x2="'+X(l.p[1][0]).toFixed(1)+'" y2="'+Y(l.p[1][1]).toFixed(1)+'" stroke="#111" stroke-width="2.4"/>'+xt(X(l.lab[1]),Y(l.lab[2]),l.lab[0],{size:16,bold:1});});
 b+=xt(L+PW/2,H-8,g.xl,{size:14})+'<text x="16" y="'+(T+PH/2)+'" font-size="14" text-anchor="middle" transform="rotate(-90 16 '+(T+PH/2)+')" fill="#111">'+g.yl+'</text>';
 return xsvg(W,H,b,W);}
function xTable(head,rows){return '<table class="xtbl"><tr>'+head.map(function(h){return '<th>'+h+'</th>';}).join('')+'</tr>'+rows.map(function(r){return '<tr>'+r.map(function(c,i){return i===0?'<th>'+c+'</th>':'<td>'+c+'</td>';}).join('')+'</tr>';}).join('')+'</table>';}
function xList(items){return '<div class="xlist">'+items.map(function(s){return '<div>'+s+'</div>';}).join('')+'</div>';}
/* ── 기체 단원 그림 도구 (교과서·시험지처럼 흰 종이 위 검은 선) ── */
function xRnd(seed){var s=seed||1;return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
/* 입자 n개를 (x,y,w,h) 안에 겹치지 않게 흩뿌림. o.arrow: 화살표 길이(0이면 없음), o.dir: 'down'|'right' 등 한 방향 고정 */
function xDots(x,y,w,h,n,seed,o){o=o||{};var R=o.r||6,r=xRnd(seed),pts=[],b='',tries=0;
 while(pts.length<n&&tries<4000){tries++;var px=x+R+2+r()*(w-2*R-4),py=y+R+2+r()*(h-2*R-4),ok=true;
  for(var i=0;i<pts.length;i++){var dx=pts[i][0]-px,dy=pts[i][1]-py;if(dx*dx+dy*dy<(o.gap||(R*3.4))*(o.gap||(R*3.4))){ok=false;break;}}
  if(ok)pts.push([px,py]);}
 pts.forEach(function(p,i){var L=o.arrow||0;
  if(L){var a=o.dir==='down'?Math.PI/2:o.dir==='right'?0:r()*Math.PI*2;b+=xArrow(p[0],p[1],p[0]+Math.cos(a)*L,p[1]+Math.sin(a)*L,{w:1.6,head:6,hw:3.6});}
  b+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="'+R+'" fill="'+(o.fill||'#9a9a9a')+'" stroke="#111" stroke-width="1.2"/>';});
 return b;}
/* 실린더(위가 열린 통)와 피스톤: 통 안쪽 (x,y)~(x+w,y+h), 피스톤 윗면 높이 py */
function xCyl(x,y,w,h,py,o){o=o||{};var b='';
 b+='<path d="M'+x+','+y+' V'+(y+h)+' H'+(x+w)+' V'+y+'" fill="none" stroke="#111" stroke-width="2.2"/>';
 b+='<rect x="'+(x+1.5)+'" y="'+py+'" width="'+(w-3)+'" height="12" fill="#d4d4d4" stroke="#111" stroke-width="1.6"/>';
 if(o.rod!==false)b+='<rect x="'+(x+w/2-4)+'" y="'+(py-30)+'" width="8" height="30" fill="#d4d4d4" stroke="#111" stroke-width="1.4"/>';
 return b;}
/* 가로 주사기: 몸통 (x,y) 길이 L, 높이 H, 피스톤 고무 위치 px(몸통 안), 끝은 막힘 */
function xSyr(x,y,L,H,px,o){o=o||{};var b='',RL=o.rod||130;
 b+='<rect x="'+x+'" y="'+y+'" width="'+L+'" height="'+H+'" fill="#fff" stroke="#111" stroke-width="2"/>';
 b+='<rect x="'+(x-8)+'" y="'+(y-10)+'" width="8" height="'+(H+20)+'" fill="#d4d4d4" stroke="#111" stroke-width="1.4"/>';
 b+='<path d="M'+(x+L)+','+(y+H/2-7)+' h14 v14 h-14" fill="#fff" stroke="#111" stroke-width="1.8"/><rect x="'+(x+L+14)+'" y="'+(y+H/2-9)+'" width="9" height="18" fill="#111"/>';
 b+='<rect x="'+px+'" y="'+(y+1.5)+'" width="12" height="'+(H-3)+'" fill="#555" stroke="#111"/>';
 b+='<rect x="'+(px-RL)+'" y="'+(y+H/2-4)+'" width="'+RL+'" height="8" fill="#d4d4d4" stroke="#111" stroke-width="1.2"/>';
 b+='<rect x="'+(px-RL-12)+'" y="'+(y+H/2-16)+'" width="12" height="32" fill="#d4d4d4" stroke="#111" stroke-width="1.4"/>';
 return b;}
function xGraph2(g){ /* 곡선·점 그래프: g.curve=[[x,y]...](매끄러운 선), g.pts=[[x,y,'A',dx,dy]], g.line=[[x1,y1],[x2,y2]] */
 var W=g.W||380,H=g.H||270,L=58,T=18,PW=W-L-30,PH=H-T-52,X=function(v){return L+PW*(v-(g.xmin||0))/(g.xmax-(g.xmin||0));},Y=function(v){return T+PH-PH*v/g.ymax;};
 var b='';
 (g.xt||[]).forEach(function(v){b+='<line x1="'+X(v)+'" y1="'+T+'" x2="'+X(v)+'" y2="'+(T+PH)+'" stroke="#e1e1e1"/>';});
 (g.yt||[]).forEach(function(v){b+='<line x1="'+L+'" y1="'+Y(v)+'" x2="'+(L+PW)+'" y2="'+Y(v)+'" stroke="#e1e1e1"/>';});
 (g.guides||[]).forEach(function(p){b+='<path d="M'+L+','+Y(p[1]).toFixed(1)+' H'+X(p[0]).toFixed(1)+' V'+(T+PH)+'" fill="none" stroke="#777" stroke-dasharray="4 4"/>';});
 b+='<line x1="'+L+'" y1="'+(T+PH)+'" x2="'+(L+PW+12)+'" y2="'+(T+PH)+'" stroke="#111" stroke-width="1.6"/><line x1="'+L+'" y1="'+(T+PH)+'" x2="'+L+'" y2="'+(T-6)+'" stroke="#111" stroke-width="1.6"/>';
 (g.xt||[]).forEach(function(v){b+='<line x1="'+X(v)+'" y1="'+(T+PH)+'" x2="'+X(v)+'" y2="'+(T+PH+5)+'" stroke="#111"/>'+(v||g.xmin?xt(X(v),T+PH+20,v,{size:14}):'');});
 (g.yt||[]).forEach(function(v){if(v===0)return;b+='<line x1="'+(L-5)+'" y1="'+Y(v)+'" x2="'+L+'" y2="'+Y(v)+'" stroke="#111"/>'+xt(L-8,Y(v)+5,v,{size:14,anchor:'end'});});
 if(!g.xmin)b+=xt(L-8,T+PH+20,'0',{size:14,anchor:'end'});
 if(g.curve){var c=g.curve,d='M'+X(c[0][0]).toFixed(1)+','+Y(c[0][1]).toFixed(1);for(var i=1;i<c.length;i++)d+=' L'+X(c[i][0]).toFixed(1)+','+Y(c[i][1]).toFixed(1);b+='<path d="'+d+'" fill="none" stroke="#111" stroke-width="2.4"/>';}
 if(g.line)b+='<line x1="'+X(g.line[0][0])+'" y1="'+Y(g.line[0][1])+'" x2="'+X(g.line[1][0])+'" y2="'+Y(g.line[1][1])+'" stroke="#111" stroke-width="2.4"/>';
 (g.pts||[]).forEach(function(p){b+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="4.5" fill="#111"/>'+(p[2]?xt(X(p[0])+(p[3]||10),Y(p[1])+(p[4]||-10),p[2],{size:16,bold:1}):'');});
 b+=xt(L+PW/2,H-8,g.xl,{size:14})+'<text x="16" y="'+(T+PH/2)+'" font-size="14" text-anchor="middle" transform="rotate(-90 16 '+(T+PH/2)+')" fill="#111">'+g.yl+'</text>';
 return xsvg(W,H,b,W);}
function xInv(k,a,bx){var p=[];for(var x=a;x<=bx+1e-9;x+=(bx-a)/40)p.push([x,k/x]);return p;}

/* ── 1. 압력 ── */
function xg12(){ /* 찰흙 위 같은 나무 도막: (가) 눕혀 1개 (나) 세워 1개 (다) 눕혀 2개 겹침 */
 var b='';[['(가)',0],['(나)',1],['(다)',2]].forEach(function(r,i){var ox=i*170;
  b+='<rect x="'+(ox+10)+'" y="120" width="150" height="34" fill="#e7d6b8" stroke="#111" stroke-width="1.6"/>'+xt(ox+85,142,'찰흙',{size:13});
  if(i===1)b+=xBox(ox+68,18,34,102,'',0);
  else{b+=xBox(ox+34,86,102,34,'',0);if(i===2)b+=xBox(ox+34,52,102,34,'',0);}
  b+=xt(ox+85,178,r[0],{size:16,bold:1});});
 return xsvg(510,190,b,470);}
function xg13(){return xList(['(가) 눈 위를 걸을 때 설피를 덧신는다.','(나) 압정은 바늘 끝을 뾰족하게 만든다.','(다) 무거운 짐을 나르는 트럭은 바퀴의 수가 많다.']);}

/* ── 2. 기체의 압력 ── */
function xg21(){var b='<ellipse cx="160" cy="112" rx="104" ry="96" fill="#fff" stroke="#111" stroke-width="2.2"/><path d="M152,207 l8,14 l8,-14" fill="#d4d4d4" stroke="#111" stroke-width="1.4"/>';
 b+=xDots(84,40,152,140,11,7,{arrow:20,r:6,gap:30});
 return xsvg(320,232,b,300);}
function xg22(){return xList(['(가) 자전거 타이어에 공기를 넣으면 타이어가 팽팽해진다.','(나) 공기 포장재로 유리컵을 감싸면 유리컵이 잘 깨지지 않는다.','(다) 공기를 넣은 공기 베개에 머리를 대어도 베개가 납작해지지 않는다.']);}
function xg23(){var PW=150,PH=120,G=18,b='';
 var P=[[0,0],[1,0],[2,0],[0.5,1],[1.5,1]];
 P.forEach(function(p,i){var ox=p[0]*(PW+G),oy=p[1]*(PH+44),s='';
  s+='<rect x="0" y="0" width="'+PW+'" height="'+PH+'" fill="#fff" stroke="#111" stroke-width="2"/>';
  if(i===0)s+=xDots(4,4,PW-8,PH-8,7,3,{arrow:18,dir:'down',r:6,gap:30});
  if(i===1){var bt=[[22,108],[44,108],[66,108],[88,108],[110,108],[33,96],[77,96]];bt.forEach(function(q){s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="6" fill="#9a9a9a" stroke="#111" stroke-width="1.2"/>';});}
  if(i===4)s+=xDots(4,4,PW-8,PH-8,7,11,{arrow:18,r:6,gap:30});
  if(i===2){var wl=[[8,20],[8,60],[8,100],[142,40],[142,80],[40,8],[100,112]];wl.forEach(function(q){s+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="6" fill="#9a9a9a" stroke="#111" stroke-width="1.2"/>';});}
  if(i===3)s+=xDots(4,4,PW-8,PH-8,7,5,{arrow:18,dir:'right',r:6,gap:30});
  b+='<g transform="translate('+ox+','+oy+')">'+s+xt(PW/2,PH+26,'①②③④⑤'[i],{size:19,bold:1})+'</g>';});
 return xsvg(3*PW+2*G,2*PH+80,b,3*PW+2*G);}

/* ── 3. 압력과 부피 (보일 법칙) ── */
function xg31(){return xTable(['측정 순서','1','2','3','4'],[['기체의 압력(기압)','1.0','1.25','2.0','㉠'],['기체의 부피(mL)','50','40','25','20']]);}
function xg32(){var PW=150,PH=118,G=18,b='';
 var P=[[0,0],[1,0],[2,0],[0.5,1],[1.5,1]];
 var C=['M22,14 Q34,92 138,98','M20,40 H138','M20,22 L138,104','M20,104 L138,22','M20,104 Q60,22 138,18'];
 P.forEach(function(p,i){var ox=p[0]*(PW+G),oy=p[1]*(PH+50),s='';
  s+='<line x1="16" y1="104" x2="146" y2="104" stroke="#111" stroke-width="1.6"/><line x1="16" y1="104" x2="16" y2="6" stroke="#111" stroke-width="1.6"/>';
  s+=xt(10,112,'0',{size:12,anchor:'end'})+xt(120,122,'압력',{size:13})+'<text x="6" y="50" font-size="13" text-anchor="middle" transform="rotate(-90 6 50)" fill="#111">부피</text>';
  s+='<path d="'+C[i]+'" fill="none" stroke="#111" stroke-width="2.4"/>';
  b+='<g transform="translate('+ox+','+oy+')">'+s+xt(PW/2,PH+28,'①②③④⑤'[i],{size:19,bold:1})+'</g>';});
 return xsvg(3*PW+2*G,2*PH+96,b,3*PW+2*G);}
function xg33(){return xGraph2({W:400,H:280,xmax:4,ymax:70,xt:[0,1,2,3,4],yt:[0,10,20,30,40,50,60,70],xl:'기체의 압력(기압)',yl:'기체의 부피(mL)',
 curve:xInv(60,0.9,4),pts:[[1,60,'A',12,-6],[2,30,'B',10,-10],[3,20,'C',10,-10]],guides:[[1,60],[2,30],[3,20]]});}

/* ── 4. 보일 법칙과 입자 · 생활 ── */
function xg41(){var b='<rect x="20" y="20" width="300" height="240" fill="#eef3f8" stroke="#111" stroke-width="1.6"/><path d="M20,44 q25,-8 50,0 t50,0 t50,0 t50,0 t50,0 t50,0" fill="none" stroke="#111" stroke-width="1.6"/>';
 b+=xt(300,38,'수면',{size:13,anchor:'end'});
 [[170,232,8,'A'],[170,150,13,'B'],[170,78,19,'C']].forEach(function(c){b+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="#fff" stroke="#111" stroke-width="1.8"/>'+xt(c[0]+c[2]+16,c[1]+6,c[3],{size:17,bold:1});});
 b+='<path d="M170,240 v12" stroke="#111" stroke-dasharray="3 3"/>'+xt(90,246,'잠수부',{size:13});
 return xsvg(340,276,b,320);}
function xg42(){var b='';
 b+=xt(30,76,'(가)',{size:16,bold:1})+xSyr(170,44,180,62,262)+xDots(276,48,72,54,6,4,{r:5,gap:18});
 b+=xt(30,192,'(나)',{size:16,bold:1})+xSyr(170,160,180,62,192)+xDots(206,164,142,54,6,9,{r:5,gap:30});
 return xsvg(380,236,b,380);}
function xg43(){return xList(['(가) 하늘 높이 올라간 헬륨 풍선이 점점 커진다.','(나) 압축 천연가스(CNG)는 큰 압력을 가해 가스통에 저장한다.','(다) 공기 주머니가 든 운동화를 신고 뛰었다가 착지하면 공기 주머니가 눌린다.']);}

/* ── 5. 온도와 부피 (샤를 법칙) ── */
function xg51(){return xGraph2({W:400,H:280,xmax:100,ymax:160,xt:[0,25,50,75,100],yt:[0,20,40,60,80,100,120,140,160],xl:'기체의 온도(℃)',yl:'기체의 부피(mL)',
 line:[[0,100],[100,140]],pts:[[0,100,'A',12,-10],[50,120,'B',4,-14],[100,140,'C',-14,-14]],guides:[[0,100],[50,120],[100,140]]});}
function xg52(){var b='';[['(가) 얼음물',16,0],['(나) 실온의 물',22,1],['(다) 뜨거운 물',30,2]].forEach(function(r,i){var ox=i*150,cx=ox+75;
  b+='<path d="M'+(ox+20)+',120 V210 H'+(ox+130)+' V120" fill="#eef3f8" stroke="#111" stroke-width="1.8"/>';
  b+='<path d="M'+(cx-12)+',96 V130 L'+(cx-36)+',196 H'+(cx+36)+' L'+(cx+12)+',130 V96" fill="#fff" stroke="#111" stroke-width="1.8"/>';
  b+='<ellipse cx="'+cx+'" cy="'+(96-r[1])+'" rx="'+(r[1]*0.8)+'" ry="'+r[1]+'" fill="#d4d4d4" stroke="#111" stroke-width="1.6"/>';
  b+=xt(cx,236,r[0],{size:14,bold:1});});
 return xsvg(450,248,b,440);}
function xg53(){return xTable(['물의 온도(℃)','0','10','20','30'],[['기체의 부피(mL)','40.0','41.5','43.0','㉠']]);}

/* ── 6. 샤를 법칙과 입자 · 생활 ── */
function xg61(){var b='';
 [['(가) 냉동실에 넣기 전',0,92,20],['(나) 냉동실에 넣은 뒤',220,66,10]].forEach(function(r,i){var cx=r[1]+100,cy=110,R=r[2];
  b+='<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+R+'" ry="'+(R*0.95)+'" fill="#fff" stroke="#111" stroke-width="2.2"/>';
  b+=xDots(cx-R*0.62,cy-R*0.62,R*1.24,R*1.24,7,i?21:13,{arrow:r[3],r:5.5,gap:i?20:28});
  b+=xt(cx,226,r[0],{size:14,bold:1});});
 return xsvg(440,240,b,430);}
function xg63(){return xList(['(가) 겨울철 밖에 세워 둔 자전거의 타이어가 수축한다.','(나) 뚜껑을 닫은 빈 페트병을 냉장고에 넣어 두면 찌그러진다.','(다) 햇빛이 드는 창가에 둔 과자 봉지가 시간이 지나면 부풀어 오른다.']);}

/* ── 7. 압력·온도와 부피 종합 ── */
function xg71(){return xList(['(가) 물속 깊은 곳의 공기 방울이 위로 올라올수록 커진다.','(나) 열기구 속 공기를 가열하면 열기구가 부풀어 하늘로 떠오른다.','(다) 공기를 넣은 축구공을 추운 겨울날 밖에 오래 두면 공이 물렁해진다.']);}
function xg72(){return xList(['(가) 피스톤을 천천히 눌러 기체의 부피를 줄인다.','(나) 주사기를 뜨거운 물에 넣었더니 피스톤이 밀려 나와 기체의 부피가 커진다.']);}
function xg73(){var b='';
 [['(가)',0,120],['(나)',190,40]].forEach(function(r,i){var ox=r[1]+30;
  b+=xCyl(ox,40,120,180,r[2]);b+=xDots(ox+4,r[2]+14,112,218-r[2]-16,6,i?17:3,{arrow:18,r:6,gap:i?34:26});
  b+=xt(ox+60,246,r[0],{size:16,bold:1});});
 return xsvg(380,258,b,360);}

/* ── 논술 그림 ── */
function xgn1(){return xGraph2({W:420,H:290,xmax:6,ymax:140,xt:[0,1,2,3,4,5,6],yt:[0,20,40,60,80,100,120,140],xl:'기체에 작용하는 압력(기압)',yl:'기체의 부피(mL)',
 curve:xInv(120,0.86,4.4),pts:[[1,120,'',0,0],[2,60,'',0,0],[3,40,'',0,0],[4,30,'',0,0]],guides:[[1,120],[2,60],[3,40],[4,30]]});}
function xgn2(){var b='<path d="M20,120 V230 H300 V120" fill="#eef3f8" stroke="#111" stroke-width="1.8"/>'+xt(278,222,'뜨거운 물',{size:13,anchor:'end'});
 b+='<path d="M148,60 V110 L104,206 H216 L172,110 V60" fill="#fff" stroke="#111" stroke-width="1.8"/>';
 b+='<path d="M148,60 Q160,30 172,60" fill="none" stroke="#111" stroke-width="1.8"/>'+xt(196,44,'비누막',{size:13,anchor:'start'});
 b+='<path d="M200,170 L236,150" stroke="#111"/>'+xt(240,150,'삼각 플라스크',{size:13,anchor:'start'});
 return xsvg(320,262,b,300);}

/* ── 문항 ── kind: bogi(보기 조합) · one(옳은 것은?) · pair(짝 짓기·분류 표) · pos(그림 번호 고르기)
   keys: 꼼꼼히 읽어야 할 조건 [어구, 왜 중요한지] — 어구는 발문·자료 설명 글에 그대로 들어 있어야 함
   원칙: <보기> ㄱ→ㄷ, 선택지 ①→⑤는 짧은 것부터 / 자료 (가)→(다)는 길어지게 / 그림의 기호는 문항에서 모두 언급
   실제 정기시험과 형식은 같게, 자료·수치·묻는 내용은 다르게 만든 연습 문항입니다. */
/* ── 힘 단원 그림 ── */
var F=(function(){
function xsvg(w,h,body,mw){return '<svg viewBox="0 0 '+w+' '+h+'" width="'+(mw||w)+'" style="max-width:100%;height:auto;display:block;margin:0 auto" font-family="'+XFONT+'">'+body+'</svg>';}
function xt(x,y,s,o){o=o||{};return '<text x="'+(+x).toFixed(1)+'" y="'+(+y).toFixed(1)+'" font-size="'+(o.size||15)+'" text-anchor="'+(o.anchor||'middle')+'" font-weight="'+(o.bold?700:400)+'" fill="'+(o.fill||'#111')+'">'+s+'</text>';}
function xArrow(x1,y1,x2,y2,o){o=o||{};var w=o.w||3,hl=o.head||12,hw=o.hw||7,a=Math.atan2(y2-y1,x2-x1),bx=x2-hl*Math.cos(a),by=y2-hl*Math.sin(a),
 px=-Math.sin(a)*hw,py=Math.cos(a)*hw,c=o.color||'#111';
 return '<line x1="'+x1.toFixed(1)+'" y1="'+y1.toFixed(1)+'" x2="'+bx.toFixed(1)+'" y2="'+by.toFixed(1)+'" stroke="'+c+'" stroke-width="'+w+'"/>'+
  '<path d="M'+x2.toFixed(1)+','+y2.toFixed(1)+' L'+(bx+px).toFixed(1)+','+(by+py).toFixed(1)+' L'+(bx-px).toFixed(1)+','+(by-py).toFixed(1)+'z" fill="'+c+'"/>';}
function xGrid(x0,y0,cols,rows,c){var b='';for(var i=0;i<=cols;i++)b+='<line x1="'+(x0+i*c)+'" y1="'+y0+'" x2="'+(x0+i*c)+'" y2="'+(y0+rows*c)+'" stroke="#b5b5b5" stroke-width="1"/>';
 for(var j=0;j<=rows;j++)b+='<line x1="'+x0+'" y1="'+(y0+j*c)+'" x2="'+(x0+cols*c)+'" y2="'+(y0+j*c)+'" stroke="#b5b5b5" stroke-width="1"/>';return b;}
function xBox(x,y,w,h,lab,size){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="#d4d4d4" stroke="#111" stroke-width="1.6"/>'+(lab?xt(x+w/2,y+h/2+(size||15)*0.36,lab,{size:size||15}):'');}
function xGround(x1,x2,y){var b='<line x1="'+x1+'" y1="'+y+'" x2="'+x2+'" y2="'+y+'" stroke="#111" stroke-width="2"/>';return b;}
function xSpring(x1,y,x2,n,amp,vert){ /* 지그재그 용수철: 가로(x1→x2, 높이 y) 또는 세로(vert: x=y, y1=x1→y2=x2) */
 var pts=[],L=x2-x1,i;pts.push([x1,0]);pts.push([x1+L*0.06,0]);
 for(i=0;i<n;i++){var t=0.06+0.88*(i+0.5)/n;pts.push([x1+L*t,(i%2?1:-1)*amp]);}
 pts.push([x1+L*0.94,0]);pts.push([x2,0]);
 return '<polyline fill="none" stroke="#111" stroke-width="1.6" points="'+pts.map(function(p){return vert?(y+p[1]).toFixed(1)+','+p[0].toFixed(1):p[0].toFixed(1)+','+(y+p[1]).toFixed(1);}).join(' ')+'"/>';}
function xGraph(g){ /* 교과서식 그래프: 원점 0, 눈금, 점선 보조선, 직선 */
 var W=g.W||380,H=g.H||270,L=58,T=18,PW=W-L-30,PH=H-T-52,X=function(v){return L+PW*v/g.xmax;},Y=function(v){return T+PH-PH*v/g.ymax;};
 var b='';
 (g.xt||[]).forEach(function(v){b+='<line x1="'+X(v)+'" y1="'+T+'" x2="'+X(v)+'" y2="'+(T+PH)+'" stroke="#e1e1e1"/>';});
 (g.yt||[]).forEach(function(v){b+='<line x1="'+L+'" y1="'+Y(v)+'" x2="'+(L+PW)+'" y2="'+Y(v)+'" stroke="#e1e1e1"/>';});
 (g.guides||[]).forEach(function(p){b+='<path d="M'+L+','+Y(p[1]).toFixed(1)+' H'+X(p[0]).toFixed(1)+' V'+(T+PH)+'" fill="none" stroke="#777" stroke-dasharray="4 4"/>';});
 b+='<line x1="'+L+'" y1="'+(T+PH)+'" x2="'+(L+PW+12)+'" y2="'+(T+PH)+'" stroke="#111" stroke-width="1.6"/><line x1="'+L+'" y1="'+(T+PH)+'" x2="'+L+'" y2="'+(T-6)+'" stroke="#111" stroke-width="1.6"/>';
 (g.xt||[]).forEach(function(v){b+='<line x1="'+X(v)+'" y1="'+(T+PH)+'" x2="'+X(v)+'" y2="'+(T+PH+5)+'" stroke="#111"/>'+(v?xt(X(v),T+PH+20,v,{size:14}):'');});
 (g.yt||[]).forEach(function(v){if(v===0)return;b+='<line x1="'+(L-5)+'" y1="'+Y(v)+'" x2="'+L+'" y2="'+Y(v)+'" stroke="#111"/>'+xt(L-8,Y(v)+5,v,{size:14,anchor:'end'});});
 b+=xt(L-8,T+PH+20,'0',{size:14,anchor:'end'});
 (g.lines||[]).forEach(function(l){b+='<line x1="'+X(l.p[0][0])+'" y1="'+Y(l.p[0][1])+'" x2="'+X(l.p[1][0]).toFixed(1)+'" y2="'+Y(l.p[1][1]).toFixed(1)+'" stroke="#111" stroke-width="2.4"/>'+xt(X(l.lab[1]),Y(l.lab[2]),l.lab[0],{size:16,bold:1});});
 b+=xt(L+PW/2,H-8,g.xl,{size:14})+'<text x="16" y="'+(T+PH/2)+'" font-size="14" text-anchor="middle" transform="rotate(-90 16 '+(T+PH/2)+')" fill="#111">'+g.yl+'</text>';
 return xsvg(W,H,b,W);}
function xTable(head,rows){return '<table class="xtbl"><tr>'+head.map(function(h){return '<th>'+h+'</th>';}).join('')+'</tr>'+rows.map(function(r){return '<tr>'+r.map(function(c,i){return i===0?'<th>'+c+'</th>':'<td>'+c+'</td>';}).join('')+'</tr>';}).join('')+'</table>';}
function xList(items){return '<div class="xlist">'+items.map(function(s){return '<div>'+s+'</div>';}).join('')+'</div>';}

/* ── 1. 힘의 표현과 평형 ── */
function xf11(){ /* 모눈 한 칸 2 N, 점 P에서 A(오른쪽 3칸) · B(위쪽 2칸) */
 var c=40,b=xGrid(0,0,8,6,c);
 b+=xBox(40,120,80,80,'물체',16);
 b+=xArrow(120,120,240,120,{w:3.2})+xArrow(120,120,120,40,{w:3.2});
 b+='<circle cx="120" cy="120" r="5" fill="#111"/>'+xt(108,112,'P',{size:17,bold:1,anchor:'end'});
 b+=xt(250,116,'A',{size:18,bold:1,anchor:'start'})+xt(132,44,'B',{size:18,bold:1,anchor:'start'});
 return xsvg(320,240,b,320);}
function xf12(){ /* 모눈 한 칸 5 N, 정지한 상자에 F1(왼쪽 3칸) · F2(오른쪽 3칸) */
 var c=30,b=xGrid(0,0,12,4,c);
 b+=xBox(150,30,60,60,'상자',15)+'<line x1="0" y1="90" x2="360" y2="90" stroke="#111" stroke-width="2.4"/>';
 b+=xArrow(150,60,60,60,{w:3.2})+xArrow(210,60,300,60,{w:3.2});
 b+=xt(70,50,'F₁',{size:17,bold:1})+xt(290,50,'F₂',{size:17,bold:1});
 return xsvg(360,120,b,360);}
function xf13(){ /* 모눈 위 물체에 두 힘 ①~⑤ (모눈 한 칸 1 N) */
 var c=18,PW=162,PH=126,G=16,b='';
 var P=[[0,0],[1,0],[2,0],[0.5,1],[1.5,1]];
 var D=[
  [[108,63,108+3*c,63],[54,63,54-2*c,63]],             /* ① 오른쪽 3, 왼쪽 2 */
  [[108,54,108+3*c,54],[108,72,108+2*c,72]],           /* ② 오른쪽 3, 오른쪽 2 */
  [[108,45,108+3*c,45],[54,81,54-3*c,81]],             /* ③ 오른쪽 3, 왼쪽 3 (다른 직선) */
  [[81,36,81,36-2*c],[81,90,81,90+2*c]],               /* ④ 위 2, 아래 2 (같은 직선) */
  [[108,63,108+2*c,63],[81,36,81,36-2*c]]];            /* ⑤ 오른쪽 2, 위 2 */
 D.forEach(function(ar,i){var ox=P[i][0]*(PW+G),oy=P[i][1]*(PH+40);
  b+='<g transform="translate('+ox+','+oy+')">'+xGrid(0,0,9,7,c)+'<rect x="54" y="36" width="54" height="54" fill="#d4d4d4" stroke="#111" stroke-width="1.6"/>';
  ar.forEach(function(a){b+=xArrow(a[0],a[1],a[2],a[3],{w:2.6,head:10,hw:6});});
  b+=xt(PW/2,PH+26,'①②③④⑤'[i],{size:19,bold:1})+'</g>';});
 return xsvg(3*PW+2*G,2*PH+80,b,3*PW+2*G);}

/* ── 2. 중력 ── */
function xf21(){return xTable(['측정 도구','지구','달'],[['윗접시저울(kg)','3','㉠'],['용수철저울(N)','29.4','㉡']]);}
function xf22(){ /* 지구 위 A(위) B(오른쪽) C(아래) D(왼쪽) */
 var cx=160,cy=140,R=82,b='<circle cx="'+cx+'" cy="'+cy+'" r="'+R+'" fill="#dfe6ee" stroke="#111" stroke-width="1.6"/>'+xt(cx,cy+6,'지구',{size:17,bold:1});
 b+='<circle cx="'+cx+'" cy="'+cy+'" r="3" fill="#111"/>';
 [['A',0,-1],['B',1,0],['C',0,1],['D',-1,0]].forEach(function(p){var x=cx+p[1]*(R+11),y=cy+p[2]*(R+11);
  b+='<circle cx="'+x+'" cy="'+y+'" r="10" fill="#fff" stroke="#111" stroke-width="1.6"/>'+xt(x+p[1]*26+(p[2]?20:0),y+p[2]*24+6,p[0],{size:18,bold:1});});
 return xsvg(320,280,b,300);}
function xf23(){return xGraph({W:380,H:280,xmax:6,ymax:60,xt:[0,1,2,3,4,5,6],yt:[0,9.8,58.8],xl:'질량(kg)',yl:'무게(N)',
 guides:[[6,58.8],[6,9.8]],lines:[{p:[[0,0],[6,58.8]],lab:['(가)',4.1,47]},{p:[[0,0],[6,9.8]],lab:['(나)',4.6,15]}]});}

/* ── 3. 탄성력 ── */
function xf31(){ /* (가) 밀어 압축 (나) 당겨 늘임, 점선 = 원래 길이 */
 var b='';
 [[0,'(가)',150,'왼쪽'],[110,'(나)',290,'오른쪽']].forEach(function(r,i){var y0=r[0]+20,y=y0+40,e=r[2];
  b+='<rect x="40" y="'+y0+'" width="12" height="80" fill="#bbb" stroke="#111" stroke-width="1.4"/>';
  b+='<line x1="52" y1="'+(y+28)+'" x2="390" y2="'+(y+28)+'" stroke="#111" stroke-width="1.6"/>';
  b+=xSpring(52,y,e,10,11)+'<rect x="'+e+'" y="'+(y-16)+'" width="14" height="32" fill="#d4d4d4" stroke="#111" stroke-width="1.4"/>';
  b+='<line x1="220" y1="'+(y0-2)+'" x2="220" y2="'+(y+24)+'" stroke="#555" stroke-dasharray="4 4"/>';
  b+=i===0?xArrow(e+80,y,e+22,y,{w:2.6})+xt(e+51,y-22,'손이 미는 힘',{size:15}):xArrow(e+20,y,e+80,y,{w:2.6})+xt(e+50,y-22,'손이 당기는 힘',{size:15});
  b+=xt(18,y+6,r[1],{size:17});});
 b+=xt(220,14,'원래 길이',{size:14,fill:'#444'});
 return xsvg(400,230,b,400);}
function xf32(){ /* 스탠드에 매단 용수철과 추 + 표 */
 var b='<rect x="20" y="230" width="150" height="8" fill="#111"/><rect x="30" y="20" width="7" height="212" fill="#111"/><rect x="30" y="20" width="100" height="7" fill="#111"/>';
 b+=xSpring(27,110,150,10,10,true)+'<rect x="96" y="150" width="28" height="28" fill="#777" stroke="#111" stroke-width="1.4"/>'+xt(150,170,'추',{size:15,anchor:'start'});
 b+='<rect x="150" y="27" width="16" height="160" fill="#fff" stroke="#111"/>';
 for(var i=0;i<=16;i++)b+='<line x1="150" y1="'+(27+i*10)+'" x2="'+(i%5?156:160)+'" y2="'+(27+i*10)+'" stroke="#111"/>';
 b+=xt(166,215,'자',{size:14,anchor:'middle'})+xt(72,100,'용수철',{size:15});
 return '<div style="display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap">'+xsvg(200,245,b,170)+
  xTable(['추의 무게(N)','0','1','2','3'],[['용수철 전체의 길이(cm)','10','12','14','16']])+'</div>';}
function xf33(){return xGraph({W:380,H:270,xmax:8,ymax:4,xt:[0,2,4,6,8],yt:[0,1,2,3,4],xl:'용수철이 늘어난 길이(cm)',yl:'탄성력(N)',
 lines:[{p:[[0,0],[8,4]],lab:['A',6.9,3.95]},{p:[[0,0],[8,2]],lab:['B',7.2,2.45]}]});}

/* ── 4. 마찰력 ── */
function xf41(){var b=xGround(10,350,120)+xBox(150,60,90,60,'상자',16)+xArrow(40,90,146,90,{w:3})+xt(90,80,'30 N',{size:16,bold:1});
 for(var i=0;i<17;i++)b+='<line x1="'+(14+i*20)+'" y1="122" x2="'+(4+i*20)+'" y2="134" stroke="#111"/>';
 return xsvg(360,140,b,340);}
function xf42(){
 var proc='<div class="xproc"><div class="h">[과정]</div><div>(가) 유리판 위에 나무 도막 1개를 놓고 당긴다.</div><div>(나) 나무판 위에 나무 도막 1개를 놓고 당긴다.</div><div>(다) 나무판 위에 나무 도막 2개를 겹쳐 놓고 당긴다.</div></div>';
 var b='';[['(가)','유리판',1,'#fff'],['(나)','나무판',1,'#e7d6b8'],['(다)','나무판',2,'#e7d6b8']].forEach(function(p,i){var ox=i*140;
  b+='<rect x="'+(ox+4)+'" y="74" width="128" height="10" fill="'+p[3]+'" stroke="#111" stroke-width="1.3"/>'+xt(ox+68,104,p[1],{size:15})+xt(ox+68,128,p[0],{size:16});
  for(var k=0;k<p[2];k++)b+='<rect x="'+(ox+10)+'" y="'+(50-k*26)+'" width="46" height="24" fill="#d4d4d4" stroke="#111" stroke-width="1.3"/>';
  b+='<line x1="'+(ox+56)+'" y1="62" x2="'+(ox+66)+'" y2="62" stroke="#111" stroke-width="1.4"/><rect x="'+(ox+66)+'" y="55" width="40" height="14" fill="#fff" stroke="#111" stroke-width="1.3"/>';
  for(var j=0;j<5;j++)b+='<line x1="'+(ox+71+j*7)+'" y1="55" x2="'+(ox+71+j*7)+'" y2="61" stroke="#111"/>';
  b+=xArrow(ox+106,62,ox+130,62,{w:2,head:8,hw:4.5});});
 b+=xt(33,16,'나무 도막',{size:14})+xt(100,40,'용수철저울',{size:14});
 return proc+xsvg(420,136,b,420)+'<div style="text-align:left;font-weight:700;margin-top:6px">[결과]</div>'+xTable(['과정','(가)','(나)','(다)'],[['용수철저울의 눈금(N)','0.6','1.2','2.4']]);}

function xf43(){return xList(['(가) 서랍 레일에 바퀴를 단다.','(나) 자전거 체인에 기름을 칠한다.','(다) 눈이 쌓인 길에 모래를 뿌린다.','(라) 계단 끝에 미끄럼 방지 패드를 붙인다.']);}

/* ── 5. 부력 ── */
function xf51(){ /* 물에 떠서 정지한 튜브 (단면) */
 var b='<path d="M30,40 V190 H330 V40" fill="none" stroke="#111" stroke-width="1.8"/><rect x="31" y="100" width="298" height="89" fill="#e3edf6"/><line x1="31" y1="100" x2="329" y2="100" stroke="#2b6ea3" stroke-width="1.4"/>';
 b+='<rect x="90" y="80" width="180" height="40" rx="20" fill="#d4d4d4" stroke="#111" stroke-width="1.6"/><rect x="31" y="100" width="298" height="20" fill="#e3edf6" fill-opacity=".55"/><line x1="31" y1="100" x2="329" y2="100" stroke="#2b6ea3" stroke-width="1.4"/>';
 b+=xt(180,62,'튜브',{size:16})+xt(300,170,'물',{size:16});
 return xsvg(360,200,b,320);}
function xf52(){ /* 용수철저울 + 추 (가) 공기 중 (나) 절반 (다) 전부 */
 var b='';[['(가)','8.0 N'],['(나)','6.5 N'],['(다)','5.0 N']].forEach(function(p,i){var ox=i*130,wy=[146,177,214][i],wl=200;
  b+='<rect x="'+(ox+8)+'" y="292" width="112" height="7" fill="#111"/><rect x="'+(ox+8)+'" y="20" width="6" height="274" fill="#111"/><rect x="'+(ox+8)+'" y="20" width="60" height="6" fill="#111"/>';
  b+='<line x1="'+(ox+64)+'" y1="26" x2="'+(ox+64)+'" y2="40" stroke="#111" stroke-width="1.4"/><rect x="'+(ox+44)+'" y="40" width="40" height="60" rx="4" fill="#fff" stroke="#111" stroke-width="1.5"/>';
  b+='<rect x="'+(ox+30)+'" y="108" width="68" height="26" fill="#fff" stroke="#111" stroke-width="1.4"/>'+xt(ox+64,127,p[1],{size:17,bold:1});
  b+='<line x1="'+(ox+64)+'" y1="100" x2="'+(ox+64)+'" y2="108" stroke="#111"/><line x1="'+(ox+64)+'" y1="134" x2="'+(ox+64)+'" y2="'+wy+'" stroke="#111" stroke-width="1.2"/>';
  b+='<rect x="'+(ox+40)+'" y="'+wl+'" width="48" height="112" fill="#e3edf6"/>';
  b+='<rect x="'+(ox+52)+'" y="'+wy+'" width="24" height="46" fill="#777" stroke="#111" stroke-width="1.3"/>';
  b+='<path d="M'+(ox+38)+',150 V292 H'+(ox+90)+' V150" fill="none" stroke="#111" stroke-width="1.6"/><line x1="'+(ox+38)+'" y1="'+wl+'" x2="'+(ox+90)+'" y2="'+wl+'" stroke="#2b6ea3" stroke-width="1.2"/>';
  b+=xt(ox+64,324,p[0],{size:18});});
 b+=xt(64,13,'용수철저울',{size:14})+xt(92,172,'추',{size:15,anchor:'start'})+xt(92,272,'물',{size:15,anchor:'start'});
 return xsvg(392,334,b,380);}

function xf53(){return xTable(['물체','공기 중(N)','물속(N)'],[['A','5.0','3.0'],['B','5.0','4.0']]);}

/* ── 6. 알짜힘 ── */
function xf61(){var k=2.2,b=xGround(10,410,132)+'<rect x="170" y="70" width="80" height="48" fill="#d4d4d4" stroke="#111" stroke-width="1.6"/>'+xt(210,100,'수레',{size:16});
 b+='<circle cx="188" cy="124" r="7" fill="#fff" stroke="#111" stroke-width="1.5"/><circle cx="232" cy="124" r="7" fill="#fff" stroke="#111" stroke-width="1.5"/>';
 b+=xArrow(170,82,170-30*k,82,{w:2.6})+xArrow(170,106,170-20*k,106,{w:2.6})+xArrow(250,94,250+40*k,94,{w:2.6});
 b+=xt(170-30*k-6,88,'A 30 N',{size:16,anchor:'end'})+xt(170-20*k-6,112,'B 20 N',{size:16,anchor:'end'})+xt(250+40*k+6,100,'C 40 N',{size:16,anchor:'start'});
 return xsvg(420,142,b,400);}

function xf62(){var s=12,b='';
 [['(가)',[[6,1,0]],[[2,-1,0]]],['(나)',[[3,1,-12],[3,1,12]],[]],['(다)',[[1,1,0]],[[8,-1,0]]]].forEach(function(r,i){var y=34+i*82,mx=212;
  b+=xt(20,y+6,r[0],{size:17})+'<line x1="50" y1="'+(y+28)+'" x2="400" y2="'+(y+28)+'" stroke="#111" stroke-width="1.6"/>'+xBox(mx-30,y-24,60,52,'',0);
  r[1].forEach(function(f){b+=xArrow(mx+30,y+f[2],mx+30+f[0]*s,y+f[2],{w:2.6,head:11})+xt(mx+36+f[0]*s,y+f[2]+6,f[0]+' N',{size:16,anchor:'start'});});
  r[2].forEach(function(f){b+=xArrow(mx-30,y+f[2],mx-30-f[0]*s,y+f[2],{w:2.6,head:11})+xt(mx-36-f[0]*s,y+f[2]+6,f[0]+' N',{size:16,anchor:'end'});});});
 return xsvg(410,258,b,400);}

/* ── 7. 운동 상태 변화 ── */
function xf72(){return xList(['(가) 낙하 놀이 기구가 곧게 떨어진다.','(나) 대관람차가 일정한 속력으로 돌고 있다.','(다) 그네가 앞뒤로 왔다 갔다 하며 흔들린다.']);}
function xf73(){return xList(['(가) 정지해 있던 공을 발로 찼다.','(나) 굴러오던 공을 골키퍼가 손으로 잡아 멈추었다.','(다) 날아오던 공을 머리로 받아 공이 날아가는 방향을 바꾸었다.']);}

/* ── 논술 그림 ── */
function xfn1(){return xGraph({W:380,H:270,xmax:12,ymax:6,xt:[0,2,4,6,8,10,12],yt:[0,1,2,3,4,5,6],xl:'용수철이 늘어난 길이(cm)',yl:'탄성력(N)',lines:[{p:[[0,0],[12,6]],lab:['',0,0]}]});}
function xfn2(){var c=30,b=xGrid(0,0,8,8,c);
 b+='<path d="M90,60 L150,60 L140,120 L100,120z" fill="#d4d4d4" stroke="#111" stroke-width="1.6"/>'+xt(120,95,'화분',{size:14});
 b+='<rect x="30" y="120" width="180" height="14" fill="#e7d6b8" stroke="#111" stroke-width="1.4"/>'+xt(222,132,'책상',{size:14,anchor:'start'});
 b+='<circle cx="120" cy="90" r="4" fill="#111"/>'+xArrow(120,90,120,180,{w:3.2})+xt(132,176,'중력',{size:15,bold:1,anchor:'start'});
 return xsvg(240,240,b,240);}
function xfn3(){var b='<line x1="20" y1="60" x2="460" y2="60" stroke="#7a5a2a" stroke-width="5"/><line x1="240" y1="40" x2="240" y2="80" stroke="#111" stroke-width="2" stroke-dasharray="4 3"/>';
 b+=xt(240,96,'가운데 표시',{size:12.5,fill:'#444'})+xt(100,36,'청팀 (왼쪽으로 당김)',{size:14,bold:1})+xt(380,36,'백팀 (오른쪽으로 당김)',{size:14,bold:1});
 b+=xArrow(140,78,40,78,{w:2.4})+xArrow(340,78,440,78,{w:2.4});
 return xsvg(480,104,b,470)+xTable(['팀','학생 1','학생 2','학생 3'],[['청팀','150 N','130 N','120 N'],['백팀','140 N','160 N','120 N']]);}

/* ── 문항 ── kind: bogi(보기 조합) · one(옳은 것은?) · pair(짝 짓기·분류 표) · pos(그림 번호 고르기)
   keys: 꼼꼼히 읽어야 할 조건 [어구, 왜 중요한지] — 어구는 발문·자료 설명 글에 그대로 들어 있어야 함
   원칙: <보기> ㄱ→ㄷ, 선택지 ①→⑤는 짧은 것부터 / 자료 (가)→(다)는 길어지게 / 그림의 기호는 문항에서 모두 언급 */
return {xf11:xf11,xf12:xf12,xf21:xf21,xf42:xf42,xf52:xf52,xf62:xf62};})();
/* ── 지구와 달 그림 ── */
var M=(function(){
const D2R=Math.PI/180, R2D=180/Math.PI;
function xsvg(w,h,body,mw){return `<svg viewBox="0 0 ${w} ${h}" width="${mw||w}" style="max-width:100%;height:auto;display:block;margin:0 auto" font-family="var(--body),sans-serif">${body}</svg>`;}
function xt(x,y,s,o){o=o||{};return `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" font-size="${o.size||15}" text-anchor="${o.anchor||'middle'}" font-weight="${o.bold?700:400}" fill="${o.fill||'#111'}">${s}</text>`;}
const XAH=id=>`<marker id="${id}" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9z" fill="#111"/></marker>`;
const xCirc=(x,y,s,size)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${size*0.72}" fill="#fff" stroke="#111" stroke-width="1.3"/>`+xt(x,y+size*0.36,s,{size});

function xfSouth(){ /* 남쪽 하늘: 20시에 남중한 별 S, 동쪽 A·서쪽 B */
 const cx=210,cy=196,R=150,P=a=>[cx+R*Math.cos(a*D2R),cy-R*Math.sin(a*D2R)];
 const [ax,ay]=P(135),[sx,sy]=P(90),[bx,by]=P(45),m1=[cx+(R+20)*Math.cos(112.5*D2R),cy-(R+20)*Math.sin(112.5*D2R)],m2=[cx+(R+20)*Math.cos(67.5*D2R),cy-(R+20)*Math.sin(67.5*D2R)];
 let b=`<rect x="14" y="${cy}" width="392" height="22" fill="#d9d9d9"/><line x1="14" y1="${cy}" x2="406" y2="${cy}" stroke="#111" stroke-width="2"/>`;
 b+=`<path d="M${cx-R},${cy} A${R},${R} 0 0 1 ${cx+R},${cy}" fill="none" stroke="#555" stroke-width="1.5" stroke-dasharray="6 5"/>`;
 b+=[[ax,ay],[sx,sy],[bx,by]].map(([x,y])=>`<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#999" stroke-dasharray="3 3"/>`).join("");
 b+=xt(m1[0],m1[1]+5,"45°",{size:14})+xt(m2[0],m2[1]+5,"45°",{size:14});
 [[ax,ay,"A",-16],[bx,by,"B",16]].forEach(([x,y,l,d])=>{b+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5.5" fill="#fff" stroke="#111" stroke-width="1.8"/>`+xt(x+d,y-8,l,{size:17,bold:1});});
 b+=`<path d="M${sx},${sy-10} l3,7 7,1 -5,5 1.5,7 -6.5,-3.5 -6.5,3.5 1.5,-7 -5,-5 7,-1z" fill="#111"/>`+xt(sx,sy-18,"S (20시)",{size:15,bold:1});
 b+=xt(34,cy+17,"동",{size:15,bold:1})+xt(cx,cy+17,"남",{size:15,bold:1})+xt(386,cy+17,"서",{size:15,bold:1});
 return xsvg(420,222,b);}
function xfWest(name,labs){ /* 해가 진 직후 서쪽 하늘, 15일 간격 */ name=name||"전갈자리";labs=labs||["(가) 11월 1일","(나) 11월 16일","(다) 12월 1일"];
 const pw=170,ph=150,g=14,cons=[[0,0],[14,-12],[30,-16],[44,-6],[52,10],[46,26],[34,34]];
 let b="";[[labs[0],-62,-88],[labs[1],-44,-58],[labs[2],-36,-44]].forEach(([lab,dx,dy],i)=>{
  const x0=g+i*(pw+g),y0=8,hy=y0+ph-22,sx=x0+pw/2+30;
  b+=`<rect x="${x0}" y="${y0}" width="${pw}" height="${ph}" fill="#f4f4f4" stroke="#111" stroke-width="1.5"/>`;
  b+=`<circle cx="${sx}" cy="${hy+4}" r="13" fill="#fff" stroke="#111" stroke-width="1.5"/><rect x="${x0+1}" y="${hy}" width="${pw-2}" height="21" fill="#bbb"/><line x1="${x0}" y1="${hy}" x2="${x0+pw}" y2="${hy}" stroke="#111" stroke-width="2"/>`;
  b+=xt(sx,hy+17,"태양",{size:15})+xt(x0+16,hy+17,"서",{size:16,bold:1});
  const ox=sx+dx-26,oy=hy+dy,P=cons.map(([x,y])=>[ox+x*.8,oy+y*.8]);
  b+=`<polyline fill="none" stroke="#555" stroke-width="1.2" points="${P.map(p=>p.map(v=>v.toFixed(1)).join(",")).join(" ")}"/>`+P.map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8" fill="#111"/>`).join("");
  b+=xt(ox+18,oy-18,name,{size:16})+xt(x0+pw/2,y0+ph+26,lab,{size:18});});
 return xsvg(3*pw+4*g,ph+44,b);}
function xfRing(){ /* 교과서식 황도 12궁 고리 — ○월 = 그 달에 태양이 있는 쪽의 별자리 */
 const W=720,H=340,cx=360,cy=172,RX=270,RY=112,BW=26,OX=118,OY=46;
 const N=[["물병자리",3],["물고기자리",4],["양자리",5],["황소자리",6],["쌍둥이자리",7],["게자리",8],["사자자리",9],["처녀자리",10],["천칭자리",11],["전갈자리",12],["궁수자리",1],["염소자리",2]];
 const E=(a,rx,ry)=>[cx+rx*Math.cos(a*D2R),cy-ry*Math.sin(a*D2R)];
 let b=`<defs>${XAH("xahR")}</defs><ellipse cx="${cx}" cy="${cy}" rx="${RX+BW}" ry="${RY+BW}" fill="#dfe6ee" stroke="#111" stroke-width="1.4"/><ellipse cx="${cx}" cy="${cy}" rx="${RX-BW}" ry="${RY-BW}" fill="#fdfbf4" stroke="#111" stroke-width="1.4"/>`;
 N.forEach(([n,m],i)=>{const a=-90+30*i,[x,y]=E(a,RX,RY);b+=xt(x,y+5,n,{size:14.5,bold:1});const [mx,my]=E(a,RX+BW+18,RY+BW+14);b+=xt(mx,my+5,m+"월",{size:13.5,fill:"#444"});});
 b+=`<ellipse cx="${cx}" cy="${cy}" rx="${OX}" ry="${OY}" fill="none" stroke="#333" stroke-width="1.4" stroke-dasharray="5 4"/>`;
 {const a1=200*D2R,a2=245*D2R;b+=`<path d="M${(cx+(OX+14)*Math.cos(a1)).toFixed(1)},${(cy-(OY+10)*Math.sin(a1)).toFixed(1)} A${OX+14},${OY+10} 0 0 0 ${(cx+(OX+14)*Math.cos(a2)).toFixed(1)},${(cy-(OY+10)*Math.sin(a2)).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.8" marker-end="url(#xahR)"/>`;}
 b+=`<circle cx="${cx}" cy="${cy}" r="17" fill="#fff" stroke="#111" stroke-width="1.6"/>`+xt(cx,cy+5,"태양",{size:13,bold:1});
 [["A",90,22,6],["B",180,-16,5],["C",270,0,24],["D",0,16,5]].forEach(([l,a,dx,dy])=>{const [x,y]=E(a,OX,OY);
  b+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="#9a9a9a" stroke="#111" stroke-width="1.3"/>`+xt(x+dx,y+dy,l,{size:16,bold:1});});
 b+=xt(cx,cy-OY-26,"지구의 공전 궤도",{size:12,fill:"#444"});
 return xsvg(W,H,b);}
function xfPhase8(){ /* 교과서식 달의 위치 ㉮~㉵ — 북극 위에서 내려다봄, 햇빛은 오른쪽에서 */
 const W=470,H=330,cx=200,cy=165,R=118,L=["㉵","㉮","㉯","㉰","㉱","㉲","㉳","㉴"];
 let b=`<defs>${XAH("xahP")}</defs><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#555" stroke-width="1.4"/>`;
 for(let i=0;i<8;i++){const a=i*45*D2R,x=cx+R*Math.cos(a),y=cy-R*Math.sin(a),lx=cx+(R+30)*Math.cos(a),ly=cy-(R+30)*Math.sin(a);
  b+=`<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#999" stroke-dasharray="3 4"/>`;
  b+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="#333" stroke="#111"/><path d="M${x.toFixed(1)},${(y-11).toFixed(1)} A11,11 0 0 1 ${x.toFixed(1)},${(y+11).toFixed(1)}z" fill="#fff" stroke="#111"/>`;
  b+=xt(lx,ly+7,L[i],{size:20,bold:1});}
 b+=`<circle cx="${cx}" cy="${cy}" r="24" fill="#5b6f8a" stroke="#111" stroke-width="1.4"/><path d="M${cx},${cy-24} A24,24 0 0 1 ${cx},${cy+24}z" fill="#cfe0f0" stroke="#111" stroke-width="1.4"/>`+xt(cx,cy+42,"지구",{size:14,bold:1});
 for(let k=0;k<6;k++){const y=50+k*46;b+=`<line x1="${W-10}" y1="${y}" x2="${W-60}" y2="${y}" stroke="#111" stroke-width="1.8" marker-end="url(#xahP)"/>`;}
 b+=xt(W-35,H-6,"햇빛",{size:15,bold:1});
 return xsvg(W,H,b);}
function xfSolarABC(){ /* 일식 — 달의 진한 그림자(B)·옅은 그림자(A)·그림자 밖 낮인 곳(C) */
 const W=540,H=230,yc=112,sx=66,sr=52,mx=352,mr=12,ex=462,er=48;
 const k1=(mr-sr)/(mx-sx),k2=(mr+sr)/(mx-sx),fu=x=>sr+k1*(x-sx),fp=x=>-sr+k2*(x-sx);
 const hit=f=>{let x=ex-er;for(let i=0;i<30;i++){const h=f(x);x=ex-Math.sqrt(Math.max(er*er-h*h,0));}return [x,f(x)];};
 const [xu,hu]=hit(fu),[xp,hp]=hit(fp);
 let b=`<defs><clipPath id="xsaE"><circle cx="${ex}" cy="${yc}" r="${er}"/></clipPath></defs>`;
 b+=`<polygon points="${mx},${yc-mr} ${xp.toFixed(1)},${(yc-hp).toFixed(1)} ${ex-er},${yc} ${xp.toFixed(1)},${(yc+hp).toFixed(1)} ${mx},${yc+mr}" fill="#d6d6d6"/>`;
 b+=`<polygon points="${mx},${yc-mr} ${xu.toFixed(1)},${(yc-hu).toFixed(1)} ${xu.toFixed(1)},${(yc+hu).toFixed(1)} ${mx},${yc+mr}" fill="#555"/>`;
 [-1,1].forEach(g=>{b+=`<line x1="${sx}" y1="${yc+g*sr}" x2="${xp.toFixed(1)}" y2="${(yc-g*hp).toFixed(1)}" stroke="#777" stroke-dasharray="4 3"/><line x1="${sx}" y1="${yc+g*sr}" x2="${xu.toFixed(1)}" y2="${(yc+g*hu).toFixed(1)}" stroke="#555"/>`;});
 b+=`<circle cx="${sx}" cy="${yc}" r="${sr}" fill="#f3f3f3" stroke="#111" stroke-width="1.6"/>`+xt(sx,yc+6,"태양",{size:17,bold:1});
 b+=`<circle cx="${mx}" cy="${yc}" r="${mr}" fill="#444" stroke="#111" stroke-width="1.3"/>`+xt(mx,yc-22,"달",{size:15,bold:1});
 b+=`<circle cx="${ex}" cy="${yc}" r="${er}" fill="#e9f1f8" stroke="#111" stroke-width="1.6"/><rect x="${ex}" y="${yc-er}" width="${er}" height="${2*er}" fill="#9aa7b4" clip-path="url(#xsaE)"/><circle cx="${ex}" cy="${yc}" r="${er}" fill="none" stroke="#111" stroke-width="1.6"/>`;
 b+=xt(ex-er/2,yc+er+20,"낮",{size:13})+xt(ex+er/2,yc+er+20,"밤",{size:13})+xt(ex,yc-er-10,"지구",{size:15,bold:1});
 const P=dy=>[ex-Math.sqrt(er*er-dy*dy),yc+dy],A=P(-(hu+hp)/2-1),B=P(0),C=P(er*0.78);
 [[A,"A"],[B,"B"],[C,"C"]].forEach(([[x,y],l])=>{b+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" fill="#fff" stroke="#111" stroke-width="1.5"/>`+`<line x1="${(x+4).toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x+20).toFixed(1)}" y2="${y.toFixed(1)}" stroke="#111"/>`+xt(x+28,y+6,l,{size:16,bold:1});});
 return xsvg(W,H,b);}
function xfNorthCass(){ /* 북쪽 하늘 — 카시오페이아자리, 오후 9시와 몇 시간 뒤 (순서 없이 A, B) */
 const px=220,py=200,w=[[92,-14],[104,6],[118,-12],[131,8],[146,-8]];
 const rot=([x,y],a)=>{const c=Math.cos(a*D2R),s=Math.sin(a*D2R);return [px+x*c-y*s,py-(x*s+y*c)];};
 let b=`<rect x="14" y="282" width="412" height="22" fill="#d9d9d9"/><line x1="14" y1="282" x2="426" y2="282" stroke="#111" stroke-width="2"/>`+xt(30,298,"서",{size:15,bold:1})+xt(px,298,"북",{size:15,bold:1})+xt(410,298,"동",{size:15,bold:1});
 [["B",12],["A",72]].forEach(([l,a])=>{const P=w.map(p=>rot(p,a));
  b+=`<polyline fill="none" stroke="#555" stroke-width="1.4" points="${P.map(p=>p.map(v=>v.toFixed(1)).join(",")).join(" ")}"/>`+P.map(([x,y])=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.8" fill="#111"/>`).join("");
  const [mx,my]=rot([118,-12],a);b+=`<line x1="${px}" y1="${py}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#111" stroke-dasharray="5 4" stroke-width="1.2"/>`;
  const [lx,ly]=rot([170,0],a);b+=xt(lx,ly+6,l,{size:19,bold:1});});
 const a1=Math.atan2(12,118)*R2D+12,a2=a1+60,r=46;b+=`<path d="M${(px+r*Math.cos(a1*D2R)).toFixed(1)},${(py-r*Math.sin(a1*D2R)).toFixed(1)} A${r},${r} 0 0 0 ${(px+r*Math.cos(a2*D2R)).toFixed(1)},${(py-r*Math.sin(a2*D2R)).toFixed(1)}" fill="none" stroke="#111" stroke-width="1.3"/>`;
 const am=(a1+a2)/2;b+=xt(px+(r+18)*Math.cos(am*D2R),py-(r+18)*Math.sin(am*D2R)+5,"60°",{size:15});
 b+=`<circle cx="${px}" cy="${py}" r="5" fill="#111"/>`+xt(px-6,py+24,"북극성",{size:14});
 return xsvg(440,310,b);}
function xfEclPos(){ /* 교과서식 — 달의 위치 ①~⑤와 지구의 그림자 */
 const W=560,H=330,ex=310,ey=165,er=26,R=150,h=33,mr=12;
 let b=`<defs>${XAH("xahE")}</defs>`;
 b+=`<rect x="${ex}" y="${ey-h}" width="${W-ex}" height="${2*h}" fill="#c4c4c4"/>`;
 b+=`<line x1="70" y1="${ey-58}" x2="${ex}" y2="${ey-er}" stroke="#777"/><line x1="70" y1="${ey+58}" x2="${ex}" y2="${ey+er}" stroke="#777"/>`;
 b+=`<circle cx="70" cy="${ey}" r="58" fill="#f3f3f3" stroke="#111" stroke-width="1.6"/>`+xt(70,ey+6,"태양",{size:17,bold:1});
 b+=`<circle cx="${ex}" cy="${ey}" r="${R}" fill="none" stroke="#333" stroke-width="1.5" stroke-dasharray="6 5"/>`;
 b+=`<path d="M${ex+R*Math.cos(100*D2R)},${ey-R*Math.sin(100*D2R)} A${R},${R} 0 0 0 ${ex+R*Math.cos(125*D2R)},${ey-R*Math.sin(125*D2R)}" fill="none" stroke="#111" stroke-width="2" marker-end="url(#xahE)"/>`;
 b+=`<path d="M${ex+R*Math.cos(255*D2R)},${ey-R*Math.sin(255*D2R)} A${R},${R} 0 0 0 ${ex+R*Math.cos(280*D2R)},${ey-R*Math.sin(280*D2R)}" fill="none" stroke="#111" stroke-width="2" marker-end="url(#xahE)"/>`;
 b+=`<circle cx="${ex}" cy="${ey}" r="${er}" fill="#7d8ea3" stroke="#111" stroke-width="1.5"/>`+xt(ex,ey+er+18,"지구",{size:15,bold:1});
 [["①",-15],["②",0],["③",15],["④",40],["⑤",180]].forEach(([l,a])=>{const x=ex+R*Math.cos(a*D2R),y=ey-R*Math.sin(a*D2R);
  b+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${mr}" fill="#fff" stroke="#111" stroke-width="1.4"/>`+xt(x,y+5.5,l,{size:16,bold:1});});
 b+=xt(W-6,ey-h-8,"지구의 그림자",{size:13,anchor:"end",fill:"#333"})+xt(ex+R*Math.cos(-35*D2R)+12,ey-R*Math.sin(-35*D2R)+8,"달의 공전 궤도",{size:13,anchor:"start",fill:"#333"});
 return xsvg(W,H,b);}
function xfSunEcl(){ /* 개기 일식 진행 (가)~(라) 순서 없이: 가=끝, 나=시작, 다=개기, 라=많이 가려짐 */
 const F=[["(가)",-60],["(나)",70],["(다)",0],["(라)",25]],pw=132;let b="";
 F.forEach(([lab,mx],i)=>{const cx=i*pw+pw/2,cy=62,id="xse"+i;
  b+=`<defs><clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="40"/></clipPath></defs>`;
  if(mx===0)b+=`<circle cx="${cx}" cy="${cy}" r="54" fill="#e6e6e6"/>`;
  b+=`<circle cx="${cx}" cy="${cy}" r="40" fill="#f7f7f7" stroke="#111" stroke-width="1.5"/><circle cx="${cx+mx*.95}" cy="${cy}" r="42" fill="#1b1b1b" clip-path="url(#${id})"/>`;
  b+=xt(cx,cy+78,lab,{size:16});});
 return xsvg(4*pw,150,b);}
function xMoonRow(items){return `<div class="xrow">${items.map(([lab,html])=>`<div class="xcell">${html}<span>${lab}</span></div>`).join("")}</div>`;}
const XTRAIL={w:`<line x1="24" y1="26" x2="70" y2="72" stroke="#ffd400" stroke-width="5" marker-end="url(#xtA)"/>`,
 n:`<path d="M75,38 A30,30 0 0 0 25,38" fill="none" stroke="#ffd400" stroke-width="5" marker-end="url(#xtA)"/>`,
 e:`<line x1="24" y1="76" x2="70" y2="30" stroke="#ffd400" stroke-width="5" marker-end="url(#xtA)"/>`,
 s:`<path d="M14,58 Q50,48 82,58" fill="none" stroke="#ffd400" stroke-width="5" marker-end="url(#xtA)"/>`};
function xTrail(d){return `<div class="xtr"><img src="img/trail_${d}.jpg" alt=""><svg viewBox="0 0 100 100"><defs><marker id="xtA" markerWidth="4" markerHeight="4" refX="2.6" refY="2" orient="auto"><path d="M0,0 L4,2 L0,4z" fill="#ffd400"/></marker></defs>${XTRAIL[d]}</svg></div>`;}
const xfTrails=()=>xMoonRow([["(가)",xTrail("w")],["(나)",xTrail("n")],["(다)",xTrail("e")],["(라)",xTrail("s")]]);
const xfPhotos=()=>xMoonRow([["(가)",'<img src="img/moon_p2.png" alt="">'],["(나)",'<img src="img/moon_p4.png" alt="">'],["(다)",'<img src="img/moon_p6.png" alt="">'],["(라)",'<img src="img/moon_p1.png" alt="">']]);
const xfLunEcl=()=>xMoonRow([["(가)",moonEclSVG(0,150,{edge:false})],["(나)",moonEclSVG(-125,150,{edge:false})],["(다)",moonEclSVG(125,150,{edge:false})]]);
const xfPhaseVsEcl=()=>xMoonRow([["(가) 음력 10일경의 달",moonFaceSVG(120,170)],["(나) 부분 월식",moonEclSVG(-125,170,{edge:false})]]);
const xTable=(head,rows)=>`<table class="xtbl"><tr>${head.map(h=>`<th>${h}</th>`).join("")}</tr>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</table>`;
const xfCompare=()=>xTable(["구분","일식","월식"],[["천체의 배열","태양 – 달 – 지구","( ㉠ )"],["달의 위상","( ㉡ )","망"],["가려지기 시작하는 쪽","태양의 오른쪽","달의 ( ㉢ )"]]);

/* ── 묶음 문항 (실제 시험의 [5~6]처럼 자료 하나에 두 문항) ── */
return {xfTrails:xfTrails,xfRing:xfRing,xfPhase8:xfPhase8,xfSolarABC:xfSolarABC,xfEclPos:xfEclPos,xfNorthCass:xfNorthCass};})();
/* ═══ 새로 그린 그림 ═══ */
function xtSled(){ /* 썰매를 A, B가 양쪽에서 당김 */
 var b=xGround(30,450,150);
 b+='<rect x="190" y="112" width="100" height="26" fill="#d4d4d4" stroke="#111" stroke-width="1.6"/>'+xt(240,130,'썰매',{size:15});
 b+='<path d="M180,146 H300 M186,138 V146 M294,138 V146" fill="none" stroke="#111" stroke-width="2.4"/>';
 b+=xArrow(190,125,70,125)+xArrow(290,125,410,125);
 b+=xt(130,108,'A가 당기는 힘',{size:14})+xt(350,108,'B가 당기는 힘',{size:14})+xt(418,130,'35 N',{size:14,anchor:'start'});
 return xsvg(480,84,'<g transform="translate(0,-84)">'+b+'</g>',440);}
function xtSpringTbl(){return xTable(['용수철이 늘어난 길이(cm)','3','6','9','12'],[['탄성력의 크기(N)','1','2','3','4']]);}
function xtMotion(){return xList(['(가) 스키 선수가 곧게 뻗은 내리막길을 내려오며 점점 빨라진다.','(나) 인공위성이 일정한 속력으로 지구 주위를 돌고 있다.','(다) 롤러코스터가 구불구불한 레일을 따라 빨라졌다 느려졌다 하며 달린다.']);}
function xtBalance(){ /* (가) 용수철+추 (나) 물에 뜬 나무 도막 (다) 추를 올린 나무 도막 */
 var b='',i;
 b+='<line x1="30" y1="24" x2="110" y2="24" stroke="#111" stroke-width="2.4"/>';
 for(i=0;i<6;i++)b+='<line x1="'+(36+i*13)+'" y1="24" x2="'+(46+i*13)+'" y2="12" stroke="#111" stroke-width="1.2"/>';
 b+=xSpring(24,70,112,9,11,true)+xBox(52,112,36,36,'추',14)+xt(108,72,'용수철',{size:13,anchor:'start'});
 /* (나) */
 b+='<path d="M170,50 V170 H330 V50" fill="none" stroke="#111" stroke-width="2"/><rect x="171" y="110" width="158" height="59" fill="#d9d9d9"/><line x1="171" y1="110" x2="329" y2="110" stroke="#111" stroke-width="1.2"/>';
 b+='<rect x="205" y="92" width="90" height="34" fill="#fff" stroke="#111" stroke-width="1.8"/>'+xt(250,114,'나무 도막',{size:13})+xt(186,160,'물',{size:13});
 /* (다) */
 b+='<path d="M380,50 V170 H540 V50" fill="none" stroke="#111" stroke-width="2"/><rect x="381" y="110" width="158" height="59" fill="#d9d9d9"/><line x1="381" y1="110" x2="539" y2="110" stroke="#111" stroke-width="1.2"/>';
 b+='<rect x="415" y="104" width="90" height="34" fill="#fff" stroke="#111" stroke-width="1.8"/>'+xBox(442,78,36,26,'추',13)+xt(396,160,'물',{size:13});
 b+=xt(70,196,'(가)',{size:15})+xt(250,196,'(나)',{size:15})+xt(460,196,'(다)',{size:15});
 return xsvg(570,206,b,540);}
function xtJar(){ /* 단단한 유리병 속 기체 입자 */
 var b='<rect x="60" y="40" width="200" height="170" rx="14" fill="#fff" stroke="#111" stroke-width="2.4"/><rect x="118" y="20" width="84" height="22" fill="#d4d4d4" stroke="#111" stroke-width="1.8"/>';
 b+=xDots(72,52,176,146,10,5,{arrow:20,r:6,gap:34});
 b+=xt(280,36,'뚜껑',{size:13,anchor:'start'})+'<line x1="204" y1="31" x2="276" y2="32" stroke="#111" stroke-width="1"/>';
 return xsvg(340,226,b,300);}
function xtVac(){ /* 감압 용기 속 비닐봉지 */
 var b='';
 [[30,'(가)',34,22],[300,'(나)',62,44]].forEach(function(p){var x=p[0];
  b+='<rect x="'+(x+10)+'" y="40" width="200" height="150" rx="16" fill="#fff" stroke="#111" stroke-width="2.2"/>';
  b+='<rect x="'+(x+92)+'" y="18" width="36" height="24" fill="#d4d4d4" stroke="#111" stroke-width="1.6"/>';
  b+='<ellipse cx="'+(x+110)+'" cy="'+(188-p[3]-4)+'" rx="'+p[2]+'" ry="'+p[3]+'" fill="#e9e9e9" stroke="#111" stroke-width="1.8"/>';
  b+=xt(x+110,214,p[1],{size:20});});
 b+=xt(140,12,'펌프',{size:17})+xt(410,12,'펌프(공기를 빼냄)',{size:17});
 b+=xArrow(440,40,440,22,{w:2,head:8,hw:5,color:'#555'});
 b+=xt(52,64,'감압 용기',{size:17,anchor:'start'})+xt(140,136,'비닐봉지',{size:16});
 b+=xArrow(252,115,288,115,{w:2.4,head:10,hw:6});
 return xsvg(540,224,b,520);}
function xtBottle(){ /* 스펀지 위 페트병: (가) 가득·바로 (나) 가득·거꾸로 (다) 절반·바로 */
 var b='';
 function sponge(x){return '<rect x="'+x+'" y="170" width="130" height="26" fill="#efe6c8" stroke="#111" stroke-width="1.6"/>'+xt(x+65,188,'스펀지',{size:12});}
 function bottle(cx,fill,inv){var s='',top=40,bot=170;
  if(!inv){ var d='M'+(cx-28)+','+bot+' V'+(top+44)+' Q'+(cx-28)+','+(top+22)+' '+(cx-10)+','+(top+14)+' V'+top+' H'+(cx+10)+' V'+(top+14)+' Q'+(cx+28)+','+(top+22)+' '+(cx+28)+','+(top+44)+' V'+bot+' Z',cid='xbc'+cx;
   /* 가득: 병목까지 물이 차 있게(병 모양으로 잘라 그림), 절반: 몸통 중간까지 */
   var wy=fill===1?top+3:top+100;
   s+='<defs><clipPath id="'+cid+'"><path d="'+d+'"/></clipPath></defs><path d="'+d+'" fill="#fff"/>';
   s+='<rect x="'+(cx-30)+'" y="'+wy+'" width="60" height="'+(bot-wy)+'" fill="#cfe0ee" clip-path="url(#'+cid+')"/>';
   if(fill!==1)s+='<line x1="'+(cx-27)+'" y1="'+wy+'" x2="'+(cx+27)+'" y2="'+wy+'" stroke="#111" stroke-width="1"/>';
   s+='<path d="'+d+'" fill="none" stroke="#111" stroke-width="2"/>';
   s+='<rect x="'+(cx-11)+'" y="'+(top-10)+'" width="22" height="11" fill="#777" stroke="#111" stroke-width="1.2"/>'; }
  else { s+='<path d="M'+(cx-28)+','+top+' V'+(bot-54)+' Q'+(cx-28)+','+(bot-32)+' '+(cx-10)+','+(bot-24)+' V'+(bot-11)+' H'+(cx+10)+' V'+(bot-24)+' Q'+(cx+28)+','+(bot-32)+' '+(cx+28)+','+(bot-54)+' V'+top+' Z" fill="#cfe0ee" stroke="#111" stroke-width="2"/>';
   s+='<rect x="'+(cx-11)+'" y="'+(bot-11)+'" width="22" height="11" fill="#777" stroke="#111" stroke-width="1.2"/>'; }
  return s;}
 b+=sponge(20)+bottle(85,1,false)+xt(85,218,'(가)',{size:15});
 b+=sponge(190)+bottle(255,1,true)+xt(255,218,'(나)',{size:15});
 b+=sponge(360)+bottle(425,0.5,false)+xt(425,218,'(다)',{size:15});
 return xsvg(510,228,b,480);}
function xtSyrBal(){ /* 끝을 막은 주사기 속 작은 고무풍선: (가) → (나) 피스톤을 당김 */
 var b='';
 b+=xt(30,76,'(가)',{size:16,bold:1})+xSyr(170,44,180,62,250)+'<ellipse cx="310" cy="75" rx="15" ry="13" fill="#e2e2e2" stroke="#111" stroke-width="1.6"/><path d="M324,75 l7,-4 v8z" fill="#e2e2e2" stroke="#111" stroke-width="1.2"/>';
 b+=xt(30,192,'(나)',{size:16,bold:1})+xSyr(170,160,180,62,190)+'<ellipse cx="290" cy="191" rx="30" ry="24" fill="#e2e2e2" stroke="#111" stroke-width="1.6"/><path d="M319,191 l7,-4 v8z" fill="#e2e2e2" stroke="#111" stroke-width="1.2"/>';
 b+=xt(310,36,'고무풍선',{size:13});
 return xsvg(380,236,b,380);}
function xtCharlesSyr(){ /* 끝을 막은 주사기: (가) 뜨거운 물에 넣기 전 → (나) 넣은 뒤 (피스톤이 밀려나고 입자 운동이 빨라짐) */
 var b='';
 b+=xSyr(190,30,180,62,292)+xDots(308,35,60,52,6,4,{arrow:9,r:5,gap:17})+xt(270,116,'(가) 뜨거운 물에 넣기 전',{size:14,bold:1});
 b+=xSyr(190,150,180,62,212)+xDots(228,155,138,52,6,9,{arrow:20,r:5,gap:30})+xt(270,236,'(나) 뜨거운 물에 넣은 뒤',{size:14,bold:1});
 return xsvg(420,246,b,400);}
function xtCharlesTbl(){return xTable(['물의 온도(℃)','10','30','50','70'],[['기체의 부피(mL)','30.0','32.1','34.2','36.3']]);}
function xtLife(){return xList(['(가) 하늘 높이 올라간 헬륨 풍선이 점점 커진다.','(나) 겨울철 밖에 세워 둔 자전거의 타이어가 수축한다.','(다) 햇볕이 드는 창가에 둔 과자 봉지가 팽팽해진다.']);}
function xtBoyleTbl(){return xTable(['측정 순서','1','2','3','4'],[['기체의 부피(mL)','80','40','20','16'],['기체의 압력(기압)','1.0','2.0','4.0','5.0']]);}


/* ═══ 정기시험 연습실 2 — ①~⑤ 중 옳은 것을 모두 고르는 문항(정답 1~3개). 시험 22+2문항에 1:1 대응(mNN = 시험 번호) ═══ */
/* ═══ 정기시험 연습실 2 — 실제 정기시험 22+2문항과 1:1로 대응하는 평행 문항 ═══
   · 문항마다 같은 개념·같은 형식·비슷한 그림을 쓰되, 수치·상황을 바꾸고 보기의 참/거짓을 바꿔 정답이 같지 않게 했다.
   · 번호는 섞어서 낸다(ORDER). id의 숫자(p01~p22)는 대응하는 시험 문항 번호다. */

/* ── 그림 ── */
function xpForce(){ /* 모눈 위 상자, 점 P에서 왼쪽으로 3칸 */
 var c=46,b=xGrid(10,10,10,4,c);
 b+='<rect x="'+(10+5*c)+'" y="'+(10+c)+'" width="'+(2*c)+'" height="'+(2*c)+'" fill="#d4d4d4" stroke="#111" stroke-width="2.4"/>'+xt(10+6*c,10+2*c+9,'상자',{size:24});
 b+='<circle cx="'+(10+5*c)+'" cy="'+(10+2*c)+'" r="5" fill="#111"/>'+xt(10+5*c-6,10+1.6*c,'P',{size:24,anchor:'end'});
 b+=xArrow(10+5*c,10+2*c,10+2*c,10+2*c,{w:4,head:18,hw:9});
 return xsvg(10*c+20,4*c+20,b,440);}
function xpCart(){ /* 상자를 A, B가 양쪽에서 당김, A 30 N */
 var b=xGround(10,600,150);
 b+='<rect x="250" y="80" width="100" height="58" fill="#d4d4d4" stroke="#111" stroke-width="2.4"/>'+xt(300,116,'상자',{size:20});
 b+='<circle cx="272" cy="144" r="6" fill="#fff" stroke="#111" stroke-width="2"/><circle cx="328" cy="144" r="6" fill="#fff" stroke="#111" stroke-width="2"/>';
 b+=xArrow(350,104,520,104,{w:3,head:16,hw:8})+xArrow(250,104,80,104,{w:3,head:16,hw:8});
 b+=xt(430,86,'A가 당기는 힘',{size:18})+xt(430,132,'30 N',{size:18})+xt(165,86,'B가 당기는 힘',{size:18});
 return xsvg(610,166,b,520);}
function xpMass(){return xTable(['구분','지구','달'],[['질량(kg)','48','㉠'],['무게(N)','470.4','㉡']]);}
function xpSpring(){
 var b='<rect x="10" y="20" width="10" height="70" fill="#bbb" stroke="#111" stroke-width="1.6"/>'+xGround(15,520,90);
 b+=xSpring(20,62,280,12,14)+'<rect x="280" y="46" width="110" height="32" fill="#fff" stroke="#111" stroke-width="2.2"/>'+xt(335,68,'힘 센서',{size:16});
 b+=xArrow(390,62,470,62,{w:4,head:14,hw:7})+xt(150,32,'용수철',{size:16})+xt(450,40,'당기는 방향',{size:15})+xt(480,112,'실험대',{size:15});
 return xsvg(530,124,b,460)+xTable(['용수철이 늘어난 길이(cm)','4','8','12','16'],[['힘 센서의 값(N)','1.5','3.0','4.5','6.0']]);}
function xpFric(){
 var b='';
 function set(x,two,paper,lab){var s='';
  if(paper)s+='<rect x="'+(x)+'" y="120" width="170" height="8" fill="#bbb" stroke="#111"/>';
  s+=xGround(x-10,x+190,128);
  var y0=paper?82:90;s+=xBox(x+10,y0,70,30,'',14);if(two)s+=xBox(x+10,y0-30,70,30,'',14);
  s+='<rect x="'+(x+90)+'" y="'+(y0+8)+'" width="56" height="14" fill="#fff" stroke="#111" stroke-width="1.4"/>'+xArrow(x+146,y0+15,x+180,y0+15,{w:2.4,head:9,hw:5});
  s+=xt(x+85,158,lab,{size:17});return s;}
 b+=set(20,false,false,'(가)')+set(240,true,false,'(나)')+set(460,false,true,'(다)');
 b+=xt(55,40,'나무 도막',{size:14})+xt(560,148,'사포',{size:13,anchor:'start'});
 return xList(['[과정]','(가) 실험대 위에 나무 도막 1개를 올려놓고, 용수철저울을 걸어 오른쪽으로 천천히 당기면서 나무 도막이 움직이기 시작할 때의 눈금을 읽는다.','(나) 나무 도막 위에 같은 나무 도막 1개를 더 올려놓고 과정 (가)를 반복한다.','(다) 실험대 위에 사포를 고정하고, 그 위에 나무 도막 1개를 올려놓은 뒤 과정 (가)를 반복한다.'])
  +xsvg(660,170,b,600)+'<p style="margin:6px 0 2px;font-weight:700">[결과]</p>'+xTable(['과정','(가)','(나)','(다)'],[['용수철저울의 눈금(N)','1.2','2.4','1.8']]);}
function xpBuoy(){ /* 힘 센서 + 추 4개, (가) 공기 중 (나) 2개 잠김 (다) 4개 잠김 */
 var b='';
 [[30,'5.0 N',0,'(가)'],[200,'4.6 N',2,'(나)'],[370,'4.2 N',4,'(다)']].forEach(function(p){var x=p[0],k=p[2];
  var sy=k===4?58:k===2?38:14,top=k===4?160:k===2?120:90,wy=k===0?190:150;
  b+='<line x1="'+x+'" y1="8" x2="'+x+'" y2="250" stroke="#111" stroke-width="3"/><line x1="'+x+'" y1="'+(sy+11)+'" x2="'+(x+30)+'" y2="'+(sy+11)+'" stroke="#111" stroke-width="3"/>';
  b+='<rect x="'+(x+30)+'" y="'+sy+'" width="56" height="22" fill="#fff" stroke="#111" stroke-width="1.4"/>'+xt(x+58,sy+16,p[1],{size:13});
  b+='<line x1="'+(x+58)+'" y1="'+(sy+22)+'" x2="'+(x+58)+'" y2="'+top+'" stroke="#111"/>';
  b+='<rect x="'+(x+29)+'" y="'+wy+'" width="58" height="'+(249-wy)+'" fill="#cfe0ee"/>';
  for(var i=0;i<4;i++)b+='<rect x="'+(x+51)+'" y="'+(top+i*18)+'" width="14" height="14" fill="#777" stroke="#111"/>';
  b+='<path d="M'+(x+28)+',112 V250 H'+(x+88)+' V112" fill="none" stroke="#111" stroke-width="2"/>';
  b+=xt(x+58,276,p[3],{size:16});});
 b+=xt(122,102,'추',{size:13,anchor:'start'})+xt(122,236,'물',{size:13,anchor:'start'})+xt(60,10,'힘 센서',{size:12,anchor:'start'});
 return xsvg(480,286,b,420);}
function xpNet(){
 var b='';
 function row(y,lab,L,R){var s=xt(22,y+6,lab,{size:17})+xGround(60,420,y+26)+xBox(200,y-14,70,40,'',14);
  if(L)s+=xArrow(200,y+6,200-L[0]*18,y+6,{w:3,head:12,hw:6})+xt(200-L[0]*18-8,y+11,L[1],{size:16,anchor:'end'});
  (R||[]).forEach(function(r,i){var yy=R.length===1?y+6:y+(i?14:-2);s+=xArrow(270,yy,270+r[0]*18,yy,{w:3,head:12,hw:6})+xt(270+r[0]*18+8,yy+5,r[1],{size:16,anchor:'start'});});
  return s;}
 b+=row(30,'(가)',null,[[5,'3 N'],[5,'3 N']])+row(110,'(나)',[6,'6 N'],[[2,'2 N']])+row(190,'(다)',[5,'5 N'],[[5,'5 N']]);
 return xsvg(440,230,b,420);}
function xpMotion(){return xList(['(가) 축구 선수가 비스듬히 차올린 공이 날아간다.','(나) 곧은 선로를 달리는 열차가 점점 빨라진다.','(다) 놀이공원의 대관람차가 일정한 속력으로 돌고 있다.']);}
function xpBricks(){ /* (가) 눕힌 벽돌 1개 (나) 눕힌 벽돌 2개 (다) 세운 벽돌 1개 */
 var b='';
 function sp(x){return '<rect x="'+x+'" y="150" width="170" height="40" fill="#eee" stroke="#111" stroke-width="2.2"/>';}
 b+=sp(20)+'<rect x="55" y="112" width="100" height="38" fill="#8c8c8c" stroke="#111" stroke-width="2.2"/>';
 b+=sp(220)+'<rect x="255" y="74" width="100" height="38" fill="#8c8c8c" stroke="#111" stroke-width="2.2"/><rect x="255" y="112" width="100" height="38" fill="#8c8c8c" stroke="#111" stroke-width="2.2"/>';
 b+=sp(420)+'<rect x="486" y="50" width="38" height="100" fill="#8c8c8c" stroke="#111" stroke-width="2.2"/>';
 b+=xt(105,218,'(가)',{size:18})+xt(305,218,'(나)',{size:18})+xt(505,218,'(다)',{size:18})+xt(40,100,'벽돌',{size:14,anchor:'start'})+xt(28,176,'스펀지',{size:13,anchor:'start'});
 return xsvg(610,228,b,540);}
function xpCharles(){return xTable(['물의 온도(℃)','0','20','40','60'],[['기체의 부피(mL)','54.6','58.6','62.6','66.6']]);}
function xpCool(){ /* 실린더 (가) 실온 → (나) 얼음물에 넣은 뒤: 피스톤이 내려가고 화살표가 짧아짐 */
 var b='';
 b+=xCyl(40,40,120,170,60)+xDots(44,74,112,132,8,7,{arrow:20,r:6,gap:34});
 b+='<rect x="285" y="140" width="150" height="80" fill="#cfe0ee" opacity=".6"/>';
 b+=xCyl(300,40,120,170,120)+xDots(304,134,112,72,8,11,{arrow:9,r:6,gap:22});
 b+=xt(440,212,'얼음물',{size:14,anchor:'start'});
 b+=xArrow(185,125,265,125,{w:2.4,head:10,hw:6})+xt(225,112,'냉각',{size:15});
 b+=xt(100,240,'(가)',{size:17})+xt(360,240,'(나)',{size:17})+xt(170,64,'피스톤',{size:14,anchor:'start'});
 return xsvg(500,252,b,460);}
function xpGasLife(){return xList(['(가) 잠수부가 깊은 물속에서 내뿜은 공기 방울이 수면으로 올라오면서 커진다.','(나) 햇볕이 뜨거운 여름날 자전거 타이어가 팽팽해진다.','(다) 냉장고에 넣어 둔 빈 페트병이 찌그러진다.']);}
function xpSyrSensor(){
 var b='<rect x="10" y="40" width="110" height="46" fill="#fff" stroke="#111" stroke-width="2.4"/>'+xt(65,70,'압력 센서',{size:17});
 b+='<rect x="120" y="56" width="26" height="14" fill="#d4d4d4" stroke="#111"/>';
 b+='<rect x="146" y="38" width="300" height="50" fill="#fff" stroke="#111" stroke-width="2.4"/>'+xt(250,70,'공기',{size:18});
 for(var i=0;i<12;i++)b+='<line x1="'+(160+i*22)+'" y1="38" x2="'+(160+i*22)+'" y2="'+(i%2?44:48)+'" stroke="#111"/>';
 b+='<rect x="380" y="40" width="16" height="46" fill="#555" stroke="#111"/><rect x="396" y="58" width="150" height="10" fill="#d4d4d4" stroke="#111"/><rect x="546" y="42" width="10" height="42" fill="#d4d4d4" stroke="#111"/>';
 b+=xArrow(610,63,566,63,{w:3,head:12,hw:7})+xt(605,40,'누름',{size:16})+xt(200,110,'주사기',{size:15})+xt(388,110,'피스톤',{size:15});
 return xList(['[과정]','(가) 주사기에 공기 90 mL를 넣고, 주사기 끝을 압력 센서에 연결하여 공기가 새지 않게 한다.','(나) 피스톤을 천천히 눌러 가며 기체의 부피와 압력을 측정한다. 실험하는 동안 기체의 온도는 일정하다.'])
  +xsvg(630,120,b,560)+'<p style="margin:6px 0 2px;font-weight:700">[결과]</p>'+xTable(['측정 순서','1','2','3','4'],[['기체의 부피(mL)','90','60','45','30'],['기체의 압력(기압)','1.0','1.5','2.0','3.0']]);}

/* ── 2차 수정: 시험 그림과 모양을 더 다르게 ── */
function xpLift(){ /* 모눈 위 물체를 위쪽으로 당기는 힘 4칸 */
 var c=40,b=xGrid(10,10,6,7,c);
 b+='<rect x="'+(10+2*c)+'" y="'+(10+5*c)+'" width="'+(2*c)+'" height="'+(1.6*c)+'" fill="#d4d4d4" stroke="#111" stroke-width="2.4"/>'+xt(10+3*c,10+5.95*c,'가방',{size:20});
 b+='<circle cx="'+(10+3*c)+'" cy="'+(10+5*c)+'" r="5" fill="#111"/>'+xt(10+3*c+12,10+5*c-8,'P',{size:22,anchor:'start'});
 b+=xArrow(10+3*c,10+5*c,10+3*c,10+1*c,{w:4,head:18,hw:9});
 return xsvg(6*c+20,7*c+20,b,260);}
function xpRope(){ /* 줄다리기: 줄 가운데 리본, A 모둠(왼쪽) B 모둠(오른쪽) */
 var b='<line x1="60" y1="70" x2="560" y2="70" stroke="#8a6a3a" stroke-width="6"/>';
 b+='<path d="M310,70 l-12,26 h24z" fill="#e05a5a" stroke="#111"/>'+xt(310,116,'리본',{size:14});
 b+=xArrow(220,40,90,40,{w:3,head:14,hw:7})+xArrow(400,40,530,40,{w:3,head:14,hw:7});
 b+=xt(155,28,'A 모둠: 200 N',{size:16})+xt(465,28,'B 모둠이 당기는 힘',{size:16});
 b+=xt(40,76,'A',{size:20,bold:1})+xt(580,76,'B',{size:20,bold:1});
 return xsvg(620,128,b,520);}
function xpMass(){return xTable(['구분','지구','달'],[['질량(kg)','48','㉠'],['무게(N)','470.4','㉡']]);}
function xpHang(){ /* 천장에 매단 용수철 + 추, 표 */
 var b='<line x1="20" y1="14" x2="140" y2="14" stroke="#111" stroke-width="3"/>';
 for(var i=0;i<8;i++)b+='<line x1="'+(24+i*15)+'" y1="14" x2="'+(34+i*15)+'" y2="2" stroke="#111" stroke-width="1.2"/>';
 b+=xSpring(14,80,130,10,12,true)+xBox(62,130,36,36,'추',14)+xt(104,70,'용수철',{size:14,anchor:'start'});
 b+='<line x1="150" y1="14" x2="150" y2="166" stroke="#777" stroke-dasharray="4 3"/>'+xt(156,100,'늘어난 길이',{size:13,anchor:'start'});
 return xsvg(260,176,b,260)+xTable(['매단 추의 무게(N)','2','4','6','8'],[['용수철이 늘어난 길이(cm)','3','6','9','12']]);}
function xpFric2(){ /* (가) 나무판 (나) 나무판+도막 위 추 (다) 유리판 */
 var b='';
 function set(x,lab,surf,wt){var s='<rect x="'+x+'" y="118" width="180" height="10" fill="'+(surf==='사포'?'#a99b86':'#d9c39a')+'" stroke="#111"/>'+xt(x+90,146,surf,{size:13});
  s+=xBox(x+14,88,64,30,'',14);if(wt)s+='<rect x="'+(x+34)+'" y="66" width="24" height="22" fill="#666" stroke="#111"/>'+xt(x+46,60,'추',{size:12});
  s+='<rect x="'+(x+84)+'" y="96" width="56" height="14" fill="#fff" stroke="#111" stroke-width="1.4"/>'+xArrow(x+140,103,x+174,103,{w:2.4,head:9,hw:5});
  s+=xt(x+90,172,lab,{size:17});return s;}
 b+=set(10,'(가)','나무판',false)+set(225,'(나)','나무판',true)+set(440,'(다)','사포',false);
 return xList(['[과정] 같은 나무 도막을 용수철저울로 수평 방향으로 천천히 당기며, 나무 도막이 움직이기 시작할 때의 눈금을 읽는다.','(가) 나무판 위 (나) 나무판 위, 나무 도막 위에 추를 올림 (다) 사포 위'])
  +xsvg(630,182,b,580)+'<p style="margin:6px 0 2px;font-weight:700">[결과]</p>'+xTable(['실험','(가)','(나)','(다)'],[['용수철저울의 눈금(N)','1.0','1.5','1.8']]);}
function xpBuoy2(){ /* 용수철저울에 매단 원기둥 추: (가) 공기 중 (나) 절반 (다) 전부 */
 var b='';
 [[20,'6.0 N',0,'(가)'],[190,'5.4 N',1,'(나)'],[360,'4.8 N',2,'(다)']].forEach(function(p){var x=p[0],k=p[2];
  b+='<rect x="'+(x+50)+'" y="6" width="30" height="64" rx="4" fill="#fff" stroke="#111" stroke-width="1.6"/>'+xt(x+65,40,'',{size:11})+xt(x+88,42,p[1],{size:14,anchor:'start'});
  for(var i=0;i<5;i++)b+='<line x1="'+(x+56)+'" y1="'+(16+i*10)+'" x2="'+(x+64)+'" y2="'+(16+i*10)+'" stroke="#111"/>';
  var top=k===0?86:k===1?126:170;
  b+='<rect x="'+(x+16)+'" y="150" width="98" height="99" fill="#cfe0ee"/><path d="M'+(x+15)+',120 V250 H'+(x+115)+' V120" fill="none" stroke="#111" stroke-width="2"/>';
  b+='<line x1="'+(x+65)+'" y1="70" x2="'+(x+65)+'" y2="'+top+'" stroke="#111"/><rect x="'+(x+50)+'" y="'+top+'" width="30" height="48" fill="#777" stroke="#111" stroke-width="1.4" opacity=".85"/>';
  b+='<line x1="'+(x+16)+'" y1="150" x2="'+(x+114)+'" y2="150" stroke="#3b6c95" stroke-width="1.4"/>';
  b+=xt(x+65,274,p[3],{size:16});});
 b+=xt(10,18,'용수철저울',{size:12,anchor:'start'})+xt(40,236,'물',{size:13,anchor:'start'})+xt(102,120,'추',{size:13,anchor:'start'});
 return xsvg(500,284,b,430);}
function xpNet2(){return xTable(['','물체에 작용하는 두 힘'],[['(가)','오른쪽으로 3 N, 오른쪽으로 3 N'],['(나)','왼쪽으로 6 N, 오른쪽으로 2 N'],['(다)','왼쪽으로 5 N, 오른쪽으로 5 N']]);}
function xpFloat(){return xList(['(가) 천장에 실로 매달린 전등이 정지해 있다.','(나) 수영장 물 위에 튜브가 떠서 정지해 있다.','(다) (나)의 튜브에 어린이가 올라탔더니 튜브가 물에 더 잠긴 채 정지해 있다.']);}
function xpCharles2(){return xTable(['물의 온도(℃)','기체의 부피(mL)'],[['0','54.6'],['30','60.6'],['60','66.6'],['90','72.6']]);}
function xpWeights(){ /* 실린더 피스톤 위에 추를 올려 가며 부피 측정 */
 var b='';
 b+=xCyl(40,30,120,170,110,{rod:false})+xDots(44,124,112,74,7,5,{r:6,gap:22});
 b+='<rect x="70" y="86" width="60" height="24" fill="#666" stroke="#111"/>'+xt(100,103,'추',{size:13,fill:'#fff'});
 b+=xt(170,124,'피스톤',{size:14,anchor:'start'})+xt(170,170,'기체',{size:14,anchor:'start'});
 return xList(['[과정] 피스톤이 자유롭게 움직이는 실린더에 공기를 넣고, 피스톤 위에 추를 하나씩 올려 기체에 작용하는 압력을 크게 하면서 기체의 부피를 측정한다. 실험하는 동안 기체의 온도는 일정하다.'])
  +xsvg(260,212,b,220)+'<p style="margin:6px 0 2px;font-weight:700">[결과]</p>'+xTable(['측정 순서','1','2','3','4'],[['기체의 부피(mL)','90','60','45','30'],['기체의 압력(기압)','1.0','1.5','2.0','3.0']]);}


function xmForce(){ /* 모눈 위 상자, 점 P에서 오른쪽으로 3칸 */
 var c=44,b=xGrid(10,10,10,4,c);
 b+='<rect x="'+(10+2*c)+'" y="'+(10+c)+'" width="'+(2*c)+'" height="'+(2*c)+'" fill="#d4d4d4" stroke="#111" stroke-width="2.4"/>'+xt(10+3*c,10+2*c+9,'상자',{size:22});
 b+='<circle cx="'+(10+4*c)+'" cy="'+(10+2*c)+'" r="5" fill="#111"/>'+xt(10+4*c+6,10+1.6*c,'P',{size:22,anchor:'start'});
 b+=xArrow(10+4*c,10+2*c,10+7*c,10+2*c,{w:4,head:18,hw:9});
 return xsvg(10*c+20,4*c+20,b,420);}
function xmNet(){return xTable(['','물체에 작용하는 두 힘'],[['(가)','오른쪽으로 4 N, 오른쪽으로 2 N'],['(나)','왼쪽으로 7 N, 오른쪽으로 3 N'],['(다)','왼쪽으로 4 N, 오른쪽으로 4 N']]);}
function xmMotion(){return xList(['(가) 그네가 앞뒤로 왔다 갔다 한다.','(나) 곧은 도로를 달리는 자동차가 점점 빨라진다.','(다) 인공위성이 일정한 속력으로 지구 주위를 돈다.']);}
function xmFloat(){return xList(['(가) 용수철에 매달린 추가 정지해 있다.','(나) 물 위에 공이 떠서 정지해 있다.','(다) (나)의 공 위에 동전을 올려놓았더니 공이 물에 더 잠긴 채 정지해 있다.']);}
function xmCharles(){return xTable(['물의 온도(℃)','10','30','50','70'],[['기체의 부피(mL)','28.3','30.3','32.3','34.3']]);}
function xmGasLife(){return xList(['(가) 높은 산에 올라가니 밀봉된 과자 봉지가 부풀었다.','(나) 뜨거운 물에 넣은 찌그러진 페트병이 펴졌다.','(다) 추운 겨울날 밖에 둔 풍선이 쭈그러들었다.']);}
function xmSyr(){
 var b='<rect x="10" y="40" width="110" height="46" fill="#fff" stroke="#111" stroke-width="2.4"/>'+xt(65,70,'압력 센서',{size:17});
 b+='<rect x="120" y="56" width="26" height="14" fill="#d4d4d4" stroke="#111"/>';
 b+='<rect x="146" y="38" width="300" height="50" fill="#fff" stroke="#111" stroke-width="2.4"/>'+xt(250,70,'공기',{size:18});
 for(var i=0;i<12;i++)b+='<line x1="'+(160+i*22)+'" y1="38" x2="'+(160+i*22)+'" y2="'+(i%2?44:48)+'" stroke="#111"/>';
 b+='<rect x="400" y="40" width="16" height="46" fill="#555" stroke="#111"/><rect x="416" y="58" width="130" height="10" fill="#d4d4d4" stroke="#111"/><rect x="546" y="42" width="10" height="42" fill="#d4d4d4" stroke="#111"/>';
 b+=xArrow(610,63,566,63,{w:3,head:12,hw:7})+xt(605,40,'누름',{size:16})+xt(200,110,'주사기',{size:15})+xt(408,110,'피스톤',{size:15});
 return xList(['[과정] 주사기에 공기 120 mL를 넣고 끝을 압력 센서에 연결한 뒤, 피스톤을 천천히 눌러 가며 기체의 부피와 압력을 측정한다. 실험하는 동안 기체의 온도는 일정하다.'])
  +xsvg(630,120,b,560)+'<p style="margin:6px 0 2px;font-weight:700">[결과]</p>'+xTable(['측정 순서','1','2','3','4'],[['기체의 부피(mL)','120','80','60','40'],['기체의 압력(기압)','1.0','1.5','2.0','3.0']]);}

var XK_ALL=[],XK_ONE=[];
var XSET={A:[["ㄱ"],["ㄴ"],["ㄱ","ㄷ"],["ㄴ","ㄷ"],["ㄱ","ㄴ","ㄷ"]], C:[["ㄱ"],["ㄴ"],["ㄷ"],["ㄱ","ㄴ"],["ㄴ","ㄷ"]]};
var XNUM="①②③④⑤", XL=["ㄱ","ㄴ","ㄷ"], XPTS_FIRST=2, XPTS_RETRY=1;
var XG={};
var U1="힘의 작용",U2="기체의 성질",U3="지구와 달";
var XQ=[
 {id:"m01",unit:U1,topic:"힘의 표현",pts:3,kind:"multi",
  stem:"그림은 상자의 점 P에 작용하는 힘을 화살표로 나타낸 것이다. 모눈 한 칸은 4 N의 힘을 나타낸다.",fig:xmForce,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"힘은 <b>화살표</b>로 나타내요. · <b>시작점</b> = 작용점 · <b>길이</b> = 크기 · <b>향하는 쪽</b> = 방향<br>크기 = <b>칸 수 × 한 칸의 크기</b>. 한 칸이 몇 N인지 먼저 확인해요!",
  opts:[["힘의 작용점은 점 P이다.", 1, "화살표의 시작점이 작용점이다. 화살표는 점 P에서 시작한다."],
        ["같은 크기의 힘을 왼쪽으로 작용해도 상자에 나타나는 효과는 같다.", 0, "힘의 효과는 크기뿐 아니라 방향에 따라서도 달라진다."],
        ["힘의 크기는 12 N이다.", 1, "화살표는 3칸이고 한 칸이 4 N이므로 3 × 4 N = 12 N이다."],
        ["힘의 방향은 오른쪽이다.", 1, "화살표가 오른쪽을 향하므로 힘의 방향은 오른쪽이다."],
        ["화살표의 길이는 힘의 방향을 나타낸다.", 0, "화살표의 길이는 힘의 크기를 나타낸다. 방향은 화살표가 향하는 쪽으로 나타낸다."]]},

 {id:"m02",unit:U1,topic:"두 힘의 평형",pts:4,kind:"multi",
  stem:"그림은 줄다리기에서 A 모둠과 B 모둠이 줄을 양쪽으로 당기고 있는 모습을 나타낸 것이다. 줄 가운데의 리본은 움직이지 않고 정지해 있으며, A 모둠이 당기는 힘의 크기는 200 N이다.",fig:xpRope,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"줄이 정지해 있으면 두 힘이 <b>힘의 평형</b>: ① 크기가 같다 ② 방향이 반대 ③ 같은 직선 위.<br>한쪽 힘이 더 커지면 평형이 깨져 <b>더 큰 힘의 방향</b>으로 움직이기 시작해요.",
  opts:[["A 모둠이 200 N, B 모둠이 250 N으로 당기면 리본은 A 모둠 쪽으로 움직이기 시작한다.", 0, "더 큰 힘인 B 모둠 쪽으로 알짜힘 50 N이 작용하므로 B 모둠 쪽으로 움직이기 시작한다."],
        ["두 모둠이 당기는 힘은 같은 직선 위에서 서로 반대 방향으로 작용한다.", 1, "힘의 평형을 이루는 두 힘은 크기가 같고, 방향이 반대이며, 같은 직선 위에서 작용한다."],
        ["리본이 정지해 있으므로 줄에는 아무 힘도 작용하지 않는다.", 0, "줄에는 두 모둠의 힘이 작용하고 있다. 두 힘이 평형을 이루어 알짜힘이 0일 뿐이다."],
        ["줄에 작용하는 알짜힘의 크기는 400 N이다.", 0, "반대 방향의 두 힘은 빼야 한다. 200 N − 200 N = 0이다."],
        ["B 모둠이 당기는 힘의 크기는 200 N이다.", 1, "리본이 정지해 있으므로 두 힘은 평형을 이룬다. B 모둠의 힘은 A 모둠과 같은 200 N이다."]]},

 {id:"m03",unit:U1,topic:"중력 · 질량과 무게",pts:4,kind:"multi",
  stem:"표는 우주 비행사의 질량과 무게를 지구와 달에서 각각 측정한 결과를 나타낸 것이다. 달에서 중력의 크기는 지구에서의 1/6이다.",fig:xpMass,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"<b>질량</b>(kg)은 <b>어디에서나 같아요</b>. <b>무게</b>(N)는 중력의 크기라 달에서는 <b>÷ 6</b>.<br>중력의 방향은 그 천체의 <b>중심 방향</b>: 지구에서는 지구 중심, 달에서는 <b>달 중심</b>.",
  opts:[["㉠은 8이다.", 0, "질량은 장소가 바뀌어도 변하지 않는다. ㉠은 48이다. 6으로 나누는 것은 무게이다."],
        ["무게의 단위로는 kg을 쓴다.", 0, "무게는 힘의 크기이므로 단위는 N이다. kg은 질량의 단위이다."],
        ["달에서 우주 비행사의 질량을 윗접시저울로 재면 48 kg이다.", 1, "윗접시저울은 질량을 잰다. 질량은 달에서도 48 kg으로 같다."],
        ["달에서 우주 비행사에게 작용하는 중력의 방향은 달 중심 방향이다.", 1, "달에서는 달이 끌어당기는 중력이 작용하므로 달 중심 방향이다."],
        ["㉡은 78.4이다.", 1, "달에서의 무게는 지구에서의 1/6이므로 470.4 N ÷ 6 = 78.4 N이다."]]},

 {id:"m04",unit:U1,topic:"탄성력",pts:5,kind:"multi",
  stem:"그림과 같이 천장에 매단 용수철에 무게가 다른 추를 매달아 정지시키면서 용수철이 늘어난 길이를 측정한 결과를 표로 나타내었다. (단, 추의 무게와 용수철이 늘어난 길이는 항상 비례한다.)",fig:xpHang,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"추가 <b>정지</b>해 있으면 탄성력 = 추의 무게(힘의 평형).<br>표에서 <b>1.5 N에 4 cm</b>씩 늘어나요. 무게가 2배, 3배면 늘어난 길이도 2배, 3배.<br>탄성력의 방향은 용수철이 <b>원래 길이로 되돌아가려는 방향</b> — 아래로 늘어난 용수철은 추를 <b>위로</b> 당겨요.",
  opts:[["용수철이 7.5 cm 늘어나 정지해 있을 때 탄성력의 크기는 5 N이다.", 1, "7.5 cm는 3 cm의 2.5배이므로 2 N × 2.5 = 5 N이다. 정지해 있으므로 탄성력 = 추의 무게이다."],
        ["무게가 10 N인 추를 매달면 용수철은 15 cm 늘어난다.", 1, "2 N마다 3 cm씩 늘어난다. 10 N은 2 N의 5배이므로 3 cm × 5 = 15 cm이다."],
        ["추가 정지해 있을 때 용수철의 탄성력은 추의 무게보다 크다.", 0, "추가 정지해 있으면 탄성력과 중력이 평형을 이루어 크기가 같다."],
        ["용수철이 추에 작용하는 탄성력의 방향은 추에 작용하는 중력의 방향과 같다.", 0, "아래로 늘어난 용수철은 추를 위로 당긴다. 중력(아래)과 반대 방향이다."],
        ["용수철이 늘어난 길이와 탄성력의 크기는 반비례한다.", 0, "추의 무게(탄성력)가 2배가 되면 늘어난 길이도 2배가 되므로 비례한다."]]},

 {id:"m05",unit:U1,topic:"마찰력",pts:4,kind:"multi",
  stem:"다음은 마찰력의 크기에 영향을 주는 요인을 알아보는 실험이다.",fig:xpFric2,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"<b>한 가지 조건만 다른</b> 두 실험을 비교해요.<br>· 거칠기의 영향: 무게가 같고 <b>접촉면만</b> 다른 (가)와 (다)<br>· 무게의 영향: 접촉면이 같고 <b>무게만</b> 다른 (가)와 (나)<br>마찰력의 방향은 물체가 움직이는(움직이려는) 방향과 <b>반대</b>예요.",
  opts:[["(나)와 (다)를 비교하면 접촉면이 거칠수록 마찰력이 크다는 것을 알 수 있다.", 0, "(나)와 (다)는 무게와 접촉면이 모두 달라 한 가지 요인의 영향을 알 수 없다."],
        ["마찰력의 크기는 (가)에서 가장 크다.", 0, "눈금은 (가) 1.0 N, (나) 1.5 N, (다) 1.8 N으로 (가)에서 가장 작다."],
        ["나무 도막에 작용하는 마찰력의 방향은 용수철저울로 당기는 방향과 같다.", 0, "마찰력은 물체가 움직이려는 방향과 반대 방향으로 작용한다."],
        ["물체의 무게와 마찰력의 관계를 알아보려면 (가)와 (나)를 비교한다.", 1, "(가)와 (나)는 접촉면이 같고 무게(추를 올림)만 다르다. 1.0 N → 1.5 N으로 커졌다."],
        ["접촉면의 거칠기와 마찰력의 관계를 알아보려면 (가)와 (다)를 비교한다.", 1, "(가)와 (다)는 무게가 같고 접촉면(나무판·사포)만 다르다. 사포에서 1.0 N → 1.8 N으로 커졌다."]]},

 {id:"m06",unit:U1,topic:"부력",pts:5,kind:"multi",
  stem:"그림 (가)는 용수철저울에 추를 매단 모습을, (나)와 (다)는 추를 물에 각각 절반, 전부 잠기게 한 모습을 용수철저울의 눈금과 함께 나타낸 것이다. (단, 추는 바닥에 닿지 않는다.)",fig:xpBuoy2,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"<b>부력 = 공기 중의 눈금 − 물속의 눈금</b>. 저울의 눈금 자체는 부력이 아니에요!<br>잠긴 부피가 2배면 부력도 2배.<br>물에 넣어도 추의 <b>중력(무게)은 변하지 않아요</b>.",
  opts:[["(다)에서 추에 작용하는 부력의 크기는 4.8 N이다.", 0, "4.8 N은 저울의 눈금이다. 부력은 6.0 N − 4.8 N = 1.2 N이다."],
        ["(나)에서 추에 작용하는 부력의 크기는 0.6 N이다.", 1, "부력 = 6.0 N − 5.4 N = 0.6 N이다."],
        ["물에 잠긴 부피가 클수록 추에 작용하는 부력이 크다.", 1, "절반 잠긴 (나)보다 전부 잠긴 (다)에서 부력이 더 크다."],
        ["추에 작용하는 부력의 크기는 (다)가 (나)의 4배이다.", 0, "(다)는 1.2 N, (나)는 0.6 N이므로 2배이다."],
        ["추에 작용하는 중력의 크기는 (다)에서 가장 작다.", 0, "물에 잠겨도 추에 작용하는 중력은 변하지 않는다. 눈금이 줄어든 것은 부력 때문이다."]]},

 {id:"m07",unit:U1,topic:"알짜힘",pts:4,kind:"multi",
  stem:"표는 마찰이 없는 수평면에 정지해 있던 물체 (가)~(다)에 같은 직선 위에서 두 힘이 작용하는 경우를 나타낸 것이다.",fig:xmNet,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"같은 방향이면 <b>더하고</b>, 반대 방향이면 <b>큰 힘 − 작은 힘</b>(방향은 큰 힘 쪽).<br>알짜힘이 0이면 정지한 물체는 <b>계속 정지</b>해요.",
  opts:[["(다)에서 물체는 계속 정지해 있다.", 1, "크기가 같은 두 힘이 반대 방향으로 작용해 알짜힘이 0이다."],
        ["(나)에서 알짜힘의 크기는 10 N이다.", 0, "반대 방향이므로 빼야 한다. 7 N − 3 N = 4 N이다."],
        ["(나)에서 물체는 오른쪽으로 움직이기 시작한다.", 0, "7 N − 3 N = 4 N이고 방향은 더 큰 힘인 왼쪽이다. 왼쪽으로 움직이기 시작한다."],
        ["(가)에서 알짜힘은 오른쪽으로 6 N이다.", 1, "같은 방향이므로 더한다. 4 N + 2 N = 6 N, 오른쪽이다."],
        ["알짜힘의 크기는 (가)가 (나)보다 크다.", 1, "(가) 6 N, (나) 4 N이므로 (가)가 더 크다."]]},

 {id:"m08",unit:U1,topic:"운동 상태의 변화",pts:4,kind:"multi",
  stem:"다음은 일상생활에서 볼 수 있는 여러 가지 운동이다.",fig:xmMotion,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"속력과 방향을 <b>따로따로</b> 확인해요.<br>· ‘곧은’ + 빨라짐/느려짐 → <b>속력만</b><br>· ‘일정한 속력으로’ + 돈다 → <b>방향만</b><br>· 비스듬히 던진(찬) 공 → <b>둘 다</b>",
  opts:[["(나)와 (다)에서 물체에는 모두 알짜힘이 작용한다.", 1, "운동 상태(속력이나 방향)가 변하는 물체에는 알짜힘이 작용한다."],
        ["(다)에서 인공위성의 운동 방향은 계속 변한다.", 1, "지구 주위를 돌므로 운동 방향이 계속 바뀐다."],
        ["(가)는 속력과 운동 방향이 모두 변하는 운동이다.", 1, "그네는 곡선을 그리며 방향이 바뀌고, 아래로 갈 때 빨라지고 위로 갈 때 느려진다."],
        ["(다)는 속력이 일정하므로 운동 상태가 변하지 않는다.", 0, "속력은 일정하지만 운동 방향이 계속 바뀌므로 운동 상태가 변한다."],
        ["(나)는 운동 방향만 변하는 운동이다.", 0, "(나)는 곧은 도로에서 빨라지므로 방향은 그대로이고 속력만 변한다."]]},

 {id:"m09",unit:U1,topic:"여러 가지 힘 · 힘의 평형",pts:5,kind:"multi",
  stem:"다음은 정지해 있는 물체들의 모습이다.",fig:xmFloat,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"정지해 있으면 힘의 평형: (가) 중력 = <b>실이 당기는 힘</b>, (나) 중력 = <b>부력</b>.<br>사람이 올라타면 전체 무게가 커지고, 더 잠겨서 <b>부력도 커져야</b> 다시 정지해요.",
  opts:[["(가)에서 추에는 중력만 작용한다.", 0, "추에는 중력과 용수철의 탄성력이 함께 작용한다."],
        ["(나)에서 공에 작용하는 알짜힘은 0이다.", 1, "부력과 중력이 평형을 이루어 알짜힘이 0이므로 정지해 있다."],
        ["(나)에서 공에 작용하는 부력의 크기는 중력의 크기보다 크다.", 0, "떠서 정지해 있으므로 부력과 중력의 크기가 같다."],
        ["공에 작용하는 부력의 크기는 (다)가 (나)보다 크다.", 1, "동전의 무게만큼 전체 무게가 커졌는데도 정지해 있으므로 부력이 더 크다. 더 잠긴 것도 그 까닭이다."],
        ["(가)에서 추에 작용하는 탄성력과 중력은 힘의 평형을 이룬다.", 1, "추가 정지해 있으므로 위로 당기는 탄성력과 아래로 당기는 중력의 크기가 같다."]]},

 {id:"m10",unit:U2,topic:"압력",pts:4,kind:"multi",
  stem:"그림 (가)~(다)는 스펀지 위에 똑같은 벽돌을 서로 다른 방법으로 올려놓은 모습을 나타낸 것이다. (단, 스펀지가 눌린 정도는 나타내지 않았다.)",fig:xpBricks,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"<b>압력 = 누르는 힘 ÷ 면적</b>.<br>· 같은 물체는 뒤집어도 누르는 <b>힘이 같아요</b>. 물이 절반이면 힘이 작아요.<br>· 힘이 같으면 면적이 <b>좁을수록</b> 압력이 커요.<br>비교할 땐 <b>한 가지만 다른</b> 두 그림을 골라요.",
  opts:[["스펀지가 받는 압력은 (다)가 (가)보다 크다.", 1, "힘이 같고 (다)는 닿는 면적이 좁으므로 압력이 더 크다."],
        ["스펀지를 누르는 힘의 크기는 (가)와 (나)가 같다.", 0, "(나)는 벽돌 2개이므로 누르는 힘이 (가)의 2배이다."],
        ["스펀지를 누르는 힘의 크기는 (가)와 (다)가 같다.", 1, "같은 벽돌 1개이므로 놓는 방법이 달라도 누르는 힘(무게)이 같다."],
        ["스펀지가 받는 압력은 (나)가 (가)보다 작다.", 0, "(나)는 면적이 같고 누르는 힘이 2배이므로 압력이 더 크다."],
        ["(가)와 (나)를 비교하면 힘이 작용하는 면적과 압력의 관계를 알 수 있다.", 0, "(가)와 (나)는 면적이 같고 힘만 다르므로 힘과 압력의 관계를 알 수 있다."]]},

 {id:"m11",unit:U2,topic:"기체의 압력",pts:3,kind:"multi",
  stem:"그림은 뚜껑을 닫은 유리병 속에 들어 있는 기체 입자의 운동을 모형으로 나타낸 것이다. (단, 온도는 일정하고, 유리병의 부피는 변하지 않는다.)",fig:xtJar,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"기체 입자는 <b>모든 방향</b>으로 끊임없이 움직여요. 벽에 부딪쳐도 멈추지 않아요.<br>기체의 압력은 입자가 벽에 <b>충돌</b>해서 나타나고 <b>모든 방향</b>으로 작용해요.<br>기체를 <b>더 넣으면</b> 충돌 횟수가 늘어 압력이 <b>커져요</b>.",
  opts:[["기체 입자는 유리병의 위쪽으로만 운동한다.", 0, "기체 입자는 모든 방향으로 끊임없이 운동한다."],
        ["기체의 압력은 유리병 안쪽 벽의 아래쪽에만 작용한다.", 0, "입자가 모든 방향으로 충돌하므로 압력은 모든 방향으로 작용한다."],
        ["기체 입자는 유리병 안쪽 벽에 충돌한 뒤 운동을 멈춘다.", 0, "충돌한 뒤에도 방향을 바꾸어 계속 운동한다."],
        ["유리병에 같은 기체를 더 넣으면 기체의 압력은 작아진다.", 0, "입자 수가 많아져 충돌 횟수가 늘어나므로 압력은 커진다."],
        ["기체의 압력은 기체 입자가 유리병 안쪽 벽에 충돌하여 나타난다.", 1, "입자가 벽에 충돌하면서 벽을 밀기 때문에 압력이 나타난다."]]},

 {id:"m12",unit:U2,topic:"압력과 부피 · 입자 모형",pts:4,kind:"multi",
  stem:"그림 (가)는 끝을 막은 주사기 속에 기체가 들어 있는 모습을, (나)는 (가)의 피스톤을 잡아당겨 기체의 부피를 (가)의 2배로 늘린 모습을 입자 모형으로 나타낸 것이다. (단, 온도는 일정하다.)",fig:xg42,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"온도가 일정할 때 압력과 부피는 <b>반비례</b>: 부피 2배 → 압력 1/2배.<br>온도가 같으니 입자의 <b>운동 빠르기는 그대로</b>예요.<br>부피가 커지면 입자 사이 거리가 멀어지고, 벽에 <b>충돌하는 횟수가 줄어요</b>.",
  opts:[["기체의 압력은 (나)가 (가)의 1/2배이다.", 1, "온도가 일정할 때 압력과 부피는 반비례한다. 부피가 2배이면 압력은 1/2배이다."],
        ["같은 시간 동안 주사기 안쪽 벽에 기체 입자가 충돌하는 횟수는 (나)가 (가)보다 많다.", 0, "공간이 넓어져 충돌 횟수가 줄어든다. 그래서 압력이 작아진다."],
        ["기체 입자 사이의 거리는 (나)가 (가)보다 가깝다.", 0, "같은 수의 입자가 넓어진 공간에 퍼져 있으므로 거리가 멀다."],
        ["기체 입자의 수는 (나)가 (가)보다 많다.", 0, "끝을 막았으므로 입자 수는 같다."],
        ["기체 입자의 운동 빠르기는 (나)가 (가)보다 빠르다.", 0, "온도가 일정하므로 운동 빠르기는 같다."]]},

 {id:"m13",unit:U2,topic:"압력과 부피 · 감압 용기",pts:5,kind:"multi",
  stem:"그림 (가)는 공기를 조금 넣고 입구를 묶은 비닐봉지를 감압 용기에 넣은 모습을, (나)는 펌프로 용기 속 공기를 빼냈을 때 비닐봉지가 부푼 모습을 나타낸 것이다. (단, 온도는 일정하고, 비닐봉지 속 공기는 새어 나가지 않는다.)",fig:xtVac,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"① 공기를 빼면 봉지 <b>밖</b> 입자가 줄어 → 밖에서 누르는 압력 <b>감소</b><br>② 봉지가 부풀어 부피 증가 → 봉지 <b>속</b> 충돌 횟수 감소 → 속 압력도 <b>감소</b><br>③ 안팎 압력이 같아지면 멈춰요. 봉지 속 입자의 수·운동 빠르기는 그대로.",
  opts:[["비닐봉지 속 기체 입자의 수는 (나)가 (가)보다 많다.", 0, "입구를 묶었으므로 봉지 속 입자 수는 그대로이다."],
        ["용기 속 공기를 빼내면 비닐봉지 밖에서 비닐봉지를 누르는 기체의 압력이 작아진다.", 1, "용기 속(봉지 밖) 입자 수가 줄어 봉지 바깥 면에 충돌하는 횟수가 줄어든다."],
        ["비닐봉지 속 기체 입자의 운동 빠르기는 (나)가 (가)보다 빠르다.", 0, "온도가 일정하므로 운동 빠르기는 같다."],
        ["비닐봉지 속 기체의 압력은 (나)가 (가)보다 작다.", 1, "봉지가 부풀어 부피가 커졌으므로 온도가 일정할 때 압력은 작아진다."],
        ["같은 시간 동안 비닐봉지 안쪽 면에 기체 입자가 충돌하는 횟수는 (나)가 (가)보다 많다.", 0, "부피가 커져 충돌 횟수는 (나)가 더 적다."]]},

 {id:"m14",unit:U2,topic:"온도와 부피 · 자료 해석",pts:4,kind:"multi",
  stem:"표는 공기를 넣고 끝을 막은 주사기를 물이 든 비커에 넣고, 물의 온도를 높여 가며 주사기 속 기체의 부피를 측정한 결과를 나타낸 것이다. (단, 주사기 속 기체에 작용하는 압력은 일정하다.)",fig:xmCharles,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"압력이 일정할 때 온도가 높아지면 부피는 <b>일정한 양만큼씩</b> 늘어나요.<br>표에서 30 ℃마다 몇 mL씩 늘어나는지 먼저 찾아요.<br>온도(℃)가 2배가 되어도 부피는 2배가 되지 <b>않아요</b>. 사이 온도의 부피는 <b>앞뒤 값 사이</b>에 있어요.",
  opts:[["온도가 10 ℃에서 30 ℃로 3배가 되면 기체의 부피도 3배가 된다.", 0, "28.3 mL에서 30.3 mL로 2.0 mL 늘었을 뿐이다. 온도(℃)와 부피는 ‘몇 배’ 관계가 아니다."],
        ["온도가 40 ℃일 때 기체의 부피는 30.3 mL보다 크고 32.3 mL보다 작다.", 1, "40 ℃는 30 ℃와 50 ℃ 사이이므로 부피도 그 사이(31.3 mL)이다."],
        ["온도가 90 ℃이면 기체의 부피는 36.3 mL이다.", 1, "70 ℃의 34.3 mL에 2.0 mL를 더하면 36.3 mL이다."],
        ["온도가 20 ℃ 높아질 때마다 기체의 부피는 2.0 mL씩 일정하게 늘어난다.", 1, "28.3 → 30.3 → 32.3 → 34.3 mL로 20 ℃마다 2.0 mL씩 늘어난다."],
        ["온도가 높아질수록 기체의 부피는 작아진다.", 0, "압력이 일정할 때 온도가 높아지면 부피는 커진다."]]},

 {id:"m15",unit:U2,topic:"온도와 부피 · 입자 모형",pts:4,kind:"multi",
  stem:"그림 (가)는 피스톤이 자유롭게 움직이는 실린더 속에 기체가 들어 있는 모습을, (나)는 (가)의 실린더를 얼음물에 넣어 냉각한 뒤의 모습을 입자 모형으로 나타낸 것이다. 화살표의 길이는 기체 입자의 운동 빠르기를 나타낸다. (단, 압력은 일정하고, 기체는 새어 나가지 않는다.)",fig:xpCool,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"온도가 <b>낮아지면</b>: 입자의 운동이 <b>둔해져요</b>(화살표가 짧아짐) → 벽에 충돌하는 <b>세기가 약해져요</b> → 부피가 <b>작아져요</b>.<br>입자의 <b>수와 크기는 변하지 않아요</b>.",
  opts:[["기체 입자가 실린더 벽에 충돌하는 세기는 (나)가 (가)보다 약하다.", 1, "운동이 둔해져 약하게 충돌하므로 피스톤이 내려가 부피가 작아졌다."],
        ["기체 입자의 크기가 작아져서 기체의 부피가 줄어든다.", 0, "입자의 크기는 변하지 않는다. 입자 운동이 둔해져 부피가 줄어든다."],
        ["기체 입자 사이의 거리는 (나)가 (가)보다 멀다.", 0, "부피가 작아졌으므로 입자 사이의 거리는 (나)가 더 가깝다."],
        ["기체 입자의 운동은 (나)가 (가)보다 활발하다.", 0, "냉각되어 화살표가 짧아졌으므로 (나)의 운동이 더 둔하다."],
        ["기체 입자의 수와 크기는 (가)와 (나)가 같다.", 1, "새어 나가지 않았으므로 수가 같고, 온도가 변해도 입자의 크기는 변하지 않는다."]]},

 {id:"m16",unit:U2,topic:"온도와 부피 · 생활 속 현상",pts:4,kind:"multi",
  stem:"바람을 넣고 마개를 닫은 튜브를 햇볕이 강한 곳에 두었더니 튜브가 팽팽해졌다. 튜브가 팽팽해지는 동안 튜브 속 기체에 일어나는 변화에 대한 설명이다. (단, 튜브 속 기체는 새어 나가지 않는다.)",
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"차가운 곳에서는 순서대로: ① 온도가 <b>낮아져요</b> ② 입자의 운동이 <b>둔해져요</b> ③ 안쪽 면에 <b>약하게, 덜 자주</b> 충돌해요 ④ 안에서 미는 압력이 작아져 바깥 공기에 눌려 <b>찌그러져요</b>.<br>입자의 <b>수는 그대로</b>예요(새어 나가지 않았으니까).",
  opts:[["기체 입자 하나하나의 크기가 커진다.", 0, "온도가 높아져도 입자의 크기는 변하지 않는다."],
        ["기체 입자의 수가 많아진다.", 0, "기체가 새어 나가거나 들어오지 않으므로 입자 수는 그대로이다."],
        ["기체 입자의 운동이 활발해진다.", 1, "햇볕에 온도가 높아져 입자의 운동이 활발해진다."],
        ["기체 입자가 튜브 안쪽 면에 충돌하는 세기가 강해진다.", 1, "운동이 활발한 입자는 더 세게 충돌하여 튜브를 밖으로 밀어낸다."],
        ["튜브 속 기체의 압력이 작아져서 튜브가 팽팽해진다.", 0, "안에서 미는 힘이 커져서 팽팽해진다. 압력이 작아지면 오히려 쭈그러든다."]]},

 {id:"m17",unit:U2,topic:"압력·온도와 부피 종합",pts:5,kind:"multi",
  stem:"다음은 일상생활에서 기체의 부피가 변하는 현상이다. (단, (가)에서 온도 변화는 고려하지 않는다.)",fig:xmGasLife,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"먼저 <b>무엇이 바뀌었는지</b> 찾아요.<br>· 압력이 바뀜(깊은 물속, 높은 산, 감압 용기) → 입자의 <b>운동 빠르기는 그대로</b><br>· 온도가 바뀜(햇볕, 냉장고, 뜨거운 물) → 운동 빠르기가 <b>변해요</b><br>부피가 커지면 입자 사이 거리가 <b>멀어지고</b>, 작아지면 <b>가까워져요</b>.",
  opts:[["(가)는 과자 봉지 밖의 압력이 작아져서 부피가 커지는 현상이다.", 1, "높은 곳은 기압이 낮아 봉지를 누르는 압력이 작아지므로 봉지가 부푼다."],
        ["(다)에서 풍선 속 기체 입자의 수가 줄어든다.", 0, "풍선 속 입자 수는 그대로이고, 온도가 낮아져 운동이 둔해졌기 때문에 쭈그러든다."],
        ["기체 입자 사이의 거리가 멀어지는 현상은 (가)와 (나)이다.", 1, "부피가 커지는 (가)와 (나)에서 입자 사이의 거리가 멀어진다."],
        ["(가)에서 과자 봉지 속 기체 입자의 운동이 활발해진다.", 0, "온도 변화를 고려하지 않으므로 운동 빠르기는 그대로이다."],
        ["(나)와 (다)는 모두 온도에 따른 기체의 부피 변화로 설명할 수 있다.", 1, "(나)는 온도가 높아져서, (다)는 온도가 낮아져서 부피가 변한다."]]},

 {id:"m18",unit:U3,topic:"자전과 일주 운동",pts:3,kind:"multi",
  stem:"그림 (가)~(라)는 우리나라에서 동쪽, 서쪽, 남쪽, 북쪽 하늘을 오랫동안 찍은 사진을 순서 없이 나타낸 것이고, 화살표는 별이 움직인 방향이다.",fig:M.xfTrails,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"· <b>동쪽</b>: 오른쪽 위로 비스듬히 떠올라요. · <b>서쪽</b>: 오른쪽 아래로 비스듬히 져요.<br>· <b>남쪽</b>: 지평선과 나란히 왼쪽(동)→오른쪽(서). · <b>북쪽</b>: 북극성 중심 <b>시계 반대 방향</b>.",
  opts:[["(라)에서 별은 서쪽에서 동쪽으로 이동한다.", 0, "남쪽 하늘에서 별은 동쪽(왼쪽)에서 서쪽(오른쪽)으로 이동한다."],
        ["별의 일주 운동은 지구의 자전 때문에 나타난다.", 1, "지구가 서쪽에서 동쪽으로 자전하기 때문에 나타나는 겉보기 운동이다."],
        ["(가)는 서쪽 하늘의 모습이다.", 1, "별이 오른쪽 아래로 비스듬히 지므로 서쪽 하늘이다."],
        ["(다)는 서쪽 하늘의 모습이다.", 0, "별이 오른쪽 위로 비스듬히 떠오르므로 동쪽 하늘이다."],
        ["(나)에서 별은 북극성을 중심으로 시계 방향으로 회전한다.", 0, "북쪽 하늘의 별은 시계 반대 방향으로 회전한다."]]},

 {id:"m19",unit:U3,topic:"공전과 연주 운동",pts:4,kind:"multi",
  stem:"그림은 태양 주위를 공전하는 지구의 위치 A~D와 황도 12궁을 나타낸 것이다. 그림의 ○월은 그 달에 태양이 있는 쪽의 별자리를 나타낸다.",fig:M.xfRing,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"① 지구 → 태양 방향으로 선을 그어 <b>태양 너머</b> 별자리 = 태양이 있는 쪽 별자리 (낮에 떠 있어 못 봐요)<br>② 그 <b>반대쪽</b> 별자리 = <b>한밤중 남쪽 하늘</b>에서 보이는 별자리<br>지구가 도는 차례대로 태양 쪽 별자리도 바뀌어요.",
  opts:[["지구가 A에 있을 때 태양은 물병자리 쪽에 있는 것처럼 보인다.", 1, "A에서 태양 너머에 물병자리가 있다."],
        ["지구가 A에 있을 때 한밤중 남쪽 하늘에서 사자자리를 볼 수 있다.", 1, "한밤중 남쪽 하늘에는 태양의 반대쪽인 사자자리가 보인다."],
        ["태양이 별자리 사이를 이동하는 것처럼 보이는 것은 지구의 자전 때문이다.", 0, "지구의 공전 때문이다(연주 운동). 자전은 하루 동안의 일주 운동을 만든다."],
        ["지구가 B에 있을 때 한밤중 남쪽 하늘에서 황소자리를 볼 수 있다.", 0, "B에서 황소자리는 태양 쪽이라 볼 수 없다. 한밤중에는 반대쪽 전갈자리가 보인다."],
        ["지구가 D에 있을 때 태양은 전갈자리 쪽에 있는 것처럼 보인다.", 1, "D에서 태양 너머에 전갈자리가 있다."]]},

 {id:"m20",unit:U3,topic:"달의 위상",pts:4,kind:"multi",
  stem:"그림은 북극 위에서 내려다본 달의 공전 궤도와 달의 위치 ㉮~㉵를 나타낸 것이다. 햇빛은 오른쪽에서 비친다.",fig:M.xfPhase8,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"· 태양 쪽(㉵): <b>삭</b> · 태양 반대쪽(㉱): <b>망</b>(보름달)<br>· 위쪽(㉯): <b>상현</b> — 오른쪽이 둥근 반달, 음력 7~8일<br>· 아래쪽(㉳): <b>하현</b> — <b>왼쪽</b>이 둥근 반달, 음력 22~23일<br>삭 → 상현 → 망: 밝은 부분이 커지고, 망 → 하현 → 삭: 작아져요.",
  opts:[["달이 ㉳에 있을 때는 음력 7~8일경이다.", 0, "㉳는 하현으로 음력 22~23일경이다. 음력 7~8일경은 상현(㉯)이다."],
        ["달이 ㉲에서 ㉳를 거쳐 ㉴로 이동하는 동안 밝은 부분은 점점 커진다.", 0, "망을 지나 삭으로 가는 동안이므로 밝은 부분은 점점 작아진다."],
        ["달이 ㉱에 있을 때 지구에서 보름달이 보인다.", 1, "태양의 반대쪽이므로 망(보름달)이다."],
        ["달이 ㉵에 있을 때 달의 위상은 삭이다.", 1, "태양과 지구 사이에 있으므로 삭이다."],
        ["달이 ㉯에 있을 때 지구에서는 왼쪽이 둥근 반달로 보인다.", 0, "㉯는 상현이므로 오른쪽이 둥근 반달이다."]]},

 {id:"m21",unit:U3,topic:"일식",pts:3,kind:"multi",
  stem:"그림은 일식이 일어날 때 태양, 달, 지구의 위치 관계를 나타낸 것이다. A~C는 지구 표면의 지역이다.",fig:M.xfSolarABC,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"일식은 <b>달의 그림자</b>가 닿는 <b>일부 지역에서만</b> 보여요. 낮이라도 그림자 밖이면 못 봐요.<br>· 진한 그림자: <b>개기 일식</b> · 옅은 그림자: <b>부분 일식</b><br>· 일식 때 태양은 <b>오른쪽부터</b> 가려져요. (월식 때 달은 왼쪽부터!)",
  opts:[["일식은 태양 – 지구 – 달 순서로 일직선에 놓일 때 일어난다.", 0, "그것은 월식의 배열이다. 일식은 태양 – 달 – 지구이다."],
        ["일식은 달이 지구의 그림자 속에 들어가는 현상이다.", 0, "그것은 월식이다. 일식은 달이 태양을 가리는 현상이다."],
        ["A에서는 개기 일식을 볼 수 있다.", 0, "A는 옅은 그림자 속이라 부분 일식을 볼 수 있다. 개기 일식은 B이다."],
        ["C는 낮이므로 C에서도 일식을 볼 수 있다.", 0, "C는 달의 그림자 밖이어서 일식을 볼 수 없다."],
        ["이때 달의 위상은 삭이다.", 1, "일식은 태양 – 달 – 지구 순으로 놓일 때 일어나므로 삭이다."]]},

 {id:"m22",unit:U3,topic:"월식",pts:5,kind:"multi",
  stem:"그림은 지구 주위를 공전하는 달의 위치 ①~⑤와 지구의 그림자를 나타낸 것이다.",fig:M.xfEclPos,
  q:"이에 대한 설명으로 옳은 것을 모두 고르면?",
  learn:"<b>월식</b>: 태양 – 지구 – 달(<b>망</b>), 달이 <b>지구의 그림자</b> 속에 들어가요.<br>· 달 전체가 그림자 속: <b>개기 월식</b> — 사라지지 않고 <b>붉게</b> 보여요.<br>· 일부만: <b>부분 월식</b><br>· 월식 때 달은 <b>왼쪽부터</b> 어두워져요.",
  opts:[["달이 위치 ①과 ③에 있을 때 부분 월식이 일어난다.", 1, "달의 일부만 그림자 속에 들어가 있다."],
        ["달이 위치 ②에 있을 때 개기 월식이 일어나며, 달은 붉게 보인다.", 1, "달 전체가 지구의 그림자 속에 들어가지만 완전히 사라지지 않고 붉게 보인다."],
        ["달이 위치 ⑤에 있을 때 월식이 일어날 수 있다.", 0, "⑤는 태양과 지구 사이(삭)이므로 일식이 일어날 수 있는 위치이다."],
        ["월식은 지구에서 밤인 지역 어디에서나 볼 수 있다.", 1, "달 자체가 어두워지는 현상이므로 달이 보이는 밤인 지역 어디서나 볼 수 있다."],
        ["월식이 진행될 때 달은 오른쪽부터 어두워진다.", 0, "달이 서쪽에서 동쪽으로 공전하며 그림자에 들어가므로 왼쪽부터 어두워진다."]]}
];
/* 번호 섞기: 시험·연습실 3과 다른 차례 */
var ORDER=["m21", "m19", "m10", "m18", "m01", "m04", "m15", "m07", "m13", "m17", "m22", "m14", "m12", "m09", "m03", "m08", "m11", "m05", "m02", "m06", "m20", "m16"];
XQ.sort(function(a,b){return ORDER.indexOf(a.id)-ORDER.indexOf(b.id);});
XQ.forEach(function(q){q.keys=[];q.ans=q.opts.reduce(function(m,o,i){return m|(o[1]?1<<i:0);},0);});
var XTOPICS=[U1,U2,U3];
var XTOTAL=XQ.reduce(function(a,q){return a+q.pts;},0);

var XN=[
 {id:"e1",topic:"기체의 압력과 부피 · 실험",pts:5,
  stem:"다음은 온도가 일정할 때 기체의 압력과 부피 관계를 알아보기 위해 주사기와 압력 센서로 실험한 과정과 결과이다.",
  fig:xmSyr,
  learn:"<b>(1)</b> 표의 값마다 <b>압력 × 부피</b>를 곱해 보세요: 1.0 × 120, 1.5 × 80 … 모두 같으면 <b>반비례</b>.<br>모르는 압력을 x로 두고 <b>압력 × 부피 = 일정</b>으로 식을 세워요: <b>1.0 × 120 = x × 30</b> → x = 4.<br>답은 ‘읽은 값(근거) → 관계 → 식 → 답(단위)’ 순서로 써요.<br><b>(2)</b> 피스톤은 <b>안에서 미는 압력</b>(실린더 속 기체)과 <b>밖에서 누르는 압력</b>(손을 떼면 대기압 1기압만)을 함께 받아요. <b>더 큰 쪽</b>으로 밀리고, 두 압력이 <b>같아지면</b> 멈춰요.",
  subs:[{q:"표의 측정값을 근거로 기체의 압력과 부피 사이의 관계를 서술하고, 피스톤을 더 눌러 기체의 부피가 30 mL가 되었을 때 기체의 압력이 몇 기압인지 풀이 과정과 함께 구하시오.",pts:3,type:"text",ph:"표에서 압력이 1.0기압일 때 부피는 120 mL, … 이므로 압력과 부피는 … 압력 × 부피 = 일정이므로 1.0 × 120 = x × 30, x = …",
         cond:["표에서 읽은 값을 근거로 쓸 것","답에 단위를 쓸 것"],
         spec:{min:40,groups:[{name:"반비례 (압력 × 부피 일정)",words:["반비례","곱","일정"]},{name:"표의 값(120 mL, 1.0기압 등)",words:["120","80","60","40"]},{name:"답 4기압",words:["4기압","4 기압","4.0기압","4.0 기압"]}]}},
        {q:"측정 순서 4에서 피스톤을 누르던 손을 떼었더니 피스톤이 바깥으로 밀려 나왔다. 그 까닭을 실린더 속 기체의 압력과 대기압을 비교하여 서술하고, 피스톤이 멈출 때 기체의 부피가 몇 mL인지 쓰시오. (단, 피스톤의 마찰은 무시하고, 대기압은 1기압이다.)",pts:2,type:"text",ph:"주사기 속 기체의 압력은 …기압으로 대기압보다 … 때문에 … 부피는 … mL가 될 때까지 …",
         cond:["두 압력의 크기를 비교하여 쓸 것","부피를 단위와 함께 쓸 것"],
         spec:{min:30,groups:[{name:"주사기 속 압력(3기압)이 대기압(1기압)보다 큼",words:["크","높"]},{name:"두 압력이 같아질 때까지",words:["같아","같을"]},{name:"부피 120 mL",words:["120"]}]}}],
  keys:[],
  model:["표에서 압력이 1.0기압일 때 부피는 120 mL, 1.5기압일 때 80 mL, 2.0기압일 때 60 mL, 3.0기압일 때 40 mL로, 압력이 커질수록 부피가 작아지고 압력과 부피를 곱한 값이 120으로 일정하다. 따라서 기체의 압력과 부피는 반비례한다(압력 × 부피 = 일정). 부피가 30 mL일 때 압력을 x기압이라 하면, 1.0 × 120 = x × 30, x = 120 ÷ 30 = 4이므로 압력은 4기압이다.",
         "측정 순서 4에서 주사기 속 기체의 압력은 3.0기압인데, 손을 떼면 피스톤을 누르는 압력은 대기압(1기압)뿐이다. 기체의 압력이 더 크기 때문에 기체가 피스톤을 바깥으로 밀어낸다. 부피가 커지면 압력이 작아지고, 두 압력이 같아지는 1기압이 될 때 피스톤이 멈춘다. 이때 부피를 V라 하면 3.0 × 40 = 1 × V, V = 120이므로 부피는 120 mL이다."],
  rubric:[["(1) 표의 값을 근거로 압력이 커지면 부피가 작아짐을 씀",1],["(1) 압력과 부피가 반비례(압력 × 부피 일정)함을 씀",1],["(1) 1.0 × 120 = x × 30 처럼 식을 세워 4기압을 단위와 함께 구함",1],["(2) 주사기 속 기체의 압력이 대기압보다 크기 때문임을 씀",1],["(2) 두 압력이 같아지는 120 mL에서 멈춤을 씀",1]],
  ai:""},
 {id:"e2",topic:"자전과 일주 운동",pts:5,
  stem:"그림은 어느 날 밤 북쪽 하늘에서 카시오페이아자리를 오후 8시와 그로부터 몇 시간 뒤에 관측하여, 그 위치를 순서 없이 A, B로 나타낸 것이다.",
  fig:M.xfNorthCass,
  learn:"북쪽 하늘의 별은 북극성을 중심으로 <b>시계 반대 방향</b>으로 돌아요 → 먼저 본 위치에서 시계 반대 방향으로 간 곳이 나중 위치.<br>1시간에 <b>15°</b>. 걸린 시간 = 각도 ÷ 15°, 나중 시각 = 처음 시각 + 걸린 시간.<br>까닭: 지구가 <b>서쪽에서 동쪽으로 자전</b>하기 때문에 생기는 <b>겉보기 운동</b>.",
  subs:[{q:"A와 B 중 오후 8시에 관측한 위치를 고르시오.",pts:1,type:"pick",picks:[["오후 8시의 위치",["A","B"],"B"]]},
        {q:"나중에 관측한 시각이 몇 시인지 풀이 과정과 함께 구하시오.",pts:2,type:"text",ph:"별은 1시간에 ○°씩 회전하고, A와 B 사이의 각도는 ○°이므로 …",
         cond:["별이 1시간 동안 회전하는 각도를 이용한 풀이 과정을 쓸 것"],
         spec:{min:15,link:false,groups:[{name:"1시간에 15°",words:["15"]},{name:"60° → 4시간",words:["4시간","4 시간","네 시간"]},{name:"밤 12시(자정)",words:["12시","자정","0시"]}]}},
        {q:"카시오페이아자리가 이와 같이 움직이는 것처럼 보이는 까닭을 지구의 운동과 그 방향을 포함하여 설명하시오.",pts:2,type:"text",ph:"지구가 …",
         cond:["지구의 운동과 그 방향을 포함할 것"],
         spec:{min:30,groups:[{name:"지구의 자전",words:["자전"]},{name:"자전 방향 (서쪽에서 동쪽)",words:["서쪽에서 동쪽","서에서 동","서→동"]},{name:"겉보기 운동",words:["겉보기","것처럼","실제로 움직이는 것이 아니","실제로 움직이지"]}]}}],
  keys:[],
  model:["B","별은 1시간에 15°씩 회전한다. A와 B 사이의 각도는 60°이므로 60° ÷ 15° = 4시간이 지났다. 따라서 나중에 관측한 시각은 오후 8시 + 4시간 = 밤 12시(자정)이다.","지구가 자전축을 중심으로 서쪽에서 동쪽으로 자전하기 때문에, 카시오페이아자리가 북극성을 중심으로 시계 반대 방향으로 도는 것처럼 보인다. 별이 실제로 움직이는 것이 아니라 겉보기 운동이다."],
  rubric:[["(1) 오후 8시의 위치 B",1],["(2) 1시간에 15°, 60° ÷ 15° = 4시간 풀이",1],["(2) 나중 시각 밤 12시(자정)",1],["(3) 지구가 자전함",1],["(3) 서쪽에서 동쪽으로 자전함",1]],
  ai:""}];

let XS={exam:{},essay:{},xfull:{},pts:0,log:[]};
let XMARK={},XCUT={},XFOUND={},XMISS={},XMODE=null,XCUR=0,XPAPER=null,XRE={};   /* 화면 상태 — 저장 안 함 */
let XNCUR=0,XND={},XNRE={},XNCK={};
const XN_PTS=3;
const XLINKS=/(때문|따라서|그러므로|왜냐하면|그래서|이므로|으므로)/;
/* 🎉 연습 완료 팡파레 — 선택형을 모두 풀었을 때 한 번 울린다 (색종이 + 짧은 소리 + 축하 글) */
function xFanfare(title,sub){try{
 if(document.getElementById('xFanBox'))return;
 var box=document.createElement('div');box.id='xFanBox';box.setAttribute('role','alertdialog');box.setAttribute('aria-label',title);
 box.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(10,18,40,.55);padding:20px';
 box.innerHTML='<canvas style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none"></canvas><div style="position:relative;background:#fff;color:#16223a;border-radius:22px;padding:26px 24px;max-width:420px;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.35);font-family:inherit"><div style="font-size:54px;line-height:1.1">🎉🎺🎉</div><div style="font-size:23px;font-weight:800;margin:10px 0 6px;word-break:keep-all"></div><div style="font-size:16px;color:#46546e;word-break:keep-all"></div><button type="button" style="margin-top:18px;border:0;background:#16223a;color:#fff;font:inherit;font-size:16px;font-weight:700;border-radius:12px;padding:11px 26px;cursor:pointer">고마워요!</button></div>';
 var d=box.children[1];d.children[1].textContent=title;d.children[2].textContent=sub||'끝까지 해낸 너, 정말 멋져!';
 document.body.appendChild(box);
 var done=false,raf=0;function close(){if(done)return;done=true;cancelAnimationFrame(raf);if(box.parentNode)box.parentNode.removeChild(box);}
 d.children[3].onclick=close;box.onclick=function(e){if(e.target===box)close();};try{d.children[3].focus();}catch(e){}
 /* 소리: 짧은 상승 화음. 소리를 낼 수 없는 기기에서는 조용히 넘어간다 */
 try{var AC=window.AudioContext||window.webkitAudioContext;if(AC){var ac=new AC(),t0=ac.currentTime+0.05;
  [[523.25,0,.16],[659.25,.16,.16],[783.99,.32,.16],[1046.5,.48,.5],[783.99,.48,.5],[659.25,.48,.5]].forEach(function(n){var o=ac.createOscillator(),g=ac.createGain();o.type='triangle';o.frequency.value=n[0];
   g.gain.setValueAtTime(0.0001,t0+n[1]);g.gain.exponentialRampToValueAtTime(0.16,t0+n[1]+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t0+n[1]+n[2]);o.connect(g);g.connect(ac.destination);o.start(t0+n[1]);o.stop(t0+n[1]+n[2]+0.05);});
  setTimeout(function(){try{ac.close();}catch(e){}},1800);}}catch(e){}
 /* 색종이 */
 var still=false;try{still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;}catch(e){}
 if(!still){var cv=box.children[0],cx=cv.getContext('2d'),W=cv.width=window.innerWidth,H=cv.height=window.innerHeight,C=['#ff6b6b','#ffd66b','#5fd38d','#5aa9ff','#b98cff','#ff9f43'],P=[];
  for(var i=0;i<140;i++)P.push({x:Math.random()*W,y:-20-Math.random()*H*0.6,w:6+Math.random()*7,h:8+Math.random()*8,vx:-1.5+Math.random()*3,vy:2+Math.random()*3.5,r:Math.random()*6.3,vr:-0.2+Math.random()*0.4,c:C[i%C.length]});
  var t=0;(function step(){if(done)return;cx.clearRect(0,0,W,H);P.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.fillRect(-p.w/2,-p.h/2,p.w,p.h);cx.restore();});
   if(++t<260)raf=requestAnimationFrame(step);else cx.clearRect(0,0,W,H);})();}
 setTimeout(close,12000);
}catch(e){}}
/* ── 연습 완료: 팡파레 + 완료 암호(세 단원을 모두 마치면 정기시험 연습실이 열린다) ── */
const XU={k:'final2n',nm:'정기시험 연습실 2'};
function xUnitCode(u,c,n){const s={force:1373,gas:2741,moon:4217}[u]||0;return String(((Number(c)*131+Number(n)*977+s)*7919)%9000+1000);}
function xDoneMark(){try{
 if(xDemo()||!me||!/^\d+$/.test(String(me.cls))||!/^\d+$/.test(String(me.num)))return null;
 const ex=XS.exam||{}; if(!XQ.every(q=>ex[q.id]&&ex[q.id].ok))return null;
 const c=Number(me.cls),n=Number(me.num),id=XU.k+'|'+c+'|'+n,code=XU.k==='final'?'':xUnitCode(XU.k,c,n);let first=false;
 try{const o=JSON.parse(localStorage.getItem('g1_done')||'{}')||{};if(!o[id]){o[id]=1;first=true;localStorage.setItem('g1_done',JSON.stringify(o));}}catch(e){}
 if(first)setTimeout(()=>xFanfare(XU.nm+' 완료!',code?'완료 암호 '+code+' — 정기시험 연습실을 여는 열쇠예요. 끝까지 해낸 너, 정말 멋져!':'세 단원을 모두 끝냈어. 끝까지 해낸 너, 정말 멋져!'),600);
 return {code};}catch(e){return null;}}
function xDoneBar(){const d=xDoneMark();if(!d)return '';
 return `<div style="background:#eaf8ef;border:2px solid #2f9e63;color:#135c36;border-radius:12px;padding:10px 14px;margin:0 0 10px;font-size:15px;line-height:1.5">🎉 <b>${XU.nm} 완료!</b> ${d.code?`완료 암호 <b style="font-size:19px;letter-spacing:.12em;background:#fff;border-radius:6px;padding:1px 8px">${d.code}</b><br><span style="font-size:13.5px">다른 기기에서 <b>정기시험 연습실</b>을 열 때 이 암호를 넣어요. 이 기기에서는 자동으로 열려요.</span>`:'끝까지 해낸 너, 정말 멋져!'}</div>`;}
/* ── 복습 회차: 1차 = 처음 풀이(exam). 선택형을 다 풀면 '처음부터 다시 풀기'로 2차, 3차… 를 rd[]에 따로 기록한다.
   회차 점수 = 그 회차에서 처음 시도에 맞힌 문항의 배점 합 (선생님 현황판에 1차·2차… 점수로 보인다) */
function xRdCur(){const r=XS.rd||[],L=r[r.length-1];return L&&!L.end?L:null;}
function xRdScore(ex){let s=0,d=0;XQ.forEach(q=>{const v=ex&&ex[q.id];if(v&&v.ok){d++;if(v.t===1&&!v.gv)s+=q.pts;}});return {s:s,d:d};}
function xRdTot(){return XQ.reduce((a,q)=>a+q.pts,0);}
function xRdSync(){const R=xRdCur();if(!R)return;if(XQ.every(q=>R.exam[q.id]&&R.exam[q.id].ok)){R.end=R.end||Date.now();return;}XQ.forEach(q=>{const v=R.exam[q.id];if(!(v&&v.ok))XRE[q.id]=1;});}
function xReBar(){const ex=XS.exam||{},one=xRdScore(ex);if(!one.d)return '';xRdSync();
 const all=XQ.every(q=>ex[q.id]&&ex[q.id].ok),R=xRdCur(),rd=XS.rd||[],tot=xRdTot();
 const parts=[`1차 <b>${one.s}점</b>`+(all?'':` <small>(${one.d}/${XQ.length}문항)</small>`)].concat(rd.map((r,k)=>{const c=xRdScore(r.exam);return `${k+2}차 <b>${c.s}점</b>`+(r.end?'':` <small>(푸는 중 ${c.d}/${XQ.length})</small>`);}));
 let h=`<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;background:#f3f6fb;border:1px solid #d7deea;color:#16223a;border-radius:12px;padding:9px 12px;margin:0 0 10px;font-size:14.5px;line-height:1.5"><span>📒 ${parts.join(' · ')} <small style="color:#5a6873">/ ${tot}점</small></span>`;
 if(R)h+=`<span style="color:#1f5fb8;font-weight:700">🔁 ${rd.length+1}차 복습 중 — 처음 시도에 맞힌 문항만 점수가 돼요</span>`;
 else if(all)h+=`<button type="button" data-xall="1" style="margin-left:auto;border:0;background:#16223a;color:#fff;font:inherit;font-weight:700;border-radius:10px;padding:8px 14px;cursor:pointer">🔁 처음부터 다시 풀기 (${rd.length+2}차 복습)</button>`;
 else h+=`<span style="color:#5a6873;font-size:13px">선택형을 모두 풀면 처음부터 다시 풀 수 있어요</span>`;
 return h+`</div>`;}
function xRdStart(){const ex=XS.exam||{};if(xRdCur()||!XQ.every(q=>ex[q.id]&&ex[q.id].ok))return;
 XS.rd=XS.rd||[];XS.rd.push({exam:{},st:Date.now()});
 XQ.forEach(q=>{XRE[q.id]=1;XMARK[q.id]={};XCUT[q.id]={};XFOUND[q.id]=new Set();XMISS[q.id]=0;});
 XMODE="step";XCUR=0;xSave();renderExamPrac();if(typeof xTopScroll==="function")xTopScroll();else window.scrollTo(0,0);}
function xRdPick(id,ok){const R=xRdCur();if(!R||!XRE[id])return;const v=R.exam[id]||{t:0};if(v.ok)return;v.t=(v.t||0)+1;if(ok)v.ok=1;R.exam[id]=v;
 if(XQ.every(q=>R.exam[q.id]&&R.exam[q.id].ok)){R.end=Date.now();const n=XS.rd.length+1,sc=xRdScore(R.exam).s;setTimeout(()=>xFanfare(n+'차 복습 완료!','이번 점수 '+sc+'점 / '+xRdTot()+'점. 다시 풀수록 진짜 내 것이 돼!'),700);}
 xSave();}
document.addEventListener("click",function(e){const b=e.target&&e.target.closest&&e.target.closest("[data-xall]");if(b)xRdStart();});
/* ── 여러 기기의 연습 기록 합치기: 문항마다 더 나은 기록을 남긴다 (맞힘 > 처음에 맞힘 > 적은 시도) ── */
function xMergeRec(a,b){
 if(!a||typeof a!=="object")return b||null; if(!b||typeof b!=="object")return a;
 var better=function(x,y){if(!x)return y;if(!y)return x;if(!!x.ok!==!!y.ok)return x.ok?x:y;
  if(x.ok){var fx=x.t===1&&!x.gv,fy=y.t===1&&!y.gv;if(fx!==fy)return fx?x:y;return (x.t||0)<=(y.t||0)?x:y;}return (x.t||0)>=(y.t||0)?x:y;};
 var mex=function(p,q){p=p||{};q=q||{};var o={};Object.keys(p).concat(Object.keys(q)).forEach(function(k){o[k]=better(p[k],q[k]);});return o;};
 var o=Object.assign({},b,a);
 o.exam=mex(a.exam,b.exam); o.essay=mex(a.essay,b.essay);
 var fa=a.xfull||{},fb=b.xfull||{},big=(fa.n||0)>=(fb.n||0)?fa:fb;
 o.xfull=Object.assign({},big); if(!o.xfull.a1&&(fa.a1||fb.a1))o.xfull.a1=fa.a1||fb.a1; if(fa.best!=null||fb.best!=null)o.xfull.best=Math.max(fa.best||0,fb.best||0); if(fa.first!=null||fb.first!=null)o.xfull.first=fa.first!=null?fa.first:fb.first;
 var ra=a.rd||[],rb=b.rd||[];o.rd=[];
 for(var k=0;k<Math.max(ra.length,rb.length);k++){var x=ra[k],y=rb[k];if(!x||!y){o.rd.push(x||y);continue;}
  o.rd.push({st:x.st||y.st,exam:mex(x.exam,y.exam),end:x.end||y.end});}
 o.pts=Math.max(a.pts||0,b.pts||0);
 if(Array.isArray(a.log)||Array.isArray(b.log))o.log=((a.log||[]).length>=(b.log||[]).length?a.log:b.log)||[];
 return o;}
function xDemo(){return !!(TEACHER||GUEST||!me||!me.cls);}
function xKey(){return 'test2n_xprac_'+(me&&me.cls?me.cls+'-'+me.num:'guest');}
function xFresh(){return {exam:{},essay:{},xfull:{},pts:0,log:[]};}
function xLoadState(){
 if(xDemo()){XS=xFresh();return;}
 var g=G.getX&&G.getX(),l=null;try{l=JSON.parse(localStorage.getItem(xKey())||'null');}catch(e){}
 /* 서버 기록(다른 기기에서 푼 것)과 이 기기 기록을 문항별로 합친다 */
 XS=Object.assign(xFresh(),xMergeRec(l,g)||{});if(!Array.isArray(XS.log))XS.log=[];
 /* 합친 결과가 어느 한쪽과 다르면 이 기기와 서버에 다시 저장해 두 곳을 맞춘다 */
 var ek=function(o){return JSON.stringify((o&&o.exam)||{})+JSON.stringify((o&&o.rd)||[]);};
 if(g&&l&&(ek(XS)!==ek(g)||ek(XS)!==ek(l)))setTimeout(function(){if(!xDemo())xSave();},0);}
let XSNAP=null;
function xSave(){
 if(xDemo())return;
 try{localStorage.setItem(xKey(),JSON.stringify(XS));}catch(e){}
 if(G.setX)G.setX(XS);
 clearTimeout(XSNAP);XSNAP=setTimeout(xSnap,1500);}
function xSnap(){if(xDemo())return;
 G.sync('exam',{exam:XS.exam,essay:XS.essay,xfull:XS.xfull,pts:XS.pts||0,rd:XS.rd||[],log:(XS.log||[]).slice(-30)});}
function xLog(item,text,result){if(xDemo())return;
 XS.log=XS.log||[];XS.log.push({t:Date.now(),item:item,text:String(text||'').slice(0,600),result:result});if(XS.log.length>60)XS.log=XS.log.slice(-60);}
function xAdd(p){XS.pts=(XS.pts||0)+p;xSave();xHead();if(!xDemo()&&G.mile)G.mile('xprac',XS.pts);}
function xToast(t){const o=document.querySelector('#exm .xtoast');if(o)o.remove();const d=document.createElement('div');d.className='xtoast';d.textContent=t;$('exm').appendChild(d);setTimeout(()=>d.remove(),2600);}
function xBody(){return $('exmBd');}
function xTopScroll(){xBody().scrollTop=0;}
function xHead(){$('exmPg').textContent=xDemo()?'선생님 미리 보기 · 저장 안 됨':'연습 점수 '+(XS.pts||0)+'점';}
window.addEventListener('xprac:sync',function(){if(!$('exm')||!$('exm').classList.contains('on')||xDemo())return;const before=JSON.stringify(XS);xLoadState();if(JSON.stringify(XS)!==before){xSave();renderExamPrac();}});
function exmOpen(){xEnsure();xWho();xLoadState();XMODE=null;XPAPER=null;XMARK={};XCUT={};XRE={};XNRE={};XND={};XNCK={};
 $('exm').classList.add('on');document.body.style.overflow='hidden';xHead();renderExamPrac();xTopScroll();}
function exmClose(){$('exm').classList.remove('on');document.body.style.overflow='';clearInterval(XCLK);}
function xCheckWrite(text,spec){
 const t=(text||"").trim(),msgs=[];let got=0,need=0;
 need++;if(t.length>=spec.min){got++;msgs.push({y:1,m:`길이 충분 (${t.length}자)`});}else msgs.push({y:0,m:`조금 더 자세히! 최소 ${spec.min}자 (지금 ${t.length}자)`});
 (spec.groups||[]).forEach(g=>{need++;const hit=g.words.some(w=>t.replace(/\s+/g,' ').includes(w));
  if(hit){got++;msgs.push({y:1,m:`들어 있음: ${g.name}`});}else msgs.push({y:0,m:`이 내용이 보이지 않아요 → ${g.name}`});});
 if(spec.link!==false){need++;if(XLINKS.test(t)){got++;msgs.push({y:1,m:"까닭·결론 연결어 사용 (때문에, 따라서, 이므로 등)"});}else msgs.push({y:0,m:"‘~이므로’, ‘~ 때문에’, ‘따라서’로 근거와 결론을 이어 보세요"});}
 return {pass:got>=need,got,need,msgs};}
function xCoach(){}

/* ── 공통 ── */
function xGrpRange(q){if(!q.grp)return "";const ids=XQ.map((z,i)=>z.grp===q.grp?i+1:0).filter(Boolean);return `[${ids[0]}~${ids[ids.length-1]}]`;}
function xDone(){return XQ.filter(q=>XS.exam[q.id]&&XS.exam[q.id].ok).length;}
function xAllDone(){return xDone()>=XQ.length;}
function xMaskLab(m){var a=[];for(var k=0;k<5;k++)if(m&(1<<k))a.push(XNUM[k]);return a.length?a.join(", "):"(고르지 않음)";}
function xAL(q,i){return q.kind==="multi"?xMaskLab(i||0):XNUM[i]+" "+xOptLabel(q,i);}
function xOptLabel(q,i){if(q.kind==="multi")return xMaskLab(i||0);return q.kind==="bogi"?XSET[q.set][i].join(", "):q.kind==="one"?q.opts[i][0]:q.kind==="pos"?"그림":q.rows[i].join(" / ");}
function xItemById(id){return XQ.find(z=>z.id===id)||XN.find(z=>z.id===id);}
function xKeysDone(q){return true;}
function xKeysDone_old(q){if(q.subs)return xnKeysDone(q);const sv=XS.exam[q.id];return (!XRE[q.id]&&sv&&(sv.k||sv.ok))||(XFOUND[q.id]&&XFOUND[q.id].size>=q.keys.length);}

/* 문장을 눌러 볼 수 있는 어절로 나누고, 조건 어구는 한 덩어리로 */
function xTapHTML(txt,q,live){
 const keys=q.keys.map((k,i)=>({s:k[0],i})),fd=XFOUND[q.id]||new Set(),done=xKeysDone(q);let out="",pos=0;const used=new Set();
 while(pos<txt.length){let best=null;keys.forEach(k=>{if(used.has(k.i))return;const j=txt.indexOf(k.s,pos);if(j>=0&&(!best||j<best.j))best={j,k};});
  let end=best?best.j:txt.length;
  if(best){let a=best.j,b=best.j+best.k.s.length;while(a>pos&&!/\s/.test(txt[a-1]))a--;while(b<txt.length&&!/\s/.test(txt[b]))b++;end=a;best.a=a;best.b=b;}
  out+=txt.slice(pos,end).split(/(\s+)/).map(w=>!w?"":/^\s+$/.test(w)?w:(live?`<span class="xw" data-q="${q.id}">${esc(w)}</span>`:esc(w))).join("");
  if(!best)break; used.add(best.k.i);const on=done||fd.has(best.k.i),seg=esc(txt.slice(best.a,best.b));
  out+=live?`<span class="xw xk ${on?'on':''}" data-q="${q.id}" data-k="${best.k.i}">${seg}</span>`:(on?`<mark class="xhl">${seg}</mark>`:seg);
  pos=best.b;}
 return out;}
function xTextBlock(q,n,mode){
 const live=mode==="step"&&!xKeysDone(q);const T=s=>mode==="step"?xTapHTML(s,q,live):esc(s);
 let h="";
 if(q.grp&&mode==="step")h+=`<p class="xgrp"><b>${xGrpRange(q)}</b> ${T(XG[q.grp].stem)}</p><div class="xfig xwide">${XG[q.grp].fig()}</div>`;
 h+=`<p class="xstem"><b class="qn">${n}.</b>${q.stem?T(q.stem):T(q.q)+` <span class="xp">[${q.pts}점]</span>`}</p>`;
 if(q.fig)h+=`<div class="xfig xwide">${q.fig()}</div>`;
 if(q.stem)h+=`<p class="xq2">${T(q.q)} <span class="xp">[${q.pts}점]</span></p>`;
 return h;}

/* 문항 몸통 — mode: step(한 문제씩) · paper(실전 풀이) · review(실전 채점 결과) */
function xItemHTML(q,n,mode){
 const sv=XS.exam[q.id]||{},re=mode==="step"&&XRE[q.id],done=mode==="step"&&sv.ok&&!re,rev=mode==="review",m=XMARK[q.id]||{},cut=XCUT[q.id]||{};
 const pick=mode==="paper"||rev?(XPAPER&&XPAPER.a[q.id]):undefined,showWhy=done||rev;
 let h=`<div class="xq ${done?'done':''}" id="xq_${q.id}"><div class="xtop"><span class="xtopic">${q.topic}</span>`;
 if(mode==="step")h+=re?`<span class="xtry">🔁 다시 풀기 중 (점수 없음)</span>`:done?`<span class="xstamp">${sv.gv?'해설로 공부함':'정답! +'+sv.p}</span>`:(sv.t?`<span class="xtry">${sv.t}번 시도</span>`:"");
 if(rev)h+=pick===q.ans?`<span class="xres o">○ ${q.pts}점</span>`:`<span class="xres x">✕ 0점</span>`;
 h+=`</div>`+xTextBlock(q,n,mode);
 if(mode==="step"&&!xKeysDone(q)){const k=XFOUND[q.id]?XFOUND[q.id].size:0;
  h+=`<div class="xstage s1"><b>🔎 1단계 — 조건 찾기</b> <span class="small">답을 정하는 데 꼭 필요한 말을 위 문제에서 찾아 눌러 봐 (<b>${k}/${q.keys.length}</b>)</span>
   ${(XMISS[q.id]||0)>=3?`<button class="xshow" data-q="${q.id}">남은 조건 보여 줘</button>`:""}<div id="xm_${q.id}" class="small"></div>${xKeyNotes(q)}</div><div id="xf_${q.id}"></div></div>`;return h;}
 if(q.learn&&mode!=="paper")h+=`<details class="xlearn" ${showWhy?'open':''}><summary>${showWhy?'📘 핵심 개념 정리':'💡 개념 도움 — 잘 모르겠으면 먼저 읽어 봐 (답은 알려 주지 않아요)'}</summary><div>${q.learn}</div></details>`;
 const judge=mode==="step"&&!done&&q.kind!=="bogi";
 const lockOpt=mode==="step"&&!done&&(q.kind==="bogi"?XL.some(l=>!m[l]):[0,1,2,3,4].some(i=>!m[i]));
 const OX=(i)=>`<span class="xox"><button data-q="${q.id}" data-l="${i}" data-m="o" class="o ${m[i]==='o'?'on':''}" aria-label="${XNUM[i]} 맞음">○</button><button data-q="${q.id}" data-l="${i}" data-m="x" class="x ${m[i]==='x'?'on':''}" aria-label="${XNUM[i]} 틀림">✕</button></span>`;
 const STEP3=q.kind==="multi"?'':lockOpt?'<div class="xstage"><b>🎯 2단계 — 답 고르기</b> <span class="small">①~⑤를 모두 ○/✕로 판단하면 열려요</span></div>':(judge?'<div class="xstage"><b>🎯 2단계 — ○로 판단한 것을 답으로 고르기</b></div>':'');
 if(q.kind==="multi"){const pk=pick||0,nO=[0,1,2,3,4].filter(k=>m[k]==="o"),msk=nO.reduce((a,k)=>a|(1<<k),0);
  if(mode==="step"&&!done)h+=`<div class="xstage"><b>✏️ 1단계 — ①~⑤를 끝까지 하나씩 읽고, 옳으면 ○ 틀리면 ✕</b> <span class="small">옳은 것은 1개일 수도, 2~3개일 수도 있어요</span></div>`;
  h+=`<div class="xopts col">${q.opts.map((o,i)=>{const on=!!(pk&(1<<i)),cor=!!o[1];
   if(showWhy)return `<div class="xorow"><div class="xopt xmo ${cor?'ok':''} ${rev&&on&&!cor?'bad':''}">${XNUM[i]} ${esc(o[0])}${rev&&on?' <b class="xmine">← 내가 고름</b>':rev&&cor?' <b class="xmine miss">← 놓침</b>':''}</div><span class="xjudge ${cor?'o':'x'}">${cor?'○':'✕'}</span></div><div class="xwhy">${cor?'○':'✕'} ${esc(o[2])}</div>`;
   if(mode==="paper")return `<div class="xorow"><button class="xopt xmo ${on?'sel':''}" data-q="${q.id}" data-i="${i}">${on?'☑':'☐'} ${XNUM[i]} ${esc(o[0])}</button></div>`;
   return `<div class="xorow"><div class="xopt xmo">${XNUM[i]} ${esc(o[0])}</div>${OX(i)}</div>`;}).join("")}</div>`;
  if(mode==="step"&&!done)h+=`<div class="xstage"><b>🎯 2단계 — ○로 판단한 것을 모두 답으로 내기</b> ${lockOpt?'<span class="small">①~⑤를 모두 ○/✕로 판단하면 열려요</span>':`<span class="small">내 답: <b>${xMaskLab(msk)}</b></span>`}</div><button class="xbtn p xmsub" data-q="${q.id}" style="width:100%" ${lockOpt||!msk?'disabled':''}>✅ ○ 표시한 ${nO.length}개를 답으로 내기</button>`;
  if(mode==="paper")h+=`<p class="small" style="margin:4px 2px">옳은 것을 <b>모두</b> 고르세요. 고른 답: <b>${xMaskLab(pk)}</b></p>`;
 } else if(q.kind==="bogi"){
  if(mode==="step"&&!done)h+=`<div class="xstage"><b>✏️ 1단계 — ㄱ, ㄴ, ㄷ을 하나씩 읽고 ○/✕ 판단</b></div>`;
  h+=`<div class="xbogi"><span class="lb">보 기</span>${q.bogi.map((b,i)=>{const l=XL[i];
   return `<div class="xbl"><span class="t"><b>${l}.</b> ${esc(b[0])}</span>${showWhy?`<span class="xjudge ${b[1]?'o':'x'}">${b[1]?'○':'✕'}</span>`:`<span class="xox"><button data-q="${q.id}" data-l="${l}" data-m="o" class="o ${m[l]==='o'?'on':''}" aria-label="${l} 옳음">○</button><button data-q="${q.id}" data-l="${l}" data-m="x" class="x ${m[l]==='x'?'on':''}" aria-label="${l} 틀림">✕</button></span>`}</div>
    ${showWhy?`<div class="xwhy">${esc(b[2])}</div>`:""}`;}).join("")}</div>`;
  if(mode==="step"&&!done)h+=`<div class="xstage"><b>🎯 2단계 — 답 고르기</b> ${lockOpt?'<span class="small">ㄱ, ㄴ, ㄷ을 모두 ○/✕로 판단하면 열려요</span>':''}</div>`;
  h+=`<div class="xopts">${XSET[q.set].map((s,i)=>xOptBtn(q,i,`${XNUM[i]} ${s.join(", ")}`,mode,done,pick,lockOpt)).join("")}</div>`;
 } else if(q.kind==="one"){
  if(judge)h+=`<div class="xstage"><b>✏️ 1단계 — ①~⑤를 끝까지 하나씩 읽고, 옳으면 ○ 틀리면 ✕</b> <span class="small">답을 찾은 것 같아도 나머지 선택지까지 모두 판단해요</span></div>`+STEP3;
  h+=`<div class="xopts col">${q.opts.map((o,i)=>`<div class="xorow">${xOptBtn(q,i,`${XNUM[i]} ${esc(o[0])}`,mode,done,pick,lockOpt,cut[i])}${showWhy?"":judge?OX(i):`<button class="xstrike ${cut[i]?'on':''}" data-q="${q.id}" data-s="${i}" aria-label="${XNUM[i]} 지우기">✕</button>`}</div>${showWhy?`<div class="xwhy">${o[1]?'○':'✕'} ${esc(o[2])}</div>`:""}`).join("")}</div>`;
 } else if(q.kind==="pos"){
  if(judge){h+=`<div class="xstage"><b>✏️ 1단계 — 그림 ①~⑤를 하나씩 따져 보고, 맞으면 ○ 아니면 ✕</b></div>`+STEP3;
   h+=`<div class="xopts col">${[0,1,2,3,4].map(i=>`<div class="xorow">${xOptBtn(q,i,`${XNUM[i]} 그림`,mode,done,pick,lockOpt)}${OX(i)}</div>`).join("")}</div>`;}
  else h+=`<div class="xopts">${[0,1,2,3,4].map(i=>xOptBtn(q,i,XNUM[i],mode,done,pick,false,cut[i])).join("")}</div>`;
  if(showWhy)h+=`<div class="xwhy">${esc(q.why)}</div>`;
 } else {
  if(judge)h+=`<div class="xstage"><b>✏️ 1단계 — ①~⑤ 줄을 하나씩 확인하고, 모두 맞으면 ○ 하나라도 틀리면 ✕</b></div>`+STEP3;
  h+=`<div class="xwide"><table class="xtbl pick"><tr><th></th>${q.head.map(x=>`<th>${x}</th>`).join("")}${showWhy?"":'<th class="xs"></th>'}</tr>${q.rows.map((r,i)=>`<tr class="${(showWhy&&i===q.ans)?'ok':''} ${!showWhy&&cut[i]?'cut':''}"><td>${xOptBtn(q,i,XNUM[i],mode,done,pick,lockOpt,false,"xnum")}</td>${r.map(c=>`<td>${esc(c)}</td>`).join("")}${showWhy?"":judge?`<td class="xs">${OX(i)}</td>`:`<td class="xs"><button class="xstrike ${cut[i]?'on':''}" data-q="${q.id}" data-s="${i}" aria-label="${XNUM[i]} 지우기">✕</button></td>`}</tr>`).join("")}</table></div>`;
  if(showWhy)h+=`<div class="xwhy">${esc(q.why)}</div>`;
 }
 if(rev&&pick!==q.ans)h+=`<div class="xfb no">내 답: ${pick==null?'(고르지 않음)':esc(xAL(q,pick))} → 정답: ${esc(xAL(q,q.ans))}</div>`;
 h+=`<div id="xf_${q.id}"></div></div>`;return h;}
function xOptBtn(q,i,label,mode,done,pick,lock,isCut,cls){
 const rev=mode==="review",ok=(done||rev)&&i===q.ans,bad=rev&&pick===i&&i!==q.ans,sel=mode==="paper"&&pick===i;
 return `<button class="xopt ${cls||''} ${ok?'ok':''} ${bad?'bad':''} ${sel?'sel':''} ${isCut&&!done&&!rev?'cut':''}" data-q="${q.id}" data-i="${i}" ${done||rev||lock?'disabled':''}>${label}</button>`;}
function xKeyNotes(q,all){const fd=XFOUND[q.id]||new Set(),done=all||xKeysDone(q);
 const list=q.keys.map((k,i)=>done||fd.has(i)?`<li><mark class="xhl">${esc(k[0])}</mark> — ${esc(k[1])}</li>`:"").join("");
 return list?`<ul class="xkl">${list}</ul>`:"";}

/* ── 화면 ── */
function renderExamPrac(){
 const open=true;
 if(!XMODE)XMODE="paper";
 if(XMODE==="paper"&&!open)XMODE="step";
 const d=xDone(),fb=XS.xfull.best,nd=xnDone();
 let h=`<p class="xintro">힘의 작용 · 기체의 성질 · 지구와 달 — 선택형 ${XQ.length}문항 + 논술형 ${XN.length}문항. <b>한 문제씩</b> 풀면서 문항마다 <b>개념 도움</b>과 <b>선택지별 해설</b>로 공부하고, <b>실전 모드</b>로 시험처럼 풀어 보세요. 실제 시험과 <b>형식은 같고 자료·수치는 다른</b> 연습 문항이에요. 푼 기록은 선생님께 전달돼요.</p>`;
 if(xDemo())h+=`<div class="xdemo">선생님 미리 보기 — 모든 모드가 열려 있고, 푼 기록은 저장되지 않아요. <button type="button" class="xbtn p" id="xKeyAll" style="margin-left:8px;padding:6px 12px">📖 정답·해설 모아 보기</button></div>`;
 h+=`<div class="xmodes"><button class="${XMODE==='step'?'on':''}" data-xm="step">① 한 문제씩 연습 <span class="pill ${d>=XQ.length?'g':d?'w':''}">${d}/${XQ.length}</span></button>
  <button class="${XMODE==='paper'?'on':''}" data-xm="paper" ${open?'':'disabled'}>② 실전 모드 ${open?(fb!=null?`<span class="pill g">최고 ${fb}/${XTOTAL}점</span>`:'<span class="pill">열림</span>'):`<span style="font-size:12px">🔒 ${XQ.length}문항을 모두 맞히면 열려요</span>`}</button>
  <button class="${XMODE==='essay'?'on':''}" data-xm="essay">③ 논술형 연습 <span class="pill ${nd>=XN.length?'g':nd?'w':''}">${nd}/${XN.length}</span></button></div>`;
 h+=((XS.xfull&&XS.xfull.n)||TEACHER)?`<button type="button" class="xw2" id="xW2">📝 <b>우리 학년이 많이 틀린 문장 TOP 12</b> — 나도 다시 판단해 보기 →</button>`:`<div class="xw2 lk">🔒 실전 모드를 한 번 제출하면 <b>‘우리 학년이 많이 틀린 문장 TOP 12’</b>가 열려요.</div>`;
 h+=XMODE==="step"?xStepHTML():XMODE==="essay"?xnHTML():xPaperHTML();
 xBody().innerHTML=h; xHead(); xBind(); if(XMODE==="essay")xnBind();
 xBody().querySelectorAll("[data-xm]").forEach(b=>b.onclick=()=>{XMODE=b.dataset.xm;if(XPAPER&&XPAPER.key)XPAPER=null;renderExamPrac();xTopScroll();});
 const ka=document.getElementById("xKeyAll");if(ka)ka.onclick=()=>{const a={};XQ.forEach(q=>a[q.id]=q.ans);XPAPER={a:a,t0:Date.now(),sub:true,key:true,res:{s:XTOTAL,c:XQ.length,min:0,pts:0}};XMODE="paper";renderExamPrac();xTopScroll();};}

function xStepHTML(){
 if(XCUR<0||XCUR>=XQ.length)XCUR=0;
 const q=XQ[XCUR],sv=XS.exam[q.id]||{};
 let h=xDoneBar()+xReBar()+`<div class="xdots">${XQ.map((z,i)=>{const v=XS.exam[z.id];return `<button class="${i===XCUR?'cur':''} ${(xRdCur()?((xRdCur().exam[z.id]||{}).ok):(v&&v.ok))?'ok':''}" data-xj="${i}" title="${z.topic}">${i+1}</button>`;}).join("")}</div>`;
 if(XCUR===0&&!sv.ok&&!sv.t&&!xKeysDone(q))h+=`<div class="xcard"><h3>✏️ 이렇게 공부해요</h3><ol class="xsteps">
  <li>문제를 읽고 ①~⑤를 <b>하나씩 ○/✕로 판단</b>해요. 이번에는 <b>옳은 것을 모두</b> 고르는 문제예요 — ○로 판단한 것을 한꺼번에 답으로 내요(정답 1~3개)</li>
  <li>잘 모르겠으면 문제 아래 <b>💡 개념 도움</b>을 열어 읽고 다시 판단해요</li>
  <li>답을 맞히면 <b>보기마다 왜 맞고 틀린지</b> 해설이 나와요. 맞힌 보기도 까닭을 꼭 읽어 봐요</li></ol></div>`;
 h+=`<div class="xpaper one"><div class="xhead"><b>${XCUR+1} / ${XQ.length}</b><span>${q.topic}</span></div>${xItemHTML(q,XCUR+1,"step")}
  <div class="xnav"><button class="xbtn g" data-xj="${XCUR-1}" ${XCUR===0?'disabled':''}>← 이전 문제</button>${sv.ok&&!XRE[q.id]?`<button class="xbtn g" data-xre="${q.id}">🔁 이 문제 다시 풀기</button>`:""}${sv.ok&&!XRE[q.id]?`<button class="xbtn p" data-xj="${XCUR+1<XQ.length?XCUR+1:-1}">${XCUR+1<XQ.length?'다음 문제 →':(xAllDone()?'📝 실전 모드로 →':'안 푼 문제로 →')}</button>`:`<button class="xbtn g" data-xj="${XCUR+1}" ${XCUR+1>=XQ.length?'disabled':''}>건너뛰기 →</button>`}</div></div>`;
 return h;}

function xKeyEssays(){
 return '<div class="xpaper" style="margin-top:14px"><div class="xhead"><b>논술형 — 예시 답안과 채점 기준</b><span>'+XN.length+'문항 · '+XN.reduce((a,n)=>a+n.pts,0)+'점</span></div>'+XN.map((n,k)=>`<div style="padding:12px 4px;border-bottom:1px solid #ddd"><p class="xstem"><b class="qn">${k+1}.</b>${esc(n.stem)} <span class="xp">[${n.pts}점]</span></p><div class="xfig xwide">${n.fig()}</div>`+
  n.subs.map((s,i)=>`<p style="margin:10px 0 4px"><b>(${i+1})</b> ${esc(s.q)} <span class="xp">[${s.pts}점]</span></p><div style="background:#eaf8ef;border-left:4px solid #2f9e63;border-radius:6px;padding:8px 10px;color:#123;line-height:1.7"><b>예시 답안</b> ${esc(n.model[i]||'')}</div>`).join('')+
  `<table class="xtbl" style="margin-top:10px"><tr><th>채점 기준</th><th>점수</th></tr>${n.rubric.map(r=>`<tr><td style="text-align:left">${esc(r[0])}</td><td>${r[1]}</td></tr>`).join('')}</table></div>`).join('')+'</div>';}
function xPaperHTML(){
 if(!XPAPER){XPAPER={a:{},t0:Date.now(),sub:false};xLive.cur=0;setTimeout(()=>xLive(true),0);}
 const rev=XPAPER.sub,n=Object.keys(XPAPER.a).length,ONLY=XPAPER.only,QS=ONLY?XQ.filter(q=>ONLY.includes(q.id)):XQ;let h="";
 const nWrong=rev&&!XPAPER.key?QS.filter(q=>XPAPER.a[q.id]!==q.ans).length:0,wBtn=nWrong?`<button class="xbtn g" id="xWrong" style="margin-top:8px;margin-left:6px">🎯 틀린 ${nWrong}문항만 다시 풀기</button>`:'';
 if(ONLY){ if(rev){const k=QS.length-nWrong;h+=`<div class="xcard"><h3>🎯 틀린 문항 다시 풀기 — <b>${k} / ${QS.length}문항</b> 맞힘</h3><p>${nWrong?`아직 ${nWrong}문항이 남았어요. 아래 해설을 읽고 한 번 더!`:'🎉 틀렸던 문항을 모두 맞혔어요! 이제 진짜 내 것이에요.'} <span class="small">(연습이라 점수·실전 기록에는 들어가지 않아요)</span></p>${wBtn}<button class="xbtn" id="xAgain" style="margin-top:8px;margin-left:6px">🔁 전체 다시 풀기</button></div>`;}
  else h+=`<div class="xcard"><h3>🎯 틀린 문항만 다시 풀기 — ${QS.length}문항</h3><p>실전에서 틀린 문항만 모았어요. 해설은 제출한 뒤에 볼 수 있어요. 점수·실전 기록에는 들어가지 않아요.</p><div class="xbar"><span>고른 답 <b id="xCnt">${n}</b> / ${QS.length}</span><span>⏱ <b id="xClock">0:00</b></span></div></div>`; }
 else
 if(rev&&XPAPER.key){h+=`<div class="xcard"><h3>📖 정답·해설 (선생님용)</h3><p>모든 문항에 정답이 표시되고, 보기·선택지마다 맞고 틀린 까닭이 나와요. 맨 아래에 논술형 예시 답안과 채점 기준이 있어요.</p><button class="xbtn" id="xAgain" style="margin-top:8px">← 빈 시험지로 돌아가기</button></div>`;}
 else if(rev){const r=XPAPER.res;h+=`<div class="xcard"><h3>📊 채점 결과 — <b>${r.s} / ${XTOTAL}점</b> <span style="font-size:13px;color:#9fb3c8">(${r.c}/${XQ.length}문항 · ${r.min}분)</span></h3>
   <div class="xprog">${XTOPICS.map(t=>{const qs=XQ.filter(q=>q.unit===t),k=qs.filter(q=>XPAPER.a[q.id]===q.ans).length;return `<div><span>${t}</span><span class="pill ${k>=qs.length?'g':k?'w':''}">${k}/${qs.length}</span></div>`;}).join("")}</div>
   <p style="margin-top:8px">${r.pts?`첫 실전 제출 보너스 +${r.pts}점이 들어갔어요. `:''}틀린 문항은 아래에서 내 답과 정답, 보기마다의 까닭을 확인해 봐.</p>
   <button class="xbtn p" id="xAgain" style="margin-top:8px">🔁 다시 풀기</button>${wBtn}</div>`;}
 else h+=`<div class="xcard"><h3>📝 실전 모드 — 시험 시간처럼 쭉 풀어 보기</h3><p>개념 도움·해설 없이 시험지처럼 풀어요. 선택지 옆 ✕는 시험지에 연필로 지우는 것처럼 쓸 수 있어요. 다 풀면 맨 아래 <b>제출하기</b>. 처음 제출할 때 맞힌 문항 수만큼 연습 점수를 받아요.</p>
   <div class="xbar"><span>고른 답 <b id="xCnt">${n}</b> / ${XQ.length}</span><span>⏱ <b id="xClock">0:00</b></span></div></div>`;
 h+=`<div class="xpaper"><div class="xhead"><b>2026학년도 2학기 과학 · ${XPAPER.key?'정답·해설':rev?'실전 연습 채점':'실전 연습'}</b><span>힘의 작용 · 기체의 성질 · 지구와 달 · ${XQ.length}문항 · ${XTOTAL}점</span></div><div class="xcols">`;
 const seen=new Set();
 QS.forEach(q=>{const i=XQ.indexOf(q);if(q.grp&&!seen.has(q.grp)){seen.add(q.grp);h+=`<div class="xgrpbox"><p class="xgrp"><b>${xGrpRange(q)}</b> ${esc(XG[q.grp].stem)} 물음에 답하시오.</p><div class="xfig xwide">${XG[q.grp].fig()}</div></div>`;}
  h+=xItemHTML(q,i+1,rev?"review":"paper");});
 h+=`</div>${rev?"":`<button class="xbtn p" id="xSubmit" style="width:100%;margin-top:14px">제출하기</button><div id="xSubMsg"></div>`}</div>`;
 if(XPAPER.key)h+=xKeyEssays();
 return h;}

function xBind(){const B=xBody();
 B.querySelectorAll("[data-xj]").forEach(b=>b.onclick=()=>{let j=+b.dataset.xj;
  if(j===-1){if(xAllDone()){XMODE="paper";}else{j=XQ.findIndex(q=>!(XS.exam[q.id]&&XS.exam[q.id].ok));XCUR=j<0?0:j;}}else XCUR=j;
  renderExamPrac();xTopScroll();});
 B.querySelectorAll(".xw").forEach(w=>w.onclick=()=>xTap(w));
 B.querySelectorAll("[data-xre]").forEach(b=>b.onclick=()=>{const id=b.dataset.xre;XRE[id]=1;XMARK[id]={};XCUT[id]={};XFOUND[id]=new Set();XMISS[id]=0;renderExamPrac();xTopScroll();});
 B.querySelectorAll(".xshow").forEach(b=>b.onclick=()=>{const q=xItemById(b.dataset.q);XFOUND[q.id]=new Set(q.keys.map((k,i)=>i));xKeysFinished(q,true);});
 B.querySelectorAll(".xox button").forEach(b=>b.onclick=()=>{const id=b.dataset.q,l=b.dataset.l,m=(XMARK[id]=XMARK[id]||{});m[l]=m[l]===b.dataset.m?undefined:b.dataset.m;xRedraw(id);});
 B.querySelectorAll(".xstrike").forEach(b=>b.onclick=()=>{const id=b.dataset.q,c=(XCUT[id]=XCUT[id]||{});c[b.dataset.s]=!c[b.dataset.s];xRedraw(id);});
 B.querySelectorAll(".xmsub").forEach(b=>b.onclick=()=>{const id=b.dataset.q,m=XMARK[id]||{};xPick(id,[0,1,2,3,4].reduce((a,k)=>m[k]==="o"?a|(1<<k):a,0));});
 B.querySelectorAll(".xopt[data-i]").forEach(b=>b.onclick=()=>{if(XMODE==="paper")xPaperPick(b.dataset.q,+b.dataset.i);else xPick(b.dataset.q,+b.dataset.i);});
 const sb=document.getElementById("xSubmit");if(sb)sb.onclick=xSubmit;
 const wr=document.getElementById("xWrong");if(wr)wr.onclick=()=>{const QS=XPAPER.only?XQ.filter(q=>XPAPER.only.includes(q.id)):XQ;XPAPER={a:{},t0:Date.now(),sub:false,only:QS.filter(q=>XPAPER.a[q.id]!==q.ans).map(q=>q.id)};XMARK={};XCUT={};renderExamPrac();xTopScroll();};
 const ag=document.getElementById("xAgain");if(ag)ag.onclick=()=>{XPAPER=null;XMARK={};XCUT={};renderExamPrac();xTopScroll();};
 xClock();}
let XCLK=null;function xClock(){clearInterval(XCLK);const el=document.getElementById("xClock");if(!el||!XPAPER)return;
 const f=()=>{const e=document.getElementById("xClock");if(!e){clearInterval(XCLK);return;}const s=Math.floor((Date.now()-XPAPER.t0)/1000);e.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0");};f();XCLK=setInterval(f,1000);}
function xRedraw(id){const q=XQ.find(z=>z.id===id),el=document.getElementById("xq_"+id);if(!el)return;const fe=document.getElementById("xf_"+id),f=fe?fe.innerHTML:"";
 const mode=XMODE==="paper"?(XPAPER&&XPAPER.sub?"review":"paper"):"step";
 const w=document.createElement("div");w.innerHTML=xItemHTML(q,XQ.indexOf(q)+1,mode);el.replaceWith(w.firstElementChild);const fn=document.getElementById("xf_"+id);if(fn)fn.innerHTML=f;xBind();}
function xKeep(fn){const B=xBody(),y=B.scrollTop;fn();B.scrollTop=y;}

function xTap(w){const id=w.dataset.q,q=xItemById(id),fd=(XFOUND[id]=XFOUND[id]||new Set());
 if(w.dataset.k!=null){const k=+w.dataset.k;if(fd.has(k))return;fd.add(k);
  if(fd.size>=q.keys.length){xKeysFinished(q,false);return;}
  if(q.subs)xKeep(renderExamPrac);else xRedraw(id);const m=document.getElementById("xm_"+id);if(m)m.innerHTML=`<span style="color:#1f7a4d">✔ 찾았다! 남은 조건 ${q.keys.length-fd.size}개</span>`;return;}
 XMISS[id]=(XMISS[id]||0)+1;w.classList.add("miss");setTimeout(()=>w.classList.remove("miss"),700);
 const m=document.getElementById("xm_"+id);if(m)m.innerHTML=`🤔 ‘${esc(w.textContent)}’도 읽어야 할 말이지만, 이 문제에서 <b>답을 가르는 조건</b>은 따로 있어. <b>무엇이 일정한지</b>(온도·압력), <b>‘새어 나가지 않는다’</b>, <b>‘옳은 것만 있는 대로’</b>, 그림의 기호처럼 놓치면 틀리는 말을 찾아봐.`;
 if(XMISS[id]===3){if(q.subs)xKeep(renderExamPrac);else xRedraw(id);setTimeout(()=>{const mm=document.getElementById("xm_"+id);if(mm)mm.innerHTML="막히면 ‘남은 조건 보여 줘’를 눌러도 돼.";},0);}}
function xKeysFinished(q,shown){if(q.subs){if(!XNRE[q.id]){XS.essay[q.id]=XS.essay[q.id]||{};XS.essay[q.id].k=1;xSave();}xKeep(renderExamPrac);xToast(shown?"조건을 확인했어. 이제 써 보자!":"🔎 물음과 조건을 모두 찾았어!");return;}
 if(!XRE[q.id]){XS.exam[q.id]=XS.exam[q.id]||{t:0};XS.exam[q.id].k=shown?2:1;xSave();}
 xRedraw(q.id);const f=document.getElementById("xf_"+q.id);if(f)f.innerHTML="";
 const el=document.querySelector(`#xq_${q.id} .xknotes`);if(el){el.open=true;}
 xToast(shown?"조건을 확인했어. 이제 판단해 보자!":"🔎 조건을 모두 찾았어!");}

function xPick(id,i){
 const q=XQ.find(z=>z.id===id); const sv=XS.exam[id]||{t:0};
 if(sv.ok&&!XRE[id])return;
 if(XRE[id]){ /* 다시 풀기: 점수·첫 기록은 그대로 */ xRdPick(id,i===q.ans);
  if(i===q.ans){delete XRE[id];sv.re=(sv.re||0)+1;XS.exam[id]=sv;xSave();XMARK[id]={};XCUT[id]={};
   xLog(`연습 ${XQ.indexOf(q)+1}번 다시 풀기`,xAL(q,i),'다시 풀기 정답');
   renderExamPrac();document.getElementById("xf_"+id).innerHTML=`<div class="xfb ok"><b>🎯 다시 풀기 정답! ${esc(xAL(q,i))}</b><div class="small">점수는 처음 맞혔을 때만 들어가요. 보기마다 까닭을 다시 확인해 봐.</div></div>`;return;}
  }
 if(!XRE[id])sv.t=(sv.t||0)+1;
 if(i===q.ans&&!XRE[id]){const p=sv.t===1?XPTS_FIRST:XPTS_RETRY; sv.ok=1;sv.p=p; XS.exam[id]=sv;xDoneMark();
   xLog(`연습 ${XQ.indexOf(q)+1}번 (${q.topic})`,xAL(q,i),sv.t===1?'첫 시도 정답':`${sv.t}번째 정답`);
   xAdd(p); XMARK[id]={};XCUT[id]={};
   renderExamPrac();
   document.getElementById("xf_"+id).innerHTML=`<div class="xfb ok"><b>🎯 정답! ${esc(xAL(q,i))}</b><div class="small">${q.kind==="bogi"?'보기마다':'선택지마다'} ○/✕ 까닭을 확인해 봐.</div></div>`;
   if(xAllDone())setTimeout(()=>xToast(`📝 ${XQ.length}문항 완주! 실전 모드가 열렸어요`),1200);
   return;}
 XS.exam[id]=sv; xSave();
 if(!XRE[id])xLog(`연습 ${XQ.indexOf(q)+1}번 (${q.topic})`,xAL(q,i),`${sv.t}번째 오답`);
 let msg;
 if(q.kind==="multi"){const m=XMARK[id]||{},wrong=[0,1,2,3,4].filter(k=>(m[k]==="o")!==!!q.opts[k][1]).length;
  msg=`①~⑤ 중 ○/✕ 판단이 틀린 것이 <b>${wrong}개</b> 있어. 옳은 것은 하나일 수도, 여러 개일 수도 있어. 💡 개념 도움과 그림을 다시 확인해 봐.`;}
 else if(q.kind==="bogi"){const m=XMARK[id]||{},s=XSET[q.set][i];
  const off=XL.some(l=>(m[l]==="x"&&s.includes(l))||(m[l]==="o"&&!s.includes(l)));
  if(off)msg="네가 표시한 ○/✕와 고른 답이 서로 달라! ○로 판단한 보기만 모은 선택지를 골라 봐.";
  else{const wrong=XL.filter((l,k)=>(m[l]==="o")!==!!q.bogi[k][1]).length;msg=`고른 답은 네 ○/✕ 판단과 맞아. 그렇다면 ㄱ, ㄴ, ㄷ 중 판단이 틀린 것이 <b>${wrong}개</b> 있어. 💡 개념 도움과 그림을 다시 확인해 봐.`;}}
 else{const m=XMARK[id]||{},tr=k=>q.kind==="one"?!!q.opts[k][1]:k===q.ans,os=[0,1,2,3,4].filter(k=>m[k]==="o");
  if(m[i]==="x")msg="네가 ✕로 판단한 선택지를 골랐어! ○로 판단한 것을 답으로 골라 봐.";
  else if(os.length>1)msg=`○로 판단한 선택지가 <b>${os.length}개</b>(${os.map(k=>XNUM[k]).join(", ")})야. 답은 하나뿐이니 ○ 표시한 것끼리 다시 비교해 봐.`;
  else{const wrong=[0,1,2,3,4].filter(k=>(m[k]==="o")!==tr(k)).length;msg=`①~⑤ 중 판단이 틀린 것이 <b>${wrong}개</b> 있어. ${q.hint||"💡 개념 도움과 그림을 다시 확인해 봐."}`;}}
 const b=xBody().querySelector(`.xopt[data-q="${id}"][data-i="${i}"]`); if(b){b.classList.add("no");setTimeout(()=>b.classList.remove("no"),900);}
 const t=xBody().querySelector(`#xq_${id} .xtop`); if(t&&!XRE[id]){if(!t.querySelector(".xtry"))t.insertAdjacentHTML("beforeend",`<span class="xtry"></span>`);t.querySelector(".xtry").textContent=sv.t+"번 시도";}
 document.getElementById("xf_"+id).innerHTML=`<div class="xfb no">🔎 ${q.kind==='multi'?'고른 답('+xMaskLab(i)+')은 정답이 아니야.':XNUM[i]+'은(는) 아니야.'} ${msg}${sv.t>=2&&!XRE[id]?`<div style="margin-top:8px"><button class="xbtn g" id="xGive_${id}">📖 해설 보고 배우기</button> <span class="small">두 번 넘게 틀렸다면 해설을 먼저 읽고, ‘다시 풀기’로 한 번 더 풀어 봐요</span></div>`:''}</div>`;
 const gv=document.getElementById("xGive_"+id);if(gv)gv.onclick=()=>{sv.ok=1;sv.p=0;sv.gv=1;XS.exam[id]=sv;xDoneMark();xLog(`연습 ${XQ.indexOf(q)+1}번 (${q.topic})`,'해설 보기','해설로 공부');xSave();XMARK[id]={};XCUT[id]={};renderExamPrac();
  document.getElementById("xf_"+id).innerHTML=`<div class="xfb ok"><b>정답은 ${esc(xAL(q,q.ans))}</b><div class="small">위의 핵심 개념 정리와 보기마다의 까닭을 읽은 뒤, ‘이 문제 다시 풀기’로 스스로 한 번 더 풀어 봐요.</div></div>`;};}

function xLive(force){const G2=window.GTX||{};if(!G2.live||!XPAPER||XPAPER.only||XPAPER.key||xDemo()||(G2.isTP&&G2.isTP()))return;
 const now=Date.now();if(!force&&now-(xLive.t||0)<8000){clearTimeout(xLive.h);xLive.h=setTimeout(()=>xLive(true),8000-(now-(xLive.t||0)));return;}
 clearTimeout(xLive.h);xLive.t=now;const xf=XS.xfull||{};
 G2.live({k:XU.k,n:Object.keys(XPAPER.a).length,tot:XQ.length,cur:xLive.cur||0,t0:XPAPER.t0,run:(xf.n||0)+(XPAPER.sub?0:1),sub:!!XPAPER.sub,sc:XPAPER.sub&&XPAPER.res?XPAPER.res.pts:null,at:now});}
function xPaperPick(id,i){if(!XPAPER||XPAPER.sub)return;
 const qq=XQ.find(z=>z.id===id);if(qq&&qq.kind==="multi"){const v=(XPAPER.a[id]||0)^(1<<i);if(v)XPAPER.a[id]=v;else delete XPAPER.a[id];xRedraw(id);const c=document.getElementById("xCnt");if(c)c.textContent=Object.keys(XPAPER.a).length;if(typeof xLive==="function"){xLive.cur=XQ.findIndex(z=>z.id===id)+1;xLive();}return;}xLive.cur=XQ.findIndex(q=>q.id===id)+1;setTimeout(()=>xLive(),0);XPAPER.a[id]=XPAPER.a[id]===i?undefined:i;if(XPAPER.a[id]===undefined)delete XPAPER.a[id];
 xRedraw(id);const c=document.getElementById("xCnt");if(c)c.textContent=Object.keys(XPAPER.a).length;}
function xSubmit(){
 if(XPAPER.only){const QS=XQ.filter(q=>XPAPER.only.includes(q.id)),bt0=document.getElementById("xSubmit"),left0=QS.filter(q=>XPAPER.a[q.id]==null).length;
  if(left0&&!bt0.dataset.ok){bt0.dataset.ok=1;bt0.textContent=`아직 고르지 않은 문항이 ${left0}개 — 그래도 제출하기`;return;}
  const k=QS.filter(q=>XPAPER.a[q.id]===q.ans).length;if(!xDemo()){xLog('실전 틀린 문항 다시 풀기',QS.map(q=>(XQ.indexOf(q)+1)+'번').join(' '),`${k}/${QS.length} 맞힘`);xSave();}
  XPAPER.sub=true;XPAPER.res={c:k,s:0,min:0,pts:0};clearInterval(XCLK);renderExamPrac();xTopScroll();return;}
 const left=XQ.filter(q=>XPAPER.a[q.id]==null).length,msg=document.getElementById("xSubMsg"),bt=document.getElementById("xSubmit");
 if(left&&!bt.dataset.ok){bt.dataset.ok=1;bt.textContent=`아직 고르지 않은 문항이 ${left}개 — 그래도 제출하기`;msg.innerHTML=`<p class="small" style="text-align:center">빈 문항: ${XQ.map((q,i)=>XPAPER.a[q.id]==null?(i+1)+"번":"").filter(Boolean).join(", ")}</p>`;return;}
 const c=XQ.filter(q=>XPAPER.a[q.id]===q.ans).length,s=XQ.reduce((a,q)=>a+(XPAPER.a[q.id]===q.ans?q.pts:0),0),min=Math.max(1,Math.round((Date.now()-XPAPER.t0)/60000));
 let pts=0; const xf=XS.xfull;
 if(!xDemo()){if(!xf.n)pts=c; if(!xf.a1)xf.a1=Object.assign({},XPAPER.a); xf.al=Object.assign({},XPAPER.a); xf.n=(xf.n||0)+1; if(xf.first==null)xf.first=s; xf.best=Math.max(xf.best||0,s); xf.last=s;
  xLog(`실전 모드 ${xf.n}회`,XQ.map((q,i)=>`${i+1}:${XPAPER.a[q.id]==null?'-':(q.kind==='multi'?xMaskLab(XPAPER.a[q.id]).replace(/, /g,''):XNUM[XPAPER.a[q.id]])}`).join(" "),`${s}/${XTOTAL}점 (${c}/${XQ.length}) ${min}분`);
  if(pts)xAdd(pts);else xSave();}
 else{xf.best=Math.max(xf.best||0,s);}
 XPAPER.sub=true;XPAPER.res={c,s,min,pts};clearInterval(XCLK);renderExamPrac();xTopScroll();xLive(true);}

/* ═══ ③ 논술형 — 조건 찾기 → 쓰기 → 자동 점검 → 제출 후 예시 답안·채점 기준으로 스스로 채점 ═══ */
function xnSv(n){return XS.essay[n.id]||{};}
function xnDone(){return XN.filter(n=>XS.essay[n.id]&&XS.essay[n.id].ok).length;}
function xnKeysDone(n){return true;}
function xnKeysDone_old(n){const sv=xnSv(n);return (!XNRE[n.id]&&(sv.k||sv.ok))||(XFOUND[n.id]&&XFOUND[n.id].size>=n.keys.length);}
function xnAns(n,j,k){const d=XND[n.id]||{},sv=xnSv(n),src=(XNRE[n.id]?{}:(sv.a||{}));const key=k==null?j:j+"_"+k;return d[key]!=null?d[key]:(src[key]!=null?src[key]:"");}
function xnHTML(){
 if(XNCUR<0||XNCUR>=XN.length)XNCUR=0;
 const n=XN[XNCUR],sv=xnSv(n),re=!!XNRE[n.id],done=sv.ok&&!re,keys=xnKeysDone(n),T=s=>xTapHTML(s,n,!keys);
 let h=`<div class="xdots ess">${XN.map((z,i)=>{const v=XS.essay[z.id];return `<button class="${i===XNCUR?'cur':''} ${v&&v.ok?'ok':''}" data-xn="${i}" title="${z.topic}">논술 ${i+1}</button>`;}).join("")}</div>`;
 if(XNCUR===0&&!sv.ok&&!keys)h+=`<div class="xcard"><h3>✍️ 논술형, 이렇게 써요</h3><ol class="xsteps">
  <li><b>물음과 조건부터</b> — (1), (2)마다 <b>무엇을 몇 가지</b> 쓰라는지, &lt;조건&gt;에 <b>꼭 넣을 말</b>이 무엇인지 먼저 읽어요. 막히면 <b>💡 개념 도움</b>을 열어 봐요</li>
  <li>계산은 <b>식 → 답(단위)</b>, 설명은 <b>근거 → 결론</b>으로: “~이므로 ~이다.”</li>
  <li>다 쓰면 <b>자동 점검</b>으로 빠진 요소를 확인하고, 제출한 뒤 <b>예시 답안과 채점 기준</b>으로 내 답을 스스로 채점해요</li></ol></div>`;
 h+=`<div class="xpaper one"><div class="xhead"><b>논술형 ${XNCUR+1} / ${XN.length}</b><span>${n.topic}</span></div><div class="xq" id="xn_${n.id}">
  <div class="xtop"><span class="xtopic">${n.topic}</span>${re?'<span class="xtry">🔁 다시 쓰기 중 (점수 없음)</span>':done?`<span class="xstamp">제출 완료${sv.p?' +'+sv.p:''}</span>`:''}</div>
  <p class="xstem"><b class="qn">${XNCUR+1}.</b>${T(n.stem)} 물음에 답하시오. <span class="xp">[${n.pts}점]</span></p><div class="xfig xwide">${n.fig()}</div>`;
 if(n.learn)h+=`<details class="xlearn" ${done?'open':''}><summary>${done?'📘 핵심 개념 정리':'💡 개념 도움 — 어떻게 써야 할지 모르겠으면 먼저 읽어 봐'}</summary><div>${n.learn}</div></details>`;
 n.subs.forEach((s,j)=>{h+=`<p class="xq2"><b>(${j+1})</b> ${T(s.q)} <span class="xp">[${s.pts}점]</span></p>`;
  if(s.cond)h+=`<div class="xbogi"><span class="lb">조 건</span>${s.cond.map(c=>`<div class="xbl"><span class="t">◦ ${T(c)}</span></div>`).join("")}</div>`;
  if(keys){
   if(s.type==="pick")h+=`<div class="xpick">${s.picks.map((p,k)=>`<label>${p[0]}: <select data-xna="${n.id}" data-j="${j}" data-k="${k}" ${done?'disabled':''}><option value="">고르기</option>${p[1].map(o=>`<option ${xnAns(n,j,k)===o?'selected':''}>${o}</option>`).join("")}</select></label>`).join("")}</div>`;
   else h+=`<textarea class="xta" data-xna="${n.id}" data-j="${j}" ${done?'readonly':''} placeholder="${esc(s.ph||'')}">${esc(xnAns(n,j))}</textarea>`;
   const ck=XNCK[n.id]&&XNCK[n.id][j];if(ck&&!done)h+=`<div class="xfb ${ck.pass?'ok':'no'}"><b>${ck.pass?'✔ 점검 통과':'✦ 점검 '+ck.got+'/'+ck.need}</b><ul class="xck">${ck.msgs.map(m=>`<li class="${m.y?'y':'n'}">${esc(m.m)}</li>`).join("")}</ul></div>`;}});
 if(!keys){const k=XFOUND[n.id]?XFOUND[n.id].size:0;
  h+=`<div class="xstage s1"><b>🔎 1단계 — 물음과 조건 찾기</b> <span class="small">무엇을 써야 하는지, 꼭 넣을 말이 무엇인지 위에서 찾아 눌러 봐 (<b>${k}/${n.keys.length}</b>)</span>${(XMISS[n.id]||0)>=3?`<button class="xshow" data-q="${n.id}">남은 조건 보여 줘</button>`:""}<div id="xm_${n.id}" class="small"></div>${xKeyNotes(n)}</div>`;}
 else if(!done){h+=`<div class="xstage"><b>✍️ 쓰고 점검받기</b> <span class="small">모든 물음이 점검을 통과하면 제출할 수 있어요${re||xDemo()?'':` · 처음 제출하면 +${XN_PTS}점`}</span></div>
  <div class="xnav"><button class="xbtn g" id="xnChk">🔍 자동 점검</button><button class="xbtn p" id="xnSub" ${XNCK[n.id]&&XNCK[n.id].all?'':'disabled'}>제출하기</button></div><div id="xnAIout"></div>`;}
 else{h+=`<div class="xstage"><b>📋 예시 답안과 채점 기준 — 내 답을 스스로 채점해 봐</b></div>
  ${n.model.map((m,j)=>`<div class="xwhy"><b>(${j+1}) 예시 답안</b> ${esc(m)}</div>`).join("")}
  <table class="xtbl xrub"><tr><th>채점 기준</th><th>배점</th><th>내 답</th></tr>${n.rubric.map((r,i)=>`<tr><td style="text-align:left">${esc(r[0])}</td><td>${r[1]}</td><td><input type="checkbox" data-xself="${n.id}" data-i="${i}" ${(sv.self||[]).includes(i)?'checked':''} aria-label="충족"></td></tr>`).join("")}
   <tr><th style="text-align:right">내가 매긴 점수</th><th colspan="2" id="xnSelf">${(sv.self||[]).reduce((a,i)=>a+n.rubric[i][1],0)} / ${n.pts}점</th></tr></table>
  <p class="small">자동 점검보다 <b>채점 기준표로 내 답을 다시 읽어 보는 것</b>이 시험 준비에 가장 좋아요. 빠진 요소가 있으면 ‘다시 쓰기’로 고쳐 써 봐.</p>
  <div class="xnav"><span></span><button class="xbtn g" data-xnre="${n.id}">🔁 다시 쓰기</button></div><div id="xnAIout"></div>`;}
 h+=`</div><div class="xnav"><button class="xbtn g" data-xn="${XNCUR-1}" ${XNCUR===0?'disabled':''}>← 이전</button><button class="xbtn g" data-xn="${XNCUR+1}" ${XNCUR+1>=XN.length?'disabled':''}>다음 →</button></div></div>`;
 return h;}
function xnBind(){const B=xBody();
 B.querySelectorAll("[data-xn]").forEach(b=>b.onclick=()=>{XNCUR=+b.dataset.xn;renderExamPrac();xTopScroll();});
 B.querySelectorAll("[data-xna]").forEach(el=>{const f=()=>{const id=el.dataset.xna,key=el.dataset.k!=null?el.dataset.j+"_"+el.dataset.k:el.dataset.j;(XND[id]=XND[id]||{})[key]=el.value;
   if(XNCK[id]){XNCK[id].all=false;const sb=document.getElementById("xnSub");if(sb)sb.disabled=true;}};el.oninput=f;el.onchange=f;});
 const n=XN[XNCUR];
 const ck=document.getElementById("xnChk");if(ck)ck.onclick=()=>{XNCK[n.id]=xnCheck(n);xKeep(renderExamPrac);const sb=document.getElementById("xnSub");if(sb)sb.scrollIntoView({block:"center"});};
 const sb=document.getElementById("xnSub");if(sb)sb.onclick=()=>xnSubmit(n);
 const ai=document.getElementById("xnAI");if(ai)ai.onclick=()=>xCoach(`논술 연습 ${XNCUR+1}`,n.ai,xnText(n),document.getElementById("xnAIout"));
 B.querySelectorAll("[data-xself]").forEach(c=>c.onchange=()=>{const sv=XS.essay[n.id];sv.self=[...B.querySelectorAll("[data-xself]")].filter(x=>x.checked).map(x=>+x.dataset.i);
  document.getElementById("xnSelf").textContent=sv.self.reduce((a,i)=>a+n.rubric[i][1],0)+" / "+n.pts+"점";xSave();});
 B.querySelectorAll("[data-xnre]").forEach(b=>b.onclick=()=>{const id=b.dataset.xnre;XNRE[id]=1;XND[id]={};XNCK[id]=null;XFOUND[id]=new Set();XMISS[id]=0;renderExamPrac();xTopScroll();});}
function xnText(n){return n.subs.map((s,j)=>`(${j+1}) `+(s.type==="pick"?s.picks.map((p,k)=>p[0]+": "+(xnAns(n,j,k)||"(안 고름)")).join(", "):xnAns(n,j))).join("\n");}
function xnCheck(n){const r={all:true};
 n.subs.forEach((s,j)=>{let c;
  if(s.type==="pick"){const msgs=s.picks.map((p,k)=>{const v=xnAns(n,j,k);return v?{y:1,m:`${p[0]} 골랐음`}:{y:0,m:`${p[0]}을(를) 골라 주세요`};});c={pass:msgs.every(m=>m.y),got:msgs.filter(m=>m.y).length,need:msgs.length,msgs};}
  else c=xCheckWrite(xnAns(n,j),s.spec);
  r[j]=c;if(!c.pass)r.all=false;});
 return r;}
function xnSubmit(n){
 const ck=xnCheck(n);XNCK[n.id]=ck;if(!ck.all){xKeep(renderExamPrac);return;}
 const sv=XS.essay[n.id]||{},a={};
 n.subs.forEach((s,j)=>{if(s.type==="pick")s.picks.forEach((p,k)=>a[j+"_"+k]=xnAns(n,j,k));else a[j]=xnAns(n,j);});
 const pickOk=n.subs.every((s,j)=>s.type!=="pick"||s.picks.every((p,k)=>a[j+"_"+k]===p[2]));
 const first=!sv.ok;sv.a=a;sv.k=1;sv.n=(sv.n||0)+1;sv.self=[];
 if(first){sv.ok=1;sv.p=xDemo()?0:XN_PTS;}
 XS.essay[n.id]=sv;delete XNRE[n.id];XND[n.id]={};XNCK[n.id]=null;
 xLog(`논술 연습 ${XN.indexOf(n)+1}${first?'':' 다시 쓰기'}`,xnText(n),pickOk?'고르기 정답':'고르기 오답 있음');
 if(first&&!xDemo())xAdd(XN_PTS);else xSave();
 renderExamPrac();xTopScroll();
 xToast(first?"✍️ 제출! 이제 채점 기준으로 스스로 채점해 봐":"✍️ 다시 쓴 답을 제출했어");}

/* ═══ 선생님 화면 — 반별 진행 · 문항별 첫 시도 정답률 · 학생별 문항 띠 · 실전 점수 · 논술 답 ═══
   rows: 서버에서 불러온 반 기록 중 종류가 'final'인 것 [{num,name,t,val:{exam,essay,xfull,pts,log}}]
   ros : 그 반 명단 [{num,name(가린 이름)}] — 아직 시작하지 않은 학생을 찾는 데 쓴다 */
function xTeacherHTML(rows, ros, live) {
  var LIVEH = xLiveHTML(live || [], rows || [], ros || []);
  rows = (rows || []).filter(function (r) { return r && r.key === (typeof XU !== 'undefined' ? XU.k : 'final') && r.val; }).sort(function (a, b) { return Number(a.num) - Number(b.num); })
    .map(function (r) { var d = r.val || {}; return { x: r, ex: d.exam || {}, es: d.essay || {}, xf: d.xfull || {}, pts: d.pts || 0, log: d.log || [] }; });
  var st = function (r, q) { var v = r.ex[q.id]; if (!v || !v.t && !v.ok) return 0; if (v.gv) return 3; if (v.ok) return v.t === 1 ? 1 : 2; return 4; };
  var h = LIVEH + '<div class="tcard"><h3>📊 문항별 현황 <small>참여 ' + rows.length + '명' + (ros && ros.length ? ' / 명단 ' + ros.length + '명' : '') + '</small></h3>';
  h += '<div class="scroll"><table class="tbl xtq"><thead><tr><th>문항</th>';
  XQ.forEach(function (q, i) { h += '<th title="' + esc(q.topic) + '">' + (i + 1) + '</th>'; });
  h += '</tr></thead><tbody><tr><th>단원 · 주제</th>';
  XQ.forEach(function (q) { h += '<td class="tp">' + esc(q.topic) + '</td>'; });
  h += '</tr><tr><th>처음에 맞힘 / 푼 학생</th>';
  XQ.forEach(function (q) {
    var tried = rows.filter(function (r) { return st(r, q) > 0; }).length, first = rows.filter(function (r) { return st(r, q) === 1; }).length, p = tried ? first / tried : null;
    h += '<td class="' + (p != null && p < 0.5 ? 'low' : '') + '">' + (tried ? first + '/' + tried : '-') + '</td>';
  });
  h += '</tr><tr><th>해설을 보고 넘어감</th>';
  XQ.forEach(function (q) { var n = rows.filter(function (r) { return st(r, q) === 3; }).length; h += '<td class="' + (n ? 'gv' : '') + '">' + (n || '-') + '</td>'; });
  var subs = rows.filter(function (r) { return r.xf.a1; });
  if (subs.length) {
    h += '</tr><tr><th>실전 첫 제출 맞힘 / 제출</th>';
    XQ.forEach(function (q) { var k = subs.filter(function (r) { return r.xf.a1[q.id] === q.ans; }).length, p = k / subs.length;
      h += '<td class="' + (p < 0.5 ? 'low' : '') + '">' + k + '/' + subs.length + '</td>'; });
  }
  h += '</tr></tbody></table></div><p class="tiny">빨간 칸은 처음에 맞힌 학생이 절반이 안 되는 문항 — 수업에서 다시 짚을 문항이에요. 1~9 힘의 작용 · 10~17 기체의 성질 · 18~22 지구와 달</p></div>';

  h += xOptMissHTML(rows);
  h += '<div class="tcard"><h3>🧑‍🎓 학생별 현황</h3><p class="tiny legend"><i class="c1"></i>처음에 맞힘 <i class="c2"></i>다시 풀어 맞힘(숫자 = 시도 횟수) <i class="c3"></i>해설을 보고 넘어감 <i class="c4"></i>틀린 채 멈춤 <i class="c0"></i>아직 안 풂</p>';
  h += '<div class="scroll"><table class="tbl xtp"><thead><tr><th>번호 이름</th><th>문항 1~' + XQ.length + '</th><th>푼 문항</th><th>처음에 맞힘</th><th>해설 봄</th><th>실전 (첫/최고)</th><th>논술</th><th>마지막 저장</th><th></th></tr></thead><tbody>';
  rows.forEach(function (r, ri) {
    var c = [0, 0, 0, 0, 0]; var strip = XQ.map(function (q, i) { var s = st(r, q), v = r.ex[q.id] || {}; c[s]++; return '<i class="c' + s + '" title="' + (i + 1) + '번 ' + esc(q.topic) + '">' + (s === 2 || s === 4 ? (v.t || '') : s === 3 ? '해' : '') + '</i>'; }).join('');
    var es = XN.map(function (n, i) { var v = r.es[n.id]; if (!v || !v.ok) return '논' + (i + 1) + ' -'; var s = (v.self || []).reduce(function (a, k) { return a + n.rubric[k][1]; }, 0); return '논' + (i + 1) + ' ' + s + '/' + n.pts; }).join(' · ');
    var t = r.x.t ? new Date(r.x.t) : null, ts = t ? (t.getMonth() + 1) + '/' + t.getDate() + ' ' + ('0' + t.getHours()).slice(-2) + ':' + ('0' + t.getMinutes()).slice(-2) : '-';
    h += '<tr><td class="nm">' + esc(r.x.num) + '번 ' + esc(r.x.name || '') + '</td><td><span class="strip">' + strip + '</span></td><td>' + (c[1] + c[2] + c[3]) + '/' + XQ.length + '</td><td>' + c[1] + '</td><td>' + (c[3] || '-') + '</td><td>' + (r.xf.n ? esc(r.xf.first) + ' / ' + esc(r.xf.best) + '점 (' + r.xf.n + '회)' : '-') + '</td><td>' + es + '</td><td>' + ts + '</td><td><button class="tbtn sm" type="button" onclick="XPRAC.tog(' + ri + ')">논술 답·기록</button></td></tr>';
    var det = XN.map(function (n, i) {
      var v = r.es[n.id]; if (!v || !v.a) return '';
      return '<div class="tdet"><b>논술 ' + (i + 1) + ' · ' + esc(n.topic) + '</b><br>' + n.subs.map(function (s, j) { return '(' + (j + 1) + ') ' + (s.type === 'pick' ? s.picks.map(function (p, k) { var a = v.a[j + '_' + k]; return esc(p[0]) + ': ' + esc(a || '-') + (a === p[2] ? ' ✔' : ' ✘'); }).join(', ') : esc(v.a[j] || '')); }).join('<br>') + '</div>';
    }).join('');
    var lg = (r.log || []).slice(-12).reverse().map(function (l) { return '<li>' + esc(l.item) + ' — ' + esc(l.text) + ' <em>' + esc(l.result) + '</em></li>'; }).join('');
    h += '<tr class="xtd" id="xtd_' + ri + '" hidden><td colspan="9">' + (det || '<p class="tiny">아직 제출한 논술이 없어요.</p>') + (lg ? '<p class="tiny" style="margin:8px 0 2px">최근 풀이 기록</p><ul class="plain">' + lg + '</ul>' : '') + '</td></tr>';
  });
  h += '</tbody></table></div>';
  if (!rows.length) h += '<p class="tiny">아직 이 반에서 연습 기록을 저장한 학생이 없어요.</p>';
  if (ros && ros.length) { var have = {}; rows.forEach(function (r) { have[String(r.x.num)] = 1; });
    var no = ros.filter(function (x) { return !have[String(x.num)]; }).sort(function (a, b) { return a.num - b.num; });
    if (no.length) h += '<p class="tiny"><b>아직 시작하지 않은 학생 ' + no.length + '명</b>: ' + no.map(function (x) { return esc(x.num) + '번'; }).join(', ') + '</p>'; }
  return h + '</div>';
}


/* ── 선택지별 오답(옳은 것 모두 고르기 문항, 실전 첫 제출 기준) ──
   한 학생이 그 선택지를 잘못 판단했다 = 틀린 문장을 골랐거나(✕인데 ○), 옳은 문장을 빠뜨렸다(○인데 놓침) */
function xOptMissHTML(rows) {
  var MQ = XQ.filter(function (q) { return q.kind === 'multi'; }); if (!MQ.length) return '';
  var subs = rows.filter(function (r) { return r.xf.a1; }), N = subs.length;
  var h = '<div class="tcard"><h3>🔍 선택지별 오답 <small>실전 첫 제출 ' + N + '명 기준 · 숫자 = 그 문장을 잘못 판단한 학생 수</small></h3>';
  if (!N) return h + '<p class="tiny">아직 실전 모드를 제출한 학생이 없어요. 학생이 실전 모드에서 제출하면 문장마다 몇 명이 잘못 판단했는지 여기에 나와요.</p></div>';
  var all = [];
  var t = '<div class="scroll"><table class="tbl xom"><thead><tr><th>문항</th><th>주제</th><th>정답</th><th>①</th><th>②</th><th>③</th><th>④</th><th>⑤</th><th>맞힘</th></tr></thead><tbody>';
  MQ.forEach(function (q) { var no = XQ.indexOf(q) + 1, ok = subs.filter(function (r) { return r.xf.a1[q.id] === q.ans; }).length;
    t += '<tr><td><b>' + no + '</b></td><td class="tp">' + esc(q.topic) + '</td><td>' + xMaskLab(q.ans) + '</td>';
    q.opts.forEach(function (o, i) { var bit = 1 << i, pick = 0, miss = 0;
      subs.forEach(function (r) { var a = r.xf.a1[q.id] || 0, on = !!(a & bit); if (o[1] && !on) miss++; if (!o[1] && on) pick++; });
      var n = pick + miss, p = n / N; all.push({ no: no, i: i, o: o, n: n, pick: pick, miss: miss });
      var tip = JSON.stringify({ h: no + '번 ' + XNUM[i] + (o[1] ? ' · 옳은 문장(○)' : ' · 틀린 문장(✕)'), s: o[0], c: o[1] ? '옳은 문장인데 빠뜨린 학생 ' + miss + '명' : '틀린 문장인데 고른 학생 ' + pick + '명', w: o[2], ok: !!o[1] });
      t += '<td class="xomc ' + (p >= 0.4 ? 'low' : p >= 0.2 ? 'gv' : '') + '" data-tip="' + esc(tip) + '" onmouseenter="xOMTip(this)" onmouseleave="xOMTip()" onclick="xOMTip(this,1)">' + (n || '-') + '</td>'; });
    t += '<td>' + ok + '/' + N + '</td></tr>'; });
  t += '</tbody></table></div>';
  all.sort(function (a, b) { return b.n - a.n; });
  var top = all.filter(function (x) { return x.n > 0; }).slice(0, 8);
  if (top.length) h += '<p style="margin:4px 0 6px"><b>📌 수업에서 짚을 문장 TOP ' + top.length + '</b></p><ol class="xtop8">' + top.map(function (x) {
    return '<li><b>' + x.no + '번 ' + XNUM[x.i] + '</b> “' + esc(x.o[0]) + '” <span class="tag ' + (x.o[1] ? 'o' : 'x') + '">' + (x.o[1] ? '옳은 문장인데 ' + x.miss + '명이 빠뜨림' : '틀린 문장인데 ' + x.pick + '명이 고름') + '</span> <span class="tiny">(' + Math.round(x.n / N * 100) + '%)</span><div class="tiny why">' + (x.o[1] ? '○ ' : '✕ ') + esc(x.o[2]) + '</div></li>'; }).join('') + '</ol>';
  h += t + '<p class="tiny">빨간 칸은 40% 이상, 노란 칸은 20% 이상이 잘못 판단한 문장이에요. 칸에 마우스를 올리거나 칸을 누르면(태블릿·전자칠판) 그 문장과 해설이 떠요.</p>';
  return h + '<style>.xtop8{margin:0 0 12px 18px;padding:0;line-height:1.6}.xtop8 li{margin:6px 0}.xtop8 .tag{display:inline-block;padding:1px 8px;border-radius:999px;font-size:12.5px;font-weight:700}.xtop8 .tag.x{background:#fde2e1;color:#a1281c}.xtop8 .tag.o{background:#fff1d6;color:#8a4b00}.xtop8 .why{color:#555;margin-top:2px}.xomc{cursor:pointer}.xomc:hover{outline:2px solid #4f46e5;outline-offset:-2px}</style></div>';
}

/* ── 실전 모드 진행 상황(지금 몇 번째 실전을, 몇 문항째 풀고 있는지) ── */
function xLiveHTML(live, rows, ros) {
  var SUBH = xSubCountHTML(rows, ros);
  var now = Date.now(), L = live.map(function (r) { return { num: Number(r.num), name: r.name, v: r.val || {} }; }).filter(function (x) { return x.v.at && now - x.v.at < 15 * 60000; })
    .sort(function (a, b) { return a.num - b.num; });
  if (!L.length) return SUBH + '<div class="tcard"><h3>⏱ 실전 진행 상황 <small>학생이 실전 모드에서 답을 고르기 시작하면 여기에 나와요 (15초마다 갱신)</small></h3></div>';
  var ago = function (t) { var s = Math.max(0, Math.round((now - t) / 1000)); return s < 60 ? s + '초 전' : Math.round(s / 60) + '분 전'; };
  var mins = function (t) { return Math.max(0, Math.floor((now - t) / 60000)); };
  var doing = L.filter(function (x) { return !x.v.sub; }), done = L.filter(function (x) { return x.v.sub; });
  var h = SUBH + '<div class="tcard"><h3>⏱ 실전 진행 상황 <small>푸는 중 ' + doing.length + '명 · 방금 제출 ' + done.length + '명 · 15초마다 갱신</small></h3><div class="xlv">';
  L.forEach(function (x) { var v = x.v, p = v.tot ? Math.round(v.n / v.tot * 100) : 0, idle = now - v.at > 3 * 60000;
    h += '<div class="xlvc ' + (v.sub ? 'sub' : idle ? 'idle' : '') + '"><div class="nm"><b>' + x.num + '번</b> ' + esc(x.name || '') + ' <span class="run">' + (v.run || 1) + '회째</span></div>' +
      (v.sub ? '<div class="st">✅ 제출 · <b>' + (v.sc != null ? v.sc + '점' : '') + '</b></div>'
        : '<div class="bar"><i style="width:' + p + '%"></i></div><div class="st"><b>' + v.n + '/' + v.tot + '</b> 고름' + (v.cur ? ' · 지금 <b>' + v.cur + '번</b>' : '') + ' · ' + mins(v.t0) + '분째</div>') +
      '<div class="tiny">' + (idle && !v.sub ? '⏸ 멈춤 ' : '') + ago(v.at) + '</div></div>'; });
  h += '</div><p class="tiny">‘○회째’는 이번이 몇 번째 실전 풀이인지, ‘지금 ○번’은 마지막으로 답을 고른 문항 번호예요. 3분 넘게 움직임이 없으면 회색으로 보여요.</p>';
  return h + '<style>.xlv{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;margin:6px 0}.xlvc{border:1.5px solid #c7d2fe;border-radius:10px;padding:7px 9px;background:#f8faff}.xlvc.sub{border-color:#86efac;background:#f0fdf4}.xlvc.idle{opacity:.55}.xlvc .nm{font-size:14px}.xlvc .run{font-size:11.5px;background:#1f3a5f;color:#fff;border-radius:999px;padding:0 7px;margin-left:2px}.xlvc .bar{height:7px;background:#e5e7eb;border-radius:9px;margin:5px 0 3px;overflow:hidden}.xlvc .bar i{display:block;height:100%;background:#4f46e5}.xlvc .st{font-size:13px}</style></div>';
}

/* ── 실전 제출 현황: 지금까지 실전을 한 번이라도 제출한 학생 수(시트 기록 기준) ── */
function xSubCountHTML(rows, ros) {
  var K = (typeof XU !== 'undefined' ? XU.k : 'final'), subs = {}, tot = 0, sc = [];
  (rows || []).forEach(function (r) { if (!r || r.key !== K || !r.val) return; var xf = r.val.xfull || {}; if (xf.n) { subs[Number(r.num)] = { name: r.name, n: xf.n, first: xf.first, best: xf.best }; tot += xf.n; if (xf.first != null) sc.push(xf.first); } });
  var nums = Object.keys(subs).map(Number).sort(function (a, b) { return a - b; }), N = nums.length, R = (ros || []).length;
  var not = (ros || []).filter(function (x) { return !subs[Number(x.num)]; }).map(function (x) { return x.num + '번'; });
  var avg = sc.length ? Math.round(sc.reduce(function (a, b) { return a + b; }, 0) / sc.length) : null;
  return '<div class="tcard xsubc"><div class="big"><span class="lab">📮 실전 제출</span> <b>' + N + '</b>명' + (R ? ' <span class="of">/ ' + R + '명</span>' : '') +
    (R ? '<span class="pbar"><i style="width:' + Math.round(N / R * 100) + '%"></i></span>' : '') +
    '<span class="more">제출 횟수 합 ' + tot + '회' + (avg != null ? ' · 첫 제출 평균 <b>' + avg + '점</b>' : '') + '</span></div>' +
    (R && not.length && N ? '<div class="tiny">아직 제출 안 함 ' + not.length + '명: ' + not.join(', ') + '</div>' : '') +
    '<style>.xsubc .big{display:flex;align-items:center;gap:10px;flex-wrap:wrap;font-size:18px}.xsubc .big b{font-size:30px;color:#0f766e}.xsubc .lab{font-weight:800}.xsubc .of{color:#6b7280}.xsubc .pbar{flex:1;min-width:120px;max-width:320px;height:10px;background:#e5e7eb;border-radius:9px;overflow:hidden}.xsubc .pbar i{display:block;height:100%;background:#0f766e}.xsubc .more{font-size:14px;color:#374151}</style></div>';
}

/* 선택지별 오답 칸: 마우스를 올리거나 누르면 문장·해설을 띄운다 (누르면 고정, 다시 누르거나 바깥을 누르면 닫힘) */
window.xOMTip = function (el, pin) {
  var box = document.getElementById('xomTip');
  if (!box) { box = document.createElement('div'); box.id = 'xomTip';
    box.style.cssText = 'position:fixed;z-index:9999;max-width:420px;background:#111827;color:#fff;border-radius:12px;padding:10px 13px;font-size:14px;line-height:1.5;box-shadow:0 8px 24px rgba(0,0,0,.25);display:none';
    document.body.appendChild(box);
    document.addEventListener('click', function (e) { if (box.dataset.pin && !e.target.closest('.xomc') && !e.target.closest('#xomTip')) { box.dataset.pin = ''; box.style.display = 'none'; } });
    window.addEventListener('scroll', function () { if (!box.dataset.pin) box.style.display = 'none'; }, true); }
  if (!el) { if (!box.dataset.pin) box.style.display = 'none'; return; }
  if (pin) { if (box.dataset.pin === el.dataset.tip) { box.dataset.pin = ''; box.style.display = 'none'; return; } box.dataset.pin = el.dataset.tip; }
  else if (box.dataset.pin) return;
  var d; try { d = JSON.parse(el.dataset.tip); } catch (x) { return; }
  box.innerHTML = '<div style="font-weight:800;color:' + (d.ok ? '#86efac' : '#fca5a5') + '">' + esc(d.h) + '</div><div style="margin:4px 0;font-size:15px">“' + esc(d.s) + '”</div>' +
    '<div style="font-weight:700;color:#fde68a">' + esc(d.c) + '</div><div style="margin-top:4px;color:#d1d5db">' + (d.ok ? '○ ' : '✕ ') + esc(d.w) + '</div>' + (pin ? '<div style="margin-top:6px;font-size:12px;color:#9ca3af">다시 누르면 닫혀요</div>' : '');
  box.style.display = 'block';
  var r = el.getBoundingClientRect(), bw = box.offsetWidth, bh = box.offsetHeight;
  var x = Math.min(window.innerWidth - bw - 8, Math.max(8, r.left + r.width / 2 - bw / 2)), y = r.top - bh - 8; if (y < 8) y = r.bottom + 8;
  box.style.left = x + 'px'; box.style.top = y + 'px';
};
window.XPRAC = {
  open: exmOpen, close: exmClose, teacherHTML: xTeacherHTML,
  tog: function (i) { var t = $('xtd_' + i); if (t) t.hidden = !t.hidden; },
  count: function () { return { q: XQ.length, n: XN.length }; },
  _data: { XQ: XQ, XN: XN, XSET: XSET }
};
})();

(function(){var st=document.createElement('style');st.textContent='#exm .xmo{text-align:left;cursor:default;flex:1}#exm button.xmo{cursor:pointer}#exm .xmine{font-size:13px;color:#a1281c;margin-left:6px}#exm .xmine.miss{color:#b06a00}';document.head.appendChild(st);})();

function xW2Open(){let ov=document.getElementById('xW2ov');if(ov){ov.hidden=false;return;}
 ov=document.createElement('div');ov.id='xW2ov';
 ov.innerHTML='<div class="xw2h"><b>📝 우리 학년이 많이 틀린 문장</b><button type="button" id="xW2x">✕ 닫고 연습실로</button></div><iframe src="../hub/wrong2.html?app=1#act" title="우리 학년이 많이 틀린 문장"></iframe>';
 document.body.appendChild(ov);document.getElementById('xW2x').onclick=()=>{ov.hidden=true;};}
document.addEventListener('click',ev=>{if(ev.target.closest&&ev.target.closest('#xW2'))xW2Open();});
(function(){var st=document.createElement('style');st.textContent='#exm .xw2{display:block;width:100%;text-align:left;margin:8px 0 4px;padding:11px 14px;border:2px solid #0f766e;border-radius:12px;background:#ecfdf5;color:#064e3b;font:inherit;font-size:15px;cursor:pointer}#exm .xw2.lk{border-style:dashed;border-color:#9ca3af;background:#f9fafb;color:#4b5563;cursor:default;font-size:14px}#xW2ov{position:fixed;inset:0;z-index:9999;background:#fff;display:flex;flex-direction:column}#xW2ov[hidden]{display:none}#xW2ov .xw2h{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#1b2433;color:#fff;font-size:16px}#xW2ov .xw2h button{margin-left:auto;border:0;border-radius:999px;background:#ffd66b;color:#1b2433;font:inherit;font-weight:800;padding:7px 14px;cursor:pointer}#xW2ov iframe{flex:1;border:0;width:100%}';document.head.appendChild(st);})();
