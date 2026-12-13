import * as T from '/hwaseong-sia-company/src/game/three.module.js';
import {names,model,originals,lamps} from './models.js';
const $=id=>document.getElementById(id),canvas=$('world'),scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,150);
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFSoftShadowMap;
const sun=new T.DirectionalLight(0xfff2d8,2.1),sky=new T.HemisphereLight(0xf5fcff,0xffeada,1.85);
sun.position.set(6,14,7);sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-12,right:12,bottom:-12,top:12,near:.5,far:42});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.014;
const board=new T.Group(),focus=new T.Group(),pad=new T.Mesh(new T.CylinderGeometry(1.75,1.83,.22,64),new T.MeshStandardMaterial({color:0xeefaff}));
pad.position.y=-.125;pad.receiveShadow=true;scene.add(sky,sun,board,focus,pad);
const models=names.map((_,i)=>model(i)),cats=['차량·친구','건물','도로','시설','자연'];
const floor=i=>i>=12&&i<18,empty=()=>Array.from({length:49},()=>[17,0,-1,0]);
function sample(){
 const a=empty();
 for(let j=0;j<7;j++){a[28+j]=[12,1,-1,0];a[j*7+3]=[12,0,-1,0]}
 a[31][0]=14;a[30][0]=15;a[32][0]=15;
 for(const [k,i,r=0] of [[0,25],[1,6],[2,24],[4,9],[5,6],[6,25],[7,24],[9,18],[12,24],[13,11],[14,7],[15,8],[16,26],[18,27],[19,22],[20,24],[21,25],[22,21],[23,20],[25,0],[26,18],[27,25],[10,3],[29,2,1],[33,1,3],[38,4],[35,24],[36,26],[40,7],[41,24],[42,25],[43,29],[44,24],[46,26],[48,25]]){
  if(!floor(a[k][0])||a[k][0]===17&&i>=6&&i<=23)a[k][0]=16;
  a[k][2]=i;a[k][3]=r;
 }return a;
}
let cells=sample(),history=[],selected=0,rot=0,erase=false,preview=false,night=false,category=0,dirty=true;
const key='sia-blocks-1';
try{const a=JSON.parse(localStorage.getItem(key));if(a?.length===49&&a.every(c=>c.length===4&&floor(c[0])&&c[2]>=-1&&c[2]<30))cells=a}catch{}
let yaw=.58,tilt=.59,zoom=1,cx=0,cz=0;
const tile=new T.Mesh(new T.BoxGeometry(13.95,.69,13.95),new T.MeshStandardMaterial({color:0xb68958}));tile.position.y=-.51;tile.receiveShadow=true;
const rim=tile.clone();rim.scale.set(1.002,.36,1.002);rim.position.y=-.24;rim.material=new T.MeshStandardMaterial({color:0x56b655});
const ring=new T.Mesh(new T.RingGeometry(.89,.98,4,1,Math.PI/4),new T.MeshBasicMaterial({color:0xffce25,side:T.DoubleSide}));ring.rotation.x=-Math.PI/2;ring.scale.setScalar(1.41);ring.visible=false;
function build(){
 board.clear();board.add(tile,rim,ring);
 let bulbs=0;
 cells.forEach(([f,r,i,q],k)=>{
  for(const [id,a] of [[f,r],[i,q]])if(id>=0){
   const o=models[id].clone();o.position.set(k%7*2-6,id===f?0:.013,Math.floor(k/7)*2-6);o.rotation.y=a*Math.PI/2;
   o.traverse(m=>{if(m.isPointLight){m.visible=bulbs++<4;m.intensity=night?5:0}});
   o.userData.pos=k;board.add(o);
  }
 });
 focus.clear();const item=models[selected].clone();item.rotation.y=rot*Math.PI/2;
 item.traverse(m=>{if(m.isPointLight)m.intensity=night?4:0});
 const b=new T.Box3().setFromObject(item),v=b.getSize(new T.Vector3()),p=b.getCenter(new T.Vector3());
 focus.scale.setScalar(2.55/Math.max(v.x,v.y,v.z));item.position.set(-p.x,-b.min.y,-p.z);focus.add(item);
 board.visible=!preview;focus.visible=pad.visible=preview;
 $('name').textContent=names[selected];$('undo').disabled=!history.length;
 const goals=[[4,5,1],[19,21,18],[10,11,9],[27,29,28],[0,2,3]],has=i=>cells.some(c=>c[2]===i);
 const needed=goals.map((a,j)=>a.filter(i=>j===4?cells.filter(c=>c[2]===i).length<2:!has(i)));
 const idx=needed.findIndex(a=>a.length),missing=idx<0?[]:needed[idx];
 $('goal').textContent=idx<0?'★ 마을 완성!':'★ 미션 '+(idx+1)+' / 5';
 $('task').textContent=idx<0?'자유롭게 꾸며 보세요':missing.map(i=>names[i]).join(' · ')+(idx===4?' 2개씩':' 놓기');
 $('bar').value=3-missing.length;dirty=true;
}
function save(next){
 if(next){history.push(cells);if(history.length>60)history.shift();cells=next}
 build();try{localStorage.setItem(key,JSON.stringify(cells))}catch{$('tip').textContent='저장 공간이 부족해 이번 화면에서만 유지돼요'}
}
function tip(){
 $('tip').textContent=preview?'드래그로 돌려 보기 · 두 손가락으로 확대':erase?'지울 칸을 선택하세요':names[selected]+' · 놓을 칸을 탭하세요  |  드래그로 회전';
 $('erase').classList.toggle('on',erase);
}
function resetCamera(){yaw=.58;tilt=preview?.32:.59;zoom=1;cx=cz=0;dirty=true}
function view(){
 preview=!preview;erase=false;$('preview').hidden=!preview;document.body.classList.toggle('view',preview);
 $('inspect').textContent=preview?'배치하기':'확대 보기';resetCamera();tip();build();
}
function draw(){
 dirty=false;
 const h=innerHeight,w=innerWidth,dock=$('items').parentElement.offsetHeight;
 const top=h<=500?36:66,usable=h-dock-top-45;
 const unit=Math.min((w-22)/(preview?4.6:20.3),Math.max(112,usable)/(preview?4.25:14.7))*zoom;
 const y=(top-dock-35)/2;
 Object.assign(camera,{left:-w/(2*unit),right:w/(2*unit),top:(h/2+y)/unit,bottom:(y-h/2)/unit});
 const height=preview?new T.Box3().setFromObject(focus).getSize(new T.Vector3()).y/2:1;
 camera.position.set(cx+42*Math.cos(tilt)*Math.sin(yaw),height+42*Math.sin(tilt),cz+42*Math.cos(tilt)*Math.cos(yaw));
 camera.lookAt(cx,height,cz);camera.updateProjectionMatrix();renderer.render(scene,camera);
}
function resize(){renderer.setSize(innerWidth,innerHeight,false);dirty=true}
window.onresize=resize;resize();
const thumbs=[];
function thumbnail(i){
 const world=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,.01,60),m=models[i].clone(),a=sky.clone(),b=sun.clone();
 b.castShadow=false;world.add(a,b,m);const bounds=new T.Box3().setFromObject(m),center=bounds.getCenter(new T.Vector3());
 c.position.set(6,5,9);c.lookAt(0,0,0);m.position.sub(center);c.updateMatrixWorld();m.updateMatrixWorld();
 const size=bounds.translate(center.negate()).applyMatrix4(c.matrixWorldInverse).getSize(new T.Vector3());
 c.zoom=1.93/Math.max(size.x,size.y);c.updateProjectionMatrix();
 renderer.setSize(124,124,false);renderer.render(world,c);thumbs[i]=canvas.toDataURL();resize();
}
function menu(){
 const row=$('items'),x=row.scrollLeft;row.replaceChildren();
 for(let i=category*6;i<category*6+6;i++){
  if(!thumbs[i])thumbnail(i);
  const b=document.createElement('button');b.innerHTML='<img alt="" src="'+thumbs[i]+'">'+names[i];b.classList.toggle('on',selected===i&&!erase);
  b.onclick=()=>{selected=i;erase=false;rot=0;tip();menu();if(preview){resetCamera();build()}};row.append(b);
 }
 row.scrollLeft=x;
 [...$('tabs').children].forEach((b,j)=>b.classList.toggle('on',j===category));
}
cats.forEach((name,j)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>{category=j;$('items').scrollLeft=0;menu()};$('tabs').append(b)});
$('tabs').insertAdjacentHTML('beforeend','<button id="inspect">확대 보기</button>');
$('inspect').onclick=$('back').onclick=view;
$('undo').onclick=()=>{if(history.length){cells=history.pop();save()}};
$('turn').onclick=()=>{rot=(rot+1)%4;erase=false;tip();$('tip').textContent=names[selected]+' · '+rot*90+'° 방향으로 놓기';menu()};
$('erase').onclick=()=>{erase=!erase;tip();menu()};
$('night').onclick=()=>{
 night=!night;document.body.classList.toggle('dark',night);$('night').textContent=night?'낮 보기':'밤 보기';
 sky.intensity=night?.52:1.85;sky.color.set(night?0x9db5ff:0xf5fcff);sun.intensity=night?.48:2.1;
 for(const m of lamps){m.emissive.copy(m.color);m.emissiveIntensity=night?1.4:0}thumbs.length=0;menu();build();
};
const dialog=document.querySelector('dialog');
$('reset').onclick=()=>dialog.showModal();$('cancel').onclick=()=>dialog.close();
for(const id of ['yes','example'])$(id).onclick=()=>{save(id==='yes'?empty():sample());dialog.close();resetCamera()};
function scale(f){zoom=T.MathUtils.clamp(zoom*f,.55,4);dirty=true}
$('plus').onclick=()=>scale(1.22);$('minus').onclick=()=>scale(1/1.22);$('home').onclick=resetCamera;
canvas.onwheel=e=>{e.preventDefault();scale(Math.exp(-e.deltaY*.0015))};
const ray=new T.Raycaster(),plane=new T.Plane(new T.Vector3(0,1,0),0);
function locate(x,y){
 ray.setFromCamera({x:2*x/innerWidth-1,y:1-2*y/innerHeight},camera);
 if(erase){
  const hit=ray.intersectObjects(board.children.filter(o=>o.userData.pos!=null&&o.position.y>0),true)[0];
  if(hit){let root=hit.object;while(root.parent!==board)root=root.parent;return root.userData.pos}
 }
 const p=ray.ray.intersectPlane(plane,new T.Vector3());
 if(!p||Math.max(Math.abs(p.x),Math.abs(p.z))>=7)return -1;
 return Math.floor((p.x+7)/2)+7*Math.floor((p.z+7)/2);
}
function place(k){
 if(k<0||preview)return;
 const next=cells.map(a=>a.slice()),a=next[k];
 if(erase){if(a[2]>=0)a[2]=-1;else next[k]=[17,0,-1,0]}
 else if(floor(selected)){a[0]=selected;a[1]=rot}
 else{a[2]=selected;a[3]=rot}
 save(next);
}
const points=new Map();let dragged=false;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);points.set(e.pointerId,[e.clientX,e.clientY]);dragged=points.size>1||e.button===2};
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onpointermove=e=>{
 const x=e.clientX,y=e.clientY,p=points.get(e.pointerId);
 if(!p){const k=preview?-1:locate(x,y);ring.visible=k>=0&&!preview;ring.position.set(k%7*2-6,.03,Math.floor(k/7)*2-6);dirty=true;return}
 const dx=x-p[0],dy=y-p[1];
 if(!dragged&&Math.hypot(dx,dy)<5)return;
 dragged=true;ring.visible=false;
 const other=[...points.values()].find(a=>a!==p);
 if(other)scale(Math.hypot(x-other[0],y-other[1])/Math.max(1,Math.hypot(p[0]-other[0],p[1]-other[1])));
 if((other||e.buttons===2||e.shiftKey)&&!preview){
  const r=(camera.right-camera.left)/innerWidth/(other?2:1);
  cx=T.MathUtils.clamp(cx-r*(dx*Math.cos(yaw)+dy*Math.sin(yaw)),-7,7);
  cz=T.MathUtils.clamp(cz-r*(dy*Math.cos(yaw)-dx*Math.sin(yaw)),-7,7);
 }else if(!other){yaw-=dx*.009;tilt=T.MathUtils.clamp(tilt+dy*.008,preview?-.32:.14,1.55)}
 points.set(e.pointerId,[x,y]);dirty=true;
};
canvas.onpointercancel=e=>points.delete(e.pointerId);
canvas.onpointerup=e=>{if(points.has(e.pointerId)&&!dragged)place(locate(e.clientX,e.clientY));points.delete(e.pointerId)};
canvas.onpointerleave=()=>{ring.visible=false;dirty=true};
function loop(){if(dirty)draw();requestAnimationFrame(loop)}
build();menu();tip();loop();
for(const i of [0,1])originals(i).then(obj=>{models[i]=obj;thumbs[i]=null;build();menu()}).catch(()=>console.warn('기본 모형 사용',names[i]));
