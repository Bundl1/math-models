// 3D-модели: машины, автобус, грузовик, велосипедист, пешеход, рабочий, принтер, поезд. Картинки в img/ отрендерены из них же.
window.MODELS = () => {
const std=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.6,...o}),add=(p,g,m,x=0,y=0,z=0)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o},cyl=(a,b,h,n=40)=>new THREE.CylinderGeometry(a,b,h,n);
const paint=c=>new THREE.MeshPhysicalMaterial({color:c,roughness:.3,metalness:.15,clearcoat:1,clearcoatRoughness:.05}),glass=std(0x18243d,{roughness:.04,metalness:.4}),steel=std(0xd7dbe2,{metalness:.95,roughness:.2}),blk=std(0x17171b,{roughness:.85}),lamp=std(0xffffff,{emissive:0xfff2c0,emissiveIntensity:.8}),tail=std(0xff3020,{emissive:0xff2010,emissiveIntensity:.5});
const ex=(g,pts,d,mt,b=.07)=>{const s=new THREE.Shape();pts.forEach((p,i)=>p.length==2?s[i?'lineTo':'moveTo'](...p):s.quadraticCurveTo(...p));const q=new THREE.ExtrudeGeometry(s,{depth:d-2*b,bevelSize:b,bevelThickness:b,bevelSegments:6,curveSegments:14});q.translate(0,0,-d/2+b);return add(g,q,mt)};
const dig=n=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#fff';g.beginPath();g.arc(128,128,118,0,7);g.fill();g.fillStyle='#14183a';g.font='800 190px Onest,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(n,128,140);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t};
const car=(color,n)=>{const g=new THREE.Group(),m=paint(color);
 ex(g,[[-1.25,.26],[1.25,.26],[1.32,.55],[1.3,.72,1.05,.76],[.62,.84],[-1,.86],[-1.32,.84,-1.3,.6]],1.16,m);
 ex(g,[[-1,.84],[.68,.84],[.28,1.26],[.2,1.32,.05,1.32],[-.55,1.32],[-.75,1.32,-.82,1.24]],.98,glass,.05);
 ex(g,[[-.68,1.31],[.2,1.31],[.12,1.38],[-.6,1.38]],1,m,.03);
 add(g,new THREE.BoxGeometry(.09,.5,1.0),m,-.25,1.08);
 for(const z of[-1,1]){for(const x of[.42,-.28,-.86])add(g,new THREE.BoxGeometry(.014,.42,.01),blk,x,.56,z*.58);for(const x of[.42,-.5])add(g,new THREE.BoxGeometry(.13,.03,.03),steel,x-.1,.73,z*.585);
  add(g,new THREE.BoxGeometry(.14,.1,.12),m,.5,.93,z*.6);add(g,new THREE.SphereGeometry(.1,24,16),lamp,1.3,.6,z*.4);add(g,new THREE.BoxGeometry(.05,.13,.22),tail,-1.35,.66,z*.4);
  const p=add(g,new THREE.PlaneGeometry(.46,.46),new THREE.MeshBasicMaterial({map:dig(n),transparent:true,toneMapped:false}),.07,.53,z*.592);p.castShadow=false;if(z<0)p.rotation.y=Math.PI}
 add(g,new THREE.BoxGeometry(.06,.1,1.12),steel,1.36,.36);add(g,new THREE.BoxGeometry(.06,.1,1.12),steel,-1.36,.36);
 for(const x of[-.78,.8])for(const z of[-1,1]){const a=add(g,cyl(.28,.28,.2),blk,x,.28,z*.53);a.rotation.x=Math.PI/2;const h=add(g,cyl(.18,.18,.22),steel,x,.28,z*.53);h.rotation.x=Math.PI/2;for(let i=0;i<5;i++){const q=i*1.257,o=add(g,cyl(.035,.035,.225,14),blk,x+Math.cos(q)*.11,.28+Math.sin(q)*.11,z*.53);o.rotation.x=Math.PI/2}}
 return g};
const train=(color)=>{const g=new THREE.Group(),m=paint(color),w=std(0xf4f6fb,{roughness:.35});
 const wheels=(x)=>{for(const q of[-.42,0,.42])for(const z of[-1,1]){const a=add(g,cyl(.19,.19,.12),blk,x+q,.19,z*.42);a.rotation.x=Math.PI/2}add(g,new THREE.BoxGeometry(1.3,.16,.7),blk,x,.3)};
 // голова
 ex(g,[[-1.6,.36],[1.75,.36],[2.15,.5,2.05,.75],[1.5,1.45],[1.38,1.6,1.1,1.6],[-1.6,1.6]],1.2,m,.09);
 ex(g,[[1.52,1.5],[1.98,.98],[1.86,.92],[1.36,1.48]],.9,glass,.03).position.x=.045;
 add(g,new THREE.BoxGeometry(3.1,.14,1.22),w,-.05,.62);for(const z of[-1,1]){add(g,new THREE.SphereGeometry(.09,20,14),lamp,2.05,.62,z*.36);for(let i=0;i<3;i++)add(g,new THREE.BoxGeometry(.56,.36,.02),glass,.75-i*.78,1.12,z*.6)}wheels(1);wheels(-.95);
 for(let k=1;k<3;k++){const X=-3.45*k-.05;ex(g,[[X-1.6,.36],[X+1.6,.36],[X+1.6,1.6],[X-1.6,1.6]],1.2,m,.09);add(g,new THREE.BoxGeometry(3.26,.14,1.22),w,X,.62);for(const z of[-1,1])for(let i=0;i<4;i++)add(g,new THREE.BoxGeometry(.52,.36,.02),glass,X+1.12-i*.75,1.12,z*.6);wheels(X+.95);wheels(X-.95);add(g,new THREE.BoxGeometry(.3,1,.8),blk,X+1.72,.95)}
 g.children.forEach(o=>o.position.x+=3.2);return g};

const limb=(g,a,b,r,m)=>{const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),d=B.clone().sub(A),o=add(g,new THREE.CapsuleGeometry(r,d.length(),8,16),m);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());return o};
const skin=std(0xf0b995,{roughness:.7}),hair=std(0x4a2c1d,{roughness:.9}),jeans=std(0x39406e,{roughness:.8}),shoe=std(0xf4f6fb),cloth=c=>std(c,{roughness:.75});
const head=(g,x,y,cap,c)=>{add(g,new THREE.SphereGeometry(.2,32,24),skin,x,y);for(const z of[-1,1])add(g,new THREE.SphereGeometry(.024,12,10),blk,x+.18,y+.02,z*.075);add(g,new THREE.SphereGeometry(.03,12,10),skin,x+.205,y-.03,0);
 if(cap){const h=add(g,new THREE.SphereGeometry(.225,32,16,0,7,0,1.5),paint(c),x-.01,y+.05);h.scale.y=.95;add(g,cyl(.245,.245,.03),paint(c),x+.03,y+.06).scale.x=1.15}
 else{const h=add(g,new THREE.SphereGeometry(.215,32,16,0,7,0,1.45),hair,x-.025,y+.03);h.rotation.z=.35}};
const box=(g,x,y,z,w,h,d,m,b=.05)=>{const o=ex(g,[[-w/2+b,-h/2+b],[w/2-b,-h/2+b],[w/2-b,h/2-b],[-w/2+b,h/2-b]],d,m,b);o.position.set(x,y,z);return o};
const wheel=(g,x,z,r=.28)=>{const a=add(g,cyl(r,r,.2),blk,x,r,z);a.rotation.x=Math.PI/2;const h=add(g,cyl(r*.6,r*.6,.22),steel,x,r,z);h.rotation.x=Math.PI/2};
const M={bus(c){const g=new THREE.Group(),m=paint(c),w=std(0xf4f6fb,{roughness:.35});box(g,0,1.02,0,4.3,1.5,1.25,m,.12);box(g,0,.62,0,4.32,.12,1.27,w,.02);
  for(const z of[-1,1]){for(let i=0;i<5;i++)add(g,new THREE.BoxGeometry(.66,.5,.02),glass,-1.7+i*.74,1.28,z*.63);add(g,new THREE.BoxGeometry(.5,1.05,.02),glass,1.78,.98,z*.632);wheel(g,-1.3,z*.56,.3);wheel(g,1.2,z*.56,.3);add(g,new THREE.SphereGeometry(.09,20,14),lamp,2.13,.5,z*.42)}
  add(g,new THREE.BoxGeometry(.03,.72,1.05),glass,2.15,1.2,0);add(g,new THREE.BoxGeometry(.05,.16,1.15),blk,2.15,.34,0);box(g,-.4,1.82,0,1.4,.16,.8,w,.04);return g},
 truck(c){const g=new THREE.Group(),m=paint(c),w=std(0xf4f6fb,{roughness:.4});box(g,-.75,1.15,0,2.7,1.5,1.25,w,.05);for(const z of[-1,1])add(g,new THREE.BoxGeometry(2.5,.2,.01),m,-.75,1.1,z*.63);
  ex(g,[[.75,.4],[1.9,.4],[1.95,.95],[1.7,1.6],[.75,1.6]],1.15,m,.08);ex(g,[[1.72,1.52],[1.96,1],[1.9,.98],[1.64,1.5]],.95,glass,.03).position.x=.07;for(const z of[-1,1]){add(g,new THREE.BoxGeometry(.5,.4,.02),glass,1.32,1.22,z*.585);wheel(g,-1.5,z*.52,.3);wheel(g,-.8,z*.52,.3);wheel(g,1.4,z*.52,.3);add(g,new THREE.SphereGeometry(.08,20,14),lamp,2.02,.62,z*.4)}
  add(g,new THREE.BoxGeometry(3.7,.14,.8),blk,-.1,.36);return g},
 bike(c){const g=new THREE.Group(),m=paint(c),t=cloth(c);for(const x of[-.62,.62]){add(g,new THREE.TorusGeometry(.36,.035,14,60),blk,x,.4,0);add(g,new THREE.TorusGeometry(.325,.012,8,60),steel,x,.4,0);for(let i=0;i<8;i++){const q=i*Math.PI/8;limb(g,[x-Math.cos(q)*.32,.4-Math.sin(q)*.32,0],[x+Math.cos(q)*.32,.4+Math.sin(q)*.32,0],.005,steel)}}
  const P=(a,b,r=.028)=>limb(g,a,b,r,m);P([-.62,.4,0],[-.05,.38,0]);P([-.05,.38,0],[-.22,.92,0]);P([-.62,.4,0],[-.2,.85,0],.02);P([-.05,.38,0],[.45,.88,0]);P([-.2,.84,0],[.43,.9,0]);P([.42,1.05,0],[.62,.4,0]);limb(g,[.5,1.08,-.22],[.5,1.08,.22],.022,blk);box(g,-.24,.97,0,.3,.07,.16,blk,.03);
  const cr=add(g,cyl(.09,.09,.03),steel,-.05,.38,.06);cr.rotation.x=Math.PI/2;
  for(const [z,kx,ky,fx,fy] of[[.1,.22,.78,.08,.26],[-.1,.12,.92,-.16,.52]]){limb(g,[-.2,1.05,z],[kx,ky,z],.075,jeans);limb(g,[kx,ky,z],[fx,fy,z],.055,jeans);limb(g,[fx-.03,fy-.05,z],[fx+.12,fy-.05,z],.045,shoe)}
  limb(g,[-.2,1.08,0],[.1,1.48,0],.16,t);for(const z of[-1,1]){limb(g,[.12,1.5,z*.17],[.28,1.24,z*.23],.05,t);limb(g,[.28,1.24,z*.23],[.49,1.13,z*.2],.04,skin)}head(g,.24,1.84,1,c);return g},
 walk(c){const g=new THREE.Group(),t=cloth(c);for(const [z,kx,ky,fx,fy] of[[.1,.18,.5,.28,.1],[-.1,-.02,.48,-.3,.16]]){limb(g,[0,.92,z],[kx,ky,z],.085,jeans);limb(g,[kx,ky,z],[fx,fy,z],.065,jeans);limb(g,[fx-.02,fy-.05,z],[fx+.14,fy-.04,z],.05,shoe)}
  limb(g,[0,.98,0],[.05,1.38,0],.19,t);for(const [z,x1,x2] of[[1,-.16,-.06],[-1,.2,.36]]){limb(g,[.04,1.42,z*.2],[x1,1.16,z*.26],.055,t);limb(g,[x1,1.16,z*.26],[x2,.96,z*.26],.045,skin)}box(g,-.24,1.2,0,.24,.46,.34,std(0xffc629,{roughness:.8}),.07);head(g,.09,1.82);return g},
 worker(c){const g=new THREE.Group(),t=cloth(c);for(const z of[-1,1]){limb(g,[0,.9,z*.12],[.02,.16,z*.13],.09,jeans);limb(g,[0,.06,z*.13],[.14,.06,z*.13],.06,blk)}
  limb(g,[0,.98,0],[.03,1.38,0],.2,t);limb(g,[.02,1.42,.2],[.2,1.16,.27],.06,t);limb(g,[.2,1.16,.27],[.46,1.26,.2],.045,skin);limb(g,[.02,1.42,-.2],[.14,1.14,-.26],.06,t);limb(g,[.14,1.14,-.26],[.4,1.16,-.14],.045,skin);
  const k=new THREE.Group();k.position.set(.52,1.3,.12);g.add(k);const ge=add(k,cyl(.17,.17,.08,40),steel);ge.rotation.x=Math.PI/2;for(let i=0;i<8;i++){const q=i*Math.PI/4,o=add(k,new THREE.BoxGeometry(.08,.08,.08),steel,Math.cos(q)*.19,Math.sin(q)*.19);o.rotation.z=q}const ho=add(k,cyl(.07,.07,.085,30),blk);ho.rotation.x=Math.PI/2;head(g,.06,1.82,1,0xffc629);return g},
 printer(c){const g=new THREE.Group(),m=paint(c),w=std(0xffffff,{roughness:.8});box(g,0,.42,0,1.7,.62,1.2,m,.09);box(g,-.05,.82,-.05,1.45,.22,.95,std(0x2a2f4a,{roughness:.4}),.05);const p=add(g,new THREE.BoxGeometry(.95,.9,.02),w,-.05,1.25,-.3);p.rotation.x=-.25;const q=add(g,new THREE.BoxGeometry(.95,.02,.75),w,-.05,.3,.85);q.rotation.x=.12;for(let i=0;i<4;i++){const l=add(g,new THREE.BoxGeometry(.7-(i%2)*.18,.004,.05),std(0x9aa3c4),-.05-(i%2)*.09,.33-i*.015,.72+i*.12);l.rotation.x=.12}add(g,new THREE.BoxGeometry(1.1,.06,.02),blk,-.05,.38,.605);for(let i=0;i<3;i++)add(g,cyl(.045,.045,.03),[lamp,tail,steel][i],.45+i*.13,.95,.2);return g}};
return { car, train, ...M };
};
