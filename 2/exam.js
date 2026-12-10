/* ═══════════════════════════════════════════════════════════════════════
   📝 2026학년도 2학기 2차 정기시험 연습실 2 (한 번 더 연습) (고천중 1학년 과학)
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
  if(!inv){ s+='<path d="M'+(cx-28)+','+bot+' V'+(top+44)+' Q'+(cx-28)+','+(top+22)+' '+(cx-10)+','+(top+14)+' V'+top+' H'+(cx+10)+' V'+(top+14)+' Q'+(cx+28)+','+(top+22)+' '+(cx+28)+','+(top+44)+' V'+bot+' Z" fill="#fff" stroke="#111" stroke-width="2"/>';
   var wy=fill===1?top+46:top+100; s+='<rect x="'+(cx-27)+'" y="'+wy+'" width="54" height="'+(bot-wy-1)+'" fill="#cfe0ee"/>'+'<line x1="'+(cx-27)+'" y1="'+wy+'" x2="'+(cx+27)+'" y2="'+wy+'" stroke="#111" stroke-width="1"/>';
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


/* ═══ 정기시험 연습실 2 — 연습실 1에서 처음 정답률이 낮았던 개념(압력, 압력·온도 구분, 월식, 부력, 질량과 무게, 여러 가지 힘)을 더 연습한다 ═══ */
function xsBrick(){return xTable(['벽돌을 놓은 면','A 면','B 면','C 면'],[['스펀지에 닿는 면적(cm²)','300','150','50']]);}
function xsLifeP(){return xList(['(가) 눈 위에서 스키를 신으면 맨발일 때보다 눈에 덜 빠진다.','(나) 칼날을 날카롭게 갈면 음식이 잘 썰린다.','(다) 무거운 짐을 싣는 트럭은 바퀴의 수가 많다.']);}
function xsMass(){return xTable(['','질량','무게'],[['지구에서','3 kg','29.4 N'],['달에서','(가)','(나)']]);}
function xsSpring(){return xTable(['매단 추의 무게(N)','1','2','3','4'],[['용수철이 늘어난 길이(cm)','2','4','6','8']]);}
function xsFric(){return xTable(['실험','접촉면','나무 도막','움직이기 시작할 때의 눈금(N)'],[['(가)','나무판','1개','0.8'],['(나)','사포','1개','1.6'],['(다)','나무판','2개를 겹침','1.6']]);}
function xsBuoy(){return xTable(['추의 상태','(가) 공기 중','(나) 물에 절반 잠김','(다) 물에 전부 잠김','(라) (다)보다 더 깊이 잠김'],[['용수철저울의 눈금(N)','10','8','6','6']]);}
function xsNet(){return xTable(['','물체에 작용하는 두 힘'],[['(가)','오른쪽으로 5 N, 오른쪽으로 3 N'],['(나)','오른쪽으로 7 N, 왼쪽으로 7 N'],['(다)','오른쪽으로 4 N, 왼쪽으로 9 N']]);}
function xsMotion(){return xList(['(가) 회전목마가 일정한 속력으로 돌고 있다.','(나) 비스듬히 위로 던진 공이 곡선을 그리며 날아간다.','(다) 곧은 길을 일정한 속력으로 달리던 자동차가 브레이크를 밟아 멈춘다.']);}
function xsGasLife(){return xList(['(가) 비행기가 높이 올라가자 기내에서 과자 봉지가 부풀었다.','(나) 찌그러진 축구공을 뜨거운 물에 넣었더니 펴졌다.','(다) 끝을 막은 주사기의 피스톤을 누르자 공기의 부피가 줄었다.']);}
function xsCharles(){return xTable(['기체의 온도(℃)','0','20','40','60'],[['기체의 부피(mL)','27.3','29.3','31.3','33.3']]);}

var XK_ALL=[],XK_ONE=[];
var XSET={A:[["ㄱ"],["ㄴ"],["ㄱ","ㄷ"],["ㄴ","ㄷ"],["ㄱ","ㄴ","ㄷ"]], C:[["ㄱ"],["ㄴ"],["ㄷ"],["ㄱ","ㄴ"],["ㄴ","ㄷ"]], D:[["ㄱ"],["ㄷ"],["ㄱ","ㄴ"],["ㄱ","ㄷ"],["ㄴ","ㄷ"]]};
var XNUM="①②③④⑤", XL=["ㄱ","ㄴ","ㄷ"], XPTS_FIRST=2, XPTS_RETRY=1;
var XG={};
var BQ="이에 대한 설명으로 옳은 것만을 <보기>에서 있는 대로 고른 것은?";
var U1="힘의 작용",U2="기체의 성질",U3="지구와 달";

var XQ=[
 {id:"s01",unit:U1,topic:"힘의 표현",pts:3,kind:"one",
  q:"힘에 대한 설명으로 옳은 것은?",
  learn:"<b>힘</b>은 물체의 <b>모양</b>이나 <b>운동 상태</b>를 변하게 하는 원인이에요. 단위는 <b>N</b>(뉴턴)을 써요.<br>힘은 <b>화살표</b>로 나타내요.<br>· 시작점 = <b>작용점</b> · 길이 = <b>크기</b> · 향하는 쪽 = <b>방향</b><br>크기가 같아도 <b>방향</b>이 다르면 힘의 효과가 달라요.",
  opts:[["힘의 단위로는 kg을 쓴다.",0,"kg은 질량의 단위이다. 힘의 단위는 N(뉴턴)이다."],
        ["힘을 화살표로 나타낼 때 화살표의 시작점은 힘의 방향을 나타낸다.",0,"화살표의 시작점은 힘의 작용점을 나타낸다. 힘의 방향은 화살표가 향하는 쪽으로 나타낸다."],
        ["물체의 모양이나 운동 상태를 변하게 하는 원인을 힘이라고 한다.",1,"힘은 물체의 모양이나 운동 상태(속력, 운동 방향)를 변하게 하는 원인이다."],
        ["화살표의 길이를 2배로 그리면 힘의 크기는 1/2배임을 나타낸다.",0,"화살표의 길이는 힘의 크기에 비례한다. 화살표가 2배로 길면 힘의 크기도 2배이다."],
        ["두 힘의 크기가 같으면 방향이 달라도 물체에 나타나는 효과는 같다.",0,"힘의 효과는 크기뿐 아니라 방향에 따라서도 달라진다. 같은 크기로 밀어도 미는 방향이 다르면 물체가 움직이는 방향이 달라진다."]]},

 {id:"s02",unit:U1,topic:"중력 · 질량과 무게",pts:4,kind:"bogi",set:"C",
  stem:"표는 지구에서 어떤 물체의 질량과 무게를 측정한 값과, 이 물체를 달에 가져가 측정한 값을 나타낸 것이다.",fig:xsMass,
  q:BQ+" (단, 달에서 중력의 크기는 지구에서의 1/6이다.)",
  learn:"<b>질량</b>(kg): 물체의 고유한 양 → <b>어디에서나 같아요</b>. 윗접시저울·양팔저울로 재요.<br><b>무게</b>(N): 물체에 작용하는 <b>중력의 크기</b> → 장소에 따라 달라요. 용수철저울로 재요.<br>달에서의 무게 = 지구에서의 무게 <b>÷ 6</b>. 질량은 6으로 나누지 않아요!",
  bogi:[["(가)는 3 kg이다.",1,"질량은 장소가 바뀌어도 변하지 않는다. 달에서도 3 kg이다."],
        ["(나)는 4.9 N이다.",1,"달에서의 무게는 지구에서의 1/6이므로 29.4 N ÷ 6 = 4.9 N이다."],
        ["달에서 이 물체를 용수철저울에 매달면 눈금은 29.4 N을 가리킨다.",0,"용수철저울은 무게를 잰다. 달에서는 무게가 1/6로 줄어 4.9 N을 가리킨다. 29.4 N은 지구에서의 무게이다."]]},

 {id:"s03",unit:U1,topic:"탄성력",pts:4,kind:"bogi",set:"D",
  stem:"표는 천장에 매단 용수철에 무게가 다른 추를 매달아 정지시켰을 때, 추의 무게에 따라 용수철이 늘어난 길이를 나타낸 것이다.",fig:xsSpring,
  q:BQ+" (단, 추의 무게와 용수철이 늘어난 길이는 항상 비례한다.)",
  learn:"추가 <b>정지</b>해 있으면 추에 작용하는 <b>중력(무게)</b>과 용수철의 <b>탄성력</b>이 힘의 평형을 이뤄요 → 탄성력 = 추의 무게.<br>표에서 ‘<b>1 N에 몇 cm</b>’인지 먼저 찾아요.<br>탄성력의 방향은 용수철이 <b>원래 길이로 되돌아가려는 방향</b>이에요. 아래로 늘어난 용수철은 추를 <b>위로</b> 당겨요.",
  bogi:[["무게가 5 N인 추를 매달면 용수철은 10 cm 늘어난다.",1,"추의 무게가 1 N 커질 때마다 2 cm씩 더 늘어난다. 5 N이면 5 × 2 cm = 10 cm이다."],
        ["용수철이 7 cm 늘어나 정지해 있을 때 용수철의 탄성력은 3.5 N이다.",1,"1 N에 2 cm씩 늘어나므로 7 cm ÷ 2 cm = 3.5이다. 추가 정지해 있으므로 탄성력은 추의 무게와 같은 3.5 N이다."],
        ["용수철이 추에 작용하는 탄성력의 방향은 추에 작용하는 중력의 방향과 같다.",0,"용수철은 아래로 늘어나 있으므로 원래 길이로 되돌아가려고 추를 위로 당긴다. 중력(아래쪽)과 반대 방향이다."]]},

 {id:"s04",unit:U1,topic:"마찰력",pts:4,kind:"bogi",set:"A",
  stem:"표는 수평면 위에서 나무 도막을 용수철저울로 천천히 당기며, 나무 도막이 움직이기 시작할 때의 눈금을 측정한 결과이다. 나무 도막은 모두 같은 것이다.",fig:xsFric,q:BQ,
  learn:"<b>마찰력</b>: 물체의 운동을 방해하는 힘. 방향은 물체가 움직이는(움직이려는) 방향과 <b>반대</b>.<br>크기: 접촉면이 <b>거칠수록</b>, 물체의 <b>무게가 클수록</b> 커요.<br>비교할 때는 <b>한 가지 조건만 다른</b> 두 실험을 골라요.<br>· 거칠기의 영향 → 무게가 같고 <b>접촉면만</b> 다른 두 실험<br>· 무게의 영향 → 접촉면이 같고 <b>무게만</b> 다른 두 실험",
  bogi:[["(가)와 (나)를 비교하면 접촉면이 거칠수록 마찰력이 크다는 것을 알 수 있다.",1,"(가)와 (나)는 나무 도막 1개로 무게가 같고 접촉면만 다르다. 더 거친 사포에서 눈금이 0.8 N에서 1.6 N으로 커졌다."],
        ["(나)와 (다)를 비교하면 무게와 마찰력의 관계를 알 수 있다.",0,"(나)와 (다)는 접촉면(사포·나무판)도 다르고 무게(1개·2개)도 다르다. 두 조건이 함께 달라 무게만의 영향을 알 수 없다. 무게의 영향은 접촉면이 같은 (가)와 (다)를 비교해야 한다."],
        ["나무 도막에 작용하는 마찰력의 방향은 용수철저울로 당기는 방향과 반대이다.",1,"마찰력은 물체가 움직이려는 방향과 반대 방향으로 작용하여 운동을 방해한다."]]},

 {id:"s05",unit:U1,topic:"부력",pts:5,kind:"bogi",set:"D",
  stem:"표는 용수철저울에 매단 추를 공기 중에 두거나 물에 잠기게 하면서 용수철저울의 눈금을 측정한 결과이다.",fig:xsBuoy,
  q:BQ+" (단, 추는 바닥에 닿지 않는다.)",
  learn:"<b>부력</b>은 물이 물체를 <b>위로 밀어 올리는 힘</b>이에요.<br>· 부력 = <b>공기 중의 눈금 − 물속의 눈금</b>. 물속의 눈금 자체는 부력이 아니에요!<br>· 물에 <b>잠긴 부피</b>가 클수록 부력이 커요.<br>· 전부 잠긴 뒤에는 더 깊이 넣어도 잠긴 부피가 같으므로 <b>부력도 같아요</b>.<br>· 물에 넣어도 추의 <b>무게(중력)는 그대로</b>예요.",
  bogi:[["(나)에서 추에 작용하는 부력의 크기는 2 N이다.",1,"부력 = 공기 중의 눈금 − 물속의 눈금 = 10 N − 8 N = 2 N이다."],
        ["(다)에서 추에 작용하는 부력의 크기는 6 N이다.",0,"6 N은 용수철저울의 눈금이다. 부력은 10 N − 6 N = 4 N이다. 눈금과 부력을 헷갈리지 말자."],
        ["(다)와 (라)에서 추에 작용하는 부력의 크기는 같다.",1,"(다)와 (라)는 모두 추 전체가 물에 잠겨 잠긴 부피가 같다. 그래서 부력도 4 N으로 같고, 눈금도 6 N으로 같다."]]},

 {id:"s06",unit:U1,topic:"여러 가지 힘 · 힘의 평형",pts:4,kind:"one",
  q:"물체에 작용하는 힘에 대한 설명으로 옳은 것은?",
  learn:"<b>정지해 있는 물체</b>에도 힘은 작용해요. 작용하는 힘들이 <b>평형</b>을 이루어 알짜힘이 0일 뿐이에요.<br>· 물에 떠서 정지: 중력 = <b>부력</b><br>· 실에 매달려 정지: 중력 = 실이 당기는 힘<br>· 밀었는데 안 움직임: 미는 힘 = <b>마찰력</b> (마찰력이 0이 아니에요!)<br>· 짐을 더 실으면 무게가 커지고, 더 잠겨서 <b>부력도 커져야</b> 다시 정지해요.",
  opts:[["물 위에 떠서 정지해 있는 배에 작용하는 부력은 중력보다 크다.",0,"배가 떠서 정지해 있으므로 부력과 중력이 평형을 이루어 크기가 같다."],
        ["천장에 실로 매달려 정지해 있는 전등에는 중력만 작용한다.",0,"전등에는 아래로 중력, 위로 실이 당기는 힘이 작용한다. 두 힘이 평형을 이루어 정지해 있다."],
        ["물 위에 떠 있는 배에 짐을 더 실었더니 배가 더 잠긴 채 정지하였다면, 배에 작용하는 부력은 짐을 싣기 전보다 크다.",1,"짐의 무게만큼 전체 무게가 커졌는데도 정지해 있으므로 부력도 그만큼 커졌다. 배가 더 잠겨 물에 잠긴 부피가 커졌기 때문이다."],
        ["손으로 늘인 용수철의 탄성력은 손이 당기는 방향과 같은 방향으로 작용한다.",0,"탄성력은 용수철이 원래 길이로 되돌아가려는 방향, 곧 손이 당기는 방향과 반대 방향으로 작용한다."],
        ["바닥에 놓인 상자를 밀었는데 상자가 움직이지 않았다면 상자에 작용하는 마찰력은 0이다.",0,"상자가 움직이지 않은 것은 미는 힘과 같은 크기의 마찰력이 반대 방향으로 작용해 평형을 이루었기 때문이다. 마찰력이 0이라면 상자는 움직였을 것이다."]]},

 {id:"s07",unit:U1,topic:"두 힘의 평형",pts:4,kind:"bogi",set:"D",
  stem:"줄다리기에서 A 모둠은 줄을 왼쪽으로 300 N, B 모둠은 오른쪽으로 300 N의 힘으로 당겼더니 줄이 움직이지 않았다.",
  q:BQ+" (단, 두 힘은 같은 직선 위에서 작용한다.)",
  learn:"두 힘의 평형 조건: ① <b>크기가 같다</b> ② <b>방향이 반대</b>다 ③ <b>같은 직선 위</b>에서 작용한다.<br>평형이면 <b>알짜힘 = 0</b>. 반대 방향의 두 힘은 <b>빼서</b> 알짜힘을 구해요(더하면 안 돼요!).<br>한쪽 힘이 커지면 평형이 깨져서 <b>더 큰 힘의 방향</b>으로 움직이기 시작해요.",
  bogi:[["A 모둠과 B 모둠이 줄에 작용하는 두 힘은 평형을 이룬다.",1,"두 힘은 크기가 300 N으로 같고, 방향이 반대이며, 같은 직선 위에서 작용한다. 그래서 힘의 평형을 이루어 줄이 움직이지 않는다."],
        ["줄에 작용하는 알짜힘의 크기는 600 N이다.",0,"반대 방향의 두 힘은 빼야 한다. 300 N − 300 N = 0이므로 알짜힘은 0이다. 알짜힘이 0이어서 줄이 움직이지 않는다."],
        ["B 모둠이 당기는 힘만 350 N으로 커지면 줄은 오른쪽으로 움직이기 시작한다.",1,"평형이 깨지고 알짜힘은 350 N − 300 N = 50 N, 방향은 더 큰 힘인 B 모둠 쪽(오른쪽)이다."]]},

 {id:"s08",unit:U1,topic:"알짜힘",pts:5,kind:"bogi",set:"C",
  stem:"표는 마찰이 없는 수평면에 정지해 있던 물체 (가)~(다)에 같은 직선 위에서 두 힘이 작용하는 경우를 나타낸 것이다.",fig:xsNet,q:BQ,
  learn:"<b>알짜힘</b> = 물체에 작용하는 모든 힘을 합한 힘.<br>· <b>같은 방향</b>: 더하고, 방향은 그대로<br>· <b>반대 방향</b>: 큰 힘 − 작은 힘, 방향은 <b>큰 힘 쪽</b><br>· 알짜힘이 0 → 정지한 물체는 <b>계속 정지</b><br>· 알짜힘이 0이 아님 → <b>알짜힘의 방향으로</b> 움직이기 시작",
  bogi:[["(가)에서 알짜힘은 오른쪽으로 8 N이다.",1,"두 힘이 같은 방향이므로 더한다. 5 N + 3 N = 8 N, 방향은 오른쪽이다."],
        ["(나)의 물체는 계속 정지해 있다.",1,"두 힘의 크기가 7 N으로 같고 방향이 반대이므로 알짜힘이 0이다. 정지해 있던 물체는 계속 정지해 있다."],
        ["(다)의 물체는 오른쪽으로 움직이기 시작한다.",0,"반대 방향이므로 9 N − 4 N = 5 N이고, 방향은 더 큰 힘인 왼쪽이다. 물체는 왼쪽으로 움직이기 시작한다."]]},

 {id:"s09",unit:U1,topic:"운동 상태의 변화",pts:5,kind:"pair",
  stem:"다음은 일상생활에서 볼 수 있는 여러 가지 운동이다.",fig:xsMotion,
  q:"(가)~(다)를 운동 상태의 변화에 따라 옳게 분류한 것은?",
  learn:"운동 상태의 변화는 세 가지예요. <b>속력</b>과 <b>방향</b>을 따로따로 확인해요.<br>① <b>속력만</b> 변한다 — <b>곧은 길</b>에서 빨라지거나 느려질 때<br>② <b>방향만</b> 변한다 — <b>일정한 속력으로</b> 돌 때<br>③ <b>둘 다</b> 변한다 — 휘어 가면서 빠르기도 변할 때 (비스듬히 던진 공, 그네)",
  head:["속력만 변하는 운동","운동 방향만 변하는 운동","속력과 운동 방향이 모두 변하는 운동"],
  rows:[["(가)","(다)","(나)"],["(다)","(가)","(나)"],["(나)","(가)","(다)"],["(다)","(나)","(가)"],["(가)","(나)","(다)"]],ans:1,
  why:"(다) 곧은 길이라 방향은 그대로이고 브레이크를 밟아 느려진다 — 속력만 변한다. (가) 일정한 속력으로 돌며 방향만 계속 바뀐다 — 운동 방향만 변한다. (나) 곡선을 그리며 방향이 바뀌고, 올라갈 때 느려지고 내려올 때 빨라진다 — 속력과 운동 방향이 모두 변한다."},

 {id:"s10",unit:U2,topic:"압력",pts:4,kind:"bogi",set:"D",
  stem:"무게가 30 N인 벽돌 하나를 스펀지 위에 A 면, B 면, C 면이 각각 닿도록 놓았다. 표는 각 면이 스펀지에 닿는 면적을 나타낸 것이다.",fig:xsBrick,q:BQ,
  learn:"<b>압력</b> = 누르는 힘 ÷ 힘을 받는 면적<br>· 같은 벽돌은 어느 면으로 놓아도 누르는 <b>힘(무게)이 같아요</b>.<br>· 힘이 같으면 면적이 <b>좁을수록</b> 압력이 커요.<br>· 면적이 1/2이면 압력은 2배, 면적이 1/6이면 압력은 <b>6배</b>.<br>· 면적이 같을 때 누르는 힘이 2배면 압력도 2배.",
  bogi:[["벽돌이 스펀지를 누르는 힘의 크기는 A 면, B 면, C 면으로 놓았을 때 모두 같다.",1,"같은 벽돌이므로 어느 면으로 놓아도 스펀지를 누르는 힘은 벽돌의 무게 30 N으로 같다."],
        ["스펀지가 받는 압력은 C 면으로 놓았을 때 가장 크다.",1,"누르는 힘이 같으므로 면적이 가장 좁은 C 면(50 cm²)으로 놓았을 때 압력이 가장 크다."],
        ["C 면으로 놓았을 때 스펀지가 받는 압력은 A 면으로 놓았을 때의 3배이다.",0,"힘이 같을 때 압력은 면적에 반비례한다. 면적이 300 cm²에서 50 cm²로 1/6이 되었으므로 압력은 6배이다."]]},

 {id:"s11",unit:U2,topic:"압력 · 생활 속 이용",pts:4,kind:"bogi",set:"D",
  stem:"다음은 일상생활에서 압력과 관련된 현상이다.",fig:xsLifeP,q:BQ,
  learn:"생활 속 압력은 대부분 <b>면적</b>을 바꿔서 조절해요.<br>· 압력을 <b>작게</b>: 면적을 <b>넓혀요</b> (스키, 눈신, 트럭 바퀴 여러 개, 넓은 가방끈)<br>· 압력을 <b>크게</b>: 면적을 <b>좁혀요</b> (칼날, 못·압정 끝, 하이힐 굽)<br>스키를 신어도 사람의 <b>무게(누르는 힘)는 그대로</b>예요. 달라지는 것은 면적이에요.",
  bogi:[["(가)와 (다)는 힘을 받는 면적을 넓혀 압력을 작게 하는 경우이다.",1,"스키를 신거나 바퀴 수를 늘리면 무게가 넓은 면적에 나뉘어 작용하므로 압력이 작아진다. 그래서 눈에 덜 빠지고, 길이 덜 상한다."],
        ["(나)는 힘을 받는 면적을 좁혀 압력을 크게 하는 경우이다.",1,"칼날을 날카롭게 갈면 음식에 닿는 면적이 좁아져 같은 힘으로도 압력이 커진다."],
        ["(가)에서 스키를 신으면 사람이 눈을 누르는 힘이 작아진다.",0,"눈을 누르는 힘은 사람(과 스키)의 무게로, 스키를 신어도 작아지지 않는다. 작아지는 것은 넓은 면적에 나뉘어 작용하는 압력이다."]]},

 {id:"s12",unit:U2,topic:"기체의 압력",pts:3,kind:"one",
  stem:"바람이 빠진 축구공에 공기 펌프로 공기를 넣었더니 축구공이 팽팽해졌다.",
  q:"이에 대한 설명으로 옳은 것은? (단, 온도는 일정하다.)",
  learn:"<b>기체의 압력</b>은 기체 입자가 용기 안쪽 벽에 <b>충돌</b>하여 나타나요. 입자는 <b>모든 방향</b>으로 움직이므로 압력도 모든 방향으로 작용해요.<br>같은 공간에 입자가 <b>많아지면</b> → 같은 시간 동안 벽에 <b>충돌하는 횟수가 늘어나</b> → 압력이 <b>커져요</b>.<br>입자의 크기는 변하지 않아요.",
  opts:[["축구공 속 기체의 압력은 축구공 안쪽 면의 아래쪽에만 작용한다.",0,"기체 입자는 모든 방향으로 운동하므로 기체의 압력은 안쪽 면의 모든 방향에 작용한다."],
        ["축구공 속 기체 입자는 안쪽 면에 충돌한 뒤 운동을 멈춘다.",0,"기체 입자는 충돌한 뒤에도 멈추지 않고 방향을 바꾸어 계속 운동한다."],
        ["공기를 넣으면 기체 입자 하나하나의 크기가 커져서 축구공이 팽팽해진다.",0,"입자의 크기는 변하지 않는다. 입자의 수가 많아진 것이다."],
        ["공기를 넣으면 축구공 속 기체 입자의 수가 많아져 안쪽 면에 충돌하는 횟수가 늘어나므로 압력이 커진다.",1,"입자 수가 많아지면 같은 시간 동안 안쪽 면에 충돌하는 횟수가 늘어나 기체의 압력이 커지고, 축구공이 팽팽해진다."],
        ["축구공에서 공기가 빠져 입자 수가 줄어들면 기체의 압력은 커진다.",0,"입자 수가 줄어들면 충돌 횟수가 줄어 압력은 작아진다. 그래서 바람이 빠진 축구공은 물렁해진다."]]},

 {id:"s13",unit:U2,topic:"압력과 부피 · 자료 해석",pts:4,kind:"bogi",set:"D",
  stem:"표는 온도가 일정할 때 일정량의 기체에 작용하는 압력을 바꾸면서 기체의 부피를 측정한 결과를 나타낸 것이다.",fig:xtBoyleTbl,q:BQ,
  learn:"<b>온도가 일정할 때</b> 기체의 압력과 부피는 <b>반비례</b>해요(보일 법칙). → <b>압력 × 부피 = 일정</b><br>표의 값을 곱해 보세요: 1.0 × 80, 2.0 × 40 …<br>부피가 <b>작아지면</b> 입자 사이의 거리가 <b>가까워지고</b> 충돌 횟수가 늘어 압력이 커져요.",
  bogi:[["측정한 모든 경우에 기체의 압력과 부피를 곱한 값은 80으로 일정하다.",1,"1.0 × 80 = 2.0 × 40 = 4.0 × 20 = 5.0 × 16 = 80이다. 압력과 부피를 곱한 값이 일정하므로 압력과 부피는 반비례한다."],
        ["기체에 작용하는 압력이 8.0기압이 되면 기체의 부피는 10 mL가 된다.",1,"압력 × 부피 = 80이므로 부피는 80 ÷ 8.0 = 10 mL이다."],
        ["측정 순서 3에서 4로 바뀌는 동안 기체 입자 사이의 거리는 멀어진다.",0,"3에서 4로 가는 동안 부피가 20 mL에서 16 mL로 작아졌다. 같은 수의 입자가 더 좁은 공간에 있으므로 입자 사이의 거리는 가까워진다."]]},

 {id:"s14",unit:U2,topic:"압력과 부피 · 바깥 압력이 변할 때",pts:4,kind:"bogi",set:"C",
  stem:"그림 (가)는 공기를 조금 넣고 입구를 묶은 작은 고무풍선을 주사기에 넣고 주사기 끝을 막은 모습을, (나)는 (가)의 피스톤을 잡아당겼을 때 고무풍선이 커진 모습을 나타낸 것이다.",fig:xtSyrBal,
  q:BQ+" (단, 온도는 일정하고, 고무풍선 속 공기는 새어 나가지 않는다.)",
  learn:"풍선 <b>밖</b>의 압력이 작아지면 풍선이 커져요.<br>① 피스톤을 당김 → 주사기 속(풍선 <b>밖</b>) 공기의 부피 증가 → 풍선을 <b>밖에서 누르는 압력 감소</b><br>② 풍선 <b>속</b> 압력이 더 크니 풍선이 커져요.<br>③ 풍선이 커지면 풍선 속 압력도 작아져 안팎 압력이 같아지면 멈춰요.<br>온도가 일정하므로 풍선 속 입자의 <b>수, 크기, 운동 빠르기는 그대로</b>예요.",
  bogi:[["고무풍선 속 기체 입자의 수는 (나)가 (가)보다 많다.",0,"고무풍선의 입구를 묶었으므로 속의 입자 수는 변하지 않는다. 입자가 많아져서가 아니라, 밖에서 누르는 압력이 작아져서 커진 것이다."],
        ["고무풍선 밖에서 고무풍선을 누르는 기체의 압력은 (나)가 (가)보다 작다.",1,"피스톤을 당기면 주사기 속(고무풍선 밖) 공기의 부피가 커져 압력이 작아진다. 그래서 고무풍선을 누르는 압력도 작아진다."],
        ["고무풍선 속 기체 입자의 운동 빠르기는 (가)와 (나)가 같다.",1,"온도가 일정하므로 입자의 운동 빠르기는 변하지 않는다. 입자의 운동 빠르기는 온도가 변할 때 달라진다."]]},

 {id:"s15",unit:U2,topic:"압력과 부피 · 생활 속 현상",pts:4,kind:"bogi",set:"C",
  stem:"잠수부가 깊은 물속에서 내뿜은 공기 방울이 수면으로 올라오면서 점점 커졌다.",
  q:BQ+" (단, 물의 온도는 일정하고, 공기 방울은 서로 합쳐지지 않는다.)",
  learn:"물속에서는 <b>깊을수록</b> 물체가 받는 압력이 커요. 그래서 공기 방울이 위로 올라올수록 방울을 <b>누르는 압력이 작아져요</b>.<br>온도가 일정할 때 압력이 작아지면 기체의 부피는 <b>커져요</b>(보일 법칙).<br>온도가 같으므로 입자의 <b>운동 빠르기는 그대로</b>, 방울 속 입자의 <b>수도 그대로</b>예요. 입자 사이의 거리만 멀어져요.",
  bogi:[["공기 방울이 위로 올라올수록 공기 방울에 작용하는 압력이 작아진다.",1,"물속에서는 깊을수록 압력이 크다. 위로 올라올수록 공기 방울을 누르는 압력이 작아져 부피가 커진다."],
        ["공기 방울이 올라오는 동안 공기 방울 속 기체 입자의 운동이 활발해진다.",0,"물의 온도가 일정하므로 입자의 운동 빠르기는 변하지 않는다. 부피가 커진 까닭은 온도가 아니라 압력의 변화이다."],
        ["공기 방울이 커지는 것은 공기 방울 속 기체 입자의 수가 많아지기 때문이다.",0,"공기 방울은 서로 합쳐지지 않으므로 속의 입자 수는 그대로이다. 압력이 작아져 입자 사이의 거리가 멀어지면서 부피가 커진 것이다."]]},

 {id:"s16",unit:U2,topic:"온도와 부피 · 자료 해석",pts:5,kind:"bogi",set:"A",
  stem:"표는 압력이 일정할 때 일정량의 기체의 온도에 따른 부피를 나타낸 것이다.",fig:xtCharlesTbl,q:BQ,
  learn:"<b>압력이 일정할 때</b> 온도가 높아지면 기체의 부피는 <b>일정한 양만큼씩</b> 늘어나요(샤를 법칙).<br>표에서 온도가 <b>20 ℃</b> 높아질 때 부피가 <b>몇 mL</b>씩 늘어나는지 찾아요.<br>조심! 온도(℃)가 2배, 7배가 되어도 부피가 2배, 7배가 되지는 <b>않아요</b>.",
  bogi:[["온도가 20 ℃ 높아질 때마다 기체의 부피는 2.1 mL씩 늘어난다.",1,"30.0 → 32.1 → 34.2 → 36.3 mL로, 온도가 20 ℃ 높아질 때마다 2.1 mL씩 일정하게 늘어난다."],
        ["온도가 10 ℃에서 70 ℃로 7배가 되면 기체의 부피도 7배가 된다.",0,"10 ℃에서 30.0 mL, 70 ℃에서 36.3 mL로 6.3 mL 늘어났을 뿐 7배(210 mL)가 되지 않는다. 온도(℃)와 부피는 ‘몇 배’ 관계가 아니다."],
        ["온도가 90 ℃이면 기체의 부피는 38.4 mL가 된다.",1,"70 ℃에서 20 ℃ 더 높아지므로 36.3 mL + 2.1 mL = 38.4 mL이다."]]},

 {id:"s17",unit:U2,topic:"압력·온도와 부피 종합",pts:4,kind:"bogi",set:"D",
  stem:"다음은 일상생활에서 기체의 부피가 변하는 현상이다.",fig:xsGasLife,
  q:BQ+" (단, (가)와 (다)에서 온도 변화는 고려하지 않는다.)",
  learn:"먼저 <b>무엇이 바뀌었는지</b> 찾아요.<br>· <b>압력</b>이 바뀜 — 높은 곳(비행기, 산), 깊은 물속, 감압 용기, 피스톤을 누르거나 당김 → 보일 법칙. 입자의 <b>운동 빠르기는 그대로</b>.<br>· <b>온도</b>가 바뀜 — 뜨거운 물, 햇볕, 추운 날, 냉장고 → 샤를 법칙. 입자의 <b>운동 빠르기가 변해요</b>.<br>어느 쪽이든 부피가 작아지면 입자 사이 거리가 <b>가까워지고</b>, 커지면 <b>멀어져요</b>.",
  bogi:[["(가)와 (다)는 기체에 작용하는 압력이 변해서 부피가 변하는 현상이다.",1,"(가)는 높이 올라가 기내의 압력이 낮아져서, (다)는 피스톤을 눌러 압력이 커져서 부피가 변한다. 둘 다 온도가 아니라 압력의 변화 때문이다."],
        ["(나)에서 축구공 속 기체 입자의 운동 빠르기는 변하지 않는다.",0,"(나)는 뜨거운 물에서 온도가 높아진 경우이다. 온도가 높아지면 입자의 운동이 활발해져 안쪽 면에 더 세게, 더 자주 충돌하고 축구공이 펴진다."],
        ["(다)에서 주사기 속 기체 입자 사이의 거리는 가까워진다.",1,"부피가 줄었으므로 같은 수의 입자가 더 좁은 공간에 있게 되어 입자 사이의 거리가 가까워진다."]]},

 {id:"s18",unit:U3,topic:"자전과 일주 운동",pts:4,kind:"bogi",set:"D",
  stem:"그림 (가)~(라)는 우리나라에서 동쪽, 서쪽, 남쪽, 북쪽 하늘을 오랫동안 찍은 사진을 순서 없이 나타낸 것이고, 화살표는 별이 움직인 방향이다.",fig:M.xfTrails,q:BQ,
  learn:"별의 일주 운동은 <b>지구의 자전</b> 때문에 나타나는 <b>겉보기 운동</b>이에요. 별이 실제로 움직이는 게 아니에요.<br>지구가 서→동으로 자전 → 별은 <b>동→서</b>로, 하루에 한 바퀴(<b>1시간에 15°</b>) 도는 것처럼 보여요.<br>· 동쪽: 오른쪽 위로 떠오름 · 서쪽: 오른쪽 아래로 짐<br>· 남쪽: 왼쪽→오른쪽(동→서) · 북쪽: 북극성 중심 <b>시계 반대 방향</b>",
  bogi:[["(나)는 북쪽 하늘이며, 별은 1시간에 약 15°씩 회전한다.",1,"(나)는 별이 원을 그리는 북쪽 하늘이다. 별은 하루(24시간)에 한 바퀴(360°) 돌므로 1시간에 약 15°씩 회전한다."],
        ["별의 일주 운동은 별이 실제로 지구 주위를 돌기 때문에 나타난다.",0,"별의 일주 운동은 지구가 서쪽에서 동쪽으로 자전하기 때문에 별이 움직이는 것처럼 보이는 겉보기 운동이다."],
        ["(가)는 별이 지는 모습이다.",1,"(가)는 별이 오른쪽 아래로 비스듬히 내려가므로 서쪽 하늘에서 별이 지는 모습이다."]]},

 {id:"s19",unit:U3,topic:"공전과 연주 운동",pts:4,kind:"bogi",set:"A",
  stem:"그림은 태양 주위를 공전하는 지구의 위치 A~D와 황도 12궁을 나타낸 것이다. 그림의 ○월은 그 달에 태양이 있는 쪽의 별자리를 나타낸다.",fig:M.xfRing,q:BQ,
  learn:"그림 읽는 법을 순서대로 해 봐요.<br>① 지구에서 <b>태양 쪽</b>으로 선을 긋고 <b>태양 너머</b>의 별자리 → 그때 태양이 있는 쪽 별자리 (낮에 떠 있어 <b>볼 수 없어요</b>)<br>② 그 <b>반대쪽</b>(지구 뒤쪽) 별자리 → <b>한밤중 남쪽 하늘</b>에서 보이는 별자리<br>지구가 공전하기 때문에 태양이 별자리 사이를 <b>서→동</b>으로 움직이는 것처럼 보여요(연주 운동).",
  bogi:[["지구가 C에 있을 때 태양은 사자자리 쪽에 있는 것처럼 보인다.",1,"C에서 태양 쪽을 바라보면 태양 너머에 사자자리가 있다. 그래서 사자자리에 9월이라고 적혀 있다."],
        ["지구가 A에 있을 때 한밤중 남쪽 하늘에서 물병자리를 볼 수 있다.",0,"A에서 물병자리는 태양이 있는 쪽이라 낮에 떠 있어 볼 수 없다. 한밤중 남쪽 하늘에는 태양의 반대쪽에 있는 사자자리가 보인다."],
        ["지구가 D에 있을 때 한밤중 남쪽 하늘에서 황소자리를 볼 수 있다.",1,"D에서 태양은 전갈자리 쪽에 있고, 그 반대쪽에 황소자리가 있다. 한밤중 남쪽 하늘에는 태양의 반대쪽 별자리가 보인다."]]},

 {id:"s20",unit:U3,topic:"달의 위상",pts:4,kind:"bogi",set:"D",
  stem:"그림은 북극 위에서 내려다본 달의 공전 궤도와 달의 위치 ㉮~㉵를 나타낸 것이다. 햇빛은 오른쪽에서 비친다.",fig:M.xfPhase8,q:BQ,
  learn:"위상은 달이 <b>어디에 있는지</b>로 정해져요.<br>· 태양 쪽(㉵): <b>삭</b> — 보이지 않음<br>· 태양 반대쪽(㉱): <b>망</b> — 보름달<br>· 그 사이 위쪽(㉯): <b>상현</b> — 오른쪽이 둥근 반달 (음력 7~8일)<br>· 그 사이 아래쪽(㉳): <b>하현</b> — 왼쪽이 둥근 반달 (음력 22~23일)<br>달은 시계 반대 방향으로 돌아요. 삭 → 상현 → 망: 밝은 부분이 <b>커지고</b>, 망 → 하현 → 삭: <b>작아져요</b>.",
  bogi:[["달이 ㉳에 있을 때 지구에서는 왼쪽이 둥근 반달로 보인다.",1,"㉳는 망(㉱)에서 삭(㉵)으로 가는 중간인 하현이다. 왼쪽이 둥근 반달(하현달)로 보인다."],
        ["달이 ㉵에 있을 때 지구에서는 보름달이 보인다.",0,"㉵는 달이 태양과 지구 사이에 있는 삭이다. 햇빛을 받는 면이 지구 반대쪽을 향해 달이 보이지 않는다. 보름달은 ㉱(망)이다."],
        ["달이 ㉮에서 ㉯를 거쳐 ㉰로 이동하는 동안 지구에서 보이는 달의 밝은 부분은 점점 커진다.",1,"삭(㉵) 다음의 ㉮(초승달)에서 ㉯(상현달), ㉰로 갈수록 망에 가까워지므로 밝은 부분이 점점 커진다."]]},

 {id:"s21",unit:U3,topic:"일식",pts:3,kind:"bogi",set:"C",
  stem:"그림은 일식이 일어날 때 태양, 달, 지구의 위치 관계를 나타낸 것이다. A~C는 지구 표면의 지역이다.",fig:M.xfSolarABC,q:BQ,
  learn:"<b>일식</b> = 달이 <b>태양을 가리는</b> 현상. 배열: <b>태양 – 달 – 지구</b>, 위상: <b>삭</b>.<br><b>월식</b> = 달이 <b>지구의 그림자</b> 속에 들어가는 현상. 배열: <b>태양 – 지구 – 달</b>, 위상: <b>망</b>.<br>일식은 달의 그림자가 닿는 <b>일부 지역에서만</b> 보여요. 진한 그림자: 개기 일식, 옅은 그림자: 부분 일식.",
  bogi:[["A에서는 태양의 일부가 가려지는 부분 일식을 볼 수 있다.",1,"A는 달의 옅은 그림자 속에 있어 태양의 일부만 가려지는 부분 일식을 볼 수 있다."],
        ["일식은 달이 지구의 그림자 속에 들어가 가려지는 현상이다.",0,"달이 지구의 그림자 속에 들어가는 것은 월식이다. 일식은 달이 태양을 가리는 현상이다."],
        ["이때 달의 위상은 망이다.",0,"일식은 달이 태양과 지구 사이에 있을 때(태양 – 달 – 지구) 일어나므로 위상은 삭이다. 망일 때는 월식이 일어날 수 있다."]]},

 {id:"s22",unit:U3,topic:"월식",pts:5,kind:"bogi",set:"A",
  stem:"그림은 지구 주위를 공전하는 달의 위치 ①~⑤와 지구의 그림자를 나타낸 것이다.",fig:M.xfEclPos,q:BQ,
  learn:"<b>월식</b>은 <b>태양 – 지구 – 달</b> 순서로 일직선(<b>망</b>)일 때, 달이 <b>지구의 그림자</b> 속에 들어가 일어나요.<br>· 달 전체가 그림자 속 → <b>개기 월식</b>: 사라지지 않고 <b>붉게</b> 보여요.<br>· 달의 일부만 그림자 속 → <b>부분 월식</b><br>· 월식은 <b>밤인 지역 어디에서나</b> 볼 수 있어요.<br>· 태양과 지구 <b>사이</b>(⑤)에 있을 때는 월식이 아니라 일식이 일어날 수 있어요.",
  bogi:[["달이 ⑤에 있을 때 월식이 일어날 수 있다.",0,"⑤는 달이 태양과 지구 사이에 있는 삭의 위치이다. 이때는 월식이 아니라 일식이 일어날 수 있다. 월식은 달이 지구의 그림자 쪽(망)에 있을 때 일어난다."],
        ["달이 ①에서 ②를 거쳐 ③으로 이동하는 동안 부분 월식, 개기 월식, 부분 월식이 차례로 일어난다.",1,"①과 ③에서는 달의 일부만, ②에서는 달 전체가 지구의 그림자 속에 있다. 그래서 부분 월식 → 개기 월식 → 부분 월식이 차례로 일어난다."],
        ["개기 월식 때 달은 붉게 보이며, 지구에서 밤인 지역 어디에서나 볼 수 있다.",1,"개기 월식 때 달은 완전히 사라지지 않고 붉게 보인다. 달 자체가 어두워지는 현상이므로 달이 떠 있는 곳, 곧 밤인 지역 어디에서나 볼 수 있다."]]}
];
/* 앱에서는 교과서 순서(id 순)로 내고, 보기·선택지 순서를 조금씩 바꾼다(연습실 1과 같은 방식). */
XQ.sort(function(a,b){return a.id<b.id?-1:1;});
(function(){var B3=[[0,1],[1,2],[0,2]],O5=[[0,2],[1,3],[2,4],[0,3],[1,4]];
 XQ.forEach(function(q,k){var sw,t;
  if(q.kind==="bogi"){sw=B3[(k+1)%3];t=q.bogi[sw[0]];q.bogi[sw[0]]=q.bogi[sw[1]];q.bogi[sw[1]]=t;
   var want=XL.filter(function(l,i){return q.bogi[i][1];}).join();
   var has=function(n){return XSET[n].some(function(x){return x.join()===want;});};
   if(!has(q.set))q.set=["A","C","D"].filter(has)[0];}
  else if(q.kind==="one"){sw=O5[(k+2)%5];t=q.opts[sw[0]];q.opts[sw[0]]=q.opts[sw[1]];q.opts[sw[1]]=t;}
 });})();
/* 정답 번호가 한쪽(예: ④)으로 몰리지 않게 고르게 나눈다: 보기 문항은 정답 조합이 들어 있는 선택지 묶음 중에서,
   선택형은 정답 선택지를 옮겨서 지금까지 가장 적게 나온 번호가 정답이 되게 한다. */
(function(){var cnt=[0,0,0,0,0];
 XQ.forEach(function(q){q.keys=[];var t,best,bi;
  if(q.kind==="bogi"){t=XL.filter(function(l,i){return q.bogi[i][1];}).join();
   ["A","C","D"].forEach(function(n){var i=XSET[n].findIndex(function(s){return s.join()===t;});if(i<0)return;if(best===undefined||cnt[i]<cnt[bi]){best=n;bi=i;}});
   q.set=best;q.ans=bi;}
  else if(q.kind==="one"){var cur=q.opts.findIndex(function(o){return o[1];});bi=cnt.indexOf(Math.min.apply(null,cnt));
   var tmp=q.opts[bi];q.opts[bi]=q.opts[cur];q.opts[cur]=tmp;q.ans=bi;}
  else if(q.kind==="pair"){bi=cnt.indexOf(Math.min.apply(null,cnt));var r=q.rows[bi];q.rows[bi]=q.rows[q.ans];q.rows[q.ans]=r;q.ans=bi;}
  cnt[q.ans]++;});})();
var XTOPICS=[U1,U2,U3];
var XTOTAL=XQ.reduce(function(a,q){return a+q.pts;},0);

var XN=[
 {id:"e1",topic:"기체의 온도와 부피 · 자료 해석",pts:5,
  stem:"표는 압력이 일정할 때 일정량의 기체를 가열하면서 온도에 따른 부피를 측정한 결과를 나타낸 것이다.",
  fig:xsCharles,
  learn:"<b>(1) 관계 쓰고 계산하기</b><br>· 표에서 온도가 <b>20 ℃</b> 높아질 때 부피가 <b>몇 mL</b>씩 늘어나는지 찾아요.<br>· 답은 ‘읽은 값(근거) → 관계 → 계산 → 답(단위)’ 순서로 써요.<br><b>(2) 부피가 커지는 까닭</b><br>· 온도가 높아지면 입자의 <b>운동이 활발</b>해져요 → 안쪽 벽에 <b>더 세게, 더 자주 충돌</b>해요 → 기체가 밖으로 미는 힘이 커져 <b>부피가 커져요</b>.<br>· 입자의 <b>수와 크기는 변하지 않아요</b>.",
  subs:[{q:"표를 근거로 기체의 온도와 부피 사이의 관계를 서술하고, 온도가 80 ℃일 때 기체의 부피는 몇 mL인지 풀이 과정과 함께 구하시오.",pts:3,type:"text",ph:"표에서 온도가 20 ℃ 높아질 때마다 부피는 … mL씩 늘어나므로 … 80 ℃일 때 부피는 …",
         cond:["표에서 읽은 값을 근거로 쓸 것","답에 단위를 쓸 것"],
         spec:{min:40,groups:[{name:"온도가 높아지면 부피가 일정하게 늘어남",words:["일정","늘어","커"]},{name:"20 ℃마다 2 mL",words:["2 mL","2mL","2.0"]},{name:"답 35.3 mL",words:["35.3"]}]}},
        {q:"온도가 높아질 때 기체의 부피가 커지는 까닭을 기체 입자의 운동과 충돌을 포함하여 서술하시오.",pts:2,type:"text",ph:"온도가 높아지면 기체 입자의 운동이 … 그래서 …",
         cond:["입자의 운동 빠르기 변화를 쓸 것","입자가 안쪽 벽에 충돌하는 세기(또는 횟수)의 변화를 쓸 것"],
         spec:{min:30,groups:[{name:"입자의 운동이 활발(빨라짐)",words:["활발","빨라"]},{name:"충돌 세기(횟수)가 커짐",words:["세게","세기","충돌"]},{name:"부피가 커짐",words:["부피","밀어"]}]}}],
  keys:[],
  model:["표에서 온도가 0 ℃일 때 27.3 mL, 20 ℃일 때 29.3 mL, 40 ℃일 때 31.3 mL로, 온도가 20 ℃ 높아질 때마다 부피가 2 mL씩 일정하게 늘어난다. 따라서 압력이 일정할 때 온도가 높아지면 기체의 부피는 일정하게 커진다. 80 ℃는 60 ℃보다 20 ℃ 높으므로 부피는 33.3 mL + 2 mL = 35.3 mL이다.",
         "온도가 높아지면 기체 입자의 운동이 활발해져 입자가 용기 안쪽 벽에 더 세게, 더 자주 충돌한다. 그래서 기체가 밖으로 미는 힘이 커져 부피가 커진다. 이때 입자의 수와 크기는 변하지 않는다."],
  rubric:[["(1) 표의 값을 근거로 온도가 높아지면 부피가 커짐을 씀",1],["(1) 20 ℃마다 2 mL씩 일정하게 늘어남을 씀",1],["(1) 80 ℃일 때 35.3 mL를 식과 단위와 함께 구함",1],["(2) 입자의 운동이 활발해짐을 씀",1],["(2) 충돌 세기(횟수)가 커져 부피가 커짐을 씀",1]],
  ai:""},
 {id:"e2",topic:"일식과 월식",pts:5,
  stem:"그림은 지구 주위를 공전하는 달의 위치 ①~⑤와 지구의 그림자를 나타낸 것이다.",
  fig:M.xfEclPos,
  learn:"<b>월식</b>: 달이 <b>지구의 그림자</b> 속에 들어감. 배열 <b>태양 – 지구 – 달</b>, 위상 <b>망</b>.<br><b>일식</b>: 달이 <b>태양을 가림</b>. 배열 <b>태양 – 달 – 지구</b>, 위상 <b>삭</b>.<br>볼 수 있는 곳이 다른 까닭: 월식은 <b>달 자체</b>가 어두워지므로 달이 보이는 곳(<b>밤인 지역</b>) 어디서나, 일식은 <b>달의 그림자</b>가 지구의 <b>일부</b>에만 드리우므로 그 지역에서만 보여요.",
  subs:[{q:"①~⑤ 중 개기 월식이 일어나는 달의 위치를 고르시오.",pts:1,type:"pick",picks:[["개기 월식이 일어나는 위치",["①","②","③","④","⑤"],"②"]]},
        {q:"월식이 일어날 때 태양, 지구, 달의 배열 순서와 이때 달의 위상을 쓰시오.",pts:2,type:"text",ph:"월식이 일어날 때는 … 순서로 일직선에 놓이고, 달의 위상은 …",
         cond:["세 천체의 배열 순서를 쓸 것","달의 위상 이름을 쓸 것"],
         spec:{min:15,link:false,groups:[{name:"태양 – 지구 – 달",words:["태양-지구-달","태양 - 지구 - 달","태양–지구–달","태양 – 지구 – 달","태양, 지구, 달","태양 지구 달"]},{name:"위상: 망(보름달)",words:["망","보름"]}]}},
        {q:"월식은 밤인 지역 어디에서나 볼 수 있지만 일식은 지구의 일부 지역에서만 볼 수 있다. 그 까닭을 서술하시오.",pts:2,type:"text",ph:"월식은 … 이기 때문에 … 일식은 …",
         cond:["월식과 일식을 각각 쓸 것","‘그림자’라는 말을 넣어 쓸 것"],
         spec:{min:30,groups:[{name:"월식: 달이 지구의 그림자에 들어가 달 자체가 어두워짐",words:["지구의 그림자","지구 그림자"]},{name:"일식: 달의 그림자가 지구의 일부에만 생김",words:["달의 그림자","달 그림자"]},{name:"일부 지역",words:["일부"]}]}}],
  keys:[],
  model:["②","월식이 일어날 때는 태양 – 지구 – 달 순서로 일직선에 놓이고, 이때 달의 위상은 망(보름달)이다.","월식은 달이 지구의 그림자 속에 들어가 달 자체가 어두워지는 현상이므로 달이 떠 있는 밤인 지역 어디에서나 볼 수 있다. 일식은 달의 그림자가 지구 표면의 일부에만 드리우므로 그 그림자가 닿는 일부 지역에서만 볼 수 있다."],
  rubric:[["(1) 개기 월식 위치 ②",1],["(2) 태양 – 지구 – 달의 배열",1],["(2) 달의 위상 망(보름달)",1],["(3) 월식: 달이 지구의 그림자에 들어가 달 자체가 어두워지므로 밤인 곳 어디서나 보임",1],["(3) 일식: 달의 그림자가 지구의 일부에만 생겨 일부 지역에서만 보임",1]],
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
const XU={k:'final2',nm:'정기시험 연습실 2'};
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
 o.xfull=Object.assign({},big); if(fa.best!=null||fb.best!=null)o.xfull.best=Math.max(fa.best||0,fb.best||0); if(fa.first!=null||fb.first!=null)o.xfull.first=fa.first!=null?fa.first:fb.first;
 var ra=a.rd||[],rb=b.rd||[];o.rd=[];
 for(var k=0;k<Math.max(ra.length,rb.length);k++){var x=ra[k],y=rb[k];if(!x||!y){o.rd.push(x||y);continue;}
  o.rd.push({st:x.st||y.st,exam:mex(x.exam,y.exam),end:x.end||y.end});}
 o.pts=Math.max(a.pts||0,b.pts||0);
 if(Array.isArray(a.log)||Array.isArray(b.log))o.log=((a.log||[]).length>=(b.log||[]).length?a.log:b.log)||[];
 return o;}
function xDemo(){return !!(TEACHER||GUEST||!me||!me.cls);}
function xKey(){return 'test2_xprac_'+(me&&me.cls?me.cls+'-'+me.num:'guest');}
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
function xOptLabel(q,i){return q.kind==="bogi"?XSET[q.set][i].join(", "):q.kind==="one"?q.opts[i][0]:q.kind==="pos"?"그림":q.rows[i].join(" / ");}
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
 const STEP3=lockOpt?'<div class="xstage"><b>🎯 2단계 — 답 고르기</b> <span class="small">①~⑤를 모두 ○/✕로 판단하면 열려요</span></div>':(judge?'<div class="xstage"><b>🎯 2단계 — ○로 판단한 것을 답으로 고르기</b></div>':'');
 if(q.kind==="bogi"){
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
 if(rev&&pick!==q.ans)h+=`<div class="xfb no">내 답: ${pick==null?'(고르지 않음)':XNUM[pick]+' '+esc(xOptLabel(q,pick))} → 정답: ${XNUM[q.ans]} ${esc(xOptLabel(q,q.ans))}</div>`;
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
 if(!XMODE)XMODE=xAllDone()?"paper":"step";
 if(XMODE==="paper"&&!open)XMODE="step";
 const d=xDone(),fb=XS.xfull.best,nd=xnDone();
 let h=`<p class="xintro">힘의 작용 · 기체의 성질 · 지구와 달 — 선택형 ${XQ.length}문항 + 논술형 ${XN.length}문항. <b>한 문제씩</b> 풀면서 문항마다 <b>개념 도움</b>과 <b>보기별 해설</b>로 공부하고, <b>실전 모드</b>로 시험처럼 풀어 보세요. 실제 시험과 <b>형식은 같고 자료·수치는 다른</b> 연습 문항이에요. 푼 기록은 선생님께 전달돼요.</p>`;
 if(xDemo())h+=`<div class="xdemo">선생님 미리 보기 — 모든 모드가 열려 있고, 푼 기록은 저장되지 않아요.</div>`;
 h+=`<div class="xmodes"><button class="${XMODE==='step'?'on':''}" data-xm="step">① 한 문제씩 연습 <span class="pill ${d>=XQ.length?'g':d?'w':''}">${d}/${XQ.length}</span></button>
  <button class="${XMODE==='paper'?'on':''}" data-xm="paper" ${open?'':'disabled'}>② 실전 모드 ${open?(fb!=null?`<span class="pill g">최고 ${fb}/${XTOTAL}점</span>`:'<span class="pill">열림</span>'):`<span style="font-size:12px">🔒 ${XQ.length}문항을 모두 맞히면 열려요</span>`}</button>
  <button class="${XMODE==='essay'?'on':''}" data-xm="essay">③ 논술형 연습 <span class="pill ${nd>=XN.length?'g':nd?'w':''}">${nd}/${XN.length}</span></button></div>`;
 h+=XMODE==="step"?xStepHTML():XMODE==="essay"?xnHTML():xPaperHTML();
 xBody().innerHTML=h; xHead(); xBind(); if(XMODE==="essay")xnBind();
 xBody().querySelectorAll("[data-xm]").forEach(b=>b.onclick=()=>{XMODE=b.dataset.xm;renderExamPrac();xTopScroll();});}

function xStepHTML(){
 if(XCUR<0||XCUR>=XQ.length)XCUR=0;
 const q=XQ[XCUR],sv=XS.exam[q.id]||{};
 let h=xDoneBar()+xReBar()+`<div class="xdots">${XQ.map((z,i)=>{const v=XS.exam[z.id];return `<button class="${i===XCUR?'cur':''} ${(xRdCur()?((xRdCur().exam[z.id]||{}).ok):(v&&v.ok))?'ok':''}" data-xj="${i}" title="${z.topic}">${i+1}</button>`;}).join("")}</div>`;
 if(XCUR===0&&!sv.ok&&!sv.t&&!xKeysDone(q))h+=`<div class="xcard"><h3>✏️ 이렇게 공부해요</h3><ol class="xsteps">
  <li>문제를 읽고 &lt;보기&gt;의 ㄱ, ㄴ, ㄷ이나 선택지 ①~⑤를 <b>하나씩 ○/✕로 판단</b>해요. 모두 판단하면 답을 고를 수 있어요</li>
  <li>잘 모르겠으면 문제 아래 <b>💡 개념 도움</b>을 열어 읽고 다시 판단해요</li>
  <li>답을 맞히면 <b>보기마다 왜 맞고 틀린지</b> 해설이 나와요. 맞힌 보기도 까닭을 꼭 읽어 봐요</li></ol></div>`;
 h+=`<div class="xpaper one"><div class="xhead"><b>${XCUR+1} / ${XQ.length}</b><span>${q.topic}</span></div>${xItemHTML(q,XCUR+1,"step")}
  <div class="xnav"><button class="xbtn g" data-xj="${XCUR-1}" ${XCUR===0?'disabled':''}>← 이전 문제</button>${sv.ok&&!XRE[q.id]?`<button class="xbtn g" data-xre="${q.id}">🔁 이 문제 다시 풀기</button>`:""}${sv.ok&&!XRE[q.id]?`<button class="xbtn p" data-xj="${XCUR+1<XQ.length?XCUR+1:-1}">${XCUR+1<XQ.length?'다음 문제 →':(xAllDone()?'📝 실전 모드로 →':'안 푼 문제로 →')}</button>`:`<button class="xbtn g" data-xj="${XCUR+1}" ${XCUR+1>=XQ.length?'disabled':''}>건너뛰기 →</button>`}</div></div>`;
 return h;}

function xPaperHTML(){
 if(!XPAPER)XPAPER={a:{},t0:Date.now(),sub:false};
 const rev=XPAPER.sub,n=Object.keys(XPAPER.a).length;let h="";
 if(rev){const r=XPAPER.res;h+=`<div class="xcard"><h3>📊 채점 결과 — <b>${r.s} / ${XTOTAL}점</b> <span style="font-size:13px;color:#9fb3c8">(${r.c}/${XQ.length}문항 · ${r.min}분)</span></h3>
   <div class="xprog">${XTOPICS.map(t=>{const qs=XQ.filter(q=>q.unit===t),k=qs.filter(q=>XPAPER.a[q.id]===q.ans).length;return `<div><span>${t}</span><span class="pill ${k>=qs.length?'g':k?'w':''}">${k}/${qs.length}</span></div>`;}).join("")}</div>
   <p style="margin-top:8px">${r.pts?`첫 실전 제출 보너스 +${r.pts}점이 들어갔어요. `:''}틀린 문항은 아래에서 내 답과 정답, 보기마다의 까닭을 확인해 봐.</p>
   <button class="xbtn p" id="xAgain" style="margin-top:8px">🔁 다시 풀기</button></div>`;}
 else h+=`<div class="xcard"><h3>📝 실전 모드 — 시험 시간처럼 쭉 풀어 보기</h3><p>개념 도움·해설 없이 시험지처럼 풀어요. 선택지 옆 ✕는 시험지에 연필로 지우는 것처럼 쓸 수 있어요. 다 풀면 맨 아래 <b>제출하기</b>. 처음 제출할 때 맞힌 문항 수만큼 연습 점수를 받아요.</p>
   <div class="xbar"><span>고른 답 <b id="xCnt">${n}</b> / ${XQ.length}</span><span>⏱ <b id="xClock">0:00</b></span></div></div>`;
 h+=`<div class="xpaper"><div class="xhead"><b>2026학년도 2학기 과학 · ${rev?'실전 연습 채점':'실전 연습'}</b><span>힘의 작용 · 기체의 성질 · 지구와 달 · ${XQ.length}문항 · ${XTOTAL}점</span></div><div class="xcols">`;
 const seen=new Set();
 XQ.forEach((q,i)=>{if(q.grp&&!seen.has(q.grp)){seen.add(q.grp);h+=`<div class="xgrpbox"><p class="xgrp"><b>${xGrpRange(q)}</b> ${esc(XG[q.grp].stem)} 물음에 답하시오.</p><div class="xfig xwide">${XG[q.grp].fig()}</div></div>`;}
  h+=xItemHTML(q,i+1,rev?"review":"paper");});
 h+=`</div>${rev?"":`<button class="xbtn p" id="xSubmit" style="width:100%;margin-top:14px">제출하기</button><div id="xSubMsg"></div>`}</div>`;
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
 B.querySelectorAll(".xopt[data-i]").forEach(b=>b.onclick=()=>{if(XMODE==="paper")xPaperPick(b.dataset.q,+b.dataset.i);else xPick(b.dataset.q,+b.dataset.i);});
 const sb=document.getElementById("xSubmit");if(sb)sb.onclick=xSubmit;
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
   xLog(`연습 ${XQ.indexOf(q)+1}번 다시 풀기`,`${XNUM[i]} ${xOptLabel(q,i)}`,'다시 풀기 정답');
   renderExamPrac();document.getElementById("xf_"+id).innerHTML=`<div class="xfb ok"><b>🎯 다시 풀기 정답! ${XNUM[i]} ${esc(xOptLabel(q,i))}</b><div class="small">점수는 처음 맞혔을 때만 들어가요. 보기마다 까닭을 다시 확인해 봐.</div></div>`;return;}
  }
 if(!XRE[id])sv.t=(sv.t||0)+1;
 if(i===q.ans&&!XRE[id]){const p=sv.t===1?XPTS_FIRST:XPTS_RETRY; sv.ok=1;sv.p=p; XS.exam[id]=sv;xDoneMark();
   xLog(`연습 ${XQ.indexOf(q)+1}번 (${q.topic})`,`${XNUM[i]} ${xOptLabel(q,i)}`,sv.t===1?'첫 시도 정답':`${sv.t}번째 정답`);
   xAdd(p); XMARK[id]={};XCUT[id]={};
   renderExamPrac();
   document.getElementById("xf_"+id).innerHTML=`<div class="xfb ok"><b>🎯 정답! ${XNUM[i]} ${esc(xOptLabel(q,i))}</b><div class="small">${q.kind==="bogi"?'보기마다':'선택지마다'} ○/✕ 까닭을 확인해 봐.</div></div>`;
   if(xAllDone())setTimeout(()=>xToast(`📝 ${XQ.length}문항 완주! 실전 모드가 열렸어요`),1200);
   return;}
 XS.exam[id]=sv; xSave();
 if(!XRE[id])xLog(`연습 ${XQ.indexOf(q)+1}번 (${q.topic})`,`${XNUM[i]} ${xOptLabel(q,i)}`,`${sv.t}번째 오답`);
 let msg;
 if(q.kind==="bogi"){const m=XMARK[id]||{},s=XSET[q.set][i];
  const off=XL.some(l=>(m[l]==="x"&&s.includes(l))||(m[l]==="o"&&!s.includes(l)));
  if(off)msg="네가 표시한 ○/✕와 고른 답이 서로 달라! ○로 판단한 보기만 모은 선택지를 골라 봐.";
  else{const wrong=XL.filter((l,k)=>(m[l]==="o")!==!!q.bogi[k][1]).length;msg=`고른 답은 네 ○/✕ 판단과 맞아. 그렇다면 ㄱ, ㄴ, ㄷ 중 판단이 틀린 것이 <b>${wrong}개</b> 있어. 💡 개념 도움과 그림을 다시 확인해 봐.`;}}
 else{const m=XMARK[id]||{},tr=k=>q.kind==="one"?!!q.opts[k][1]:k===q.ans,os=[0,1,2,3,4].filter(k=>m[k]==="o");
  if(m[i]==="x")msg="네가 ✕로 판단한 선택지를 골랐어! ○로 판단한 것을 답으로 골라 봐.";
  else if(os.length>1)msg=`○로 판단한 선택지가 <b>${os.length}개</b>(${os.map(k=>XNUM[k]).join(", ")})야. 답은 하나뿐이니 ○ 표시한 것끼리 다시 비교해 봐.`;
  else{const wrong=[0,1,2,3,4].filter(k=>(m[k]==="o")!==tr(k)).length;msg=`①~⑤ 중 판단이 틀린 것이 <b>${wrong}개</b> 있어. ${q.hint||"💡 개념 도움과 그림을 다시 확인해 봐."}`;}}
 const b=xBody().querySelector(`.xopt[data-q="${id}"][data-i="${i}"]`); if(b){b.classList.add("no");setTimeout(()=>b.classList.remove("no"),900);}
 const t=xBody().querySelector(`#xq_${id} .xtop`); if(t&&!XRE[id]){if(!t.querySelector(".xtry"))t.insertAdjacentHTML("beforeend",`<span class="xtry"></span>`);t.querySelector(".xtry").textContent=sv.t+"번 시도";}
 document.getElementById("xf_"+id).innerHTML=`<div class="xfb no">🔎 ${XNUM[i]}은(는) 아니야. ${msg}${sv.t>=2&&!XRE[id]?`<div style="margin-top:8px"><button class="xbtn g" id="xGive_${id}">📖 해설 보고 배우기</button> <span class="small">두 번 넘게 틀렸다면 해설을 먼저 읽고, ‘다시 풀기’로 한 번 더 풀어 봐요</span></div>`:''}</div>`;
 const gv=document.getElementById("xGive_"+id);if(gv)gv.onclick=()=>{sv.ok=1;sv.p=0;sv.gv=1;XS.exam[id]=sv;xDoneMark();xLog(`연습 ${XQ.indexOf(q)+1}번 (${q.topic})`,'해설 보기','해설로 공부');xSave();XMARK[id]={};XCUT[id]={};renderExamPrac();
  document.getElementById("xf_"+id).innerHTML=`<div class="xfb ok"><b>정답은 ${XNUM[q.ans]} ${esc(xOptLabel(q,q.ans))}</b><div class="small">위의 핵심 개념 정리와 보기마다의 까닭을 읽은 뒤, ‘이 문제 다시 풀기’로 스스로 한 번 더 풀어 봐요.</div></div>`;};}

function xPaperPick(id,i){if(!XPAPER||XPAPER.sub)return;XPAPER.a[id]=XPAPER.a[id]===i?undefined:i;if(XPAPER.a[id]===undefined)delete XPAPER.a[id];
 xRedraw(id);const c=document.getElementById("xCnt");if(c)c.textContent=Object.keys(XPAPER.a).length;}
function xSubmit(){
 const left=XQ.filter(q=>XPAPER.a[q.id]==null).length,msg=document.getElementById("xSubMsg"),bt=document.getElementById("xSubmit");
 if(left&&!bt.dataset.ok){bt.dataset.ok=1;bt.textContent=`아직 고르지 않은 문항이 ${left}개 — 그래도 제출하기`;msg.innerHTML=`<p class="small" style="text-align:center">빈 문항: ${XQ.map((q,i)=>XPAPER.a[q.id]==null?(i+1)+"번":"").filter(Boolean).join(", ")}</p>`;return;}
 const c=XQ.filter(q=>XPAPER.a[q.id]===q.ans).length,s=XQ.reduce((a,q)=>a+(XPAPER.a[q.id]===q.ans?q.pts:0),0),min=Math.max(1,Math.round((Date.now()-XPAPER.t0)/60000));
 let pts=0; const xf=XS.xfull;
 if(!xDemo()){if(!xf.n)pts=c; xf.n=(xf.n||0)+1; if(xf.first==null)xf.first=s; xf.best=Math.max(xf.best||0,s); xf.last=s;
  xLog(`실전 모드 ${xf.n}회`,XQ.map((q,i)=>`${i+1}:${XPAPER.a[q.id]==null?'-':XNUM[XPAPER.a[q.id]]}`).join(" "),`${s}/${XTOTAL}점 (${c}/${XQ.length}) ${min}분`);
  if(pts)xAdd(pts);else xSave();}
 else{xf.best=Math.max(xf.best||0,s);}
 XPAPER.sub=true;XPAPER.res={c,s,min,pts};clearInterval(XCLK);renderExamPrac();xTopScroll();}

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
function xTeacherHTML(rows, ros) {
  rows = (rows || []).filter(function (r) { return r && r.key === 'final' && r.val; }).sort(function (a, b) { return Number(a.num) - Number(b.num); })
    .map(function (r) { var d = r.val || {}; return { x: r, ex: d.exam || {}, es: d.essay || {}, xf: d.xfull || {}, pts: d.pts || 0, log: d.log || [] }; });
  var st = function (r, q) { var v = r.ex[q.id]; if (!v || !v.t && !v.ok) return 0; if (v.gv) return 3; if (v.ok) return v.t === 1 ? 1 : 2; return 4; };
  var h = '<div class="tcard"><h3>📊 문항별 현황 <small>참여 ' + rows.length + '명' + (ros && ros.length ? ' / 명단 ' + ros.length + '명' : '') + '</small></h3>';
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
  h += '</tr></tbody></table></div><p class="tiny">빨간 칸은 처음에 맞힌 학생이 절반이 안 되는 문항 — 수업에서 다시 짚을 문항이에요. 1~9 힘의 작용 · 10~17 기체의 성질 · 18~22 지구와 달</p></div>';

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

window.XPRAC = {
  open: exmOpen, close: exmClose, teacherHTML: xTeacherHTML,
  tog: function (i) { var t = $('xtd_' + i); if (t) t.hidden = !t.hidden; },
  count: function () { return { q: XQ.length, n: XN.length }; },
  _data: { XQ: XQ, XN: XN, XSET: XSET }
};
})();
