{
const $=i=>document.getElementById(i),R=String.raw,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const f=(x,d=2)=>(+(+x).toFixed(d)).toLocaleString('ru-RU',{maximumFractionDigits:d}),T=(x,d=2)=>f(x,d).replace(',','{,}').replace(/\s/g,'\\,').replace('−','-');
const V3=window.V3={f,T}; // связь с 3D-сценами из scenes.js
// ---- обозначения: буква → [название, что это простыми словами, единицы]
const SY={scale:{
 'l':['Расстояние на карте','Длина отрезка на карте или плане. Её измеряют линейкой.','см, мм'],
 'L':['Реальное расстояние','Длина того же отрезка на местности.','м, км (для расчёта переводим в см)'],
 'M':['Во сколько раз уменьшили','Число после двоеточия в масштабе. Для 1 : 50 000 это 50 000.','без единиц'],
 'S_реал':['Реальная площадь','Площадь комнаты или участка на самом деле.','м²'],
 'S_план':['Площадь на плане','Площадь той же фигуры на чертеже.','см²']},
move:{
 'S':['Расстояние','Пройденный путь или промежуток между двумя объектами.','км, м'],
 'S_0':['Начальное расстояние','Промежуток между объектами в момент, когда начали считать время.','км, м'],
 'v':['Скорость','Какой путь проходят за единицу времени.','км/ч, м/с'],
 't':['Время движения','Сколько времени объекты едут или идут.','ч, мин'],
 'v_1':['Скорость первого','Сколько первый проезжает за час. Если это погоня, первый догоняет.','км/ч'],
 'v_2':['Скорость второго','Сколько второй проезжает за час.','км/ч'],
 'v_сбл':['Скорость сближения','На сколько сокращается расстояние между объектами за час.','км/ч'],
 'v_уд':['Скорость удаления','На сколько растёт расстояние между объектами за час.','км/ч'],
 'v_отн':['Относительная скорость','На сколько меняется расстояние между объектами за час. Это скорость сближения или удаления.','км/ч']},
mix:{
 'm':['Масса раствора','Всё вместе: вода и растворённое вещество.','г, кг'],
 'm_воды':['Масса воды','Только вода, без растворённого вещества.','г, кг'],
 'm_в':['Масса вещества','Сколько в растворе соли, сахара или другого вещества.','г, кг'],
 'p':['Концентрация','Какую часть массы раствора составляет вещество.','%'],
 'p_нов':['Новая концентрация','Концентрация после того, как раствор изменили.','%'],
 'x':['Неизвестная масса','Сколько граммов добавили или выпарили.','г'],
 'p_1':['Концентрация первого раствора','До смешивания.','%'],'m_1':['Масса первого раствора','До смешивания.','г'],
 'p_2':['Концентрация второго раствора','До смешивания.','%'],'m_2':['Масса второго раствора','До смешивания.','г']},
work:{
 'A':['Вся работа','Объём работы. Если он неизвестен, его принимают за 1.','детали, м², часть работы'],
 'p':['Производительность','Сколько работы делают за единицу времени. Это «скорость» работы.','деталей в час, часть работы в час'],
 't':['Время работы','Сколько времени работают. В формулах совместной работы: время вместе.','ч'],
 'p_1':['Производительность первого','Сколько работы первый делает за час.','деталей в час, часть работы в час'],
 'p_2':['Производительность второго','Сколько работы второй делает за час.','деталей в час, часть работы в час'],
 'p_3':['Производительность третьего','Сколько работы третий делает за час.','деталей в час, часть работы в час'],
 't_1':['Время первого в одиночку','За сколько часов первый сделал бы всю работу сам.','ч'],
 't_2':['Время второго в одиночку','За сколько часов второй сделал бы всю работу сам.','ч']}};
const SN=[...new Set(Object.values(SY).flatMap(Object.keys))];
// \text{…} и команды пропускаем, буквы вместе с индексом помечаем номером из SN
const mark=s=>s.replace(/\\text\{[^}]*\}|\\(?:[a-zA-Z]+|.)|[A-Za-z](?:_(?:\{(?:[^{}]|\{[^{}]*\})*\}|[A-Za-z0-9]))?/g,m=>{if(m[0]=='\\')return m;const n=SN.indexOf(m.replace(/\\text|[{}\s]/g,''));return n<0?m:`{\\htmlData{v=${n}}{${m}}}`});
// ---- формулы
const dec=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const tex=(s,b)=>{s=dec(s);if(!window.katex)return`<i>${s.replace(/\\[dt]?frac(\d|\{[^{}]*\})(\d|\{[^{}]*\})/g,'($1)/($2)').replace(/\\cdot/g,'·').replace(/\\Rightarrow/g,'⇒').replace(/\\text/g,'').replace(/\\[a-z]+|\\./g,' ').replace(/[{}]/g,'').replace(/</g,'&lt;')}</i>`;return katex.renderToString(mark(s),{displayMode:!!b,throwOnError:false,strict:false,trust:c=>c.command=='\\htmlData'})};
// цепочка с ⇒ делится на шаги: на узком экране каждый шаг встаёт на свою строку; знак после короткой формулы не отрывается
const tx=s=>s.replace(/\$\$([^$]+)\$\$/g,(_,m)=>{const p=m.split(/\\;\\Rightarrow\\;/);return p.length<2?tex(m,1):`<span class="chain">${p.map((x,i)=>`<span>${tex((i?'\\Rightarrow\\;':'')+'\\displaystyle '+x)}</span>`).join('')}</span>`}).replace(/\$([^$]+)\$([,.;:!?)]*)/g,(_,m,z)=>z&&m.length<13?`<span style="white-space:nowrap">${tex(m)}${z}</span>`:tex(m)+z);
const nob=s=>s.replace(/км\/ч/g,'км/\u2060ч').replace(/(\d) (км|м|см|г|ч|мин)(?![а-яё])/g,'$1\u00a0$2');
document.querySelectorAll('main p,main li,main .f,main td,main s,main .er span').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tx(e.innerHTML)});
const eq=(x,d=2)=>Math.abs(x*10**d-Math.round(x*10**d))<1e-6?'=':'\\approx ';
const hm=t=>{let m=Math.round(t*60),h=Math.floor(m/60);m%=60;return[h||!m?h+' ч':'',m?m+' мин':''].filter(Boolean).join(' ')};
// ---- помощники
const seg=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;for(const q of $(id).children)q.setAttribute('aria-pressed',q==b);fn(b.dataset.v)});
const rng=(id,l,a,b,s,v)=>`<label for="${id}"><span>${l}<output id="${id}o"></output></span><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`;
const fit=(c,h)=>{const d=devicePixelRatio||1,w=c.clientWidth;c.style.height=h+'px';if(c.width!=Math.round(w*d)||c.height!=Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);return[g,w,h]};
const FN='"Golos Text",system-ui,sans-serif',INK='#14183a',BL='#2440d8',RD='#d93a16',TL='#08707c';
const say=(g,s,x,y,o={})=>{g.font=`${o.w||500} ${o.s||14}px ${FN}`;g.textAlign=o.a||'center';g.textBaseline='middle';if(o.h){g.lineWidth=4;g.lineJoin='round';g.strokeStyle='#fff';g.strokeText(s,x,y)}g.fillStyle=o.c||INK;g.fillText(s,x,y)};
const pos=s=>{s=String(s).trim().replace(/\s/g,'').replace(',','.');const m=s.match(/^(-?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?/);return m?m[1]/(m[2]||1):NaN};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,redraw=[];
const rnd=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
// проигрыватель: доля 0..1000 на ползунке
const player=(sl,bt,rs,names,draw,sec=7)=>{let on=false,last=0;const lab=()=>bt.textContent=on?'Пауза':+sl.value>=1000?'Ещё раз':+sl.value>0?'Продолжить':names;
 const step=t=>{if(!on)return;x=Math.min(1000,x+(last?(t-last):16)/sec);last=t;sl.value=x;if(x>=1000)on=false;lab();draw();if(on)requestAnimationFrame(step)};let x=0;
 const stop=()=>{on=false;x=0;sl.value=0;lab();draw()};
 bt.onclick=()=>{if(on){on=false;lab();return}if(+sl.value>=1000)sl.value=0;x=+sl.value;on=true;last=0;lab();requestAnimationFrame(step)};rs.onclick=stop;sl.oninput=()=>{on=false;x=+sl.value;lab();draw()};lab();return stop};

// ================= 1. МАСШТАБ
const MS=[10000,20000,25000,50000,100000,200000];$('mapc').innerHTML=rng('mz','Масштаб',0,5,1,3);
let mode='sheet',Mv=50000,cm=40,A=[-1500,350],B=[1500,-350],C=[0,0],drag=null; // метры, y вверх; C — центр листа
// ---- настоящая карта Актобе: плитки OpenStreetMap, растянутые точно под выбранный масштаб
let world='aktobe',names=null,seen=false,failed=0,loaded=0,again=0;
const O={lat:50.28,lon:57.185},CO=Math.cos(O.lat*Math.PI/180),RE=6378137,my=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360)),geo=(lat,lon)=>[RE*CO*(lon-O.lon)*Math.PI/180,RE*CO*(my(lat)-my(O.lat))];
const PL={st:['ж/д вокзал',50.28083,57.21417],ae:['аэропорт',50.24583,57.20667],sd:['стадион Кобланды батыра',50.29231,57.15968],mu:['музей Алии Молдагуловой',50.28842,57.15757],pk:['парк Первого Президента',50.28625,57.18619]};
const RT=[['sd','st','Стадион → вокзал'],['st','ae','Вокзал → аэропорт'],['pk','st','Парк → вокзал'],['mu','ae','Музей → аэропорт']];
const tiles=new Map(),tile=(z,x,y)=>{const u=z+'/'+x+'/'+y;let t=tiles.get(u);if(!t&&seen){t=new Image();t.referrerPolicy='strict-origin-when-cross-origin';t.onload=()=>{loaded++;if(!again)again=requestAnimationFrame(()=>{again=0;drawMap()})};t.onerror=()=>{if(++failed>3&&!loaded)$('mapnote').textContent='Карта Актобе не загрузилась. Проверьте интернет или переключитесь на учебный город.'};t.src='https://tile.openstreetmap.org/'+u+'.png';tiles.set(u,t)}return t};
const drawTiles=(g,W,H,k,X0,Y0)=>{g.fillStyle='#f2efe9';g.fillRect(0,0,W,H);const z0=Math.log2(k*2*Math.PI*RE*CO/256),z=clamp(Math.ceil(z0-.3),3,18),n=2**z,s=256*2**(z0-z),tx0=(O.lon+180)/360*n,ty0=(1-my(O.lat)/Math.PI)/2*n;
 for(let i=Math.floor(tx0-X0/s);X0+(i-tx0)*s<W;i++)for(let j=Math.floor(ty0-Y0/s);Y0+(j-ty0)*s<H;j++){const t=tile(z,i,j);if(t?.complete&&t.naturalWidth)g.drawImage(t,X0+(i-tx0)*s,Y0+(j-ty0)*s,s+.6,s+.6)}};
const towns=[[0,0,1200,'Берёзовск'],[-6400,3300,520,'Ключи'],[5900,3600,600,'Лесное'],[7600,-3000,480,'Заречье'],[-7300,-3900,560,'Полянка'],[2900,-5200,380,'Мостки']];
const drawMap=()=>{const c=$('map'),W=c.clientWidth,H=W<560?300:430,[g]=fit(c,H);cm=W<560?W/8:W/14;const k=cm*100/Mv,X=x=>W/2+(x-C[0])*k,Y=y=>H/2-(y-C[1])*k;
 if(world=='aktobe')drawTiles(g,W,H,k,X(0),Y(0));else{
 g.fillStyle='#eaf0db';g.fillRect(0,0,W,H);
 g.fillStyle='#bfd9a4';for(const[x,y,a,b]of[[-3600,1900,1700,1100],[4300,1300,1500,900],[-3900,-2300,1900,1000],[9300,1200,1700,1500],[-10200,300,1700,2100],[700,4200,2100,900],[6200,-5200,1600,900],[1700,-1750,520,330],[-1750,1150,430,300]]){g.beginPath();for(let i=0;i<=26;i++){const t=i/26*Math.PI*2,q=1+.16*Math.sin(t*3+x)+.09*Math.sin(t*5+y);g.lineTo(X(x+Math.cos(t)*a*q),Y(y+Math.sin(t)*b*q))}g.fill()}
 const riv=x=>-900+650*Math.sin(x/1900)+260*Math.sin(x/760);g.lineCap=g.lineJoin='round';
 const poly=(p,w,col,d)=>{g.beginPath();p.forEach(([x,y])=>g.lineTo(X(x),Y(y)));g.strokeStyle=col;g.lineWidth=w;g.setLineDash(d||[]);g.stroke();g.setLineDash([])};
 for(const[x,y,q]of towns){g.fillStyle='#f3dfc8';g.beginPath();for(let i=0;i<=24;i++){const t=i/24*Math.PI*2,z=q*(1+.08*Math.sin(t*4+q));g.lineTo(X(x+Math.cos(t)*z),Y(y+Math.sin(t)*z))}g.fill()}
 const rp=[];for(let x=-15000;x<=15000;x+=150)rp.push([x,riv(x)]);poly(rp,Math.max(3,110*k),'#86bdf0');
 g.fillStyle='#86bdf0';g.beginPath();g.ellipse(X(-4700),Y(riv(-4700)),900*k,420*k,.2,0,7);g.fill();
 const road=(p,w)=>{poly(p,Math.max(4,w*k)+2,'#b9ab97');poly(p,Math.max(4,w*k),'#fff')};
 for(const[x,y,q]of towns){if(200*k<7)continue;for(let i=-6;i<=6;i++){const o=i*200,h=Math.sqrt(Math.max(0,q*q*.92-o*o));if(!h)continue;poly([[x+o,y-h],[x+o,y+h]],Math.max(1,14*k),'#fff');poly([[x-h,y+o],[x+h,y+o]],Math.max(1,14*k),'#fff')}
  if(200*k>22){for(let i=-6;i<6;i++)for(let j=-6;j<6;j++){const bx=x+i*200+100,by=y+j*200+100;if(Math.hypot(bx-x,by-y)>q*.86||Math.abs(by-riv(bx))<150)continue;for(let n=0;n<4;n++){const s=rnd(i*9+n,j*7+q);if(s<.16)continue;const a=34+s*34,b=30+rnd(j+n,i)*36,px=bx+(n%2?44:-44),py=by+(n>1?44:-44);g.fillStyle=s>.86?'#d98f6b':'#cfae8f';g.fillRect(X(px)-a*k/2,Y(py)-b*k/2,a*k,b*k)}}}}
 road([[-15000,-300],[-7000,-2900],[-1200,-200],[0,0],[1200,200],[5900,3500],[9000,4100],[15000,6500]],26);road([[-9500,7000],[-6400,3300],[-1100,300],[0,0],[1000,-600],[2900,-5200],[3300,-9000]],22);road([[2900,-5200],[7600,-3000],[13000,-2600]],18);
 poly([[-15000,2200],[-3000,900],[0,820],[3000,600],[15000,-900]],3,'#5d5668');poly([[-15000,2200],[-3000,900],[0,820],[3000,600],[15000,-900]],1.4,'#fff',[7,7]);
 for(const[x,y,q,n]of towns)say(g,n,X(x),Y(y)-Math.min(q*k*.5,60)-12,{h:1,s:q>900?17:14,w:600})}
 // линейка
 const n=W<560?5:8;g.fillStyle='#fff';g.fillRect(8,H-38,n*cm+34,32);for(let i=0;i<=n*10;i++){const x=18+i*cm/10;g.fillStyle=INK;g.fillRect(x,H-38,1,i%10?i%5?5:8:12)}for(let i=0;i<=n;i++)say(g,i==n?i+' см':i,18+i*cm+(i==n?8:0),H-17,{s:13});
 const a=[X(A[0]),Y(A[1])],b=[X(B[0]),Y(B[1])];g.setLineDash([9,6]);g.strokeStyle=RD;g.lineWidth=3;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.setLineDash([]);
 for(const[p,l]of[[a,'А'],[b,'Б']]){g.fillStyle=RD;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(p[0],p[1],15,0,7);g.fill();g.stroke();say(g,l,p[0],p[1]+1,{c:'#fff',w:600,s:16})}
 const l=Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/cm*10)/10,L=l*Mv,out=[a,b].some(p=>p[0]<0||p[0]>W||p[1]<0||p[1]>H);
 $('mzo').textContent='1 : '+f(Mv);$('mapl').textContent=f(l,1)+' см';$('mapL').textContent=L>=1e5?f(L/1e5)+' км':f(L/100)+' м';
 $('mapf').innerHTML=tx(`<p>$${T(l,1)}\\cdot ${T(Mv)}=${T(L)}$ см</p><p>1 см карты — это ${Mv>=1e5?f(Mv/1e5)+' км':f(Mv/100)+' м'} местности.</p>`)+(world=='aktobe'?`<p>${names?`А — ${names[0]}, Б — ${names[1]}. `:''}По прямой пешком примерно ${hm(L/1e5/5)}.</p>`:'')+(out?'<p>Точка вышла за край листа: при таком масштабе она не помещается.</p>':'')};
const zoom=(P,q)=>P.map((v,i)=>C[i]+(v-C[i])*q),setM=()=>{const m=MS[$('mz').value];if(mode=='sheet'){const q=m/Mv;A=zoom(A,q);B=zoom(B,q);names=null}Mv=m;drawMap()};$('mz').oninput=setM;
const setMode=v=>{mode=v;for(const b of $('mapmode').children)b.setAttribute('aria-pressed',b.dataset.v==v)};
seg('mapmode',v=>{mode=v;drawMap()});
// маршрут: точки встают на места, лист центрируется, масштаб — самый крупный, при котором всё помещается
const route=i=>{const[a,b]=RT[i].slice(0,2).map(k=>PL[k]);A=geo(a[1],a[2]);B=geo(b[1],b[2]);names=[a[0],b[0]];C=[(A[0]+B[0])/2,(A[1]+B[1])/2];setMode('ground');const W=$('map').clientWidth||350,H=W<560?300:430,q=W<560?W/8:W/14,dx=Math.abs(A[0]-B[0])*100*q,dy=Math.abs(A[1]-B[1])*100*q;let n=MS.findIndex(m=>dx/m<W-60&&dy/m<H-110);if(n<0)n=5;$('mz').value=n;Mv=MS[n];drawMap()};
$('maproute').innerHTML=RT.map((r,i)=>`<button type="button" data-i="${i}">${r[2]}</button>`).join('');$('maproute').onclick=e=>{const b=e.target.closest('button');if(b)route(+b.dataset.i)};
const setWorld=v=>{world=v;names=null;C=[0,0];const ak=v=='aktobe';$('maproute').hidden=$('mapatt').hidden=!ak;$('mapnote').textContent=ak?'Настоящая карта Актобе. Сантиметр на экране условный, он показан линейкой. Расстояние считается по прямой: по дорогам выйдет больше.':'Местность вымышленная. Сантиметр на экране условный, он показан линейкой внизу карты.';setMode('sheet');const q=Mv/50000;A=[-1500*q,350*q];B=[1500*q,-350*q];if(ak)route(0);else drawMap()};
seg('mapworld',setWorld);
{const c=$('map'),at=e=>{const r=c.getBoundingClientRect(),k=cm*100/Mv;return[C[0]+(e.clientX-r.left-r.width/2)/k,C[1]-(e.clientY-r.top-r.height/2)/k]},hit=e=>{const p=at(e),k=cm*100/Mv,d=q=>Math.hypot(p[0]-q[0],p[1]-q[1])*k,a=d(A),b=d(B);return Math.min(a,b)<34?(a<b?'a':'b'):null};
 c.addEventListener('touchstart',e=>{if(hit(e.touches[0]))e.preventDefault()},{passive:false});c.onpointerdown=e=>{drag=hit(e)||(e.pointerType=='mouse'?[e.clientX,e.clientY]:null);if(drag)c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(!drag){c.style.cursor=hit(e)?'grab':'default';return}const k=cm*100/Mv;if(Array.isArray(drag)){const d=[(drag[0]-e.clientX)/k,(e.clientY-drag[1])/k];drag=[e.clientX,e.clientY];C=[C[0]+d[0],C[1]+d[1]];if(mode=='sheet'){A=[A[0]+d[0],A[1]+d[1]];B=[B[0]+d[0],B[1]+d[1]]}drawMap();return}const p=at(e).map((v,i)=>{const h=((i?c.clientHeight:c.clientWidth)/2-16)/k;return clamp(v,C[i]-h,C[i]+h)});names=null;if(drag=='a')A=p;else B=p;drawMap()};c.onpointerup=c.onpointercancel=()=>drag=null;
 c.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(d){e.preventDefault();names=null;B=[B[0]+d[0]*Mv/1000,B[1]+d[1]*Mv/1000];drawMap()}}}
redraw.push(drawMap);setWorld('aktobe');
// плитки запрашиваем, только когда карта рядом с экраном: сервер OpenStreetMap общий
const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){seen=true;io.disconnect();drawMap()}},{rootMargin:'500px'});io.observe($('map'));
// калькулятор масштаба
let sm='L';const sv={l:'6',lu:'1',L:'3',Lu:'100000',M:'50000'};
const calcS=()=>{for(const k in sv)if($('s_'+k))sv[k]=$('s_'+k).value;const l=pos(sv.l)*sv.lu,L=pos(sv.L)*sv.Lu,M=pos(sv.M),un={1:'см',.1:'мм',100:'м',100000:'км'};let h;const bad='<p>Введите положительные числа.</p>';
 if(sm=='L')h=l>0&&M>0?`${sv.lu!=1?`<p>$${T(pos(sv.l),4)}\\text{ мм}=${T(l,4)}\\text{ см}$</p>`:''}<p>$L=l\\cdot M=${T(l,4)}\\cdot${T(M)}=${T(l*M)}$ см</p><p><b>${f(l*M/100,4)} м${l*M>=1e4?' = '+f(l*M/1e5,5)+' км':''}</b></p>`:bad;
 if(sm=='l')h=L>0&&M>0?`<p>$${T(pos(sv.L),4)}\\text{ ${un[sv.Lu]}}=${T(L,4)}\\text{ см}$</p><p>$l=\\dfrac{L}{M}=\\dfrac{${T(L,4)}}{${T(M)}}=${T(L/M,4)}$ см</p><p><b>${f(L/M,4)} см = ${f(L/M*10,3)} мм</b></p>`:bad;
 if(sm=='M')h=l>0&&L>0?`<p>$L=${T(L,4)}$ см, $l=${T(l,4)}$ см</p><p>$M=\\dfrac{L}{l}=\\dfrac{${T(L,4)}}{${T(l,4)}}=${T(L/l,3)}$</p><p><b>${L>=l?'Масштаб 1 : '+f(L/l,3):'Масштаб '+f(l/L,3)+' : 1, это увеличение'}</b></p>`:bad;$('scout').innerHTML=tx(h)};
const formS=()=>{const S=(id,o)=>`<select id="s_${id}" aria-label="Единицы">${o.map(([v,t])=>`<option value="${v}"${v==sv[id]?' selected':''}>${t}</option>`).join('')}</select>`,I=(id,t,u='')=>`<label>${t}<i><input id="s_${id}" inputmode="decimal" value="${sv[id]}">${u}</i></label>`;
 $('scin').innerHTML=[sm!='l'&&I('l','На карте',S('lu',[['1','см'],['.1','мм']])),sm!='L'&&I('L','В реальности',S('Lu',[['1','см'],['100','м'],['100000','км']])),sm!='M'&&I('M','Масштаб 1 :')].filter(Boolean).join('');calcS()};
$('scin').addEventListener('input',calcS);seg('scmode',v=>{sm=v;formS()});formS();
// план квартиры: сантиметры плана, 1 см = 40 единиц
const rooms=[['Гостиная',0,0,4.5,3.2],['Спальня',4.5,0,2.5,3.2],['Кухня',0,3.2,3,2],['Коридор',3,3.2,2,2],['Ванная',5,3.2,2,2]];let rm=0;
const drawPlan=()=>{$('plan').innerHTML=rooms.map(([n,x,y,w,h],i)=>`<g data-i="${i}" tabindex="0" role="button" aria-label="${n}" style="cursor:pointer"><rect x="${10+x*40}" y="${10+y*40}" width="${w*40}" height="${h*40}" fill="${i==rm?'#c9d2ff':'#fff'}" stroke="#14183a" stroke-width="5"/><text x="${10+(x+w/2)*40}" y="${14+(y+h/2)*40}" text-anchor="middle" font-size="14" font-weight="600" fill="#14183a">${n}</text></g>`).join('');const[n,,,w,h]=rooms[rm];
 $('planout').innerHTML=tx(`<p><b>${n}.</b> На плане $${T(w,1)}\\times${T(h,1)}$ см</p><p>В реальности $${T(w*100)}\\times${T(h*100)}$ см, то есть $${T(w,1)}\\times${T(h,1)}$ м</p><p>Площадь: $${T(w,1)}\\cdot${T(h,1)}=${T(w*h)}\\text{ м}^2$</p>`);for(const b of $('rooms3').children)b.setAttribute('aria-pressed',b.dataset.i==rm);V3.room?.(rm)};
V3.rooms=rooms;V3.roomNow=()=>rm;V3.pickRoom=(i,info)=>{rm=i;drawPlan();if(info){$('planout').innerHTML=tx(info);V3.room?.(i,true)}};$('rooms3').innerHTML=rooms.map((r,i)=>`<button type="button" data-i="${i}">${r[0]}</button>`).join('');$('rooms3').onclick=e=>{const b=e.target.closest('button');if(b)V3.pickRoom(+b.dataset.i)};
const pick=e=>{const g=e.target.closest('[data-i]');if(g){rm=+g.dataset.i;drawPlan();$('plan').children[rm].focus({preventScroll:true})}};$('plan').onclick=pick;$('plan').onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();pick(e)}};drawPlan();

// ================= 2. ДВИЖЕНИЕ
let mm='toward';$('mvc').innerHTML=rng('v1','Скорость первого',10,130,5,70)+rng('v2','Скорость второго',10,130,5,80)+rng('S0','Начальное расстояние',0,400,10,300);
const MV=()=>{const a=+$('v1').value,b=+$('v2').value,S=mm=='same'?0:+$('S0').value,plus=mm=='toward'||mm=='apart';let r=plus?a+b:mm=='chase'?a-b:Math.abs(a-b),meet=null,tm=4;
 if(mm=='toward'||mm=='chase'&&r>0){meet=S/r;tm=clamp(meet,.01,12)}
 const d=t=>mm=='toward'?Math.max(0,S-r*t):mm=='chase'?Math.max(0,S-r*t):S+r*t,x1=t=>mm=='apart'?-a*t:a*t,x2=t=>mm=='toward'?S-b*t:mm=='same'?b*t:S+b*t;
 const lo=mm=='apart'?-a*tm:0,hi=mm=='toward'?S:Math.max(x1(tm),x2(tm));return{a,b,S,plus,r,meet,tm,d,x1,x2,lo,hi:Math.max(hi,lo+1)}};
const CI={};for(const n of['1-r','1-l','2-r','2-l']){const i=CI[n]=new Image;i.onload=()=>drawMove();i.src='img/car'+n+'.webp'}
const car=(g,x,y,n,dir)=>{const i=CI[n+(dir>0?'-r':'-l')];if(!i.naturalWidth)return;const w=76,h=w*i.naturalHeight/i.naturalWidth;g.drawImage(i,x-w/2,y-h*.93,w,h)};
const arrow=(g,x,y,l,col)=>{const s=Math.sign(l)||1;g.strokeStyle=g.fillStyle=col;g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x+l-s*6,y);g.stroke();g.beginPath();g.moveTo(x+l+s*3,y);g.lineTo(x+l-s*8,y-7);g.lineTo(x+l-s*8,y+7);g.fill()};
const bars=(rows)=>rows.map(([l,ps])=>`<div>${l}</div><div class="why">${ps.map(([w,c,t])=>`<i style="width:${w}%;background:${c}">${t}</i>`).join('')}</div>`).join('');
const drawMove=()=>{const s=MV(),t=s.tm*$('mvt').value/1000;V3.road?.({...s,t,mm});const [g,W,H]=fit($('road'),230),X=x=>44+(x-s.lo)/(s.hi-s.lo)*(W-88);
 g.fillStyle='#ffe9df';g.fillRect(0,0,W,120);g.fillStyle='#f6c4ad';g.beginPath();g.moveTo(0,120);for(let i=0;i<=40;i++)g.lineTo(i/40*W,92+14*Math.sin(i*.55)+8*Math.sin(i*1.3));g.lineTo(W,120);g.fill();g.fillStyle='#3b2f40';g.fillRect(0,112,W,72);g.strokeStyle='#fff';g.lineWidth=2;g.setLineDash([16,14]);g.beginPath();g.moveTo(0,148);g.lineTo(W,148);g.stroke();g.setLineDash([]);
 const span=s.hi-s.lo,raw=span/(W<560?4:8),p=10**Math.floor(Math.log10(raw)),st=[1,2,5,10].map(q=>q*p).find(q=>q>=raw);for(let v=Math.ceil(s.lo/st)*st;v<=s.hi+1e-6;v+=st){g.fillStyle=INK;g.fillRect(X(v)-1,184,2,8);say(g,f(v),X(v),204,{s:13})}say(g,'км',W-14,221,{s:13});
 const a=X(s.x1(t)),b=X(s.x2(t)),d1=mm=='apart'?-1:1,d2=mm=='toward'?-1:1;
 g.strokeStyle=INK;g.lineWidth=2;const l=Math.min(a,b),q=Math.max(a,b);g.beginPath();g.moveTo(l,34);g.lineTo(l,48);g.moveTo(l,41);g.lineTo(q,41);g.moveTo(q,34);g.lineTo(q,48);g.stroke();say(g,f(s.d(t),1)+' км',clamp((l+q)/2,50,W-50),20,{w:600,s:17});
 car(g,a,141,'1',d1);car(g,b,179,'2',d2);const al=(x,y,v,d,c)=>arrow(g,x+d*40,y-11,d*(12+v/130*(W<560?34:70)),c);al(a,140,s.a,d1,'#9fb0ff');al(b,176,s.b,d2,'#ffa78d');
 $('mvto').textContent=hm(t);$('mvd').textContent=f(s.d(t),1)+' км';$('mvr').textContent=s.r==0?'0 км/ч':(mm=='chase'&&s.r<0?f(-s.r):f(s.r))+' км/ч';$('mvrl').textContent=mm=='toward'||mm=='chase'&&s.r>0?'скорость сближения':s.r==0?'расстояние не меняется':'скорость удаления';
 $('mvm').textContent=s.meet!=null?hm(s.meet):mm=='chase'?'никогда':f(s.d(1),1)+' км';$('mvml').textContent=s.meet!=null?(mm=='toward'?'до встречи':'до момента, когда догонит'):mm=='chase'?'не догонит: первый не быстрее':'будет через 1 час';
 $('v1o').textContent=s.a+' км/ч';$('v2o').textContent=s.b+' км/ч';$('S0o').textContent=s.S+' км';$('S0').closest('label').hidden=mm=='same';
 // график
 const[h,w,z]=fit($('mvg'),230),mx=Math.max(s.d(0),s.d(s.tm),1),GX=q=>54+q/s.tm*(w-74),GY=v=>z-38-v/mx*(z-66);h.strokeStyle='#c9cee4';h.lineWidth=1;for(let i=0;i<=4;i++){h.beginPath();h.moveTo(54,GY(mx*i/4));h.lineTo(w-20,GY(mx*i/4));h.stroke();say(h,f(mx*i/4,mx<8?1:0),46,GY(mx*i/4),{a:'right',s:13})}
 for(let i=0;i<=4;i++)say(h,f(s.tm*i/4,s.tm<1?2:1),GX(s.tm*i/4),z-24,{s:13});say(h,'время, ч',w-20,z-8,{a:'right',s:13});say(h,'Расстояние, км',54,12,{a:'left',s:13,w:600});
 h.strokeStyle='#d9b9ae';h.lineWidth=3;h.beginPath();h.moveTo(GX(0),GY(s.d(0)));h.lineTo(GX(s.tm),GY(s.d(s.tm)));h.stroke();h.strokeStyle=RD;h.lineWidth=5;h.beginPath();h.moveTo(GX(0),GY(s.d(0)));h.lineTo(GX(t),GY(s.d(t)));h.stroke();h.fillStyle=RD;h.beginPath();h.arc(GX(t),GY(s.d(t)),8,0,7);h.fill();
 // почему + или −
 const M=260;if(s.plus)$('mvw').innerHTML=bars([[mm=='toward'?'Каждый сокращает промежуток со своей стороны, вклады складываются:':'Каждый увеличивает промежуток в свою сторону, вклады складываются:',[[s.a/M*100,BL,s.a+' км'],[s.b/M*100,RD,s.b+' км']]]]);
 else{const hi=Math.max(s.a,s.b),lo=Math.min(s.a,s.b),A1=s.a>=s.b;$('mvw').innerHTML=bars([[`${A1?'Первый':'Второй'} проехал:`,[[hi/130*100,A1?BL:RD,hi+' км']]],[`${A1?'Второй':'Первый'} за это же время уехал в ту же сторону, осталась только разница:`,[[lo/130*100,A1?RD:BL,lo+' км'],[(hi-lo)/130*100,INK,hi-lo?(hi-lo)+' км':'']]]])}
 const op=s.plus?'+':'-',vr=`v_1${op}v_2=${s.a}${op}${s.b}=${T(s.a+(s.plus?s.b:-s.b))}`;$('mvf').innerHTML=tx(mm=='same'?`<p>$v_{\\text{уд}}=|v_1-v_2|=|${s.a}-${s.b}|=${s.r}$ км/ч</p><p>$S=v_{\\text{уд}}\\cdot t=${s.r}\\cdot${T(t)}${eq(t)=='='?eq(s.d(t),1):'\\approx '}${T(s.d(t),1)}$ км</p>`:
  `<p>$v_{\\text{${mm=='apart'?'уд':'сбл'}}}=${vr}$ км/ч</p>`+(mm=='apart'?`<p>$S=${s.S}+${s.r}\\cdot${T(t)}${eq(t)=='='?eq(s.d(t),1):'\\approx '}${T(s.d(t),1)}$ км</p>`:s.meet!=null?`<p>$t=\\dfrac{S}{v_{\\text{сбл}}}=\\dfrac{${s.S}}{${s.r}}${eq(s.meet)}${T(s.meet)}$ ч${s.meet>12?'. На графике показаны первые 12 часов.':''}</p>`:'<p>Промежуток не сокращается: догнать можно, только если первый едет быстрее.</p>'))};
const stopMv=player($('mvt'),$('mvplay'),$('mvreset'),'Поехали',()=>drawMove());$('mvc').oninput=()=>stopMv();seg('mvmode',v=>{mm=v;const S=$('S0');if(v=='toward'){S.value=300;$('v1').value=70;$('v2').value=80}if(v=='apart')S.value=20;if(v=='chase'){S.value=60;$('v1').value=90;$('v2').value=60}if(v=='same'){$('v1').value=90;$('v2').value=60}stopMv()});V3.drawMove=drawMove;redraw.push(drawMove);
// калькулятор движения
let cmv='toward';const cv={S:'300',a:'70',b:'80',t:'2'},cn={S:['Расстояние, км','км'],a:['Скорость первого, км/ч','км/ч'],b:['Скорость второго, км/ч','км/ч'],t:['Время, ч','ч']};
const calcM=()=>{const u=$('mcu').value;for(const k in cv)if($('c_'+k))cv[k]=$('c_'+k).value;const S=pos(cv.S),a=pos(cv.a),b=pos(cv.b),t=pos(cv.t),plus=cmv=='toward'||cmv=='apart',o=plus?'+':'-',nm=cmv=='toward'||cmv=='chase'?'сбл':'уд',V=`v_{\\text{${nm}}}`;let h='<p>Введите положительные числа.</p>';const need={S,a,b,t};delete need[u];
 if(Object.values(need).every(v=>v>0)){const r=plus?a+b:a-b;
  if((u=='t'||u=='S')&&r<=0)h='<p>Первый должен ехать быстрее второго, иначе '+(cmv=='chase'?'он его не догонит.':'он не сможет уйти вперёд.')+'</p>';
  else if(u=='t')h=`<p>$${V}=${T(a)}${o}${T(b)}=${T(r)}$ км/ч</p><p>$t=\\dfrac{S}{${V}}=\\dfrac{${T(S)}}{${T(r)}}${eq(S/r,3)}${T(S/r,3)}$ ч</p><p><b>${hm(S/r)}</b></p>`;
  else if(u=='S')h=`<p>$${V}=${T(a)}${o}${T(b)}=${T(r)}$ км/ч</p><p>$S=${T(r)}\\cdot${T(t)}=${T(r*t)}$ км</p><p><b>${f(r*t)} км</b></p>`;
  else{const q=S/t,x=u=='a'?(plus?q-b:q+b):(plus?q-a:a-q),sg=u=='a'?(plus?`${T(q)}-${T(b)}`:`${T(b)}+${T(q)}`):(plus?`${T(q)}-${T(a)}`:`${T(a)}-${T(q)}`);h=`<p>$${V}=\\dfrac{S}{t}=\\dfrac{${T(S)}}{${T(t)}}=${T(q)}$ км/ч</p>`+(x>0?`<p>$v_${u=='a'?1:2}=${sg}=${T(x)}$ км/ч</p><p><b>${f(x)} км/ч</b></p>`:'<p>С такими данными скорость не получится положительной. Проверьте условие.</p>')}}$('mcout').innerHTML=tx(h)};
const formM=()=>{const u=$('mcu').value,ls={toward:'Расстояние между ними, км',apart:'На сколько разошлись, км',chase:'Начальное отставание, км',same:'Отрыв, км'}[cmv];$('mcin').innerHTML=['S','a','b','t'].filter(k=>k!=u).map(k=>`<label>${k=='S'?ls:cn[k][0]}<input id="c_${k}" inputmode="decimal" value="${cv[k]}"></label>`).join('');calcM()};
$('mcin').oninput=calcM;$('mcu').onchange=formM;seg('mcmode',v=>{cmv=v;if(v=='chase'||v=='same')Object.assign(cv,{S:'60',a:'90',b:'60',t:'2'});else Object.assign(cv,{S:'300',a:'70',b:'80',t:'2'});for(const k in cv)if($('c_'+k))$('c_'+k).value=cv[k];formM()});formM();

// ================= 3. РАСТВОРЫ
const liq=p=>{const q=clamp(p/65,0,1),m=(a,b)=>Math.round(a+(b-a)*q);return`rgb(${m(214,20)},${m(240,142)},${m(244,156)})`};
const beaker=(g,x,y,w,h,m,mx,s,o={})=>{const lv=clamp(m/mx,0,1)*(h-10);g.fillStyle='#f7fafc';g.fillRect(x,y,w,h);if(m>.5){g.fillStyle=liq(s/m*100);g.fillRect(x,y+h-lv,w,lv);g.fillStyle='#ffffff66';g.fillRect(x,y+h-lv,w,3)}
 const n=Math.round(s/4);g.fillStyle='#063f47';for(let i=0;i<n;i++){g.beginPath();g.arc(x+9+rnd(i,1+(o.k||0))*(w-18),y+h-8-rnd(i,5+(o.k||0))*Math.max(0,lv-16),o.r||3.6,0,7);g.fill()}
 g.strokeStyle=INK;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(x-6,y-4);g.lineTo(x,y);g.lineTo(x,y+h);g.lineTo(x+w,y+h);g.lineTo(x+w,y);g.lineTo(x+w+6,y-4);g.stroke();if(o.g)for(let v=o.g;v<mx;v+=o.g){const yy=y+h-v/mx*(h-10);g.lineWidth=2;g.beginPath();g.moveTo(x+w,yy);g.lineTo(x+w-12,yy);g.stroke();say(g,v+' г',x+w+10,yy,{a:'left',s:13})}};
$('tkc').innerHTML=rng('m0','Начальная масса раствора',100,600,10,200)+rng('p0','Начальная концентрация',0,60,1,20)+rng('xw','Долить воды',0,500,10,0)+rng('xs','Добавить сахара',0,200,5,0)+rng('xe','Выпарить воды',0,400,10,0);
const drawTank=()=>{const m=+$('m0').value,p=+$('p0').value,w=+$('xw').value,s=+$('xs').value,s0=m*p/100,wat=m-s0+w,cap=Math.max(0,Math.floor((wat-10)/10)*10);$('xe').max=Math.min(400,cap);const e=+$('xe').value,ms=s0+s,mt=m+w+s-e,pp=ms/mt*100;V3.lab?.({mt,ms,w,s,e});
 $('m0o').textContent=m+' г';$('p0o').textContent=p+'%';$('xwo').textContent='+'+w+' г';$('xso').textContent='+'+s+' г';$('xeo').textContent='−'+e+' г';
 const[g,W,H]=fit($('tank'),360),bw=Math.min(W-130,300);beaker(g,(W-bw-40)/2,26,bw,H-44,mt,1300,ms,{g:200});
 $('tkp').textContent=f(pp,1)+'%';$('tks').textContent=f(ms,1)+' г';$('tkm').textContent=f(mt)+' г';const up=[T(s0,1),s?'+'+s:''].join(''),dn=[m,w?'+'+w:'',s?'+'+s:'',e?'-'+e:''].join('');
 $('tkf').innerHTML=tx(`<p>Сахара: $m_{\\text{в}}=${T(p/100)}\\cdot${m}${s?`+${s}`:''}=${T(ms,1)}$ г</p><p>$p=\\dfrac{${up}}{${dn}}\\cdot100\\%=\\dfrac{${T(ms,1)}}{${T(mt)}}\\cdot100\\%${eq(pp,1)}${T(pp,1)}\\%$</p><p>${!s&&(w||e)?`Сахара по-прежнему ${f(s0,1)} г: изменилась только вода.`:s?'Сахар вырос и в числителе, и в знаменателе: он тоже часть раствора.':'Пока это начальный раствор.'}${pp>67?' По расчёту всё верно, но на практике при комнатной температуре столько сахара уже не растворится.':''}</p>`)};
$('tkc').oninput=drawTank;$('tkr').onclick=()=>{for(const k of['xw','xs','xe'])$(k).value=0;drawTank()};V3.drawTank=drawTank;redraw.push(drawTank);
$('mxc').innerHTML=rng('m1','Масса первого',50,500,10,300)+rng('p1','Концентрация первого',0,60,1,10)+rng('m2','Масса второго',50,500,10,200)+rng('p2','Концентрация второго',0,60,1,35)+rng('po','Перелито в общий сосуд',0,100,1,0);
const drawMix=()=>{const[a,p,b,q,o]=['m1','p1','m2','p2','po'].map(k=>+$(k).value),k=o/100,s1=a*p/100,s2=b*q/100,M=a+b,s=s1+s2,P=s/M*100;[['m1',a+' г'],['p1',p+'%'],['m2',b+' г'],['p2',q+'%'],['po',o+'%']].forEach(([i,t])=>$(i+'o').textContent=t);
 const[g,W,H]=fit($('mixc'),360),u=W/12,bw=u*2.7,bh=120,cw=u*5;beaker(g,u*1.1,30,bw,bh,a*(1-k),500,s1*(1-k),{r:3});beaker(g,W-u*1.1-bw,30,bw,bh,b*(1-k),500,s2*(1-k),{r:3,k:3});beaker(g,(W-cw)/2,206,cw,136,M*k,1000,s*k,{r:3,k:7});
 say(g,p+'%',u*1.1+bw/2,14,{w:600,s:16});say(g,q+'%',W-u*1.1-bw/2,14,{w:600,s:16});if(k>.02)say(g,f(P,1)+'%',W/2,188,{w:600,s:19,h:1});
 if(k>0&&k<1){g.lineWidth=7;g.strokeStyle=liq(p);g.beginPath();g.moveTo(u*1.1+bw,140);g.quadraticCurveTo(W/2-cw*.2,146,W/2-cw*.2,330-120*k);g.stroke();g.strokeStyle=liq(q);g.beginPath();g.moveTo(W-u*1.1-bw,140);g.quadraticCurveTo(W/2+cw*.2,146,W/2+cw*.2,330-120*k);g.stroke()}
 const[h,w]=fit($('mxl'),96),X=v=>30+v/60*(w-60);h.fillStyle='#e4e8f4';h.fillRect(30,44,w-60,8);h.fillStyle=TL;h.fillRect(X(Math.min(p,q)),44,Math.abs(X(p)-X(q)),8);for(let v=0;v<=60;v+=10)say(h,v+'%',X(v),80,{s:13});for(const[v,m,c]of[[p,a,BL],[q,b,RD]]){h.fillStyle=c;h.beginPath();h.arc(X(v),48,7+m/36,0,7);h.fill()}h.fillStyle=INK;h.beginPath();h.moveTo(X(P),40);h.lineTo(X(P)-9,24);h.lineTo(X(P)+9,24);h.fill();say(h,'смесь '+f(P,1)+'%',clamp(X(P),64,w-64),12,{w:600});
 $('mxf').innerHTML=tx(`<p>Вещества: $${T(p/100)}\\cdot${a}+${T(q/100)}\\cdot${b}=${T(s1,1)}+${T(s2,1)}=${T(s,1)}$ г</p><p>$p=\\dfrac{${T(s,1)}}{${a}+${b}}\\cdot100\\%${eq(P,1)}${T(P,1)}\\%$</p><p>${p==q?'Концентрации одинаковые, поэтому и смесь такая же.':a==b?'Массы равны, поэтому смесь ровно посередине.':`Смесь ближе к раствору, которого больше, то есть к ${a>b?p:q}%.`}</p>`)};
$('mxc').oninput=drawMix;$('mxp').onclick=()=>{const s=$('po');if(+s.value>=100||still){s.value=+s.value>=100?0:100;drawMix();return}let l=0;const go=t=>{s.value=+s.value+Math.max(1,(t-(l||t-16))/25);l=t;drawMix();if(+s.value<100)requestAnimationFrame(go)};requestAnimationFrame(go)};redraw.push(drawMix);

// ================= 4. РАБОТА
const WC=[['Первый',BL,'#fff'],['Второй',RD,'#fff'],['Третий',TL,'#fff']],END=24;let wn=2;const wd=[[10,0,END],[12,0,END],[8,0,END]];
$('wkc').innerHTML=rng('wa','Вся работа',40,240,10,120)+'<div id="wkw" style="display:grid;gap:12px 26px;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr))">'+wd.map((d,i)=>`<div id="wb${i}"><h4 style="margin:6px 0;color:${WC[i][1]}">${WC[i][0]}</h4>${rng('wr'+i,'Деталей в час',1,30,1,d[0])}${rng('ws'+i,'Начинает через',0,10,.5,0)}${rng('we'+i,'Уходит',1,END,.5,END)}</div>`).join('')+'</div>';
const plan=()=>{const A=+$('wa').value,ws=wd.slice(0,wn).map((_,i)=>{const s=+$('ws'+i).value,e=+$('we'+i).value;return{r:+$('wr'+i).value,s,e:e>=END?Infinity:Math.max(e,s)}});
 const pts=[...new Set([0,...ws.flatMap(w=>[w.s,w.e])])].filter(isFinite).sort((a,b)=>a-b);let done=0,fin=null;const segs=[];
 for(let i=0;i<pts.length&&fin==null;i++){const a=pts[i],b=pts[i+1]??Infinity,on=ws.map((w,j)=>w.s<=a&&w.e>a?j:-1).filter(j=>j>=0),r=on.reduce((q,j)=>q+ws[j].r,0);if(r&&done+r*(b-a)>=A-1e-9){fin=a+(A-done)/r;segs.push([a,fin,on,r]);done=A}else if(isFinite(b)){segs.push([a,b,on,r]);done+=r*(b-a)}}
 const end=fin??pts[pts.length-1],by=t=>ws.map(w=>w.r*Math.max(0,Math.min(t,w.e)-w.s));return{A,ws,fin,segs,done,end:Math.max(end,.01),by}};
const drawWork=()=>{const P=plan(),t=P.end*$('wkt').value/1000,by=P.by(t),sum=by.reduce((a,b)=>a+b,0);$('wao').textContent=P.A+' деталей';
 for(let i=0;i<3;i++){$('wb'+i).hidden=i>=wn;$(`wr${i}o`).textContent=$('wr'+i).value;const s=+$('ws'+i).value,e=+$('we'+i).value;$(`ws${i}o`).textContent=s?hm(s):'сразу';$(`we${i}o`).textContent=e>=END?'в конце':'через '+hm(Math.max(e,s))}
 $('wkbar').innerHTML=by.map((v,i)=>`<i style="font-style:normal;width:${v/P.A*100}%;background:${WC[i][1]};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:600;overflow:hidden;white-space:nowrap">${v/P.A>.09?f(v/P.A*100,0)+'%':''}</i>`).join('');
 $('wkto').textContent=hm(t);$('wkd').textContent=f(sum,1)+' из '+P.A;$('wkf').textContent=P.fin==null?'не будет':'через '+hm(P.fin);
 $('wkg').innerHTML=P.ws.map((w,i)=>{const e=Math.min(w.e,P.end),v=P.by(P.end)[i];return`<div style="font-size:15px">${WC[i][0]}: ${f(v,1)} дет., ${f(v/P.A*100,1)}% работы</div><div class="why" style="height:22px;position:relative"><i style="position:absolute;top:0;bottom:0;left:${w.s/P.end*100}%;width:${Math.max(0,e-w.s)/P.end*100}%;background:${WC[i][1]}"></i><b style="position:absolute;top:0;bottom:0;left:calc(${t/P.end*100}% - 1px);width:3px;background:${INK}"></b></div>`}).join('');
 const al=P.ws.map(w=>P.A/w.r),mx=Math.max(...al,P.fin||0),bar=(n,v,c)=>`<div style="font-size:15px">${n}: ${hm(v)}</div><div class="why" style="height:18px"><i style="width:${v/mx*100}%;background:${c}"></i></div>`;
 $('wkcmp').innerHTML=al.map((v,i)=>bar(WC[i][0]+' в одиночку',v,WC[i][1])).join('')+(P.fin!=null?bar('По этому плану вместе',P.fin,'#c98f00'):'');
 const simple=P.segs.length==1&&P.segs[0][2].length==wn;let h='<h4 style="margin-top:0">Расчёт</h4>';
 if(simple)h+=`<p>За час вместе: $${P.ws.map(w=>w.r).join('+')}=${P.segs[0][3]}$ деталей</p><p>$t=\\dfrac{A}{${P.ws.map((_,i)=>'p_'+(i+1)).join('+')}}=\\dfrac{${P.A}}{${P.segs[0][3]}}${eq(P.fin)}${T(P.fin)}$ ч</p><p>Через доли: $\\dfrac1t=${P.ws.map(w=>`\\dfrac{${w.r}}{${P.A}}`).join('+')}=\\dfrac{${P.segs[0][3]}}{${P.A}}$</p>`;
 else{let d=0;h+=P.segs.map(([a,b,on,r],i)=>{const last=i==P.segs.length-1&&P.fin!=null,who=on.length?on.map(j=>WC[j][0].toLowerCase()).join(' и '):'никто не работает',rs=on.map(j=>P.ws[j].r).join('+'),v=r*(b-a),left=P.A-d;d+=v;return`<p><b>${hm(a)} – ${hm(b)}:</b> ${who}.<br>`+(last?`Осталось ${f(left,1)} дет.: $${T(left,1)}:${on.length>1?`(${rs})`:rs}${eq(b-a)}${T(b-a)}$ ч`:on.length?`$${on.length>1?`(${rs})`:rs}\\cdot${T(b-a)}=${T(v,1)}$ дет.`:'Сделано 0 дет.')+'</p>'}).join('')+(P.fin==null?`<p><b>Все ушли раньше срока.</b> Сделано ${f(P.done,1)} из ${P.A}.</p>`:`<p><b>Всего ${hm(P.fin)}.</b></p>`)}
 $('wks').innerHTML=tx(h)};
const stopWk=player($('wkt'),$('wkplay'),$('wkreset'),'Начать работу',()=>drawWork());$('wkc').oninput=()=>stopWk();seg('wkn',v=>{wn=+v;stopWk()});redraw.push(drawWork);

// ================= ЗАДАНИЯ
// k: num | choice | fill | multi; ответы записаны выражениями, чтобы не ошибиться в счёте
const OP=['+','−','·',':'];
const TS={scale:[
 {k:'num',q:'Масштаб карты 1 : 10 000. Сколько метров местности в одном сантиметре карты?',a:10000/100,u:'м',s:R`$10\,000$ см $=10\,000:100=100$ м.`},
 {k:'choice',q:'На какой карте подробнее всего показаны улицы?',o:['1 : 5 000','1 : 50 000','1 : 500 000'],a:0,s:'Чем меньше число после двоеточия, тем слабее уменьшили местность и тем больше деталей. Здесь уменьшили всего в 5 000 раз.'},
 {k:'num',q:'На карте 1 : 200 000 между сёлами 7 см. Каково реальное расстояние?',a:7*200000/1e5,u:'км',s:R`$7\cdot200\,000=1\,400\,000$ см $=14$ км.`},
 {k:'fill',q:'Заполните пропуски, чтобы формулы были верными.',p:['$L=l$',[OP,2],'$M\\qquad$','$\\;l=L$',[OP,3],'$M\\qquad$','$S_{\\text{реал}}=S_{\\text{план}}\\cdot M$ в степени',[['1','2','3'],1]],s:R`Реальное расстояние больше, поэтому умножаем: $L=l\cdot M$. Обратно делим: $l=L:M$. У площади уменьшены обе стороны, поэтому $M^2$.`},
 {k:'choice',t:'Выбор модели',q:'Расстояние 3 км изображено отрезком 6 см. Каким выражением найти $M$?',o:[R`$\dfrac{3}{6}$`,R`$\dfrac{300\,000}{6}$`,R`$\dfrac{6}{300\,000}$`,R`$6\cdot3\,000$`],a:1,s:R`Переводим 3 км в сантиметры и делим реальное на изображённое: $300\,000:6=50\,000$. Масштаб 1 : 50 000.`},
 {k:'multi',q:'На плане 1 : 200 участок имеет размеры 5 см и 3,5 см.',st:[['Реальная длина',5*200/100,'м',R`$5\cdot200=1000$ см $=10$ м.`],['Реальная ширина',3.5*200/100,'м',R`$3{,}5\cdot200=700$ см $=7$ м.`],['Площадь участка',10*7,'м²',R`$10\cdot7=70\text{ м}^2$.`]]}],
move:[
 {k:'num',q:'Два велосипедиста едут навстречу друг другу со скоростями 12 и 18 км/ч. Какова скорость сближения?',a:12+18,u:'км/ч',s:R`Каждый сокращает промежуток со своей стороны: $12+18=30$ км/ч.`},
 {k:'choice',q:'Автобус (60 км/ч) едет впереди, за ним машина (90 км/ч). Что происходит с расстоянием между ними, пока машина не догнала?',o:['Сокращается на 150 км каждый час','Сокращается на 30 км каждый час','Растёт на 30 км каждый час','Не меняется'],a:1,s:R`Машина за час проезжает 90 км, но автобус уезжает на 60 км. Остаётся $90-60=30$ км.`},
 {k:'num',q:'Из городов, расстояние между которыми 210 км, навстречу выехали два автомобиля: 65 и 75 км/ч. Через сколько часов они встретятся?',a:210/140,u:'ч',s:R`$65+75=140$ км/ч, $t=210:140=1{,}5$ ч.`},
 {k:'fill',q:'Поставьте знаки. Слева время погони, справа расстояние при движении в противоположные стороны.',p:['$t=S:(v_1$',[['+','−'],1],'$v_2)\\qquad$','$\\;S=S_0$',[['+','−'],0],'$(v_1$',[['+','−'],0],'$v_2)\\cdot t$'],s:R`Вдогонку едут в одну сторону, поэтому вычитаем. В противоположные стороны промежуток растёт, и оба его увеличивают: $S=S_0+(v_1+v_2)t$.`},
 {k:'choice',t:'Выбор модели',q:'Грузовик выехал со скоростью 60 км/ч. Через час из того же места за ним выехала машина со скоростью 80 км/ч. Через $t$ часов после своего выезда она его догнала. Какое уравнение верно?',o:['$60t=80(t+1)$','$60(t+1)=80t$','$60t+80t=1$','$80t-60t=1$'],a:1,s:R`Грузовик ехал на час дольше, то есть $t+1$. Пути равны: $60(t+1)=80t$, откуда $t=3$ ч.`},
 {k:'multi',q:'Между А и Б 340 км. В 8:00 из А выехал автомобиль со скоростью 60 км/ч. В 9:00 навстречу ему из Б выехал второй со скоростью 80 км/ч.',st:[['Расстояние между ними в 9:00',340-60,'км',R`За час первый проехал 60 км: $340-60=280$ км.`],['Скорость сближения',60+80,'км/ч',R`$60+80=140$ км/ч.`],['Через сколько часов после 9:00 встретятся',280/140,'ч',R`$280:140=2$ ч, то есть в 11:00.`],['На каком расстоянии от А',60*3,'км',R`Первый ехал 3 часа: $60\cdot3=180$ км. Проверка: $180+80\cdot2=340$.`]]}],
mix:[
 {k:'num',q:'В 160 г воды растворили 40 г сахара. Какова концентрация?',a:40/200*100,u:'%',s:R`Раствор весит $160+40=200$ г. $\dfrac{40}{200}\cdot100\%=20\%$.`},
 {k:'choice',q:'В раствор долили воды. Что осталось прежним?',o:['Концентрация','Масса раствора','Масса растворённого вещества','Масса воды'],a:2,s:'Доливали только воду, вещество не добавляли и не убирали. Масса раствора выросла, поэтому концентрация упала.'},
 {k:'num',q:'Сколько граммов соли в 250 г 12-процентного раствора?',a:250*12/100,u:'г',s:R`$0{,}12\cdot250=30$ г.`},
 {k:'fill',q:'Как меняются масса вещества и масса раствора? Слева выпарили $x$ г воды, справа добавили $x$ г вещества.',p:['$p=m_{\\text{в}}:(m$',[['+','−'],1],'$x)\\qquad$','$\\;p=(m_{\\text{в}}$',[['+','−'],0],'$x):(m$',[['+','−'],0],'$x)$'],s:'При выпаривании раствор легче на x, а вещество прежнее. При добавлении вещества растут обе массы: добавка тоже часть раствора.'},
 {k:'choice',t:'Выбор модели',q:'К 300 г 15-процентного раствора добавили $x$ г 40-процентного и получили 25-процентный. Какое уравнение верно?',o:['$15+40=25x$',R`$0{,}15\cdot300+0{,}4x=0{,}25\cdot300$`,R`$0{,}15\cdot300+0{,}4x=0{,}25(300+x)$`,R`$\dfrac{0{,}15+0{,}4}{2}=0{,}25x$`],a:2,s:R`Вещество до смешивания равно веществу после. Масса смеси $300+x$. Решение: $45+0{,}4x=75+0{,}25x$, $x=200$ г.`},
 {k:'multi',q:'Из 500 г 8-процентного раствора выпарили 100 г воды, а потом добавили 50 г соли.',st:[['Соли в начале',500*.08,'г',R`$0{,}08\cdot500=40$ г.`],['Концентрация после выпаривания',40/400*100,'%',R`Раствора стало 400 г: $\dfrac{40}{400}\cdot100\%=10\%$.`],['Концентрация в конце',90/450*100,'%',R`Соли $40+50=90$ г, раствора $400+50=450$ г: $\dfrac{90}{450}\cdot100\%=20\%$.`]]}],
work:[
 {k:'num',q:'Мастер за 8 часов делает 96 деталей. Какова его производительность?',a:96/8,u:'дет./ч',s:R`$p=A:t=96:8=12$ деталей в час.`},
 {k:'choice',q:'Один справляется за 4 часа, другой за 12. Что можно сказать о времени совместной работы, ничего не считая?',o:['Ровно 8 часов','16 часов','Меньше 4 часов','Между 4 и 12 часами'],a:2,s:'Даже самый быстрый в одиночку тратит 4 часа. С помощником получится ещё быстрее.'},
 {k:'num',q:'Теперь посчитайте: 4 часа и 12 часов в одиночку. За сколько часов справятся вместе?',a:1/(1/4+1/12),u:'ч',s:R`$\dfrac14+\dfrac1{12}=\dfrac3{12}+\dfrac1{12}=\dfrac13$ работы в час, значит, 3 часа.`},
 {k:'fill',q:'Восстановите формулы совместной работы.',p:['$t=A$',[OP,3],'$(p_1$',[OP,0],'$p_2)\\qquad$','$\\;\\dfrac1t=\\dfrac1{t_1}$',[OP,0],'$\\dfrac1{t_2}$'],s:'Складываются производительности. Время получаем, разделив всю работу на общую производительность.'},
 {k:'choice',t:'Выбор модели',q:'Труба наполняет бак за 5 часов, а через слив полный бак вытекает за 20 часов. Открыли и то и другое. Какая часть бака наполняется за час?',o:[R`$\dfrac15+\dfrac1{20}$`,R`$\dfrac15-\dfrac1{20}$`,R`$\dfrac1{20-5}$`,'$20-5$'],a:1,s:R`Слив работает «в обратную сторону», как встречное течение: $\dfrac15-\dfrac1{20}=\dfrac3{20}$ бака в час. Бак наполнится за $6\dfrac23$ часа.`},
 {k:'multi',q:'Нужно сделать 200 деталей. Первый рабочий делает 15 деталей в час и начинает один. Через 4 часа к нему присоединяется второй, 20 деталей в час.',st:[['Сколько первый сделал в одиночку',15*4,'дет.',R`$15\cdot4=60$.`],['Сколько осталось',200-60,'дет.',R`$200-60=140$.`],['Сколько часов работали вместе',140/35,'ч',R`$140:(15+20)=4$ ч.`],['Сколько часов заняла вся работа',4+4,'ч',R`$4+4=8$ ч. Проверка: $15\cdot8+20\cdot4=200$.`]]}]};
const KN={num:'Числовой ответ',choice:'Выбор ответа',fill:'Пропуски в формуле',multi:'Задача в несколько шагов'},CH=[['scale','Масштаб'],['move','Движение'],['mix','Растворы'],['work','Работа']];
const solved=Store.solved();
const total=CH.reduce((s,[c])=>s+TS[c].length,0),prog=()=>{Store.saveSolved(solved);const n=c=>TS[c].filter((_,i)=>solved[c+i]).length;CH.forEach(([c])=>{const e=$('n_'+c);if(e)e.textContent=n(c)+'/'+TS[c].length});Store.progress(`Решено ${CH.reduce((s,[c])=>s+n(c),0)} из ${total}`)};
const near=(v,a)=>Math.abs(v-a)<=Math.max(1e-6,Math.abs(a)*.001);
const inner=(t,id)=>t.k=='num'?`<div class="in"><input id="${id}" inputmode="decimal" autocomplete="off" aria-label="Ответ"> ${t.u}</div>`:t.k=='choice'?`<fieldset>${t.o.map((o,j)=>`<label><input type="radio" name="${id}" id="${id}_${j}" value="${j}"><span>${tx(o)}</span></label>`).join('')}</fieldset>`:`<div class="bl">${t.p.map((p,j)=>typeof p=='string'?`<span>${tx(p.replace('\\qquad','').replace('$\\;','$'))}</span>${p.includes('qquad')?'<span style="flex-basis:100%"></span>':''}`:`<select id="${id}_${j}" aria-label="Пропуск"><option value="">?</option>${p[0].map((o,n)=>`<option value="${n}">${o}</option>`).join('')}</select>`).join('')}</div>`;
const plain=s=>s.replace(/\\dfrac(\d|\{[^{}]*\})(\d+|\{[^{}]*\})/g,'($1)/($2)').replace(/\\,/g,' ').replace(/\\cdot/g,'·').replace(/\{,\}/g,',').replace(/[${}\\]/g,'');
const nm=(c,i)=>({scale:/*ru*/'Масштаб',move:/*ru*/'Движение',mix:/*ru*/'Растворы',work:/*ru*/'Работа'})[c]+/*ru*/', задание '+(i+1);
// возвращает null, если ответа нет
const read=(t,id,el)=>{if(t.k=='num'){const v=pos($(id).value);return isNaN(v)?null:{ok:near(v,t.a),v:f(v,4)+' '+t.u}}if(t.k=='choice'){const r=el.querySelector('input:checked');return r?{ok:+r.value==t.a,v:plain(t.o[r.value])}:null}const s=[...el.querySelectorAll('.bl select')];if(s.some(x=>!x.value))return null;return{ok:t.p.filter(p=>typeof p!='string').every((p,j)=>+s[j].value==p[1]),v:s.map(x=>x.selectedOptions[0].text).join('  ')}};
const lock=(el,b)=>el.querySelectorAll('.in input,fieldset input,.bl select').forEach(x=>x.disabled=b);
for(const[c]of CH){const box=document.querySelector(`[data-tasks=${c}]`);TS[c].forEach((t,i)=>{const id='t_'+c+i,el=document.createElement('div');el.className='t';const head=`<div class="k">Задание ${i+1}. ${t.t||KN[t.k]}</div><p>${tx(nob(t.q))}</p>`;box.append(el);
 if(t.k=='multi'){let n=0,tried=0;el.innerHTML=head+'<div class="ss"></div><div class="fb" aria-live="polite"></div>';const ss=el.querySelector('.ss'),fb=el.querySelector('.fb');let clean=true;
  const next=()=>{fb.innerHTML='';if(n==t.st.length){el.className='t ok';fb.innerHTML=`<b>${clean?'Верно, задача решена полностью.':'Задача разобрана.'}</b><button class="b o">Решить ещё раз</button>`;fb.querySelector('button').onclick=()=>{n=0;clean=true;ss.innerHTML='';el.className='t';next()};if(clean){solved[c+i]=1;prog()}Store.flush();return}
   const[q,a,u,s]=t.st[n],d=document.createElement('div');d.innerHTML=`<p style="margin-bottom:6px"><b>Шаг ${n+1}.</b> ${q}</p><div class="in"><input id="${id}_${n}" inputmode="decimal" autocomplete="off" aria-label="${q}"> ${u} <button class="b">Проверить</button></div>`;ss.append(d);const inp=d.querySelector('input'),bt=d.querySelector('button');
   const done=()=>{inp.disabled=true;bt.remove();el.className='t';d.insertAdjacentHTML('beforeend',`<p>${tx(s)}</p>`);n++;next();$(id+'_'+n)?.focus({preventScroll:true})};
   bt.onclick=()=>{const v=pos(inp.value);if(isNaN(v)){fb.innerHTML='Введите число.';return}const good=near(v,a),k=n;Store.log({task:nm(c,i)+/*ru*/', шаг '+(n+1),q,answer:f(v,4)+' '+u,ok:good});if(!good){clean=false;inp.value=f(a,4)}bt.disabled=true;
    V3.explain({c,i,n:k,ok:good,mine:f(v,4)+' '+u,right:f(a,4)+' '+u,html:tx(s),pic:V3.taskPic?.(c,i),next:k<t.st.length-1?'К следующему шагу':'Понятно',done})};inp.onkeydown=e=>{if(e.key=='Enter')bt.click()}};next();return}
 el.innerHTML=head+inner(t,id)+'<button class="b ck">Проверить</button><div class="fb" aria-live="polite"></div>';const ck=el.querySelector('.ck'),fb=el.querySelector('.fb');
 const again=()=>{lock(el,false);el.className='t';fb.innerHTML='';ck.hidden=false;el.querySelectorAll('.in input,.bl select').forEach(x=>x.value='');el.querySelectorAll('fieldset input').forEach(x=>x.checked=false)};
 const right=()=>t.k=='num'?`${f(t.a,4)} ${t.u}`:t.k=='choice'?tx(t.o[t.a]):t.p.map(p=>typeof p=='string'?tx(p.replace('\\qquad','').replace('$\\;','$'))+(p.includes('qquad')?'&emsp; ':''):p[0][p[1]]).join(' ');
 ck.onclick=()=>{const r=read(t,id,el);if(!r){fb.textContent='Сначала дайте ответ.';return}Store.log({task:nm(c,i),q:plain(t.q),answer:r.v,ok:r.ok});lock(el,true);ck.hidden=true;el.className='t '+(r.ok?'ok':'no');if(r.ok){solved[c+i]=1;prog()}
  fb.innerHTML=r.ok?`<b>Верно!</b><p>${tx(t.s)}</p>`:`<b>Пока неверно.</b><p>Правильный ответ: ${right()}</p><p>${tx(t.s)}</p>`;fb.insertAdjacentHTML('beforeend',`<button class="b o ex3b">Объяснение в 3D</button><button class="b o ag">Решить ещё раз</button>`);
  const show=()=>V3.explain({c,i,ok:r.ok,mine:t.k=='choice'?tx(t.o[el.querySelector('input:checked').value]):r.v,right:right(),html:tx(t.s),pic:V3.taskPic?.(c,i)});fb.querySelector('.ex3b').onclick=show;fb.querySelector('.ag').onclick=again;show()};
 el.querySelector('.in input')?.addEventListener('keydown',e=>{if(e.key=='Enter')ck.click()})})}

// ================= ИТОГОВЫЙ ТЕСТ
// Правильных ответов здесь нет: тест проверяет скрипт в таблице учителя.
const Q=[
 {c:0,b:1,k:'choice',q:'Масштаб 1 : 40 000. Одному сантиметру карты соответствует',o:['4 км','40 м','400 м','40 км']},
 {c:0,b:1,k:'num',q:'Расстояние 8 км. Какова его длина на карте 1 : 200 000?',u:'см'},
 {c:0,b:2,k:'num',q:'На плане 1 : 50 кухня занимает 72 см². Какова её реальная площадь?',u:'м²'},
 {c:1,b:1,k:'choice',q:'Два поезда разъезжаются в противоположные стороны со скоростями 55 и 85 км/ч. Скорость удаления равна',o:['140 км/ч','30 км/ч','70 км/ч','4675 км/ч']},
 {c:1,b:1,k:'num',q:'Машина (90 км/ч) догоняет автобус (65 км/ч), который впереди на 50 км. Через сколько часов догонит?',u:'ч'},
 {c:1,b:2,k:'num',q:'Пешеход вышел со скоростью 5 км/ч. Через 2 часа за ним выехал велосипедист, 20 км/ч. Через сколько минут после своего выезда он догонит пешехода?',u:'мин'},
 {c:2,b:1,k:'num',q:'В 250 г раствора содержится 45 г соли. Какова концентрация?',u:'%'},
 {c:2,b:1,k:'choice',q:'Смешали 200 г 10-процентного и 300 г 40-процентного раствора. Концентрация смеси',o:['25%','50%','22%','28%']},
 {c:2,b:2,k:'num',q:'Сколько воды долить к 120 г 45-процентного раствора, чтобы получить 30-процентный?',u:'г'},
 {c:3,b:1,k:'num',q:'Один принтер печатает тираж за 12 часов, другой за 6. За сколько часов справятся вместе?',u:'ч'},
 {c:3,b:1,k:'choice',q:'Трое одинаковых рабочих выполняют заказ за 10 часов. За сколько его выполнят пятеро таких же?',o:['6 ч','16 ч','8 ч','5 ч']},
 {c:3,b:2,k:'num',q:'Первый делает работу за 9 часов, второй за 18. Первый работал один 3 часа, потом подключился второй. Сколько часов они работали вместе?',u:'ч'}];
const cls=['ch-scale','ch-move','ch-mix','ch-work'];
const start=()=>{$('res').innerHTML='';$('tfin').hidden=false;$('qs').innerHTML=Q.map((q,i)=>`<div class="t ${cls[q.c]}" id="q${i}"><div class="k">Вопрос ${i+1}. ${CH[q.c][1]}, ${q.b==1?'1 балл':'2 балла'}</div><p>${tx(nob(q.q))}</p>${inner(q,'qa'+i)}<div class="fb"></div></div>`).join('');V3.pics?.()};
const msg=t=>$('res').innerHTML=`<p role="status"><b>${t}</b></p>`;let sent='',tid='',ask=0;
if(!Store.online){$('tfin').disabled=true;$('tnote').textContent='Тест проверяет таблица учителя. Она ещё не подключена, поэтому завершить тест пока нельзя.'}
$('tfin').onclick=async()=>{
 const ans=Q.map((q,i)=>{if(q.k=='num'){const v=pos($('qa'+i).value);return isNaN(v)?null:v}const r=$('q'+i).querySelector('input:checked');return r?+r.value:null});
 // повтор после обрыва связи идёт с тем же номером, чтобы попытка не записалась дважды
 const key=JSON.stringify(ans);if(key!=sent){sent=key;tid=Store.uid()}
 const my=++ask,B=$('tfin');B.disabled=true;B.textContent='Проверяю…';Q.forEach((q,i)=>lock($('q'+i),true));let d,er='';
 try{d=await Store.test(tid,ans)}catch(e){er=e.message}
 if(my!=ask)return;B.disabled=false;B.textContent='Завершить тест';
 if(er){Q.forEach((q,i)=>lock($('q'+i),false));msg(er+' Ответы на месте, попробуйте ещё раз.');$('test').scrollIntoView();return}
 const bad=[];(d.rows||[]).forEach((r,i)=>{const el=$('q'+i),q=Q[i];el.classList.add(r.ok?'ok':'no');if(!r.ok)bad.push(i);el.querySelector('.fb').innerHTML=`<b>${r.ok?'Верно':ans[i]==null?'Нет ответа':'Ошибка'}</b><p>${r.ok?'':`Правильный ответ: ${q.k=='num'?f(r.right,4)+' '+q.u:tx(q.o[r.right])}. `}${tx(r.s)}</p>`});
 const p=d.score/d.max;B.hidden=true;$('res').innerHTML=`<div class="score">${d.score} из ${d.max}</div><p style="margin:10px 0 16px">${p==1?'Без единой ошибки.':p>=.8?'Отличный результат, осталось разобрать пару мест.':p>=.5?'Основа есть. Вернитесь к главам, где полоска короче.':'Пройдите главы ещё раз и поэкспериментируйте с моделями, потом повторите тест.'}</p>${CH.map(([id,n],j)=>`<div class="rb ${cls[j]}"><a href="#${id}">${n}</a><i><u style="width:${d.by[j]/4*100}%"></u></i><span>${d.by[j]} / 4</span></div>`).join('')}${bad.length?`<p style="margin-top:16px">Разобрать ошибки: ${bad.map(i=>`<a href="#q${i}" style="padding:8px 4px;display:inline-block">вопрос ${i+1}</a>`).join(' ')}</p>`:d.rows?'':'<p style="margin-top:16px">Разбор ошибок покажет учитель.</p>'}`;$('test').scrollIntoView()};
$('tre').onclick=()=>{ask++;sent='';$('tfin').textContent='Завершить тест';$('tfin').disabled=!Store.online;start();$('test').scrollIntoView()};start();

// ================= ОКОШКО С ОБОЗНАЧЕНИЕМ
{const pop=$('sym'),cap=n=>{const[b,i]=n.split('_');return`$${b}${i?`_{\\text{${i}}}`:''}$`};let from=null;
 const chap=e=>CH.map(c=>c[0]).find(c=>e.closest('.ch-'+c));
 const hide=()=>{pop.hidden=true;from?.classList.remove('cur');from=null};
 const show=(e,c,n)=>{const d=SY[c][n];hide();from=e;e.classList.add('cur');pop.className='ch-'+c;
  pop.innerHTML=`<button type="button" aria-label="Закрыть">×</button><div class="sy">${tx(cap(n))}</div><b>${d[0]}</b><p>${d[1]}</p><small>Единицы: ${d[2]}</small>`;pop.hidden=false;
  const r=e.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,W=document.documentElement.clientWidth,x=clamp(r.left+r.width/2-w/2,10,W-w-10),up=r.bottom+h+16>innerHeight&&r.top-h-12>60;
  pop.style.left=x+scrollX+'px';pop.style.top=(up?r.top-h-10:r.bottom+10)+scrollY+'px'};
 document.addEventListener('click',e=>{if(pop.contains(e.target)){if(e.target.closest('button'))hide();return}
  const s=e.target.closest('[data-v]:not(.seg *),[data-sym]');if(!s||s.closest('label')){hide();return}
  const c=chap(s),n=s.dataset.sym||SN[s.dataset.v];if(s==from||!c||!SY[c][n]){hide();return}show(s,c,n)});
 addEventListener('keydown',e=>{if(e.key=='Escape')hide()});addEventListener('resize',hide);
 for(const[c]of CH){const box=$(c).querySelectorAll('.st')[2].lastElementChild,d=document.createElement('div');d.className='leg';d.innerHTML=`<p><b>Обозначения.</b> Нажмите на любую цветную букву здесь или в формуле, и откроется подсказка.</p><div>${Object.keys(SY[c]).map(n=>`<button type="button" data-sym="${n}" aria-label="${SY[c][n][0]}">${tx(cap(n))}</button>`).join('')}</div>`;box.append(d)}}

// ================= ЖИВЫЕ ВСТАВКИ МЕЖДУ РАЗДЕЛАМИ
{const leg=(d,c)=>`<g class="th" style="animation-delay:${d}s"><path d="M38 58V74" stroke="${c}" stroke-width="8"/><g class="sn" style="animation-delay:${d}s"><path d="M38 74V91" stroke="${c}" stroke-width="7"/><path d="M37 92h9" stroke="#14183a" stroke-width="6"/></g></g>`;
 const arm=(d,c,held)=>`<g class="${held?'hold':'ua'}" style="animation-delay:${d}s"><path d="M39 35V47" stroke="${c}" stroke-width="7"/><path d="M39 47H52" stroke="#e9b48f" stroke-width="6"/>${held||''}</g>`;
 const man=(c,held='')=>`<svg class="man" viewBox="0 0 80 100" aria-hidden="true"><g class="bob" fill="none" stroke-linecap="round" stroke-linejoin="round">${arm(-.32,c)}${leg(-.32,'#3a4070')}<path d="M40 33 38 57" stroke="${c}" stroke-width="13"/>${leg(0,'#555b8d')}<circle cx="43" cy="17" r="10" fill="#f3c6a5"/><path d="M33 16q1-12 12-10 7 1 8 8-9 1-13-2-1 5-7 4z" fill="#4a2c1d"/><circle cx="48" cy="17" r="1.6" fill="#14183a"/><path d="M46 22q3 1 5-1" stroke="#14183a" stroke-width="1.6"/>${arm(0,c,held)}</g></svg>`;
 const cup=`<path d="M52 34h14l-2 16H54z" fill="#fff" stroke="#14183a" stroke-width="2"/><path d="M53.6 41h10.8l-1 8h-8.8z" fill="#2ba5b0"/>`;
 const RN={scale:()=>`<div class="run r">${man('#2440d8')}<b>1 : 1</b></div><div class="run r small">${man('#2440d8')}<b>1 : 2</b></div>`,
  move:()=>`<div class="run r">${man('#2440d8')}</div><div class="run l">${man('#d93a16')}</div>`,
  mix:()=>`<div class="run r">${man('#08707c',cup)}<i class="drop"></i><i class="drop" style="animation-delay:.5s"></i></div>`,
  work:()=>`<div class="run r duo">${man('#d93a16')}${man('#2440d8')}<i class="plank"></i></div>`};
 const TALK={scale:'Карта Актобе в масштабе 1 : 1 была бы размером с сам Актобе. Складывать её пришлось бы всем городом!',
  move:'Двое идут навстречу, каждый 5 км/ч. А сближаются они со скоростью 10 км/ч, хотя никто не бежит!',
  mix:'Пересолили суп? Воду долить можно, а соль обратно не вынуть. Вот вам и сохранение массы!',
  work:'Один выкопает яму за 2 часа. Значит, 120 человек управятся за минуту? Нет, они в яму не влезут! Формула верна, пока никто никому не мешает.'};
 const face=c=>`<svg viewBox="0 0 100 150" aria-hidden="true"><path d="M8 150q0-48 42-48t42 48z" fill="${c}"/><path d="M42 88h16v18q-8 7-16 0z" fill="#e3ab86"/><circle cx="50" cy="66" r="27" fill="#f3c6a5"/><path d="M22 66q-3-35 29-35 29 0 27 32-10-3-15-13-16 12-41 16z" fill="#4a2c1d"/><g class="eye" fill="#14183a"><circle cx="41" cy="67" r="3.4"/><circle cx="61" cy="67" r="3.4"/></g><path d="M42 79q9 8 18 0" fill="none" stroke="#14183a" stroke-width="3" stroke-linecap="round"/><g class="wave"><path d="M88 142 92 108" stroke="${c}" stroke-width="13" stroke-linecap="round"/><circle cx="92" cy="98" r="9" fill="#f3c6a5"/></g></svg>`;
 const COL={scale:'#d93a16',move:'#2440d8',mix:'#d93a16',work:'#08707c'};
 const seenRun=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('go',e.isIntersecting)),{threshold:.6});
 const seenDoor=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){seenDoor.unobserve(e.target);still?e.target.classList.add('was'):setTimeout(()=>e.target.open(),350)}}),{threshold:.85,rootMargin:'-60px 0px 0px'});
 for(const[c]of CH){const st=$(c).querySelectorAll('.st'),l=document.createElement('div');l.className='lane '+c;l.setAttribute('aria-hidden','true');l.innerHTML=RN[c]();st[4].before(l);if(!still)seenRun.observe(l);else l.remove();
  const d=document.createElement('div');d.className='door';d.innerHTML=`<button type="button" aria-label="Дверь: послушать ещё раз" aria-expanded="false"><span class="room">${face(COL[c])}</span><span class="leaf"><i></i></span></button><p role="status"></p>`;st[6].before(d);
  const b=d.firstChild,p=d.lastChild;let tm;const shut=()=>{clearTimeout(tm);d.classList.remove('open');b.setAttribute('aria-expanded','false')};
  d.open=()=>{d.classList.add('was','open');b.setAttribute('aria-expanded','true');p.textContent=TALK[c];clearTimeout(tm);tm=setTimeout(shut,3000+TALK[c].length*65)};
  b.onclick=()=>{if(!d.classList.contains('was'))return;d.classList.contains('open')?shut():d.open()};seenDoor.observe(d)}}

// ================= НАВИГАЦИЯ
$('links').innerHTML=CH.map(([c,n],i)=>`<a class="${cls[i]}" href="#${c}">${n} <small id="n_${c}"></small></a>`).join('')+'<a href="#formulas">Формулы</a><a href="#test">Тест</a>';prog();
const ids=[...CH.map(c=>c[0]),'formulas','test'];let act=-2;
const spy=()=>{const m=document.documentElement;$('bar').style.transform=`scaleX(${scrollY/Math.max(1,m.scrollHeight-innerHeight)})`;let n=-1;ids.forEach((d,i)=>{if($(d).getBoundingClientRect().top<innerHeight*.4)n=i});if(n==act)return;act=n;[...$('links').children].forEach((a,i)=>{a.classList.toggle('on',i==n);if(i==n){a.setAttribute('aria-current','true');const l=$('links');l.scrollTo({left:a.offsetLeft-l.offsetLeft-30,behavior:'smooth'})}else a.removeAttribute('aria-current')});$('bar').style.background=n>=0&&n<4?getComputedStyle($(ids[n])).getPropertyValue('--c'):BL};
addEventListener('scroll',spy,{passive:true});spy();
let lw=0;const all=()=>{if(innerWidth==lw)return;lw=innerWidth;redraw.forEach(d=>d())},ro=new ResizeObserver(all);ro.observe(document.body);all();document.fonts?.ready.then(()=>{lw=0;all()});
}
// ---- вибрация ползунков: щелчок на каждой двадцатой части шкалы (или на каждом шаге, если шаги крупнее), на краях сильнее
{
const seen=new WeakMap();let last=0;
const cell=e=>{const a=+e.min||0,b=e.max===''?100:+e.max,s=Math.max((b-a)/20,+e.step||1);const g=+e.value<=a||+e.value+(+e.step||1)>b;return[g?'e'+e.value:Math.round((+e.value-a)/s),g]};
addEventListener('pointerdown',e=>{const r=e.target;if(r.matches?.('input[type=range]'))seen.set(r,cell(r)[0])},true);
addEventListener('input',e=>{const r=e.target;if(!e.isTrusted||!navigator.vibrate||!r.matches?.('input[type=range]'))return;
 const[c,edge]=cell(r),t=performance.now();if(seen.get(r)===c||(!edge&&t-last<45))return;seen.set(r,c);last=t;navigator.vibrate(edge?35:12)},true);
}
