/* The 8 Gates as a real corridor. Scroll moves the camera; the pointer leans it. */
window.OPUS3D=(el,GATES,onFail)=>{
const T=window.THREE,cv=el.querySelector('canvas'),hs=el.querySelector('.hs');let R;
try{R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'})}catch{onFail();return}
const COL=['#4A1037','#7A1745','#A81F42','#C92F1C','#FF5A1F','#FF8424','#FFB71B','#FFD86B'],N=8,GAP=9,BG=['#4A1037','#7A1745','#C92F1C','#FF8424','#FFE9B0'].map(c=>new T.Color(c));
const S=new T.Scene(),C=new T.PerspectiveCamera(52,1,.1,200);S.background=BG[0].clone();
const path=(w,h,x,y)=>{const s=new T.Shape();[[-w,0],[-w,h],[w,h],[w,0],[x,0],[x,y],[-x,y],[-x,0]].forEach((p,i)=>i?s.lineTo(...p):s.moveTo(...p));return s};const s=path(70,60,4.05,6.25);
const geo=new T.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:false});const world=new T.Group(),mir=new T.Group();
COL.forEach((c,i)=>{const f=new T.MeshBasicMaterial({color:c}),k=new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i<3?.55:.72)}),m=new T.Mesh(geo,[f,k]);m.position.z=-i*GAP;world.add(m);
 const g=new T.Mesh(geo,[f,k].map(x=>{const y=x.clone();y.side=T.DoubleSide;return y}));g.position.z=-i*GAP;g.scale.y=-1;mir.add(g)});
S.add(world,mir);
const floor=new T.Mesh(new T.PlaneGeometry(80,140),new T.MeshBasicMaterial({color:'#4A1037',transparent:true,opacity:.74}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,-40);S.add(floor);
const door=new T.Mesh(new T.PlaneGeometry(200,120),new T.MeshBasicMaterial({color:'#FFE9B0'}));door.position.z=-N*GAP-2;S.add(door);
/* small gates drifting in the corridor */
const n=innerWidth<820?50:110,mg=new T.ExtrudeGeometry(path(5.2,7.4,4.05,6.25),{depth:.8,bevelEnabled:false}),bits=new T.InstancedMesh(mg,new T.MeshBasicMaterial(),n),M=new T.Object3D(),seed=[];
for(let i=0;i<n;i++){const a=i*2.399,r=1.6+(i*37%100)/100*2.1;seed.push([Math.cos(a)*r*1.05,1+(i*53%100)/100*4.6,-3-(i/n)*(N*GAP-5),.018+(i*17%10)/10*.03,a]);bits.setColorAt(i,new T.Color(['#FFD86B','#FF7BAC','#fff','#FF8424'][i%4]))}S.add(bits);
let W=0,H=0,mx=0,my=0,lx=0,ly=0,z=9,first=true;const small=()=>W<=820;
const size=()=>{W=hs.clientWidth;H=hs.clientHeight;if(!W)return;R.setPixelRatio(Math.min(devicePixelRatio||1,W<820?1.5:1.75));R.setSize(W,H,false);C.aspect=W/H;C.fov=W/H<.8?74:52};
const prog=()=>Math.min(1,Math.max(0,(70-el.getBoundingClientRect().top)/(el.offsetHeight-innerHeight)));
const tmp=new T.Color();
function draw(time){const p=prog(),f=Math.min(1,Math.max(0,(p-.03)/.85)),z0=small()?16.5:10.5,tz=z0-f*(z0+N*GAP-3.5);z=first||window.OPUS_STILL?tz:z+(tz-z)*.16;first=false;lx+=(mx-lx)*.06;ly+=(my-ly)*.06;
 const k=Math.min(1,p/.09),e=k*k*(3-2*k);C.position.set(lx*.8,2.7-ly*.35,z);C.lookAt(lx*.25,2.95,z-10);
 const ox=small()?0:-W*.24*(1-e),oy=small()?-H*.17*(1-e):0;C.setViewOffset(W,H,ox,oy,W,H);C.updateProjectionMatrix();
 const q=Math.min(3.999,f*4),i=Math.floor(q);tmp.copy(BG[i]).lerp(BG[i+1],q-i);S.background.copy(tmp);floor.material.color.copy(tmp);
 for(let j=0;j<n;j++){const[a,b,c,d,o]=seed[j];M.position.set(a+Math.sin(time*.0004+o)*.25,b+Math.sin(time*.0006+o*2)*.3,c);M.rotation.set(time*.0003+o,time*.0005+o,0);M.scale.setScalar(d);M.updateMatrix();bits.setMatrixAt(j,M.matrix)}bits.instanceMatrix.needsUpdate=true;R.render(S,C)}
let raf=0,vis=false,ok=()=>vis&&!document.hidden&&!el.closest('[hidden]');
const loop=t=>{raf=0;if(!ok())return;draw(t);if(!window.OPUS_STILL)raf=requestAnimationFrame(loop)};const wake=()=>{if(!raf&&ok())raf=requestAnimationFrame(loop)};
el.classList.add('gl');size();new ResizeObserver(()=>{size();first=true;wake()}).observe(hs);
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;first=true;wake()}).observe(hs);document.addEventListener('visibilitychange',wake);addEventListener('scroll',wake,{passive:true});
el.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5}});
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();vis=false;onFail()});
/* captions */
const cap=el.querySelector('.cap3'),k=cap.querySelector('.k'),qq=cap.querySelector('.c3q'),a=cap.querySelector('a'),ti=[...cap.querySelectorAll('.c3t i')],ht=el.querySelector('.ht'),cue=el.querySelector('.cue'),fin=el.querySelector('.fin');let ci=-1;
return()=>{if(!el.classList.contains('gl'))return;const p=prog(),f=Math.min(1,Math.max(0,(p-.03)/.85)),z0=innerWidth<=820?16.5:10.5,i=Math.min(7,Math.max(0,Math.ceil((f*(z0+N*GAP-3.5)-z0-1)/GAP)));
 ht.style.opacity=1-p*16;ht.style.visibility=p>.06?'hidden':'visible';cue.style.opacity=p>.02?0:1;cap.classList.toggle('on',p>.075&&p<.9);
 if(i!==ci){ci=i;k.textContent=`Gate ${i+1}: ${GATES[i].n}`;qq.textContent=GATES[i].q;qq.classList.remove('sw1');void qq.offsetWidth;qq.classList.add('sw1');a.dataset.gate=i;ti.forEach((x,j)=>x.classList.toggle('on',j<=i))}
 const c=Math.max(0,1-Math.max(0,p-.86)/.12);fin.style.visibility=p>.862?'visible':'hidden';fin.style.setProperty('--c',(c*50).toFixed(2)+'%')}
};
