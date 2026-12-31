{
const $=i=>document.getElementById(i),R=String.raw,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const f=(x,d=2)=>(+(+x).toFixed(d)).toLocaleString('ru-RU',{maximumFractionDigits:d}),T=(x,d=2)=>f(x,d).replace(',','{,}').replace(/\s/g,'\\,').replace('−','-');
const V3=window.V3={f,T}; 

const SY={scale:{
 'l':['Картадағы қашықтық','Картадағы немесе пландағы кесіндінің ұзындығы. Оны сызғышпен өлшейді.','см, мм'],
 'L':['Нақты қашықтық','Сол кесіндінің жер бетіндегі ұзындығы.','м, км (есептеу үшін см-ге айналдырамыз)'],
 'M':['Неше есе кішірейтілген','Масштабтағы қос нүктеден кейінгі сан. 1 : 50 000 үшін бұл 50 000.','өлшем бірлігі жоқ'],
 'S_нақты':['Нақты аудан','Бөлменің немесе жер телімінің шын ауданы.','м²'],
 'S_план':['Пландағы аудан','Сол фигураның сызбадағы ауданы.','см²']},
move:{
 'S':['Қашықтық','Жүрілген жол немесе екі нысанның арақашықтығы.','км, м'],
 'S_0':['Бастапқы қашықтық','Уақытты санай бастаған сәттегі нысандардың арақашықтығы.','км, м'],
 'v':['Жылдамдық','Уақыт бірлігінде қандай жол жүретіні.','км/сағ, м/с'],
 't':['Қозғалыс уақыты','Нысандардың қанша уақыт жүретіні.','сағ, мин'],
 'v_1':['Біріншінің жылдамдығы','Біріншінің бір сағатта жүретін жолы. Қуу кезінде бірінші қуып жетеді.','км/сағ'],
 'v_2':['Екіншінің жылдамдығы','Екіншінің бір сағатта жүретін жолы.','км/сағ'],
 'v_жақ':['Жақындау жылдамдығы','Нысандардың арақашықтығы бір сағатта қаншаға азаятыны.','км/сағ'],
 'v_алш':['Алшақтау жылдамдығы','Нысандардың арақашықтығы бір сағатта қаншаға артатыны.','км/сағ'],
 'v_сал':['Салыстырмалы жылдамдық','Нысандардың арақашықтығы бір сағатта қаншаға өзгеретіні. Бұл — жақындау немесе алшақтау жылдамдығы.','км/сағ']},
mix:{
 'm':['Ерітіндінің массасы','Барлығы бірге: су және еріген зат.','г, кг'],
 'm_су':['Судың массасы','Тек су, еріген затсыз.','г, кг'],
 'm_з':['Заттың массасы','Ерітіндіде қанша тұз, қант немесе басқа зат бар екені.','г, кг'],
 'p':['Концентрация','Ерітінді массасының қандай бөлігі зат екені.','%'],
 'p_жаңа':['Жаңа концентрация','Ерітінді өзгергеннен кейінгі концентрация.','%'],
 'x':['Белгісіз масса','Неше грамм қосылғаны немесе буланғаны.','г'],
 'p_1':['Бірінші ерітіндінің концентрациясы','Араластырғанға дейін.','%'],'m_1':['Бірінші ерітіндінің массасы','Араластырғанға дейін.','г'],
 'p_2':['Екінші ерітіндінің концентрациясы','Араластырғанға дейін.','%'],'m_2':['Екінші ерітіндінің массасы','Араластырғанға дейін.','г']},
work:{
 'A':['Бүкіл жұмыс','Жұмыс көлемі. Егер ол белгісіз болса, 1 деп алынады.','бөлшек, м², жұмыстың бөлігі'],
 'p':['Өнімділік','Уақыт бірлігінде қанша жұмыс жасалатыны. Бұл — жұмыстың «жылдамдығы».','сағатына бөлшек, сағатына жұмыстың бөлігі'],
 't':['Жұмыс уақыты','Қанша уақыт жұмыс істейтіні. Бірлескен жұмыс формулаларында: бірге істеген уақыт.','сағ'],
 'p_1':['Біріншінің өнімділігі','Біріншінің бір сағатта жасайтын жұмысы.','сағатына бөлшек, сағатына жұмыстың бөлігі'],
 'p_2':['Екіншінің өнімділігі','Екіншінің бір сағатта жасайтын жұмысы.','сағатына бөлшек, сағатына жұмыстың бөлігі'],
 'p_3':['Үшіншінің өнімділігі','Үшіншінің бір сағатта жасайтын жұмысы.','сағатына бөлшек, сағатына жұмыстың бөлігі'],
 't_1':['Біріншінің жалғыз істейтін уақыты','Бірінші бүкіл жұмысты өзі неше сағатта бітіретіні.','сағ'],
 't_2':['Екіншінің жалғыз істейтін уақыты','Екінші бүкіл жұмысты өзі неше сағатта бітіретіні.','сағ']}};
const SN=[...new Set(Object.values(SY).flatMap(Object.keys))];

const mark=s=>s.replace(/\\text\{[^}]*\}|\\(?:[a-zA-Z]+|.)|[A-Za-z](?:_(?:\{(?:[^{}]|\{[^{}]*\})*\}|[A-Za-z0-9]))?/g,m=>{if(m[0]=='\\')return m;const n=SN.indexOf(m.replace(/\\text|[{}\s]/g,''));return n<0?m:`{\\htmlData{v=${n}}{${m}}}`});

const dec=s=>s.replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
const tex=(s,b)=>{s=dec(s);if(!window.katex)return`<i>${s.replace(/\\[dt]?frac(\d|\{[^{}]*\})(\d|\{[^{}]*\})/g,'($1)/($2)').replace(/\\cdot/g,'·').replace(/\\Rightarrow/g,'⇒').replace(/\\text/g,'').replace(/\\[a-z]+|\\./g,' ').replace(/[{}]/g,'').replace(/</g,'&lt;')}</i>`;return katex.renderToString(mark(s),{displayMode:!!b,throwOnError:false,strict:false,trust:c=>c.command=='\\htmlData'})};

const tx=s=>s.replace(/\$\$([^$]+)\$\$/g,(_,m)=>{const p=m.split(/\\;\\Rightarrow\\;/);return p.length<2?tex(m,1):`<span class="chain">${p.map((x,i)=>`<span>${tex((i?'\\Rightarrow\\;':'')+'\\displaystyle '+x)}</span>`).join('')}</span>`}).replace(/\$([^$]+)\$([,.;:!?)]*)/g,(_,m,z)=>z&&m.length<13?`<span style="white-space:nowrap">${tex(m)}${z}</span>`:tex(m)+z);
const nob=s=>s.replace(/км\/сағ/g,'км/\u2060сағ').replace(/(\d) (км|м|см|г|сағ|мин)(?![а-яёәғқңөұүһі-])/g,'$1\u00a0$2');
document.querySelectorAll('main p,main li,main .f,main td,main s,main .er span').forEach(e=>{if(e.innerHTML.includes('$'))e.innerHTML=tx(e.innerHTML)});
const eq=(x,d=2)=>Math.abs(x*10**d-Math.round(x*10**d))<1e-6?'=':'\\approx ';
const hm=t=>{let m=Math.round(t*60),h=Math.floor(m/60);m%=60;return[h||!m?h+' сағ':'',m?m+' мин':''].filter(Boolean).join(' ')};

const seg=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;for(const q of $(id).children)q.setAttribute('aria-pressed',q==b);fn(b.dataset.v)});
const rng=(id,l,a,b,s,v)=>`<label for="${id}"><span>${l}<output id="${id}o"></output></span><input type="range" id="${id}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`;
const fit=(c,h)=>{const d=devicePixelRatio||1,w=c.clientWidth;c.style.height=h+'px';if(c.width!=Math.round(w*d)||c.height!=Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}const g=c.getContext('2d');g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);return[g,w,h]};
const FN='"Golos Text",system-ui,sans-serif',INK='#14183a',BL='#2440d8',RD='#d93a16',TL='#08707c';
const say=(g,s,x,y,o={})=>{g.font=`${o.w||500} ${o.s||14}px ${FN}`;g.textAlign=o.a||'center';g.textBaseline='middle';if(o.h){g.lineWidth=4;g.lineJoin='round';g.strokeStyle='#fff';g.strokeText(s,x,y)}g.fillStyle=o.c||INK;g.fillText(s,x,y)};
const pos=s=>{s=String(s).trim().replace(/\s/g,'').replace(',','.');const m=s.match(/^(-?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?/);return m?m[1]/(m[2]||1):NaN};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,redraw=[];
const rnd=(a,b=0)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};

const player=(sl,bt,rs,names,draw,sec=7)=>{let on=false,last=0;const lab=()=>bt.textContent=on?'Кідірту':+sl.value>=1000?'Тағы бір рет':+sl.value>0?'Жалғастыру':names;
 const step=t=>{if(!on)return;x=Math.min(1000,x+(last?(t-last):16)/sec);last=t;sl.value=x;if(x>=1000)on=false;lab();draw();if(on)requestAnimationFrame(step)};let x=0;
 const stop=()=>{on=false;x=0;sl.value=0;lab();draw()};
 bt.onclick=()=>{if(on){on=false;lab();return}if(+sl.value>=1000)sl.value=0;x=+sl.value;on=true;last=0;lab();requestAnimationFrame(step)};rs.onclick=stop;sl.oninput=()=>{on=false;x=+sl.value;lab();draw()};lab();return stop};


const MS=[10000,20000,25000,50000,100000,200000];$('mapc').innerHTML=rng('mz','Масштаб',0,5,1,3);
let mode='sheet',Mv=50000,cm=40,A=[-1500,350],B=[1500,-350],C=[0,0],drag=null; 

let world='aktobe',names=null,seen=false,failed=0,loaded=0,again=0;
const O={lat:50.28,lon:57.185},CO=Math.cos(O.lat*Math.PI/180),RE=6378137,my=l=>Math.log(Math.tan(Math.PI/4+l*Math.PI/360)),geo=(lat,lon)=>[RE*CO*(lon-O.lon)*Math.PI/180,RE*CO*(my(lat)-my(O.lat))];
const PL={st:['теміржол вокзалы',50.28083,57.21417],ae:['әуежай',50.24583,57.20667],sd:['Қобыланды батыр стадионы',50.29231,57.15968],mu:['Әлия Молдағұлова музейі',50.28842,57.15757],pk:['Тұңғыш Президент саябағы',50.28625,57.18619]};
const RT=[['sd','st','Стадион → вокзал'],['st','ae','Вокзал → әуежай'],['pk','st','Саябақ → вокзал'],['mu','ae','Музей → әуежай']];
const tiles=new Map(),tile=(z,x,y)=>{const u=z+'/'+x+'/'+y;let t=tiles.get(u);if(!t&&seen){t=new Image();t.referrerPolicy='strict-origin-when-cross-origin';t.onload=()=>{loaded++;if(!again)again=requestAnimationFrame(()=>{again=0;drawMap()})};t.onerror=()=>{if(++failed>3&&!loaded)$('mapnote').textContent='Ақтөбе картасы жүктелмеді. Интернетті тексеріңіз немесе оқу қаласына ауысыңыз.'};t.src='https://tile.openstreetmap.org/'+u+'.png';tiles.set(u,t)}return t};
const drawTiles=(g,W,H,k,X0,Y0)=>{g.fillStyle='#f2efe9';g.fillRect(0,0,W,H);const z0=Math.log2(k*2*Math.PI*RE*CO/256),z=clamp(Math.ceil(z0-.3),3,18),n=2**z,s=256*2**(z0-z),tx0=(O.lon+180)/360*n,ty0=(1-my(O.lat)/Math.PI)/2*n;
 for(let i=Math.floor(tx0-X0/s);X0+(i-tx0)*s<W;i++)for(let j=Math.floor(ty0-Y0/s);Y0+(j-ty0)*s<H;j++){const t=tile(z,i,j);if(t?.complete&&t.naturalWidth)g.drawImage(t,X0+(i-tx0)*s,Y0+(j-ty0)*s,s+.6,s+.6)}};
const towns=[[0,0,1200,'Қайыңды'],[-6400,3300,520,'Бұлақ'],[5900,3600,600,'Орманды'],[7600,-3000,480,'Арғыжаға'],[-7300,-3900,560,'Алаңқай'],[2900,-5200,380,'Көпір']];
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
 
 const n=W<560?5:8;g.fillStyle='#fff';g.fillRect(8,H-38,n*cm+34,32);for(let i=0;i<=n*10;i++){const x=18+i*cm/10;g.fillStyle=INK;g.fillRect(x,H-38,1,i%10?i%5?5:8:12)}for(let i=0;i<=n;i++)say(g,i==n?i+' см':i,18+i*cm+(i==n?8:0),H-17,{s:13});
 const a=[X(A[0]),Y(A[1])],b=[X(B[0]),Y(B[1])];g.setLineDash([9,6]);g.strokeStyle=RD;g.lineWidth=3;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke();g.setLineDash([]);
 for(const[p,l]of[[a,'А'],[b,'Б']]){g.fillStyle=RD;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(p[0],p[1],15,0,7);g.fill();g.stroke();say(g,l,p[0],p[1]+1,{c:'#fff',w:600,s:16})}
 const l=Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/cm*10)/10,L=l*Mv,out=[a,b].some(p=>p[0]<0||p[0]>W||p[1]<0||p[1]>H);
 $('mzo').textContent='1 : '+f(Mv);$('mapl').textContent=f(l,1)+' см';$('mapL').textContent=L>=1e5?f(L/1e5)+' км':f(L/100)+' м';
 $('mapf').innerHTML=tx(`<p>$${T(l,1)}\\cdot ${T(Mv)}=${T(L)}$ см</p><p>Картаның 1 см-і — жер бетіндегі ${Mv>=1e5?f(Mv/1e5)+' км':f(Mv/100)+' м'}.</p>`)+(world=='aktobe'?`<p>${names?`А — ${names[0]}, Б — ${names[1]}. `:''}Түзу бойымен жаяу шамамен ${hm(L/1e5/5)}.</p>`:'')+(out?'<p>Нүкте парақтың шетінен шығып кетті: мұндай масштабта ол сыймайды.</p>':'')};
const zoom=(P,q)=>P.map((v,i)=>C[i]+(v-C[i])*q),setM=()=>{const m=MS[$('mz').value];if(mode=='sheet'){const q=m/Mv;A=zoom(A,q);B=zoom(B,q);names=null}Mv=m;drawMap()};$('mz').oninput=setM;
const setMode=v=>{mode=v;for(const b of $('mapmode').children)b.setAttribute('aria-pressed',b.dataset.v==v)};
seg('mapmode',v=>{mode=v;drawMap()});

const route=i=>{const[a,b]=RT[i].slice(0,2).map(k=>PL[k]);A=geo(a[1],a[2]);B=geo(b[1],b[2]);names=[a[0],b[0]];C=[(A[0]+B[0])/2,(A[1]+B[1])/2];setMode('ground');const W=$('map').clientWidth||350,H=W<560?300:430,q=W<560?W/8:W/14,dx=Math.abs(A[0]-B[0])*100*q,dy=Math.abs(A[1]-B[1])*100*q;let n=MS.findIndex(m=>dx/m<W-60&&dy/m<H-110);if(n<0)n=5;$('mz').value=n;Mv=MS[n];drawMap()};
$('maproute').innerHTML=RT.map((r,i)=>`<button type="button" data-i="${i}">${r[2]}</button>`).join('');$('maproute').onclick=e=>{const b=e.target.closest('button');if(b)route(+b.dataset.i)};
const setWorld=v=>{world=v;names=null;C=[0,0];const ak=v=='aktobe';$('maproute').hidden=$('mapatt').hidden=!ak;$('mapnote').textContent=ak?'Ақтөбенің нағыз картасы. Экрандағы сантиметр шартты, ол сызғышпен көрсетілген. Қашықтық түзу бойымен есептеледі: жолмен жүргенде ұзағырақ болады.':'Бұл жер ойдан шығарылған. Экрандағы сантиметр шартты, ол картаның астындағы сызғышпен көрсетілген.';setMode('sheet');const q=Mv/50000;A=[-1500*q,350*q];B=[1500*q,-350*q];if(ak)route(0);else drawMap()};
seg('mapworld',setWorld);
{const c=$('map'),at=e=>{const r=c.getBoundingClientRect(),k=cm*100/Mv;return[C[0]+(e.clientX-r.left-r.width/2)/k,C[1]-(e.clientY-r.top-r.height/2)/k]},hit=e=>{const p=at(e),k=cm*100/Mv,d=q=>Math.hypot(p[0]-q[0],p[1]-q[1])*k,a=d(A),b=d(B);return Math.min(a,b)<34?(a<b?'a':'b'):null};
 c.addEventListener('touchstart',e=>{if(hit(e.touches[0]))e.preventDefault()},{passive:false});c.onpointerdown=e=>{drag=hit(e)||(e.pointerType=='mouse'?[e.clientX,e.clientY]:null);if(drag)c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(!drag){c.style.cursor=hit(e)?'grab':'default';return}const k=cm*100/Mv;if(Array.isArray(drag)){const d=[(drag[0]-e.clientX)/k,(e.clientY-drag[1])/k];drag=[e.clientX,e.clientY];C=[C[0]+d[0],C[1]+d[1]];if(mode=='sheet'){A=[A[0]+d[0],A[1]+d[1]];B=[B[0]+d[0],B[1]+d[1]]}drawMap();return}const p=at(e).map((v,i)=>{const h=((i?c.clientHeight:c.clientWidth)/2-16)/k;return clamp(v,C[i]-h,C[i]+h)});names=null;if(drag=='a')A=p;else B=p;drawMap()};c.onpointerup=c.onpointercancel=()=>drag=null;
 c.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]}[e.key];if(d){e.preventDefault();names=null;B=[B[0]+d[0]*Mv/1000,B[1]+d[1]*Mv/1000];drawMap()}}}
redraw.push(drawMap);setWorld('aktobe');

const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){seen=true;io.disconnect();drawMap()}},{rootMargin:'500px'});io.observe($('map'));

let sm='L';const sv={l:'6',lu:'1',L:'3',Lu:'100000',M:'50000'};
const calcS=()=>{for(const k in sv)if($('s_'+k))sv[k]=$('s_'+k).value;const l=pos(sv.l)*sv.lu,L=pos(sv.L)*sv.Lu,M=pos(sv.M),un={1:'см',.1:'мм',100:'м',100000:'км'};let h;const bad='<p>Оң сандар енгізіңіз.</p>';
 if(sm=='L')h=l>0&&M>0?`${sv.lu!=1?`<p>$${T(pos(sv.l),4)}\\text{ мм}=${T(l,4)}\\text{ см}$</p>`:''}<p>$L=l\\cdot M=${T(l,4)}\\cdot${T(M)}=${T(l*M)}$ см</p><p><b>${f(l*M/100,4)} м${l*M>=1e4?' = '+f(l*M/1e5,5)+' км':''}</b></p>`:bad;
 if(sm=='l')h=L>0&&M>0?`<p>$${T(pos(sv.L),4)}\\text{ ${un[sv.Lu]}}=${T(L,4)}\\text{ см}$</p><p>$l=\\dfrac{L}{M}=\\dfrac{${T(L,4)}}{${T(M)}}=${T(L/M,4)}$ см</p><p><b>${f(L/M,4)} см = ${f(L/M*10,3)} мм</b></p>`:bad;
 if(sm=='M')h=l>0&&L>0?`<p>$L=${T(L,4)}$ см, $l=${T(l,4)}$ см</p><p>$M=\\dfrac{L}{l}=\\dfrac{${T(L,4)}}{${T(l,4)}}=${T(L/l,3)}$</p><p><b>${L>=l?'Масштаб 1 : '+f(L/l,3):'Масштаб '+f(l/L,3)+' : 1, бұл — үлкейту'}</b></p>`:bad;$('scout').innerHTML=tx(h)};
const formS=()=>{const S=(id,o)=>`<select id="s_${id}" aria-label="Өлшем бірліктері">${o.map(([v,t])=>`<option value="${v}"${v==sv[id]?' selected':''}>${t}</option>`).join('')}</select>`,I=(id,t,u='')=>`<label>${t}<i><input id="s_${id}" inputmode="decimal" value="${sv[id]}">${u}</i></label>`;
 $('scin').innerHTML=[sm!='l'&&I('l','Картада',S('lu',[['1','см'],['.1','мм']])),sm!='L'&&I('L','Шын мәнінде',S('Lu',[['1','см'],['100','м'],['100000','км']])),sm!='M'&&I('M','Масштаб 1 :')].filter(Boolean).join('');calcS()};
$('scin').addEventListener('input',calcS);seg('scmode',v=>{sm=v;formS()});formS();

const rooms=[['Қонақ бөлме',0,0,4.5,3.2],['Жатын бөлме',4.5,0,2.5,3.2],['Ас үй',0,3.2,3,2],['Дәліз',3,3.2,2,2],['Жуынатын бөлме',5,3.2,2,2]];let rm=0;
const drawPlan=()=>{$('plan').innerHTML=rooms.map(([n,x,y,w,h],i)=>`<g data-i="${i}" tabindex="0" role="button" aria-label="${n}" style="cursor:pointer"><rect x="${10+x*40}" y="${10+y*40}" width="${w*40}" height="${h*40}" fill="${i==rm?'#c9d2ff':'#fff'}" stroke="#14183a" stroke-width="5"/><text x="${10+(x+w/2)*40}" y="${14+(y+h/2)*40}" text-anchor="middle" font-size="14" font-weight="600" fill="#14183a">${n}</text></g>`).join('');const[n,,,w,h]=rooms[rm];
 $('planout').innerHTML=tx(`<p><b>${n}.</b> Планда $${T(w,1)}\\times${T(h,1)}$ см</p><p>Шын мәнінде $${T(w*100)}\\times${T(h*100)}$ см, яғни $${T(w,1)}\\times${T(h,1)}$ м</p><p>Ауданы: $${T(w,1)}\\cdot${T(h,1)}=${T(w*h)}\\text{ м}^2$</p>`);for(const b of $('rooms3').children)b.setAttribute('aria-pressed',b.dataset.i==rm);V3.room?.(rm)};
V3.rooms=rooms;V3.roomNow=()=>rm;V3.pickRoom=(i,info)=>{rm=i;drawPlan();if(info){$('planout').innerHTML=tx(info);V3.room?.(i,true)}};$('rooms3').innerHTML=rooms.map((r,i)=>`<button type="button" data-i="${i}">${r[0]}</button>`).join('');$('rooms3').onclick=e=>{const b=e.target.closest('button');if(b)V3.pickRoom(+b.dataset.i)};
const pick=e=>{const g=e.target.closest('[data-i]');if(g){rm=+g.dataset.i;drawPlan();$('plan').children[rm].focus({preventScroll:true})}};$('plan').onclick=pick;$('plan').onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();pick(e)}};drawPlan();


let mm='toward';$('mvc').innerHTML=rng('v1','Біріншінің жылдамдығы',10,130,5,70)+rng('v2','Екіншінің жылдамдығы',10,130,5,80)+rng('S0','Бастапқы қашықтық',0,400,10,300);
const MV=()=>{const a=+$('v1').value,b=+$('v2').value,S=mm=='same'?0:+$('S0').value,plus=mm=='toward'||mm=='apart';let r=plus?a+b:mm=='chase'?a-b:Math.abs(a-b),meet=null,tm=4;
 if(mm=='toward'||mm=='chase'&&r>0){meet=S/r;tm=clamp(meet,.01,12)}
 const d=t=>mm=='toward'?Math.max(0,S-r*t):mm=='chase'?Math.max(0,S-r*t):S+r*t,x1=t=>mm=='apart'?-a*t:a*t,x2=t=>mm=='toward'?S-b*t:mm=='same'?b*t:S+b*t;
 const lo=mm=='apart'?-a*tm:0,hi=mm=='toward'?S:Math.max(x1(tm),x2(tm));return{a,b,S,plus,r,meet,tm,d,x1,x2,lo,hi:Math.max(hi,lo+1)}};
const CI={};for(const n of['1-r','1-l','2-r','2-l']){const i=CI[n]=new Image;i.onload=()=>drawMove();i.src='../img/car'+n+'.webp'}
const car=(g,x,y,n,dir)=>{const i=CI[n+(dir>0?'-r':'-l')];if(!i.naturalWidth)return;const w=76,h=w*i.naturalHeight/i.naturalWidth;g.drawImage(i,x-w/2,y-h*.93,w,h)};
const arrow=(g,x,y,l,col)=>{const s=Math.sign(l)||1;g.strokeStyle=g.fillStyle=col;g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x+l-s*6,y);g.stroke();g.beginPath();g.moveTo(x+l+s*3,y);g.lineTo(x+l-s*8,y-7);g.lineTo(x+l-s*8,y+7);g.fill()};
const bars=(rows)=>rows.map(([l,ps])=>`<div>${l}</div><div class="why">${ps.map(([w,c,t])=>`<i style="width:${w}%;background:${c}">${t}</i>`).join('')}</div>`).join('');
const drawMove=()=>{const s=MV(),t=s.tm*$('mvt').value/1000;V3.road?.({...s,t,mm});const [g,W,H]=fit($('road'),230),X=x=>44+(x-s.lo)/(s.hi-s.lo)*(W-88);
 g.fillStyle='#ffe9df';g.fillRect(0,0,W,120);g.fillStyle='#f6c4ad';g.beginPath();g.moveTo(0,120);for(let i=0;i<=40;i++)g.lineTo(i/40*W,92+14*Math.sin(i*.55)+8*Math.sin(i*1.3));g.lineTo(W,120);g.fill();g.fillStyle='#3b2f40';g.fillRect(0,112,W,72);g.strokeStyle='#fff';g.lineWidth=2;g.setLineDash([16,14]);g.beginPath();g.moveTo(0,148);g.lineTo(W,148);g.stroke();g.setLineDash([]);
 const span=s.hi-s.lo,raw=span/(W<560?4:8),p=10**Math.floor(Math.log10(raw)),st=[1,2,5,10].map(q=>q*p).find(q=>q>=raw);for(let v=Math.ceil(s.lo/st)*st;v<=s.hi+1e-6;v+=st){g.fillStyle=INK;g.fillRect(X(v)-1,184,2,8);say(g,f(v),X(v),204,{s:13})}say(g,'км',W-14,221,{s:13});
 const a=X(s.x1(t)),b=X(s.x2(t)),d1=mm=='apart'?-1:1,d2=mm=='toward'?-1:1;
 g.strokeStyle=INK;g.lineWidth=2;const l=Math.min(a,b),q=Math.max(a,b);g.beginPath();g.moveTo(l,34);g.lineTo(l,48);g.moveTo(l,41);g.lineTo(q,41);g.moveTo(q,34);g.lineTo(q,48);g.stroke();say(g,f(s.d(t),1)+' км',clamp((l+q)/2,50,W-50),20,{w:600,s:17});
 car(g,a,141,'1',d1);car(g,b,179,'2',d2);const al=(x,y,v,d,c)=>arrow(g,x+d*40,y-11,d*(12+v/130*(W<560?34:70)),c);al(a,140,s.a,d1,'#9fb0ff');al(b,176,s.b,d2,'#ffa78d');
 $('mvto').textContent=hm(t);$('mvd').textContent=f(s.d(t),1)+' км';$('mvr').textContent=s.r==0?'0 км/сағ':(mm=='chase'&&s.r<0?f(-s.r):f(s.r))+' км/сағ';$('mvrl').textContent=mm=='toward'||mm=='chase'&&s.r>0?'жақындау жылдамдығы':s.r==0?'қашықтық өзгермейді':'алшақтау жылдамдығы';
 $('mvm').textContent=s.meet!=null?hm(s.meet):mm=='chase'?'ешқашан':f(s.d(1),1)+' км';$('mvml').textContent=s.meet!=null?(mm=='toward'?'кездескенге дейін':'қуып жеткенге дейін'):mm=='chase'?'қуып жетпейді: бірінші жылдамырақ емес':'1 сағаттан кейін болады';
 $('v1o').textContent=s.a+' км/сағ';$('v2o').textContent=s.b+' км/сағ';$('S0o').textContent=s.S+' км';$('S0').closest('label').hidden=mm=='same';
 
 const[h,w,z]=fit($('mvg'),230),mx=Math.max(s.d(0),s.d(s.tm),1),GX=q=>54+q/s.tm*(w-74),GY=v=>z-38-v/mx*(z-66);h.strokeStyle='#c9cee4';h.lineWidth=1;for(let i=0;i<=4;i++){h.beginPath();h.moveTo(54,GY(mx*i/4));h.lineTo(w-20,GY(mx*i/4));h.stroke();say(h,f(mx*i/4,mx<8?1:0),46,GY(mx*i/4),{a:'right',s:13})}
 for(let i=0;i<=4;i++)say(h,f(s.tm*i/4,s.tm<1?2:1),GX(s.tm*i/4),z-24,{s:13});say(h,'уақыт, сағ',w-20,z-8,{a:'right',s:13});say(h,'Қашықтық, км',54,12,{a:'left',s:13,w:600});
 h.strokeStyle='#d9b9ae';h.lineWidth=3;h.beginPath();h.moveTo(GX(0),GY(s.d(0)));h.lineTo(GX(s.tm),GY(s.d(s.tm)));h.stroke();h.strokeStyle=RD;h.lineWidth=5;h.beginPath();h.moveTo(GX(0),GY(s.d(0)));h.lineTo(GX(t),GY(s.d(t)));h.stroke();h.fillStyle=RD;h.beginPath();h.arc(GX(t),GY(s.d(t)),8,0,7);h.fill();
 
 const M=260;if(s.plus)$('mvw').innerHTML=bars([[mm=='toward'?'Әрқайсысы аралықты өз жағынан қысқартады, үлестері қосылады:':'Әрқайсысы аралықты өз жағына ұзартады, үлестері қосылады:',[[s.a/M*100,BL,s.a+' км'],[s.b/M*100,RD,s.b+' км']]]]);
 else{const hi=Math.max(s.a,s.b),lo=Math.min(s.a,s.b),A1=s.a>=s.b;$('mvw').innerHTML=bars([[`${A1?'Бірінші':'Екінші'} жүрген жол:`,[[hi/130*100,A1?BL:RD,hi+' км']]],[`Осы уақытта ${A1?'екінші':'бірінші'} сол жаққа қарай кетіп үлгерді, тек айырма қалды:`,[[lo/130*100,A1?RD:BL,lo+' км'],[(hi-lo)/130*100,INK,hi-lo?(hi-lo)+' км':'']]]])}
 const op=s.plus?'+':'-',vr=`v_1${op}v_2=${s.a}${op}${s.b}=${T(s.a+(s.plus?s.b:-s.b))}`;$('mvf').innerHTML=tx(mm=='same'?`<p>$v_{\\text{алш}}=|v_1-v_2|=|${s.a}-${s.b}|=${s.r}$ км/сағ</p><p>$S=v_{\\text{алш}}\\cdot t=${s.r}\\cdot${T(t)}${eq(t)=='='?eq(s.d(t),1):'\\approx '}${T(s.d(t),1)}$ км</p>`:
  `<p>$v_{\\text{${mm=='apart'?'алш':'жақ'}}}=${vr}$ км/сағ</p>`+(mm=='apart'?`<p>$S=${s.S}+${s.r}\\cdot${T(t)}${eq(t)=='='?eq(s.d(t),1):'\\approx '}${T(s.d(t),1)}$ км</p>`:s.meet!=null?`<p>$t=\\dfrac{S}{v_{\\text{жақ}}}=\\dfrac{${s.S}}{${s.r}}${eq(s.meet)}${T(s.meet)}$ сағ${s.meet>12?'. Графикте алғашқы 12 сағат көрсетілген.':''}</p>`:'<p>Аралық қысқармайды: бірінші жылдамырақ жүрсе ғана қуып жетуге болады.</p>'))};
const stopMv=player($('mvt'),$('mvplay'),$('mvreset'),'Кеттік',()=>drawMove());$('mvc').oninput=()=>stopMv();seg('mvmode',v=>{mm=v;const S=$('S0');if(v=='toward'){S.value=300;$('v1').value=70;$('v2').value=80}if(v=='apart')S.value=20;if(v=='chase'){S.value=60;$('v1').value=90;$('v2').value=60}if(v=='same'){$('v1').value=90;$('v2').value=60}stopMv()});V3.drawMove=drawMove;redraw.push(drawMove);

let cmv='toward';const cv={S:'300',a:'70',b:'80',t:'2'},cn={S:['Қашықтық, км','км'],a:['Біріншінің жылдамдығы, км/сағ','км/сағ'],b:['Екіншінің жылдамдығы, км/сағ','км/сағ'],t:['Уақыт, сағ','сағ']};
const calcM=()=>{const u=$('mcu').value;for(const k in cv)if($('c_'+k))cv[k]=$('c_'+k).value;const S=pos(cv.S),a=pos(cv.a),b=pos(cv.b),t=pos(cv.t),plus=cmv=='toward'||cmv=='apart',o=plus?'+':'-',nm=cmv=='toward'||cmv=='chase'?'жақ':'алш',V=`v_{\\text{${nm}}}`;let h='<p>Оң сандар енгізіңіз.</p>';const need={S,a,b,t};delete need[u];
 if(Object.values(need).every(v=>v>0)){const r=plus?a+b:a-b;
  if((u=='t'||u=='S')&&r<=0)h='<p>Бірінші екіншіден жылдамырақ жүруі керек, әйтпесе '+(cmv=='chase'?'оны қуып жете алмайды.':'алға оза алмайды.')+'</p>';
  else if(u=='t')h=`<p>$${V}=${T(a)}${o}${T(b)}=${T(r)}$ км/сағ</p><p>$t=\\dfrac{S}{${V}}=\\dfrac{${T(S)}}{${T(r)}}${eq(S/r,3)}${T(S/r,3)}$ сағ</p><p><b>${hm(S/r)}</b></p>`;
  else if(u=='S')h=`<p>$${V}=${T(a)}${o}${T(b)}=${T(r)}$ км/сағ</p><p>$S=${T(r)}\\cdot${T(t)}=${T(r*t)}$ км</p><p><b>${f(r*t)} км</b></p>`;
  else{const q=S/t,x=u=='a'?(plus?q-b:q+b):(plus?q-a:a-q),sg=u=='a'?(plus?`${T(q)}-${T(b)}`:`${T(b)}+${T(q)}`):(plus?`${T(q)}-${T(a)}`:`${T(a)}-${T(q)}`);h=`<p>$${V}=\\dfrac{S}{t}=\\dfrac{${T(S)}}{${T(t)}}=${T(q)}$ км/сағ</p>`+(x>0?`<p>$v_${u=='a'?1:2}=${sg}=${T(x)}$ км/сағ</p><p><b>${f(x)} км/сағ</b></p>`:'<p>Мұндай деректермен жылдамдық оң сан болмайды. Шартты тексеріңіз.</p>')}}$('mcout').innerHTML=tx(h)};
const formM=()=>{const u=$('mcu').value,ls={toward:'Арақашықтық, км',apart:'Қаншаға алшақтады, км',chase:'Бастапқы аралық, км',same:'Озған қашықтығы, км'}[cmv];$('mcin').innerHTML=['S','a','b','t'].filter(k=>k!=u).map(k=>`<label>${k=='S'?ls:cn[k][0]}<input id="c_${k}" inputmode="decimal" value="${cv[k]}"></label>`).join('');calcM()};
$('mcin').oninput=calcM;$('mcu').onchange=formM;seg('mcmode',v=>{cmv=v;if(v=='chase'||v=='same')Object.assign(cv,{S:'60',a:'90',b:'60',t:'2'});else Object.assign(cv,{S:'300',a:'70',b:'80',t:'2'});for(const k in cv)if($('c_'+k))$('c_'+k).value=cv[k];formM()});formM();


const liq=p=>{const q=clamp(p/65,0,1),m=(a,b)=>Math.round(a+(b-a)*q);return`rgb(${m(214,20)},${m(240,142)},${m(244,156)})`};
const beaker=(g,x,y,w,h,m,mx,s,o={})=>{const lv=clamp(m/mx,0,1)*(h-10);g.fillStyle='#f7fafc';g.fillRect(x,y,w,h);if(m>.5){g.fillStyle=liq(s/m*100);g.fillRect(x,y+h-lv,w,lv);g.fillStyle='#ffffff66';g.fillRect(x,y+h-lv,w,3)}
 const n=Math.round(s/4);g.fillStyle='#063f47';for(let i=0;i<n;i++){g.beginPath();g.arc(x+9+rnd(i,1+(o.k||0))*(w-18),y+h-8-rnd(i,5+(o.k||0))*Math.max(0,lv-16),o.r||3.6,0,7);g.fill()}
 g.strokeStyle=INK;g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(x-6,y-4);g.lineTo(x,y);g.lineTo(x,y+h);g.lineTo(x+w,y+h);g.lineTo(x+w,y);g.lineTo(x+w+6,y-4);g.stroke();if(o.g)for(let v=o.g;v<mx;v+=o.g){const yy=y+h-v/mx*(h-10);g.lineWidth=2;g.beginPath();g.moveTo(x+w,yy);g.lineTo(x+w-12,yy);g.stroke();say(g,v+' г',x+w+10,yy,{a:'left',s:13})}};
$('tkc').innerHTML=rng('m0','Ерітіндінің бастапқы массасы',100,600,10,200)+rng('p0','Бастапқы концентрация',0,60,1,20)+rng('xw','Су құю',0,500,10,0)+rng('xs','Қант қосу',0,200,5,0)+rng('xe','Суды буландыру',0,400,10,0);
const drawTank=()=>{const m=+$('m0').value,p=+$('p0').value,w=+$('xw').value,s=+$('xs').value,s0=m*p/100,wat=m-s0+w,cap=Math.max(0,Math.floor((wat-10)/10)*10);$('xe').max=Math.min(400,cap);const e=+$('xe').value,ms=s0+s,mt=m+w+s-e,pp=ms/mt*100;V3.lab?.({mt,ms,w,s,e});
 $('m0o').textContent=m+' г';$('p0o').textContent=p+'%';$('xwo').textContent='+'+w+' г';$('xso').textContent='+'+s+' г';$('xeo').textContent='−'+e+' г';
 const[g,W,H]=fit($('tank'),360),bw=Math.min(W-130,300);beaker(g,(W-bw-40)/2,26,bw,H-44,mt,1300,ms,{g:200});
 $('tkp').textContent=f(pp,1)+'%';$('tks').textContent=f(ms,1)+' г';$('tkm').textContent=f(mt)+' г';const up=[T(s0,1),s?'+'+s:''].join(''),dn=[m,w?'+'+w:'',s?'+'+s:'',e?'-'+e:''].join('');
 $('tkf').innerHTML=tx(`<p>Қант: $m_{\\text{з}}=${T(p/100)}\\cdot${m}${s?`+${s}`:''}=${T(ms,1)}$ г</p><p>$p=\\dfrac{${up}}{${dn}}\\cdot100\\%=\\dfrac{${T(ms,1)}}{${T(mt)}}\\cdot100\\%${eq(pp,1)}${T(pp,1)}\\%$</p><p>${!s&&(w||e)?`Қант бұрынғыдай ${f(s0,1)} г: тек су өзгерді.`:s?'Қант алымда да, бөлімде де артты: ол да ерітіндінің бөлігі.':'Әзірге бұл — бастапқы ерітінді.'}${pp>67?' Есеп дұрыс, бірақ іс жүзінде бөлме температурасында мұнша қант ерімейді.':''}</p>`)};
$('tkc').oninput=drawTank;$('tkr').onclick=()=>{for(const k of['xw','xs','xe'])$(k).value=0;drawTank()};V3.drawTank=drawTank;redraw.push(drawTank);
$('mxc').innerHTML=rng('m1','Біріншінің массасы',50,500,10,300)+rng('p1','Біріншінің концентрациясы',0,60,1,10)+rng('m2','Екіншінің массасы',50,500,10,200)+rng('p2','Екіншінің концентрациясы',0,60,1,35)+rng('po','Ортақ ыдысқа құйылғаны',0,100,1,0);
const drawMix=()=>{const[a,p,b,q,o]=['m1','p1','m2','p2','po'].map(k=>+$(k).value),k=o/100,s1=a*p/100,s2=b*q/100,M=a+b,s=s1+s2,P=s/M*100;[['m1',a+' г'],['p1',p+'%'],['m2',b+' г'],['p2',q+'%'],['po',o+'%']].forEach(([i,t])=>$(i+'o').textContent=t);
 const[g,W,H]=fit($('mixc'),360),u=W/12,bw=u*2.7,bh=120,cw=u*5;beaker(g,u*1.1,30,bw,bh,a*(1-k),500,s1*(1-k),{r:3});beaker(g,W-u*1.1-bw,30,bw,bh,b*(1-k),500,s2*(1-k),{r:3,k:3});beaker(g,(W-cw)/2,206,cw,136,M*k,1000,s*k,{r:3,k:7});
 say(g,p+'%',u*1.1+bw/2,14,{w:600,s:16});say(g,q+'%',W-u*1.1-bw/2,14,{w:600,s:16});if(k>.02)say(g,f(P,1)+'%',W/2,188,{w:600,s:19,h:1});
 if(k>0&&k<1){g.lineWidth=7;g.strokeStyle=liq(p);g.beginPath();g.moveTo(u*1.1+bw,140);g.quadraticCurveTo(W/2-cw*.2,146,W/2-cw*.2,330-120*k);g.stroke();g.strokeStyle=liq(q);g.beginPath();g.moveTo(W-u*1.1-bw,140);g.quadraticCurveTo(W/2+cw*.2,146,W/2+cw*.2,330-120*k);g.stroke()}
 const[h,w]=fit($('mxl'),96),X=v=>30+v/60*(w-60);h.fillStyle='#e4e8f4';h.fillRect(30,44,w-60,8);h.fillStyle=TL;h.fillRect(X(Math.min(p,q)),44,Math.abs(X(p)-X(q)),8);for(let v=0;v<=60;v+=10)say(h,v+'%',X(v),80,{s:13});for(const[v,m,c]of[[p,a,BL],[q,b,RD]]){h.fillStyle=c;h.beginPath();h.arc(X(v),48,7+m/36,0,7);h.fill()}h.fillStyle=INK;h.beginPath();h.moveTo(X(P),40);h.lineTo(X(P)-9,24);h.lineTo(X(P)+9,24);h.fill();say(h,'қоспа '+f(P,1)+'%',clamp(X(P),64,w-64),12,{w:600});
 $('mxf').innerHTML=tx(`<p>Зат: $${T(p/100)}\\cdot${a}+${T(q/100)}\\cdot${b}=${T(s1,1)}+${T(s2,1)}=${T(s,1)}$ г</p><p>$p=\\dfrac{${T(s,1)}}{${a}+${b}}\\cdot100\\%${eq(P,1)}${T(P,1)}\\%$</p><p>${p==q?'Концентрациялары бірдей, сондықтан қоспа да сондай.':a==b?'Массалары тең, сондықтан қоспа дәл ортасында.':`Қоспа көбірек алынған ерітіндіге, яғни ${a>b?p:q}%-ға жақынырақ.`}</p>`)};
$('mxc').oninput=drawMix;$('mxp').onclick=()=>{const s=$('po');if(+s.value>=100||still){s.value=+s.value>=100?0:100;drawMix();return}let l=0;const go=t=>{s.value=+s.value+Math.max(1,(t-(l||t-16))/25);l=t;drawMix();if(+s.value<100)requestAnimationFrame(go)};requestAnimationFrame(go)};redraw.push(drawMix);


const WC=[['Бірінші',BL,'#fff'],['Екінші',RD,'#fff'],['Үшінші',TL,'#fff']],END=24;let wn=2;const wd=[[10,0,END],[12,0,END],[8,0,END]];
$('wkc').innerHTML=rng('wa','Бүкіл жұмыс',40,240,10,120)+'<div id="wkw" style="display:grid;gap:12px 26px;grid-template-columns:repeat(auto-fit,minmax(min(230px,100%),1fr))">'+wd.map((d,i)=>`<div id="wb${i}"><h4 style="margin:6px 0;color:${WC[i][1]}">${WC[i][0]}</h4>${rng('wr'+i,'Сағатына бөлшек',1,30,1,d[0])}${rng('ws'+i,'Бастайтын уақыты',0,10,.5,0)}${rng('we'+i,'Кететін уақыты',1,END,.5,END)}</div>`).join('')+'</div>';
const plan=()=>{const A=+$('wa').value,ws=wd.slice(0,wn).map((_,i)=>{const s=+$('ws'+i).value,e=+$('we'+i).value;return{r:+$('wr'+i).value,s,e:e>=END?Infinity:Math.max(e,s)}});
 const pts=[...new Set([0,...ws.flatMap(w=>[w.s,w.e])])].filter(isFinite).sort((a,b)=>a-b);let done=0,fin=null;const segs=[];
 for(let i=0;i<pts.length&&fin==null;i++){const a=pts[i],b=pts[i+1]??Infinity,on=ws.map((w,j)=>w.s<=a&&w.e>a?j:-1).filter(j=>j>=0),r=on.reduce((q,j)=>q+ws[j].r,0);if(r&&done+r*(b-a)>=A-1e-9){fin=a+(A-done)/r;segs.push([a,fin,on,r]);done=A}else if(isFinite(b)){segs.push([a,b,on,r]);done+=r*(b-a)}}
 const end=fin??pts[pts.length-1],by=t=>ws.map(w=>w.r*Math.max(0,Math.min(t,w.e)-w.s));return{A,ws,fin,segs,done,end:Math.max(end,.01),by}};
const drawWork=()=>{const P=plan(),t=P.end*$('wkt').value/1000,by=P.by(t),sum=by.reduce((a,b)=>a+b,0);$('wao').textContent=P.A+' бөлшек';
 for(let i=0;i<3;i++){$('wb'+i).hidden=i>=wn;$(`wr${i}o`).textContent=$('wr'+i).value;const s=+$('ws'+i).value,e=+$('we'+i).value;$(`ws${i}o`).textContent=s?hm(s):'бірден';$(`we${i}o`).textContent=e>=END?'соңында':hm(Math.max(e,s))+' кейін'}
 $('wkbar').innerHTML=by.map((v,i)=>`<i style="font-style:normal;width:${v/P.A*100}%;background:${WC[i][1]};color:#fff;display:flex;align-items:center;justify-content:center;font-weight:600;overflow:hidden;white-space:nowrap">${v/P.A>.09?f(v/P.A*100,0)+'%':''}</i>`).join('');
 $('wkto').textContent=hm(t);$('wkd').textContent=f(sum,1)+' / '+P.A;$('wkf').textContent=P.fin==null?'бітпейді':hm(P.fin)+' кейін';
 $('wkg').innerHTML=P.ws.map((w,i)=>{const e=Math.min(w.e,P.end),v=P.by(P.end)[i];return`<div style="font-size:15px">${WC[i][0]}: ${f(v,1)} бөлшек, жұмыстың ${f(v/P.A*100,1)}%-ы</div><div class="why" style="height:22px;position:relative"><i style="position:absolute;top:0;bottom:0;left:${w.s/P.end*100}%;width:${Math.max(0,e-w.s)/P.end*100}%;background:${WC[i][1]}"></i><b style="position:absolute;top:0;bottom:0;left:calc(${t/P.end*100}% - 1px);width:3px;background:${INK}"></b></div>`}).join('');
 const al=P.ws.map(w=>P.A/w.r),mx=Math.max(...al,P.fin||0),bar=(n,v,c)=>`<div style="font-size:15px">${n}: ${hm(v)}</div><div class="why" style="height:18px"><i style="width:${v/mx*100}%;background:${c}"></i></div>`;
 $('wkcmp').innerHTML=al.map((v,i)=>bar(WC[i][0]+' жалғыз',v,WC[i][1])).join('')+(P.fin!=null?bar('Осы жоспармен бірге',P.fin,'#c98f00'):'');
 const simple=P.segs.length==1&&P.segs[0][2].length==wn;let h='<h4 style="margin-top:0">Есептеу</h4>';
 if(simple)h+=`<p>Бір сағатта бірге: $${P.ws.map(w=>w.r).join('+')}=${P.segs[0][3]}$ бөлшек</p><p>$t=\\dfrac{A}{${P.ws.map((_,i)=>'p_'+(i+1)).join('+')}}=\\dfrac{${P.A}}{${P.segs[0][3]}}${eq(P.fin)}${T(P.fin)}$ сағ</p><p>Бөлік арқылы: $\\dfrac1t=${P.ws.map(w=>`\\dfrac{${w.r}}{${P.A}}`).join('+')}=\\dfrac{${P.segs[0][3]}}{${P.A}}$</p>`;
 else{let d=0;h+=P.segs.map(([a,b,on,r],i)=>{const last=i==P.segs.length-1&&P.fin!=null,who=on.length?on.map(j=>WC[j][0].toLowerCase()).join(' және '):'ешкім жұмыс істемейді',rs=on.map(j=>P.ws[j].r).join('+'),v=r*(b-a),left=P.A-d;d+=v;return`<p><b>${hm(a)} – ${hm(b)}:</b> ${who}.<br>`+(last?`${f(left,1)} бөлшек қалды: $${T(left,1)}:${on.length>1?`(${rs})`:rs}${eq(b-a)}${T(b-a)}$ сағ`:on.length?`$${on.length>1?`(${rs})`:rs}\\cdot${T(b-a)}=${T(v,1)}$ бөлшек.`:'0 бөлшек жасалды.')+'</p>'}).join('')+(P.fin==null?`<p><b>Барлығы мерзімінен бұрын кетіп қалды.</b> ${P.A} бөлшектің ${f(P.done,1)}-і жасалды.</p>`:`<p><b>Барлығы ${hm(P.fin)}.</b></p>`)}
 $('wks').innerHTML=tx(h)};
const stopWk=player($('wkt'),$('wkplay'),$('wkreset'),'Жұмысты бастау',()=>drawWork());$('wkc').oninput=()=>stopWk();seg('wkn',v=>{wn=+v;stopWk()});redraw.push(drawWork);



const OP=['+','−','·',':'];
const TS={scale:[
 {k:'num',q:'Картаның масштабы 1 : 10 000. Картаның бір сантиметрінде жер бетінің неше метрі бар?',a:10000/100,u:'м',s:R`$10\,000$ см $=10\,000:100=100$ м.`},
 {k:'choice',q:'Қай картада көшелер ең толық көрсетілген?',o:['1 : 5 000','1 : 50 000','1 : 500 000'],a:0,s:'Қос нүктеден кейінгі сан неғұрлым аз болса, жер соғұрлым аз кішірейтілген, ал ұсақ бөлшектер көбірек көрінеді. Мұнда небәрі 5 000 есе кішірейтілген.'},
 {k:'num',q:'1 : 200 000 масштабты картада екі ауылдың арасы 7 см. Нақты қашықтық қандай?',a:7*200000/1e5,u:'км',s:R`$7\cdot200\,000=1\,400\,000$ см $=14$ км.`},
 {k:'fill',q:'Формулалар дұрыс болатындай бос орындарды толтырыңыз.',p:['$L=l$',[OP,2],'$M\\qquad$','$\\;l=L$',[OP,3],'$M\\qquad$','$S_{\\text{нақты}}=S_{\\text{план}}\\cdot M$, дәрежесі',[['1','2','3'],1]],s:R`Нақты қашықтық үлкенірек, сондықтан көбейтеміз: $L=l\cdot M$. Кері қарай бөлеміз: $l=L:M$. Ауданның екі қабырғасы да кішірейтілген, сондықтан $M^2$.`},
 {k:'choice',t:'Модельді таңдау',q:'3 км қашықтық 6 см кесіндімен кескінделген. $M$-ді қай өрнекпен табамыз?',o:[R`$\dfrac{3}{6}$`,R`$\dfrac{300\,000}{6}$`,R`$\dfrac{6}{300\,000}$`,R`$6\cdot3\,000$`],a:1,s:R`3 км-ді сантиметрге айналдырып, нақты ұзындықты кескінге бөлеміз: $300\,000:6=50\,000$. Масштаб 1 : 50 000.`},
 {k:'multi',q:'1 : 200 масштабты планда жер телімінің өлшемдері 5 см және 3,5 см.',st:[['Нақты ұзындығы',5*200/100,'м',R`$5\cdot200=1000$ см $=10$ м.`],['Нақты ені',3.5*200/100,'м',R`$3{,}5\cdot200=700$ см $=7$ м.`],['Телімнің ауданы',10*7,'м²',R`$10\cdot7=70\text{ м}^2$.`]]}],
move:[
 {k:'num',q:'Екі велосипедші бір-біріне қарай 12 және 18 км/сағ жылдамдықпен келеді. Жақындау жылдамдығы қандай?',a:12+18,u:'км/сағ',s:R`Әрқайсысы аралықты өз жағынан қысқартады: $12+18=30$ км/сағ.`},
 {k:'choice',q:'Автобус (60 км/сағ) алда келеді, артынан жеңіл көлік (90 км/сағ) қуып келеді. Қуып жеткенше олардың арақашықтығы қалай өзгереді?',o:['Сағат сайын 150 км-ге қысқарады','Сағат сайын 30 км-ге қысқарады','Сағат сайын 30 км-ге артады','Өзгермейді'],a:1,s:R`Жеңіл көлік бір сағатта 90 км жүреді, бірақ автобус 60 км алға кетеді. $90-60=30$ км қалады.`},
 {k:'num',q:'Арақашықтығы 210 км екі қаладан бір-біріне қарай екі автомобиль шықты: 65 және 75 км/сағ. Олар неше сағаттан кейін кездеседі?',a:210/140,u:'сағ',s:R`$65+75=140$ км/сағ, $t=210:140=1{,}5$ сағ.`},
 {k:'fill',q:'Таңбаларды қойыңыз. Сол жақта қуып жету уақыты, оң жақта қарама-қарсы жаққа қозғалғандағы қашықтық.',p:['$t=S:(v_1$',[['+','−'],1],'$v_2)\\qquad$','$\\;S=S_0$',[['+','−'],0],'$(v_1$',[['+','−'],0],'$v_2)\\cdot t$'],s:R`Қуғанда бір бағытта жүреді, сондықтан азайтамыз. Қарама-қарсы жаққа жүргенде аралық артады және екеуі де оны ұзартады: $S=S_0+(v_1+v_2)t$.`},
 {k:'choice',t:'Модельді таңдау',q:'Жүк көлігі 60 км/сағ жылдамдықпен жолға шықты. Бір сағаттан кейін сол жерден оның артынан 80 км/сағ жылдамдықпен жеңіл көлік шықты. Ол шыққаннан кейін $t$ сағатта жүк көлігін қуып жетті. Қай теңдеу дұрыс?',o:['$60t=80(t+1)$','$60(t+1)=80t$','$60t+80t=1$','$80t-60t=1$'],a:1,s:R`Жүк көлігі бір сағат артық жүрді, яғни $t+1$. Жолдары тең: $60(t+1)=80t$, бұдан $t=3$ сағ.`},
 {k:'multi',q:'А мен Б арасы 340 км. Сағат 8:00-де А-дан 60 км/сағ жылдамдықпен автомобиль шықты. Сағат 9:00-де оған қарсы Б-дан 80 км/сағ жылдамдықпен екінші автомобиль шықты.',st:[['Сағат 9:00-дегі арақашықтық',340-60,'км',R`Бір сағатта бірінші 60 км жүрді: $340-60=280$ км.`],['Жақындау жылдамдығы',60+80,'км/сағ',R`$60+80=140$ км/сағ.`],['9:00-ден кейін неше сағатта кездеседі',280/140,'сағ',R`$280:140=2$ сағ, яғни сағат 11:00-де.`],['А-дан қандай қашықтықта',60*3,'км',R`Бірінші 3 сағат жүрді: $60\cdot3=180$ км. Тексеру: $180+80\cdot2=340$.`]]}],
mix:[
 {k:'num',q:'160 г суға 40 г қант ерітілді. Концентрациясы қандай?',a:40/200*100,u:'%',s:R`Ерітіндінің массасы $160+40=200$ г. $\dfrac{40}{200}\cdot100\%=20\%$.`},
 {k:'choice',q:'Ерітіндіге су құйылды. Не өзгермеді?',o:['Концентрация','Ерітіндінің массасы','Еріген заттың массасы','Судың массасы'],a:2,s:'Тек су құйылды, затты қосқан да, алған да жоқ. Ерітіндінің массасы артты, сондықтан концентрация төмендеді.'},
 {k:'num',q:'250 г 12 пайыздық ерітіндіде неше грамм тұз бар?',a:250*12/100,u:'г',s:R`$0{,}12\cdot250=30$ г.`},
 {k:'fill',q:'Заттың массасы мен ерітіндінің массасы қалай өзгереді? Сол жақта $x$ г су буландырылды, оң жақта $x$ г зат қосылды.',p:['$p=m_{\\text{з}}:(m$',[['+','−'],1],'$x)\\qquad$','$\\;p=(m_{\\text{з}}$',[['+','−'],0],'$x):(m$',[['+','−'],0],'$x)$'],s:'Буландырғанда ерітінді x-ке жеңілдейді, ал зат бұрынғыдай. Зат қосқанда екі масса да артады: қосылған зат та ерітіндінің бөлігі.'},
 {k:'choice',t:'Модельді таңдау',q:'300 г 15 пайыздық ерітіндіге $x$ г 40 пайыздық ерітінді қосып, 25 пайыздық ерітінді алды. Қай теңдеу дұрыс?',o:['$15+40=25x$',R`$0{,}15\cdot300+0{,}4x=0{,}25\cdot300$`,R`$0{,}15\cdot300+0{,}4x=0{,}25(300+x)$`,R`$\dfrac{0{,}15+0{,}4}{2}=0{,}25x$`],a:2,s:R`Араластырғанға дейінгі зат кейінгі затқа тең. Қоспаның массасы $300+x$. Шешуі: $45+0{,}4x=75+0{,}25x$, $x=200$ г.`},
 {k:'multi',q:'500 г 8 пайыздық ерітіндіден 100 г су буландырылды, содан кейін 50 г тұз қосылды.',st:[['Бастапқы тұз',500*.08,'г',R`$0{,}08\cdot500=40$ г.`],['Буландырғаннан кейінгі концентрация',40/400*100,'%',R`Ерітінді 400 г болды: $\dfrac{40}{400}\cdot100\%=10\%$.`],['Соңғы концентрация',90/450*100,'%',R`Тұз $40+50=90$ г, ерітінді $400+50=450$ г: $\dfrac{90}{450}\cdot100\%=20\%$.`]]}],
work:[
 {k:'num',q:'Шебер 8 сағатта 96 бөлшек жасайды. Оның өнімділігі қандай?',a:96/8,u:'бөлшек/сағ',s:R`$p=A:t=96:8=12$, яғни сағатына 12 бөлшек.`},
 {k:'choice',q:'Бірі жұмысты 4 сағатта, екіншісі 12 сағатта бітіреді. Ештеңе есептемей-ақ, бірге істейтін уақыт туралы не айтуға болады?',o:['Дәл 8 сағат','16 сағат','4 сағаттан аз','4 пен 12 сағат аралығында'],a:2,s:'Ең жылдамының өзі жалғыз 4 сағат жұмсайды. Көмекшімен одан да тез бітеді.'},
 {k:'num',q:'Енді есептеңіз: жалғыз істегенде 4 сағат және 12 сағат. Бірге неше сағатта бітіреді?',a:1/(1/4+1/12),u:'сағ',s:R`$\dfrac14+\dfrac1{12}=\dfrac3{12}+\dfrac1{12}=\dfrac13$, яғни сағатына жұмыстың үштен бірі. Демек, 3 сағат.`},
 {k:'fill',q:'Бірлескен жұмыс формулаларын қалпына келтіріңіз.',p:['$t=A$',[OP,3],'$(p_1$',[OP,0],'$p_2)\\qquad$','$\\;\\dfrac1t=\\dfrac1{t_1}$',[OP,0],'$\\dfrac1{t_2}$'],s:'Өнімділіктер қосылады. Бүкіл жұмысты жалпы өнімділікке бөліп, уақытты табамыз.'},
 {k:'choice',t:'Модельді таңдау',q:'Құбыр бакты 5 сағатта толтырады, ал толы бак ағызу тесігінен 20 сағатта ағып бітеді. Екеуі де ашылды. Бір сағатта бактың қандай бөлігі толады?',o:[R`$\dfrac15+\dfrac1{20}$`,R`$\dfrac15-\dfrac1{20}$`,R`$\dfrac1{20-5}$`,'$20-5$'],a:1,s:R`Ағызу тесігі «кері бағытта» жұмыс істейді, қарсы ағыс сияқты: $\dfrac15-\dfrac1{20}=\dfrac3{20}$, яғни сағатына бактың осынша бөлігі. Бак $6\dfrac23$ сағатта толады.`},
 {k:'multi',q:'200 бөлшек жасау керек. Бірінші жұмысшы сағатына 15 бөлшек жасайды және жалғыз бастайды. 4 сағаттан кейін оған сағатына 20 бөлшек жасайтын екінші жұмысшы қосылады.',st:[['Бірінші жалғыз қанша жасады',15*4,'бөлшек',R`$15\cdot4=60$.`],['Қанша қалды',200-60,'бөлшек',R`$200-60=140$.`],['Неше сағат бірге жұмыс істеді',140/35,'сағ',R`$140:(15+20)=4$ сағ.`],['Бүкіл жұмысқа неше сағат кетті',4+4,'сағ',R`$4+4=8$ сағ. Тексеру: $15\cdot8+20\cdot4=200$.`]]}]};
const KN={num:'Сандық жауап',choice:'Жауапты таңдау',fill:'Формуладағы бос орындар',multi:'Бірнеше қадамды есеп'},CH=[['scale','Масштаб'],['move','Қозғалыс'],['mix','Ерітінділер'],['work','Жұмыс']];
const solved=Store.solved();
const total=CH.reduce((s,[c])=>s+TS[c].length,0),prog=()=>{Store.saveSolved(solved);const n=c=>TS[c].filter((_,i)=>solved[c+i]).length;CH.forEach(([c])=>{const e=$('n_'+c);if(e)e.textContent=n(c)+'/'+TS[c].length});Store.progress(`Шешілді: ${CH.reduce((s,[c])=>s+n(c),0)} / ${total}`)};
const near=(v,a)=>Math.abs(v-a)<=Math.max(1e-6,Math.abs(a)*.001);
const inner=(t,id)=>t.k=='num'?`<div class="in"><input id="${id}" inputmode="decimal" autocomplete="off" aria-label="Жауап"> ${t.u}</div>`:t.k=='choice'?`<fieldset>${t.o.map((o,j)=>`<label><input type="radio" name="${id}" id="${id}_${j}" value="${j}"><span>${tx(o)}</span></label>`).join('')}</fieldset>`:`<div class="bl">${t.p.map((p,j)=>typeof p=='string'?`<span>${tx(p.replace('\\qquad','').replace('$\\;','$'))}</span>${p.includes('qquad')?'<span style="flex-basis:100%"></span>':''}`:`<select id="${id}_${j}" aria-label="Бос орын"><option value="">?</option>${p[0].map((o,n)=>`<option value="${n}">${o}</option>`).join('')}</select>`).join('')}</div>`;
const plain=s=>s.replace(/\\dfrac(\d|\{[^{}]*\})(\d+|\{[^{}]*\})/g,'($1)/($2)').replace(/\\,/g,' ').replace(/\\cdot/g,'·').replace(/\{,\}/g,',').replace(/[${}\\]/g,'');
const nm=(c,i)=>({scale:'\u041c\u0430\u0441\u0448\u0442\u0430\u0431',move:'\u0414\u0432\u0438\u0436\u0435\u043d\u0438\u0435',mix:'\u0420\u0430\u0441\u0442\u0432\u043e\u0440\u044b',work:'\u0420\u0430\u0431\u043e\u0442\u0430'})[c]+', \u0437\u0430\u0434\u0430\u043d\u0438\u0435 '+(i+1);

const read=(t,id,el)=>{if(t.k=='num'){const v=pos($(id).value);return isNaN(v)?null:{ok:near(v,t.a),v:f(v,4)+' '+t.u}}if(t.k=='choice'){const r=el.querySelector('input:checked');return r?{ok:+r.value==t.a,v:plain(t.o[r.value])}:null}const s=[...el.querySelectorAll('.bl select')];if(s.some(x=>!x.value))return null;return{ok:t.p.filter(p=>typeof p!='string').every((p,j)=>+s[j].value==p[1]),v:s.map(x=>x.selectedOptions[0].text).join('  ')}};
const lock=(el,b)=>el.querySelectorAll('.in input,fieldset input,.bl select').forEach(x=>x.disabled=b);
for(const[c]of CH){const box=document.querySelector(`[data-tasks=${c}]`);TS[c].forEach((t,i)=>{const id='t_'+c+i,el=document.createElement('div');el.className='t';const head=`<div class="k">${i+1}-тапсырма. ${t.t||KN[t.k]}</div><p>${tx(nob(t.q))}</p>`;box.append(el);
 if(t.k=='multi'){let n=0,tried=0;el.innerHTML=head+'<div class="ss"></div><div class="fb" aria-live="polite"></div>';const ss=el.querySelector('.ss'),fb=el.querySelector('.fb');let clean=true;
  const next=()=>{fb.innerHTML='';if(n==t.st.length){el.className='t ok';fb.innerHTML=`<b>${clean?'Дұрыс, есеп толық шешілді.':'Есеп талданды.'}</b><button class="b o">Қайта шешу</button>`;fb.querySelector('button').onclick=()=>{n=0;clean=true;ss.innerHTML='';el.className='t';next()};if(clean){solved[c+i]=1;prog()}Store.flush();return}
   const[q,a,u,s]=t.st[n],d=document.createElement('div');d.innerHTML=`<p style="margin-bottom:6px"><b>${n+1}-қадам.</b> ${q}</p><div class="in"><input id="${id}_${n}" inputmode="decimal" autocomplete="off" aria-label="${q}"> ${u} <button class="b">Тексеру</button></div>`;ss.append(d);const inp=d.querySelector('input'),bt=d.querySelector('button');
   const done=()=>{inp.disabled=true;bt.remove();el.className='t';d.insertAdjacentHTML('beforeend',`<p>${tx(s)}</p>`);n++;next();$(id+'_'+n)?.focus({preventScroll:true})};
   bt.onclick=()=>{const v=pos(inp.value);if(isNaN(v)){fb.innerHTML='Сан енгізіңіз.';return}const good=near(v,a),k=n;Store.log({task:nm(c,i)+', \u0448\u0430\u0433 '+(n+1),q,answer:f(v,4)+' '+u,ok:good});if(!good){clean=false;inp.value=f(a,4)}bt.disabled=true;
    V3.explain({c,i,n:k,ok:good,mine:f(v,4)+' '+u,right:f(a,4)+' '+u,html:tx(s),pic:V3.taskPic?.(c,i),next:k<t.st.length-1?'Келесі қадамға':'Түсінікті',done})};inp.onkeydown=e=>{if(e.key=='Enter')bt.click()}};next();return}
 el.innerHTML=head+inner(t,id)+'<button class="b ck">Тексеру</button><div class="fb" aria-live="polite"></div>';const ck=el.querySelector('.ck'),fb=el.querySelector('.fb');
 const again=()=>{lock(el,false);el.className='t';fb.innerHTML='';ck.hidden=false;el.querySelectorAll('.in input,.bl select').forEach(x=>x.value='');el.querySelectorAll('fieldset input').forEach(x=>x.checked=false)};
 const right=()=>t.k=='num'?`${f(t.a,4)} ${t.u}`:t.k=='choice'?tx(t.o[t.a]):t.p.map(p=>typeof p=='string'?tx(p.replace('\\qquad','').replace('$\\;','$'))+(p.includes('qquad')?'&emsp; ':''):p[0][p[1]]).join(' ');
 ck.onclick=()=>{const r=read(t,id,el);if(!r){fb.textContent='Алдымен жауап беріңіз.';return}Store.log({task:nm(c,i),q:plain(t.q),answer:r.v,ok:r.ok});lock(el,true);ck.hidden=true;el.className='t '+(r.ok?'ok':'no');if(r.ok){solved[c+i]=1;prog()}
  fb.innerHTML=r.ok?`<b>Дұрыс!</b><p>${tx(t.s)}</p>`:`<b>Әзірге қате.</b><p>Дұрыс жауап: ${right()}</p><p>${tx(t.s)}</p>`;fb.insertAdjacentHTML('beforeend',`<button class="b o ex3b">3D түсіндірме</button><button class="b o ag">Қайта шешу</button>`);
  const show=()=>V3.explain({c,i,ok:r.ok,mine:t.k=='choice'?tx(t.o[el.querySelector('input:checked').value]):r.v,right:right(),html:tx(t.s),pic:V3.taskPic?.(c,i)});fb.querySelector('.ex3b').onclick=show;fb.querySelector('.ag').onclick=again;show()};
 el.querySelector('.in input')?.addEventListener('keydown',e=>{if(e.key=='Enter')ck.click()})})}



const Q=[
 {c:0,b:1,k:'choice',q:'Масштаб 1 : 40 000. Картаның бір сантиметріне сәйкес келеді:',o:['4 км','40 м','400 м','40 км']},
 {c:0,b:1,k:'num',q:'Қашықтық 8 км. 1 : 200 000 масштабты картада оның ұзындығы қандай?',u:'см'},
 {c:0,b:2,k:'num',q:'1 : 50 масштабты планда ас үйдің ауданы 72 см². Оның нақты ауданы қандай?',u:'м²'},
 {c:1,b:1,k:'choice',q:'Екі пойыз қарама-қарсы жаққа 55 және 85 км/сағ жылдамдықпен барады. Алшақтау жылдамдығы:',o:['140 км/сағ','30 км/сағ','70 км/сағ','4675 км/сағ']},
 {c:1,b:1,k:'num',q:'Жеңіл көлік (90 км/сағ) 50 км алда келе жатқан автобусты (65 км/сағ) қуып келеді. Неше сағатта қуып жетеді?',u:'сағ'},
 {c:1,b:2,k:'num',q:'Жаяу адам 5 км/сағ жылдамдықпен шықты. 2 сағаттан кейін артынан велосипедші шықты, 20 км/сағ. Ол шыққаннан кейін жаяу адамды неше минутта қуып жетеді?',u:'мин'},
 {c:2,b:1,k:'num',q:'250 г ерітіндіде 45 г тұз бар. Концентрациясы қандай?',u:'%'},
 {c:2,b:1,k:'choice',q:'200 г 10 пайыздық және 300 г 40 пайыздық ерітінді араластырылды. Қоспаның концентрациясы:',o:['25%','50%','22%','28%']},
 {c:2,b:2,k:'num',q:'30 пайыздық ерітінді алу үшін 120 г 45 пайыздық ерітіндіге қанша су құю керек?',u:'г'},
 {c:3,b:1,k:'num',q:'Бір принтер таралымды 12 сағатта, екіншісі 6 сағатта басып шығарады. Бірге неше сағатта бітіреді?',u:'сағ'},
 {c:3,b:1,k:'choice',q:'Өнімділігі бірдей үш жұмысшы тапсырысты 10 сағатта орындайды. Сондай бес жұмысшы оны неше сағатта орындайды?',o:['6 сағ','16 сағ','8 сағ','5 сағ']},
 {c:3,b:2,k:'num',q:'Бірінші жұмысты 9 сағатта, екінші 18 сағатта бітіреді. Бірінші 3 сағат жалғыз істеді, содан кейін екінші қосылды. Олар неше сағат бірге жұмыс істеді?',u:'сағ'}];
const cls=['ch-scale','ch-move','ch-mix','ch-work'];
const start=()=>{$('res').innerHTML='';$('tfin').hidden=false;$('qs').innerHTML=Q.map((q,i)=>`<div class="t ${cls[q.c]}" id="q${i}"><div class="k">${i+1}-сұрақ. ${CH[q.c][1]}, ${q.b==1?'1 ұпай':'2 ұпай'}</div><p>${tx(nob(q.q))}</p>${inner(q,'qa'+i)}<div class="fb"></div></div>`).join('');V3.pics?.()};
const msg=t=>$('res').innerHTML=`<p role="status"><b>${t}</b></p>`;let sent='',tid='',ask=0;
if(!Store.online){$('tfin').disabled=true;$('tnote').textContent='Тестті мұғалімнің кестесі тексереді. Ол әлі қосылмаған, сондықтан тестті әзірге аяқтау мүмкін емес.'}
$('tfin').onclick=async()=>{
 const ans=Q.map((q,i)=>{if(q.k=='num'){const v=pos($('qa'+i).value);return isNaN(v)?null:v}const r=$('q'+i).querySelector('input:checked');return r?+r.value:null});
 
 const key=JSON.stringify(ans);if(key!=sent){sent=key;tid=Store.uid()}
 const my=++ask,B=$('tfin');B.disabled=true;B.textContent='Тексеріп жатырмын…';Q.forEach((q,i)=>lock($('q'+i),true));let d,er='';
 try{d=await Store.test(tid,ans)}catch(e){er=e.message}
 if(my!=ask)return;B.disabled=false;B.textContent='Тестті аяқтау';
 if(er){Q.forEach((q,i)=>lock($('q'+i),false));msg(er+' Жауаптарыңыз сақталды, қайта көріңіз.');$('test').scrollIntoView();return}
 const bad=[];(d.rows||[]).forEach((r,i)=>{const el=$('q'+i),q=Q[i];el.classList.add(r.ok?'ok':'no');if(!r.ok)bad.push(i);el.querySelector('.fb').innerHTML=`<b>${r.ok?'Дұрыс':ans[i]==null?'Жауап жоқ':'Қате'}</b><p>${r.ok?'':`Дұрыс жауап: ${q.k=='num'?f(r.right,4)+' '+q.u:tx(q.o[r.right])}. `}${tx(r.s)}</p>`});
 const p=d.score/d.max;B.hidden=true;$('res').innerHTML=`<div class="score">${d.score} / ${d.max}</div><p style="margin:10px 0 16px">${p==1?'Бірде-бір қате жоқ.':p>=.8?'Тамаша нәтиже, бірер жерді ғана пысықтау қалды.':p>=.5?'Негізі бар. Жолағы қысқа тарауларға қайта оралыңыз.':'Тарауларды қайта оқып, модельдермен тәжірибе жасаңыз, содан кейін тестті қайталаңыз.'}</p>${CH.map(([id,n],j)=>`<div class="rb ${cls[j]}"><a href="#${id}">${n}</a><i><u style="width:${d.by[j]/4*100}%"></u></i><span>${d.by[j]} / 4</span></div>`).join('')}${bad.length?`<p style="margin-top:16px">Қателерді талдау: ${bad.map(i=>`<a href="#q${i}" style="padding:8px 4px;display:inline-block">${i+1}-сұрақ</a>`).join(' ')}</p>`:d.rows?'':'<p style="margin-top:16px">Қателерді мұғалім талдап береді.</p>'}`;$('test').scrollIntoView()};
$('tre').onclick=()=>{ask++;sent='';$('tfin').textContent='Тестті аяқтау';$('tfin').disabled=!Store.online;start();$('test').scrollIntoView()};start();


{const pop=$('sym'),cap=n=>{const[b,i]=n.split('_');return`$${b}${i?`_{\\text{${i}}}`:''}$`};let from=null;
 const chap=e=>CH.map(c=>c[0]).find(c=>e.closest('.ch-'+c));
 const hide=()=>{pop.hidden=true;from?.classList.remove('cur');from=null};
 const show=(e,c,n)=>{const d=SY[c][n];hide();from=e;e.classList.add('cur');pop.className='ch-'+c;
  pop.innerHTML=`<button type="button" aria-label="Жабу">×</button><div class="sy">${tx(cap(n))}</div><b>${d[0]}</b><p>${d[1]}</p><small>Өлшем бірліктері: ${d[2]}</small>`;pop.hidden=false;
  const r=e.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight,W=document.documentElement.clientWidth,x=clamp(r.left+r.width/2-w/2,10,W-w-10),up=r.bottom+h+16>innerHeight&&r.top-h-12>60;
  pop.style.left=x+scrollX+'px';pop.style.top=(up?r.top-h-10:r.bottom+10)+scrollY+'px'};
 document.addEventListener('click',e=>{if(pop.contains(e.target)){if(e.target.closest('button'))hide();return}
  const s=e.target.closest('[data-v]:not(.seg *),[data-sym]');if(!s||s.closest('label')){hide();return}
  const c=chap(s),n=s.dataset.sym||SN[s.dataset.v];if(s==from||!c||!SY[c][n]){hide();return}show(s,c,n)});
 addEventListener('keydown',e=>{if(e.key=='Escape')hide()});addEventListener('resize',hide);
 for(const[c]of CH){const box=$(c).querySelectorAll('.st')[2].lastElementChild,d=document.createElement('div');d.className='leg';d.innerHTML=`<p><b>Белгілеулер.</b> Осы жердегі немесе формуладағы кез келген түрлі түсті әріпті басыңыз, түсіндірме ашылады.</p><div>${Object.keys(SY[c]).map(n=>`<button type="button" data-sym="${n}" aria-label="${SY[c][n][0]}">${tx(cap(n))}</button>`).join('')}</div>`;box.append(d)}}


{const leg=(d,c)=>`<g class="th" style="animation-delay:${d}s"><path d="M38 58V74" stroke="${c}" stroke-width="8"/><g class="sn" style="animation-delay:${d}s"><path d="M38 74V91" stroke="${c}" stroke-width="7"/><path d="M37 92h9" stroke="#14183a" stroke-width="6"/></g></g>`;
 const arm=(d,c,held)=>`<g class="${held?'hold':'ua'}" style="animation-delay:${d}s"><path d="M39 35V47" stroke="${c}" stroke-width="7"/><path d="M39 47H52" stroke="#e9b48f" stroke-width="6"/>${held||''}</g>`;
 const man=(c,held='')=>`<svg class="man" viewBox="0 0 80 100" aria-hidden="true"><g class="bob" fill="none" stroke-linecap="round" stroke-linejoin="round">${arm(-.32,c)}${leg(-.32,'#3a4070')}<path d="M40 33 38 57" stroke="${c}" stroke-width="13"/>${leg(0,'#555b8d')}<circle cx="43" cy="17" r="10" fill="#f3c6a5"/><path d="M33 16q1-12 12-10 7 1 8 8-9 1-13-2-1 5-7 4z" fill="#4a2c1d"/><circle cx="48" cy="17" r="1.6" fill="#14183a"/><path d="M46 22q3 1 5-1" stroke="#14183a" stroke-width="1.6"/>${arm(0,c,held)}</g></svg>`;
 const cup=`<path d="M52 34h14l-2 16H54z" fill="#fff" stroke="#14183a" stroke-width="2"/><path d="M53.6 41h10.8l-1 8h-8.8z" fill="#2ba5b0"/>`;
 const RN={scale:()=>`<div class="run r">${man('#2440d8')}<b>1 : 1</b></div><div class="run r small">${man('#2440d8')}<b>1 : 2</b></div>`,
  move:()=>`<div class="run r">${man('#2440d8')}</div><div class="run l">${man('#d93a16')}</div>`,
  mix:()=>`<div class="run r">${man('#08707c',cup)}<i class="drop"></i><i class="drop" style="animation-delay:.5s"></i></div>`,
  work:()=>`<div class="run r duo">${man('#d93a16')}${man('#2440d8')}<i class="plank"></i></div>`};
 const TALK={scale:'1 : 1 масштабтағы Ақтөбе картасы Ақтөбенің өзіндей болар еді. Оны бүкіл қала болып бүктеуге тура келер еді!',
  move:'Екі адам бір-біріне қарай келеді, әрқайсысы 5 км/сағ. Ал жақындау жылдамдығы 10 км/сағ, бірақ ешкім жүгіріп жүрген жоқ!',
  mix:'Сорпаның тұзы көп пе? Су құюға болады, ал тұзды қайтып ала алмайсың. Міне, массаның сақталуы!',
  work:'Бір адам шұңқырды 2 сағатта қазады. Демек, 120 адам бір минутта бітіре ме? Жоқ, олар шұңқырға сыймайды! Бір-біріне кедергі жасамағанда ғана формула дұрыс.'};
 const face=c=>`<svg viewBox="0 0 100 150" aria-hidden="true"><path d="M8 150q0-48 42-48t42 48z" fill="${c}"/><path d="M42 88h16v18q-8 7-16 0z" fill="#e3ab86"/><circle cx="50" cy="66" r="27" fill="#f3c6a5"/><path d="M22 66q-3-35 29-35 29 0 27 32-10-3-15-13-16 12-41 16z" fill="#4a2c1d"/><g class="eye" fill="#14183a"><circle cx="41" cy="67" r="3.4"/><circle cx="61" cy="67" r="3.4"/></g><path d="M42 79q9 8 18 0" fill="none" stroke="#14183a" stroke-width="3" stroke-linecap="round"/><g class="wave"><path d="M88 142 92 108" stroke="${c}" stroke-width="13" stroke-linecap="round"/><circle cx="92" cy="98" r="9" fill="#f3c6a5"/></g></svg>`;
 const COL={scale:'#d93a16',move:'#2440d8',mix:'#d93a16',work:'#08707c'};
 const seenRun=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('go',e.isIntersecting)),{threshold:.6});
 const seenDoor=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){seenDoor.unobserve(e.target);still?e.target.classList.add('was'):setTimeout(()=>e.target.open(),350)}}),{threshold:.85,rootMargin:'-60px 0px 0px'});
 for(const[c]of CH){const st=$(c).querySelectorAll('.st'),l=document.createElement('div');l.className='lane '+c;l.setAttribute('aria-hidden','true');l.innerHTML=RN[c]();st[4].before(l);if(!still)seenRun.observe(l);else l.remove();
  const d=document.createElement('div');d.className='door';d.innerHTML=`<button type="button" aria-label="Есік: тағы бір рет тыңдау" aria-expanded="false"><span class="room">${face(COL[c])}</span><span class="leaf"><i></i></span></button><p role="status"></p>`;st[6].before(d);
  const b=d.firstChild,p=d.lastChild;let tm;const shut=()=>{clearTimeout(tm);d.classList.remove('open');b.setAttribute('aria-expanded','false')};
  d.open=()=>{d.classList.add('was','open');b.setAttribute('aria-expanded','true');p.textContent=TALK[c];clearTimeout(tm);tm=setTimeout(shut,3000+TALK[c].length*65)};
  b.onclick=()=>{if(!d.classList.contains('was'))return;d.classList.contains('open')?shut():d.open()};seenDoor.observe(d)}}


$('links').innerHTML=CH.map(([c,n],i)=>`<a class="${cls[i]}" href="#${c}">${n} <small id="n_${c}"></small></a>`).join('')+'<a href="#formulas">Формулалар</a><a href="#test">Тест</a>';prog();
const ids=[...CH.map(c=>c[0]),'formulas','test'];let act=-2;
const spy=()=>{const m=document.documentElement;$('bar').style.transform=`scaleX(${scrollY/Math.max(1,m.scrollHeight-innerHeight)})`;let n=-1;ids.forEach((d,i)=>{if($(d).getBoundingClientRect().top<innerHeight*.4)n=i});if(n==act)return;act=n;[...$('links').children].forEach((a,i)=>{a.classList.toggle('on',i==n);if(i==n){a.setAttribute('aria-current','true');const l=$('links');l.scrollTo({left:a.offsetLeft-l.offsetLeft-30,behavior:'smooth'})}else a.removeAttribute('aria-current')});$('bar').style.background=n>=0&&n<4?getComputedStyle($(ids[n])).getPropertyValue('--c'):BL};
addEventListener('scroll',spy,{passive:true});spy();
let lw=0;const all=()=>{if(innerWidth==lw)return;lw=innerWidth;redraw.forEach(d=>d())},ro=new ResizeObserver(all);ro.observe(document.body);all();document.fonts?.ready.then(()=>{lw=0;all()});
}

{
const seen=new WeakMap();let last=0;
const cell=e=>{const a=+e.min||0,b=e.max===''?100:+e.max,s=Math.max((b-a)/20,+e.step||1);const g=+e.value<=a||+e.value+(+e.step||1)>b;return[g?'e'+e.value:Math.round((+e.value-a)/s),g]};
addEventListener('pointerdown',e=>{const r=e.target;if(r.matches?.('input[type=range]'))seen.set(r,cell(r)[0])},true);
addEventListener('input',e=>{const r=e.target;if(!e.isTrusted||!navigator.vibrate||!r.matches?.('input[type=range]'))return;
 const[c,edge]=cell(r),t=performance.now();if(seen.get(r)===c||(!edge&&t-last<60))return;seen.set(r,c);last=t;navigator.vibrate(edge?60:25)},true);
}
