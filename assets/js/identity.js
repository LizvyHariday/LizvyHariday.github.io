/* Identidad y movimiento. Usa L (idioma), tx, UI y jump, definidos en index.html */
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const q=s=>document.querySelector(s),TAU=Math.PI*2;
document.documentElement.classList.add('js');

/* ===== PROGRAMAS DEL ENGRANE: edita aquí. tex = grabado de la esfera (0 a 10); go = [proyecto, English, Español] ===== */
const STOPS=[
 {n:"SOLIDWORKS",tex:5,p:["CAD, assemblies and structural simulation. CSWP, CSWA-S and CSWA certified.","CAD, ensambles y simulación estructural. Certificaciones CSWP, CSWA-S y CSWA."],go:[["autoplastek","Karakuri conveyor","Banda karakuri"],["meta","Metamaterials","Metamateriales"]]},
 {n:"ANSYS Fluent",tex:4,p:["CFD for ventilation, internal flow and heat transfer.","CFD para ventilación, flujo interno y transferencia de calor."],go:[["kanut","Kanut ventilation","Ventilación Kanut"]]},
 {n:"MATLAB",tex:1,p:["Finite-element formulation and machine-element calculations.","Formulación de elemento finito y cálculo de elementos de máquinas."],go:[["dual","Machine elements","Elementos de máquinas"]]},
 {n:"Python",tex:0,p:["Calculation engine of the pasteurization simulator, with CoolProp.","Motor de cálculo del simulador de pasteurización, con CoolProp."],go:[["modelo","Grupo Modelo","Grupo Modelo"]]},
 {n:"EES",tex:8,p:["Mass and energy balances and sensitivity analysis.","Balances de masa y energía y análisis de sensibilidad."],go:[["modelo","Grupo Modelo","Grupo Modelo"]]},
 {n:"Power BI",tex:9,p:["Dashboard to monitor part quality in a grinding process.","Tablero para dar seguimiento a la calidad de piezas rectificadas."],go:[["cat","Caterpillar","Caterpillar"]]},
 {n:"Power Apps",tex:2,p:["Shop-floor data capture connected to SharePoint and Power BI.","Captura de datos en piso conectada a SharePoint y Power BI."],go:[["cat","Caterpillar","Caterpillar"]]},
 {n:"MSC ADAMS",tex:6,p:["Dynamic simulation of mechanisms.","Simulación dinámica de mecanismos."],go:[["autoplastek","Karakuri conveyor","Banda karakuri"]]},
 {n:"Mastercam",tex:3,p:["CAM toolpaths for machined parts.","Trayectorias CAM para piezas maquinadas."],go:[["dual","Machine elements","Elementos de máquinas"]]},
 {n:"Excel",tex:9,p:["Engineering calculations, data cleaning and analysis.","Cálculos de ingeniería, limpieza y análisis de datos."],go:[["cat","Caterpillar","Caterpillar"],["modelo","Grupo Modelo","Grupo Modelo"]]},
 {n:"Word",tex:2,p:["Technical reports and project documentation.","Reportes técnicos y documentación de proyectos."],go:[["dual","Machine elements","Elementos de máquinas"],["autoplastek","Karakuri conveyor","Banda karakuri"]]},
 {n:"SAP",tex:3,p:["ERP for materials and production data.","ERP para datos de materiales y producción."],go:[["cat","Caterpillar","Caterpillar"]]},
 {n:"Unity",tex:6,p:["Educational game development with Junior Achievement.","Desarrollo de un videojuego educativo con Junior Achievement."],go:[["sgames","Scientific Games","Scientific Games"]]},
 {n:"C++",tex:1,p:["Microcontroller programming for sensors and data acquisition.","Programación de microcontroladores para sensores y adquisición de datos."],go:[["stle","STLE tribology","Tribología STLE"]]},
 {n:"Arduino",tex:10,p:["Sensors and signal acquisition for lab tests.","Sensores y adquisición de señales para pruebas de laboratorio."],go:[["stle","STLE tribology","Tribología STLE"]]}
];
/* ===== TARJETA: reverso ===== */
const BULLETS=[
 ["<b>Caterpillar</b> · Manufacturing Engineering Intern, 2026","<b>Caterpillar</b> · Practicante de manufactura, 2026"],
 ["<b>Metamaterials Lab</b> · Research assistant, 2026","<b>Lab. de Metamateriales</b> · Asistente de investigación, 2026"],
 ["<b>Tribology for EV motors</b> · Presented at STLE 2026","<b>Tribología para motores eléctricos</b> · STLE 2026"],
 ["<b>Grupo Modelo</b> · 1st place, Expo Ingenierías 2026","<b>Grupo Modelo</b> · 1er lugar, Expo Ingenierías 2026"],
 ["<b>B-Racing</b> · Electratón 2024 season champions","<b>B-Racing</b> · Campeones Electratón 2024"]
];

/* ---------- engranes y rodamientos (SVG) ---------- */
const pt=(r,a)=>(r*Math.cos(a)).toFixed(1)+' '+(r*Math.sin(a)).toFixed(1);
function gear(N,m,spokes){ // N dientes, módulo m; devuelve trazo centrado en 0,0
  const R=N*m/2,ro=R+m*.9,rf=R-m*1.1,p=TAU/N;let d='';
  for(let i=0;i<N;i++){const a=i*p;d+=(i?'L':'M')+pt(rf,a-p*.32)+'L'+pt(R,a-p*.24)+'L'+pt(ro,a-p*.12)+'L'+pt(ro,a+p*.12)+'L'+pt(R,a+p*.24)+'L'+pt(rf,a+p*.32)}
  let o=`<path class="fillg" d="${d}Z"/><circle r="${rf*.86}"/><circle r="${rf*.24}"/><circle r="${rf*.13}"/>`;
  for(let i=0;i<spokes;i++)o+=`<circle r="${rf*.17}" cx="${rf*.55*Math.cos(i*TAU/spokes)}" cy="${rf*.55*Math.sin(i*TAU/spokes)}"/>`;
  return o}
function bearing(R,n){const rb=R*.13;return `<circle r="${R}"/><circle r="${R*.88}"/><circle r="${R*.58}"/><circle r="${R*.46}"/><g data-b>${[...Array(n)].map((_,i)=>`<circle class="${i?'':'hot'}" r="${rb}" cx="${R*.73*Math.cos(i*TAU/n)}" cy="${R*.73*Math.sin(i*TAU/n)}"/>`).join('')}</g>`}
q('#wm').innerHTML=`<g transform="translate(200 200)">${gear(28,12,0)}<g>${bearing(112,11)}</g></g>`;

const bg=q('#bg');let parts=[];
function buildBg(){
  const w=innerWidth,h=innerHeight,m=w<700?9:13,k=w<700?.72:1;
  const chain=[{N:44,x:w-40,y:h*.30},{N:20,f:Math.PI*.80},{N:30,f:Math.PI*.42}];
  chain.forEach((g,i)=>{if(i){const a=chain[i-1],D=(a.N+g.N)*m*k/2;g.x=a.x+D*Math.cos(g.f);g.y=a.y+D*Math.sin(g.f)}});
  const left=[{N:36,x:-30,y:h*.86},{N:16,f:-Math.PI*.22}];
  left.forEach((g,i)=>{if(i){const a=left[0],D=(a.N+g.N)*m*k/2;g.x=a.x+D*Math.cos(g.f);g.y=a.y+D*Math.sin(g.f)}});
  let wave='';for(let j=0;j<9;j++){let d='';for(let x=0;x<=w;x+=40)d+=(x?'L':'M')+x+' '+(h*.55+j*15+Math.sin(x/190+j*.22)*(46-j*3)).toFixed(1);wave+=`<path opacity=".35" d="${d}"/>`}
  const all=[chain,left];
  bg.innerHTML=`<svg>${wave}${all.flat().map(g=>`<g data-g>${gear(g.N,m*k,g.N>25?6:0)}</g>`).join('')}<g data-r transform="translate(${w*.07} ${h*.2})">${bearing(w<700?60:104,10)}</g></svg>`;
  const el=[...bg.querySelectorAll('[data-g]')];let i=0;all.forEach(c=>c.forEach(g=>g.el=el[i++]));parts=all;turn(ang)}
let ang=0,bgv=0,last=scrollY;
function turn(a){
  parts.forEach((c,ci)=>{let th=ci?-a*.8:a;c.forEach((g,i)=>{if(i){const p=c[i-1];th=g.f+Math.PI-(TAU/g.N)*(.5-(g.f-th)*p.N/TAU)}g.el.setAttribute('transform',`translate(${g.x} ${g.y}) rotate(${th*180/Math.PI})`)})});
  const b=bg.querySelector('[data-b]');if(b)b.setAttribute('transform',`rotate(${a*150})`)}
buildBg();let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw||innerWidth>700){rw=innerWidth;buildBg()}});

/* ---------- avance de lectura, menú activo, aparición ---------- */
const links=[...document.querySelectorAll('.links a')];
const secs=links.map(a=>q(a.getAttribute('href')));
function onScroll(){const H=document.documentElement.scrollHeight-innerHeight;q('#prog').style.transform=`scaleX(${H?scrollY/H:0})`;
  let c=-1;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.4)c=i});links.forEach((a,i)=>a.classList.toggle('on',i===c))}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const rvio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rvio.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
function reveal(now){document.querySelectorAll('.sh,.proj,.job,.lead-card,.vcard,.sth,.stg,#recogGrid,.honors,#certGrid,.skd,.hero-photo,.cardcol').forEach(e=>{if(e.classList.contains('rv'))return;e.classList.add('rv');if(now)e.classList.add('in');else rvio.observe(e)})}
if(!calm)reveal(false);
new MutationObserver(()=>{if(!calm)reveal(true)}).observe(document.body,{childList:true,subtree:true});

/* ---------- tarjeta ---------- */
const card=q('#bcard');
function flip(){const f=card.classList.toggle('flip');card.setAttribute('aria-pressed',f)}
card.onclick=flip;q('#flipb').onclick=flip;
card.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();flip()}};
if(!calm){card.onpointermove=e=>{if(e.pointerType==='touch')return;const r=card.getBoundingClientRect();card.style.setProperty('--ty',((e.clientX-r.left)/r.width-.5)*16+'deg');card.style.setProperty('--tx',-((e.clientY-r.top)/r.height-.5)*12+'deg')};
card.onpointerleave=()=>{card.style.setProperty('--ty','0deg');card.style.setProperty('--tx','0deg')}}

/* ---------- esfera ---------- */
const n=STOPS.length,step=TAU/n,stage=q('#stage'),orbit=q('#orbit');
let cur=0,rot=-cur*step,target=rot,vel=0,drag=null,tilt=0,used=false,setTex=()=>{};
q('#oticks').innerHTML=STOPS.map((_,i)=>`<button data-o="${i}"><i></i></button>`).join('');
function paint(dir){const s=STOPS[cur],o=q('#ostop');o.className='ostop'+(dir<0?' l':'');
  o.innerHTML=`<div class="big">${window.progIcon?progIcon(s.n):''}<span>${s.n}</span></div><p>${tx(s.p)}</p><div class="ogo">${s.go.map(g=>`<a href="#p-${g[0]}" data-jump="${g[0]}">${g[1+L]} →</a>`).join('')}</div>`;
  document.querySelectorAll('.oticks button').forEach((b,i)=>{b.classList.toggle('on',i===cur);b.setAttribute('aria-label',STOPS[i].n);b.setAttribute('aria-current',i===cur)});
  stage.setAttribute('aria-label',(L?'Programas que manejo. Usa las flechas para girar. ':'Software I use. Use the arrow keys to rotate. ')+s.n);setTex(cur)}
const near=()=>((Math.round(-rot/step)%n)+n)%n;
function go(d){used=true;stage.classList.add('used');target=Math.round(target/step)*step-d*step;if(calm||orbit.classList.contains('flat')){rot=target}const i=((cur+d)%n+n)%n;cur=i;paint(d)}
q('#oprev').onclick=()=>go(-1);q('#onext').onclick=()=>go(1);
q('#oticks').onclick=e=>{const b=e.target.closest('[data-o]');if(!b)return;let d=+b.dataset.o-cur;if(d>n/2)d-=n;if(d<-n/2)d+=n;if(d)go(d)};
stage.onkeydown=e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)}if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}};
stage.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,t:performance.now()};vel=0;stage.setPointerCapture(e.pointerId);stage.classList.add('grab','used');used=true};
stage.onpointermove=e=>{if(!drag)return;const dx=(e.clientX-drag.x)/stage.clientWidth*3.6;rot+=dx;target=rot;vel=dx;tilt=Math.max(-.35,Math.min(.35,tilt+(e.clientY-drag.y)/500));drag.x=e.clientX;drag.y=e.clientY;const i=near();if(i!==cur){const d=dx<0?1:-1;cur=i;paint(d)}};
const up=()=>{if(!drag)return;drag=null;stage.classList.remove('grab');target=Math.round((rot+vel*7)/step)*step;const i=((Math.round(-target/step)%n)+n)%n;if(i!==cur){cur=i;paint(vel<0?1:-1)}};
stage.onpointerup=up;stage.onpointercancel=up;
document.addEventListener('langchange',()=>{paint(1);list()});
function list(){q('#cardlist').innerHTML=BULLETS.map(b=>`<li>${tx(b)}</li>`).join('')}
list();paint(1);

let draw=()=>{};
try{(function(){
  const T=THREE,cv=q('#sphere'),R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  R.setPixelRatio(Math.min(devicePixelRatio,2));R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;
  const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,50);
  // entorno de estudio para reflejos metálicos
  const env=new T.Scene();env.background=new T.Color(0x17150d);
  const box=(c,i,x,y,z,w,h)=>{const b=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));b.position.set(x,y,z);b.lookAt(0,0,0);env.add(b)};
  box(0xfff4d6,9,0,7,3,8,3);box(0xf3ead0,6,-7,2,3,2.4,7);box(0xd3a262,5,7,0,2,2,6);box(0x9c9464,2,0,-6,4,10,3);
  const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(env,.03).texture;
  const key=new T.DirectionalLight(0xfff1d8,1.6);key.position.set(-3,5,5);sc.add(key);
  const mat=(c,m,r)=>new T.MeshStandardMaterial({color:c,metalness:m,roughness:r});
  const steel=mat(0xbdb696,.95,.3),dark=mat(0x7a7347,.85,.4),bronze=mat(0xf0bd78,.9,.3);
  const rig=new T.Group(),spin=new T.Group();rig.add(spin);sc.add(rig);
  // aro exterior dentado
  const N=52,Rp=2.86,sh=new T.Shape();
  for(let i=0;i<N;i++){const a=i*TAU/N,p=TAU/N;[[Rp-.1,-.32],[Rp+.1,-.15],[Rp+.1,.15],[Rp-.1,.32]].forEach(([r,f],j)=>sh[i+j?'lineTo':'moveTo'](r*Math.cos(a+f*p),r*Math.sin(a+f*p)))}
  const hole=new T.Path();hole.absarc(0,0,2.06,0,TAU,true);sh.holes.push(hole);
  const gg=new T.ExtrudeGeometry(sh,{depth:.36,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:2,curveSegments:72});gg.translate(0,0,-.18);gg.rotateX(Math.PI/2);
  const outer=new T.Mesh(gg,dark);spin.add(outer);
  const lathe=pts=>new T.LatheGeometry(pts.map(a=>new T.Vector2(...a)),96);
  spin.add(new T.Mesh(lathe([[1.36,-.15],[1.5,-.15],[1.45,0],[1.5,.15],[1.36,.15],[1.36,-.15]]),steel));
  // un balín por programa
  const bg8=new T.SphereGeometry(.25,40,28),balls=STOPS.map((_,i)=>{const b=new T.Mesh(bg8,mat(0xcfc8a8,1,.16)),a=i*step;b.position.set(1.76*Math.sin(a),0,1.76*Math.cos(a));spin.add(b);return b});
  // nombres grabados en la cara del engrane
  const plate=new T.Mesh(new T.RingGeometry(2.07,2.76,128),new T.MeshBasicMaterial({transparent:true,toneMapped:false}));plate.rotation.x=-Math.PI/2;plate.position.y=.212;spin.add(plate);
  const lc=document.createElement('canvas');lc.width=lc.height=2048;const lt=new T.CanvasTexture(lc);lt.colorSpace=T.SRGBColorSpace;lt.anisotropy=R.capabilities.getMaxAnisotropy();plate.material.map=lt;
  const K=1024/2.76;let lit=-1;
  function letter(on){lit=on;const x=lc.getContext('2d');x.clearRect(0,0,2048,2048);x.beginPath();x.arc(1024,1024,2.69*K,0,TAU);x.arc(1024,1024,2.13*K,0,TAU,true);x.fillStyle='#211e11';x.fill();x.lineWidth=5;x.strokeStyle='#8d7443';for(const r of[2.69,2.13]){x.beginPath();x.arc(1024,1024,r*K,0,TAU);x.stroke()}x.textAlign='center';x.textBaseline='middle';
    STOPS.forEach((s,i)=>{x.font=(i===on?'600 ':'500 ')+Math.round(.31*K)+'px Jost, sans-serif';x.fillStyle=i===on?'#ffc273':'#efeada';
      const r=2.41*K,g=3,W=[...s.n].map(c=>x.measureText(c).width+g),tot=W.reduce((a,b)=>a+b,0),k=Math.min(1,step*r*.9/tot);let u=-tot*k/2;
      [...s.n].forEach((c,j)=>{const a=i*step+(u+W[j]*k/2)/r;u+=W[j]*k;x.save();x.translate(1024+r*Math.sin(a),1024+r*Math.cos(a));x.rotate(-a);x.scale(k,1);x.fillText(c,0,0);x.restore()});
      const m=(i+.5)*step;x.beginPath();x.arc(1024+r*Math.sin(m),1024+r*Math.cos(m),7,0,TAU);x.fillStyle='#d3a262';x.fill()});lt.needsUpdate=true}
  letter(cur);if(document.fonts)document.fonts.load('600 60px Jost').then(()=>letter(cur));
  // esfera central con textura por etapa
  const texs=[],TW=1024,TH=512;
  function tex(i){if(texs[i])return texs[i];const c=document.createElement('canvas');c.width=TW;c.height=TH;const x=c.getContext('2d');x.fillStyle='#8a845a';x.fillRect(0,0,TW,TH);x.strokeStyle='#262312';x.lineWidth=4;x.lineCap='round';x.beginPath();
    const mv=(a,b)=>x.moveTo(a,b),ln=(a,b)=>x.lineTo(a,b);
    if(i===0){for(let u=-TH;u<TW+TH;u+=64){mv(u,TH);ln(u+TH/2,TH/2);ln(u,0)}}
    if(i===1){for(let r=14;r<250;r+=22)for(const cx of[0,256,512,768,1024]){mv(cx+r*.5,256);x.ellipse(cx,256,r*.5,r,0,0,TAU)}}
    if(i===2){for(let u=0;u<TW;u+=64)for(let v=32;v<TH;v+=64){x.rect(u+7,v+7,50,50);x.rect(u+22,v+22,20,20)}}
    if(i===3){x.lineWidth=2;for(let v=20;v<TH;v+=9){mv(0,v);ln(TW,v)}x.stroke();x.beginPath();x.lineWidth=22;x.strokeStyle='#d3a262';mv(0,300);ln(TW,300);x.stroke();x.beginPath()}
    if(i===4){for(let v=10;v<TH;v+=26){for(let u=0;u<=TW;u+=8)ln(u,v+Math.sin(u*TAU/256+v/90)*24);mv(0,v+26)}}
    if(i===5){for(let v=0;v<TH;v+=64){mv(0,v);ln(TW,v);for(let u=0;u<TW;u+=128){const o=(v/64%2)*64;mv(u+o,v);ln(u+o+64,v+64);mv(u+o,v);ln(u+o-64,v+64)}}}
    if(i===6){for(let v=60;v<TH-40;v+=78){for(let u=0;u<TW;u+=64){ln(u,v+44);ln(u+10,v);ln(u+32,v);ln(u+42,v+44);ln(u+64,v+44)}mv(0,v+78+44)}}
    if(i===7){const s=37,h=s*Math.sqrt(3);for(let c2=0;c2<TW/(s*1.5);c2++)for(let r=0;r<TH/h+1;r++){const cx=c2*TW/18,cy=r*h+(c2%2)*h/2;for(let k=0;k<=6;k++){const a=k*TAU/6;(k?ln:mv)(cx+s*Math.cos(a),cy+s*Math.sin(a))}}}
    if(i===8){for(let v=-40;v<TH+40;v+=34){for(let u=0;u<=TW;u+=64)ln(u,v+(u/64%2)*34);mv(0,v+34)}}
    if(i===9){for(let u=0,k=0;u<TW;u+=42.667,k++){const h=70+((k*53)%11)*24;x.rect(u+7,420-h,28,h)}mv(0,432);ln(TW,432)}
    if(i===10){for(let u=0,k=0;u<TW;u+=64,k++){const v=90+(k*97)%150,w=300+(k*61)%130;mv(u+20,v);ln(u+20,v+60);ln(u+52,v+92);ln(u+52,w);x.moveTo(u+29,v-9);x.arc(u+20,v-9,9,0,TAU);x.moveTo(u+61,w+9);x.arc(u+52,w+9,9,0,TAU)}}
    x.stroke();const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return texs[i]=t}
  const mk=()=>new T.MeshStandardMaterial({metalness:.72,roughness:.34,transparent:true});
  const sg=new T.SphereGeometry(1.3,72,48),sA=new T.Mesh(sg,mk()),sB=new T.Mesh(sg,mk());sA.material.transparent=false;sB.scale.setScalar(1.002);
  const put=(m,i)=>{m.material.map=tex(i);m.material.bumpMap=tex(i);m.material.bumpScale=1.6;m.material.needsUpdate=true};
  put(sA,STOPS[cur].tex);sB.visible=false;rig.add(sA,sB);let fade=1,shown=STOPS[cur].tex;
  setTex=k=>{if(k!==lit)letter(k);const i=STOPS[k].tex;if(i===shown)return;if(fade<1){put(sA,shown)}put(sB,i);sB.material.opacity=0;sB.visible=true;fade=0;shown=i};
  function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;const f=Math.tan(16*Math.PI/180),d=Math.max(3.08/(f*cam.aspect),2.62/f)+.75;cam.position.set(0,0,d);cam.lookAt(0,0,0);cam.updateProjectionMatrix()}
  new ResizeObserver(size).observe(stage);size();
  draw=(dt,t)=>{
    if(!drag){const k=calm?1:1-Math.exp(-dt*5.5);rot+=(target-rot)*k;tilt*=Math.exp(-dt*2.5)}
    spin.rotation.y=rot;sA.rotation.y=sB.rotation.y=rot*1.5+(calm?0:t*.1);
    rig.rotation.x=.74+tilt+(calm?0:Math.sin(t*.7)*.025);rig.rotation.z=-.07+(calm?0:Math.sin(t*.5)*.02);
    balls.forEach((b,i)=>{const a=i===cur?1:0,s=b.scale.x+((a?1.3:1)-b.scale.x)*Math.min(1,dt*8);b.scale.setScalar(s);b.material.color.lerp(a?bronze.color:steel.color,Math.min(1,dt*8));b.position.y+=((a?.16:0)-b.position.y)*Math.min(1,dt*8)});
    if(fade<1){fade=Math.min(1,fade+dt/(calm?.001:.7));sB.material.opacity=fade;if(fade===1){put(sA,shown);sB.visible=false}}
    R.render(sc,cam)};
})()}catch(e){orbit.classList.add('flat')}

/* ---------- ciclo de animación ---------- */
let seen=true,pt0=0,acc=0,hov=false;new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(stage);
orbit.addEventListener('pointerenter',()=>hov=true);orbit.addEventListener('pointerleave',()=>hov=false);
orbit.addEventListener('focusin',()=>used=true);
function loop(ms){const t=ms/1000,dt=Math.min(.05,t-pt0||.016);pt0=t;
  if(!calm){const dy=scrollY-last;last=scrollY;bgv+=(dy*.0011-bgv)*.18;ang+=bgv+dt*.02;turn(ang)}
  if(seen){if(!used&&!calm&&!hov&&(acc+=dt)>5){acc=0;go(1);used=false;stage.classList.remove('used')}draw(dt,t)}
  requestAnimationFrame(loop)}
requestAnimationFrame(loop);
}
