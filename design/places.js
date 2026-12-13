import {publicDetail} from './detail.js';
// Geometry adapted from SIA Drive scenery.js, c056828. No driving or interaction runtime.
import {buildHall,halls} from '/hwaseong-sia-company/src/hall-models.js?v=civic3';
import {finish} from '/hwaseong-sia-company/src/surface-light.js';
import {buildTrails,pathAt} from '/hwaseong-sia-company/src/scenic-trails.js';
import {reflectSky,grove,meadow} from '/hwaseong-sia-company/src/park-nature.js?v=light1';
let activeId='',trees=[];
import {closeDetails} from '/hwaseong-sia-company/src/walk-details.js?v=nature3';
import {architecture} from '/hwaseong-sia-company/src/public-architecture.js?v=school196';
import {publicPlaces} from '/hwaseong-sia-company/src/arrival-places.js?v=school196';
import {lakeStores} from '/hwaseong-sia-company/src/lake-shops.js';
import {rippleSurface} from '/hwaseong-sia-company/src/dongtan-lake.js?v=walk3';
import * as T from '/hwaseong-sia-company/src/game/three.module.js';
import {sights} from '/hwaseong-sia-company/src/sights.js?v=walk3';
let scene,seed,groups,anim,night,sun,sea,angle,pitch,zoom,spin=false,config;
const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const colors=a=>a[Math.floor(rand()*a.length)];
const v=(...a)=>new T.Vector3(...a);
const shapes={box:new T.BoxGeometry(),round:new T.SphereGeometry(.5,12,9),rock:new T.DodecahedronGeometry(.55,0),bar:new T.CylinderGeometry(.5,.5,1,10),cone:new T.CylinderGeometry(.02,.5,1,12),disc:new T.CylinderGeometry(.5,.5,1,48),egg:new T.IcosahedronGeometry(.5,2)};
const temp=new T.Object3D(),up=v(0,1,0);
function add(type,c,x,y,z,w,h,d,ry=0,rx=0,rz=0,q=null){
 const glow=c.startsWith('!');
 const skin=glow?'':type==='rock'?(h>1&&y>2&&activeId!=='jebu'?'leaf':'stone'):
  type==='box'&&c==='#7996a9'?'glass':
  type==='box'&&w>250&&d>250?(activeId==='fossil'?'stone':'grass'):
  type==='bar'&&c==='#61442e'?'bark':
  type==='box'&&['#956748','#a98362','#995d3a','#985839','#ac7654','#98674b','#9e6f52'].includes(c)?'wood':
  (type==='box'||type==='disc')&&w*d>1?'stone':'';
 const key=type+(glow?'!':skin);
 if(!groups.has(key))groups.set(key,{type,glow,skin,items:[]});
 temp.position.set(x,y,z);temp.scale.set(w,h,d);temp.rotation.set(rx,ry,rz,'YXZ');if(q)temp.quaternion.copy(q);temp.updateMatrix();
 groups.get(key).items.push([temp.matrix.clone(),new T.Color(glow?c.slice(1):c)]);
}
const box=(...a)=>add('box',...a),ball=(...a)=>add('round',...a),rock=(...a)=>add('rock',...a),cyl=(...a)=>add('bar',...a),disk=(...a)=>add('disc',...a);
function line(c,a,b,w,d=w,type='box'){
 const p=v(...a),q=v(...b),m=p.clone().lerp(q,.5),dir=q.sub(p);
 if(dir.length()<.0001)return;
 add(type,c,m.x,m.y,m.z,w,dir.length(),d,0,0,0,new T.Quaternion().setFromUnitVectors(up,dir.normalize()));
}
function face(c,pts){
 const g=new T.BufferGeometry().setFromPoints(pts.map(p=>v(...p)));g.setIndex(pts.length===4?[0,1,2,0,2,3]:[0,1,2]);g.computeVertexNormals();
 const o=new T.Mesh(g,new T.MeshStandardMaterial({color:c,side:T.DoubleSide}));o.castShadow=o.receiveShadow=true;scene.add(o);
}
function flush(){
 for(const {type,glow,skin,items} of groups.values()){
  const mat=glow?new T.MeshBasicMaterial():new T.MeshStandardMaterial({roughness:.84,flatShading:type==='rock'&&skin!=='leaf'});
  if(skin)finish(mat,skin);
  const o=new T.InstancedMesh(skin==='leaf'?shapes.round:shapes[type],mat,items.length);
  items.forEach(([m,c],i)=>{o.setMatrixAt(i,m);o.setColorAt(i,c);});
  o.castShadow=!glow;o.receiveShadow=!glow;scene.add(o);
 }
 groups.clear();
}
function textSign(str,x,y,z,w,h,bg='#162e2e',fg='#ffde89',vertical=false){
 const c=document.createElement('canvas');c.width=vertical?128:768;c.height=vertical?1024:160;
 const pen=c.getContext('2d');pen.fillStyle=bg;pen.fillRect(0,0,c.width,c.height);pen.fillStyle=fg;pen.textBaseline='middle';pen.textAlign='center';
 if(vertical){pen.font='700 69px serif';[...str].forEach((s,i)=>pen.fillText(s,64,65+900*i/(str.length-1)));}
 else{pen.font='700 108px serif';pen.fillText(str,384,84,730);}
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));o.position.set(x,y,z);scene.add(o);return o;
}
function tree(x,z,h=5,y=0,autumn=false){
 if(pathAt(activeId,x,z,-.75))return;
 trees.push([x,y,z,h,autumn]);
 const c=autumn?colors(['#ad5533','#e39926','#d6b132','#bb4929']):colors(['#3a6841','#597e3b','#2d5c48','#678d48','#416c3f']);
 cyl('#61442e',x,y+h*.31,z,h*.055,h*.63,h*.055);
 if(Math.abs(x)<19&&Math.abs(z)<23){
  for(let j=0;j<6;j++){
   const a=j*2.4+x,u=x+Math.sin(a)*h*.225,w=z+Math.cos(a)*h*.225;
   line('#684937',[x,y+h*.28,z],[u,y+h*.59,w],h*.027,h*.027,'bar');
   rock(autumn?(j%2?'#cb7039':'#d59c39'):(j%2?'#597c37':'#76934d'),u,y+h*(.64+.15*Math.sin(a*2)),w,h*.25,h*.29,h*.24,a);
  }
 }
 for(let i=0;i<4;i++){const a=i*2.095;rock(c,x+Math.sin(a)*h*.135,y+h*(i===3?.87:.66),z+Math.cos(a)*h*.13,h*.32,h*(.31+rand()*.1),h*.32,a);}
}
function forest(r=22,autumn=false){
 for(let i=0;i<135;i++){const a=rand()*6.28,d=r+rand()*17;if(Math.cos(a)>.58)continue;tree(Math.sin(a)*d,Math.cos(a)*d,3+rand()*6,0,autumn&&rand()<.53);}
}
function ground(c='#94af60'){box(c,0,-.55,0,290,1,290);}
function water(c){
 sea=rippleSurface(new T.PlaneGeometry(360,360),night,2.35);scene.add(sea);reflectSky(sea,activeId==='gung'||activeId==='jebu');
 anim.push(t=>{sea.material.uniforms.clock.value=t;});

}
function skyline(){
 for(let i=0;i<32;i++){
  const x=(i%16-7.5)*8+rand()*3,z=-41-Math.floor(i/16)*17-rand()*7,h=10+rand()*22;
  box(night?'#263951':['#d4ddd9','#d8d3c9','#b3c2c9','#deded5'][i%4],x,h/2,z,5.6,h,5.3);
  const trim=night?'#354960':i%2?'#86999f':'#9a958d';
  box(trim,x,h-.1,z,5.91,.28,5.65);
  box(trim,x+2.29,h*.5,z+2.69,.19,h,.22);
  for(let j=1.6;j<h-.8;j+=2.7){
   box(trim,x,j,z+2.75,4.96,.105,.37);
   box(night?'#192545':'#7996a9',x+(x<0?2.81:-2.81),j,z, .06,1.5,3.5);
  }
  box(night?'#34445f':'#bdcacb',x,h+.6,z,3.7,1.2,4);
  for(let j=1;j<h-.5;j+=1.35)for(let k=-1;k<=1;k++)box(night?(rand()>.73?'!#ffdb98':'#192545'):'#7996a9',x+k*1.72,j,z+2.68,1.21,.78,.09);
 }
}
function rail(x,z,len,y=.9){
 for(let i=0;i<=len;i+=2)box('#4a372d',x,y+.53,z+i,.115,1.18,.115);
 for(const h of [.4,1.07])box('#594332',x,y+h,z+len/2,.13,.115,len);
}
function boardwalk(x,z,len,w,y=.85){
 for(let j=0;j<len;j+=.5)box(colors(['#ac7654','#98674b','#9e6f52']),x,y-.09,z+j+.25,w,.18,.49);
 for(const s of [-1,1]){
  const [from,to]=activeId==='gung'?[-3,z+len]:activeId==='wetland'?[z,24.5]:[-19,z+len];
  rail(x+s*w*.48,from,to-from,y);
  for(let j=0;j<=len;j+=3)cyl('#463b33',x+s*w*.42,y*.5,z+j,.28,y,.28);
 }
}
function flowers(x,z,n,r=2,y=0){
 for(let j=0;j<n;j++){
  const a=rand()*6.28,rr=Math.sqrt(rand())*r,px=x+Math.sin(a)*rr,pz=z+Math.cos(a)*rr*.6;
  rock('#4a853c',px,y+.21,pz,.54,.5,.55);
  ball(colors(['#ffb1af','#fbd03c','#f36577','#fcf6ea','#ef6096']),px,y+.44,pz,.25,.23,.24);
 }
}
function hills(){
 // Continuous ridgelines, with lighter distant slopes and shaded valleys.
 for(let k=0;k<2;k++){
  const pos=[],colors=[],tri=[],n=240,r=86+k*45;
  for(let i=0;i<=n;i++){
   const a=i*2*Math.PI/n;
   const rise=11+4*k+4.5*Math.sin(a*4+k)+3.5*Math.sin(7*a+2*k)+1.5*Math.cos(18*a)+.63*Math.sin(39*a);
   const radius=r+6*Math.sin(8*a);
   for(let j=0;j<=3;j++){
    const d=radius-(3-j)*7;
    pos.push(Math.cos(a)*d,-6+(rise+6)*j/3,Math.sin(a)*d);
    const c=new T.Color(night?'#213554':k?'#869eac':'#567c70');
    c.multiplyScalar(.72+j*.12+.09*Math.sin(a*14+k));colors.push(c.r,c.g,c.b);
    if(i&&j){const m=i*4+j;tri.push(m-5,m-4,m,m-5,m,m-1);}
   }
  }
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(tri);
  scene.add(new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
 }
 // Preserve the initial seed sequence for existing placements.
 for(let i=0;i<39;i++){rand();if(!night)rand();rand();}
}
function base(id){
 activeId=id;trees=[];seed=731;scene=new T.Group();groups=new Map();anim=[];night=id==='lake';
}
export function makeSite(s,full=false){
 const id=s.id;base(id);
 if(sights.includes(s)){
 hills();
 if(publicPlaces.includes(s)){plaza(s);}else if(id==='lake')lake();else if(s.type==='공원')parks(id);else if(s.type==='바다')coast(id);else if(s.type==='역사')heritage(id);else nature(id);
 if(views[id]){buildTrails(id,{box,cyl,ball});grove(scene,trees,night);meadow(scene,id,anim);}
 if(views[id])closeDetails(id,{box,ball,rock,cyl,disk,line,scene,rand,anim});
 // Give every site a foreground and a human-scale point of reference.
 if(['royal','temple','jeam','garden','central','yeoul','fossil'].includes(id)){
  const x=id==='central'?14:id==='yeoul'?-12:id==='fossil'?11:id==='royal'?7:8;
  const z=id==='central'?6:id==='fossil'?3:9;
  for(const offset of [-1.1,1.1])box('#473d31',x+offset,.81,z,.105,1.72,.105);
  box('#755237',x,1.36,z,2.85,.75,.13);
  box('#4e3d32',x,1.81,z,3.09,.13,.39);
  textSign(s.name,x,1.36,z+.075,2.65,.59,'#245d51','#fff9d5');
 }
 if(['jebu','gung','marina','wetland'].includes(id)){
  const birds=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({color:0xfffbef}),14);
  birds.frustumCulled=false;scene.add(birds);
  anim.push(t=>{
   for(let i=0;i<7;i++)for(const side of [-1,1]){
    const a=t*.14+i*.17;
    temp.position.set(23*Math.sin(a)+side*.34,8+Math.sin(i*2)+.45*Math.cos(t+i),-14-9*Math.cos(a)+i*.24);
    temp.scale.set(.74,.052,.22);temp.rotation.set(0,0,side*(.27+.42*Math.sin(4*t+i)));temp.updateMatrix();
    birds.setMatrixAt(i*2+(side>0?1:0),temp.matrix);
   }
   birds.instanceMatrix.needsUpdate=true;
  });
 }

 }else if(full||s.id==='stadium'||s.area)plaza(s);
 else if(halls.has(id))scene.add(publicDetail(buildHall(id),s,true));
 else architecture(s,{box,line,ball,disk,roof,textSign});
 flush();for(const fn of anim)fn(1.4);
 if(!views[id]&&!halls.has(id)&&!s.area&&id!=="stadium")publicDetail(scene,s);
 return {root:scene,view:views[id]};
}
export function objectPart(id){
 base(id);
 const tools={beacon:()=>lighthouse(0,0),deck:()=>boardwalk(0,0,9,3),rail:()=>rail(0,0,7),flowers:()=>flowers(0,0,22),tree:()=>tree(0,0,6),autumn:()=>tree(0,0,6,0,true),roof:()=>roof(0,0,0,8,6,2),cafes};
 tools[id]();flush();return scene;
}
export const places=[...sights,...publicPlaces];
function cafes(){
 box('#a98362',0,.13,18.65,64,.74,13.2);
 for(let k=0;k<=66;k++)box('#84654f',0,.504,12.12+k*.195,63.9,.012,.018);
 for(let k=-30;k<=30;k+=3){
  cyl('#393632',k,1,12.25,.064,1.04,.064);
  box('!#ffc774',k,1.5,12.25,.102,.095,.102);
 }
 box('#55493c',0,1.38,12.25,60,.066,.064);
 for(const [i,[name,bg,ink]] of [4,5,6,3,0,1,2,7,8,9].map(k=>lakeStores[k]).entries()){
  const x=-27+i*6;
  box('#504b46',x,3.55,26.4,5.97,6.1,4.8);
  box('#d3b89b',x,3.71,23.85,5.94,6.45,.32);
  box('#292829',x,2.2,23.65,5.78,3.4,.13);
  for(let k=-2;k<=2;k++){
   const u=x+k*1.08;
   box(k===-1?'!#845e41':'!#c78651',u,2.03,23.55,1.02,2.82,.04);
   box('#513e32',u,1.06,23.5,1.03,.6,.05);
   box('#eed2a5',u,2.66,23.48,1.02,.055,.055);
   cyl('!#ffe5a3',u,3.17,23.39,.23,.17,.23);
   box('#47392d',u,3.43,23.4,.024,.47,.02);
   for(let j=0;j<4;j++)box('#295045',u-.38+j*.22,1.52,23.43,.116,.22+(j%3)*.11,.08);
   box('#274355',u,5.82,23.6,.94,1.09,.05);
   box('#836e56',u,5.72,23.54,.048,1.12,.045);
  }
  const sign=textSign(name,x,4.38,23.42,5.65,1.06,bg,ink);
  sign.rotation.y=Math.PI;
  for(let j=0;j<14;j++){
   const u=x-2.73+j*.42,col=j%2?'#f4e5c7':bg;
   box(col,u,3.56,22.95,.425,.082,1.39,0,-.28);
   box(col,u,3.25,22.29,.424,.26,.09);
  }
  box('#493c35',x,6.96,23.74,6,.16,.72);
  cyl('#554033',x,.99,21.53,.095,.92,.095);
  disk('#cba67b',x,1.42,21.53,1.22,.1,1.22);
  for(const side of [-1,1]){
   const u=x+side*.88;
   box('#b19067',u,1.02,21.51,.45,.09,.51);
   box('#ba9769',u+side*.2,1.24,21.51,.065,.48,.49);
   for(const off of [-.16,.16])box('#47423e',u,.76,21.51+off,.08,.5,.07);
  }
  cyl('#ede8ce',x,1.58,21.58,.18,.23,.18);
  cyl('#a56642',x+2.62,.88,22,.74,.78,.74);
  ball('#467353',x+2.62,1.58,22,.97,1.12,.93);
 }
}
function beach(){
 box('#cfaa7b',0,-.4,22,83,1.22,21);
 box('#bb966d',0,.082,11.15,83,.18,1.1);
 for(let i=-38;i<=38;i++){
  const z=10.26+.32*Math.sin(i*.37);
  box('#bf9f79',i,.033,z+1,1.02,.074,2.2);
  box('#7f7359',i,.012,z,1.02,.05,.76);
 }
 const surf=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({color:0xfff9df,transparent:true,opacity:.78}),230);
 surf.frustumCulled=false;scene.add(surf);
 anim.push(t=>{
  for(let i=0;i<230;i++){
   const x=(i%115-57)*.69,z=9.31+.32*Math.sin(x*.37)+.57*Math.cos(.18*x+t*1.18)-(i>=115?1.11:0);
   temp.position.set(x,.089,z);temp.scale.set(.77,.21+.14*Math.sin(x*3.1+t),1);temp.rotation.set(-Math.PI/2,.08*Math.sin(x+t),0);
   temp.updateMatrix();surf.setMatrixAt(i,temp.matrix);
  }
  surf.instanceMatrix.needsUpdate=true;
 });
 for(const x of [-23,-17,-11,11,17,23]){
  const cloth=x%2&&Math.abs(x)===17?'#2b919f':'#e3643c';
  cyl('#f6eddb',x,1.58,20.5,.085,2.81,.085);
  for(let k=0;k<12;k++){
   const edge=a=>[x+1.89*Math.sin(a),2.51,20.5+1.89*Math.cos(a)];
   face(k%2?cloth:'#fff2cf',[[x,3.22,20.5],edge(k*Math.PI/6),edge((k+1)*Math.PI/6)]);
  }
  for(const side of [-1,1]){
   box('#f8ebcb',x+side*.73,.52,20.4,.78,.12,1.87);
   box(cloth,x+side*.73,.85,21.42,.76,.1,1.01,0,-.74);
   for(const z of [19.72,21])box('#604938',x+side*.73,.38,z,.69,.32,.11);
  }
 }
 for(let i=0;i<420;i++){
  const x=rand()*62-31,z=11.65+rand()*3;
  rock(colors(['#a79079','#fff5d1','#e7c398']),x,.217,z,.05+rand()*.09,.045,.06,rand());
 }
 for(let x=-38;x<40;x+=2.8)tree(x,29,3.6+rand()*3);
 textSign('제부도해수욕장',-8,2.17,14,4.6,.94,'#19556a','#ffeabe');
 for(const x of [-9.8,-6.2])box('#744e32',x,1.33,14,.14,2.35,.14);
}

function lake(){
 water('#102b54');skyline();
 box('#263643',0,-.17,111,380,.62,172);
 for(let k=-8;k<=8;k++){
  const x=k*7,z=39+5*(k%2),h=12+6*Math.cos(k*13.7)+4*Math.sin(k*5.6);
  box('#273851',x,h/2,z,6.3,h,6);
  box('#43536b',x,h-.1,z,6.5,.3,6.2);
  for(let j=1;j<h-.6;j+=1.4)for(let t=-1;t<=1;t++){
   const on=Math.sin(k*13+j*11+t*72);
   box(on>.47?(on>.9?'!#afdaef':'!#f7c276'):'#15253a',x+t*1.78,j,z-3.03,1.23,.74,.07);
  }
 }
 for(let i=-19;i<20;i++)tree(i*1.8,-19,4+rand()*4);
 box('#293c41',0,0,-25,92,1,15);
 cafes();
 for(let j=-9;j<=9;j++)box('!#ffda88',j*3,.37,12.4,1.3,.06,.08);
 const orb=new T.Mesh(new T.IcosahedronGeometry(2.5,4),new T.MeshBasicMaterial({color:'#5affee',wireframe:true}));
 orb.position.set(0,5,0);scene.add(orb);
 const mist=new T.InstancedMesh(new T.SphereGeometry(.047,5,4),new T.MeshBasicMaterial({transparent:true,opacity:.72}),720);
 mist.frustumCulled=false;scene.add(mist);
 const light=new T.Color();
 for(let i=0;i<720;i++)mist.setColorAt(i,light.setHSL(.44+(i%45)/115,1,.77));
 anim.push(t=>{
  for(let i=0;i<720;i++){
   const k=i%45,f=(i/45*.063+t*.61)%1;
   const height=jets[k].scale.y;
   temp.position.set(jets[k].position.x+Math.sin(i*73.4)*f*.45,.13+4*f*(1-f)*height,jets[k].position.z+Math.cos(i*31)*f*.9);
   temp.scale.set(1,1.5+Math.abs(f-.5)*4,1);temp.rotation.set(0,0,0);temp.updateMatrix();mist.setMatrixAt(i,temp.matrix);
  }
  mist.instanceMatrix.needsUpdate=true;
 });
 for(let i=-14;i<=14;i++){
  const z=-16.6+.008*i*i;
  box('#774c42',i*1.95,.41,z,2,.8,2);
  cyl('#283748',i*1.95,1.1,z+.8,.09,1.2,.09);
  ball('!#ffce80',i*1.95,1.8,z+.8,.24,.25,.24);
  for(let j=0;j<6;j++)box('!#ae7651',i*1.95+rand()*.4,.037,z+2+rand()*3,.12+rand()*.22,.02,.04);
 }
 for(let i=0;i<150;i++)ball('!#c2d6ff',rand()*180-90,18+rand()*48,-92,.14,.14,.14);

 const jets=[];
 for(let i=-22;i<=22;i++){
  const hue=(i+22)/85+.43,mat=new T.MeshBasicMaterial({color:new T.Color().setHSL(hue,1,.67),transparent:true,opacity:.82});
  const jet=new T.Mesh(new T.CylinderGeometry(.055,.18,1,6),mat);
  jet.position.set(i*.57,0,2-Math.abs(i)*.22);jets.push(jet);scene.add(jet);
  for(let j=0;j<8;j++)box('!#'+mat.color.getHexString(),i*.57+rand()*.28,.048,jet.position.z+rand()*6,.24,.01,.05+rand()*.14);
 }
 for(const s of [-1,1])for(let i=0;i<7;i++){
  const a=2+i*.97;
  for(let j=0;j<20;j++){
   const p=t=>[s*(a*(1-t)+2*t),.24+(i%3+4)*4*t*(1-t)+t*3,-1.5+i*.21];
   line(i%2?'!#75fcf2':'!#f59be8',p(j/20),p((j+1)/20),.056);
  }
 }
 anim.push(t=>{orb.rotation.y=t*.22;jets.forEach((j,i)=>{const h=.85+(.5+.5*Math.cos(i*.58+t*2))*(5+2*Math.sin(i*.22+t));j.scale.y=h;j.position.y=h/2;});});
}
function parks(id){
 ground('#9db95d');skyline();
 for(let i=0;i<70;i++){const x=rand()*80-40,z=rand()*48-31;if(Math.abs(x)>14||z<-12)tree(x,z,4+rand()*5,0,id==='central'&&rand()>.55);}
 if(id==='central'){
  for(let j=0;j<7;j++)disk(j%2?'#ababb0':'#d7d2c6',0,.002+j*.012,0,24-j*3.3,.035,24-j*3.3);
  for(let i=0;i<16;i++){
   const a=i*Math.PI/8;
   box('#aaa39a',Math.sin(a)*6,.09,Math.cos(a)*6,.09,.023,11.7,a);
   if(i!==0&&i!==2&&i!==14)for(let j=0;j<3;j++)box('#ddd8cd',Math.sin(a)*(12.7+j*.45),.1+j*.16,Math.cos(a)*(12.7+j*.45),5,.22,.45,a);
  }
  for(let i=-4;i<=4;i++){const x=i*2.7,z=-14+Math.abs(i)*.65;
   cyl('#50565b',x,2.35,z,.115,4.7,.115);ball('#fffbe3',x,4.72,z,.5,.5,.5);
  }
  for(let i=0;i<20;i++){const a=i*Math.PI/10;const x=Math.sin(a)*5,z=Math.cos(a)*5;
   cyl('#487782',x,.1,z,.28,.06,.28);
   const jet=new T.Mesh(new T.CylinderGeometry(.025,.11,1,6),new T.MeshBasicMaterial({color:'#a2eaff',transparent:true,opacity:.74}));
   scene.add(jet);anim.push(t=>{const h=.2+1.24*(1+Math.sin(a*3+t*2));jet.scale.y=h;jet.position.set(x,.14+h/2,z);});
  }
 }else{
  const path=z=>Math.sin(z*.18)*4.5;
  // Recessed edging and slatted timber benches set back from the walking line.
  for(let z=-22;z<=23;z+=5){
   const x=path(z)+2.85;
   cyl('#384c48',x,.34,z,.12,.74,.12);
   cyl('#fff1be',x,.64,z,.133,.11,.133);
   cyl('#273d39',x,.73,z,.155,.075,.155);
  }
  for(let z=-27;z<29;z+=.6){
   const a=path(z),b=path(z+.605),ang=Math.atan2(b-a,.605);
   box('#ede7d7',(a+b)/2,.02,z+.3,4.3,.12,Math.hypot(b-a,.605)+.32,ang);
   for(const side of [-1,1])box('#a8aaa1',(a+b)/2+side*1.78,.09,z+.3,.14,.05,.91,ang);
  }
  for(let i=0;i<20;i++){const z=i*1.9-18;tree(path(z)-5.4,z,4+rand()*2);if(i%3===0)flowers(path(z)+5.5,z,42,2.6);}
  for(let i=0;i<4;i++){const z=i*4.7-9,x=path(z)+3.4;for(let k=0;k<5;k++)box(k%2?'#995d3a':'#985839',x-.28+k*.14,.55,z,.127,.085,2.2);
   for(let k=0;k<3;k++)box('#995d3a',x+.34+.02*k,.78+k*.165,z,.085,.135,2.2);
   for(const side of [-1,1])box('#303e41',x+.34,.77,z+side*.81,.065,.69,.08);for(let s of [-1,1])box('#303e41',x,.27,z+s*.81,.5,.56,.12);}
 }
}
function lighthouse(x,z){
 disk('#b5aaa0',x,.55,z,5,1.1,5);
 cyl('#b92c28',x,2,z,2.68,2.4,2.68);
 cyl('#d43b31',x,4,z,2.13,6.2,2.13);
 disk('#982e22',x,7.2,z,3,.28,3);cyl('#ffdf96',x,7.94,z,1.58,1.3,1.58);
 for(let i=0;i<8;i++)cyl('#6e302b',x+Math.sin(i*.785)*.8,7.96,z+Math.cos(i*.785)*.8,.095,1.45,.095);
 add('cone','#c6372b',x,9,z,2.34,1.07,2.34);
 box('#563b36',x,2.26,z+1.18,.81,2.12,.16);
}
function coast(id){
 water(id==='marina'?'#207c89':'#488490');
 if(id==='jebu'){
  ball('#bb936d',0,-.8,1,25,2.8,10);
  for(const [x,z,w,h] of [[3,-1,6,13],[-4,0,7,7],[-8,.3,3,4]]){
   for(let i=0;i<14;i++){
    const f=i/14,r=w*(1-.68*f),px=x+Math.sin(f*4)*.65;
    rock(colors(['#945d42','#824e39','#bc8156','#794b36']),px,.5+f*h,z,r,h*.2,r*.71,i*.39,.12,.17);
    for(let k=0;k<3;k++)rock('#734735',px+(rand()-.5)*r,f*h+.4,z+r*.28,r*.32,.92,r*.15,rand());
   }
   if(x<0)for(let i=0;i<14;i++)rock('#456439',x+(rand()-.5)*3,h-.25+rand(),z,1.8,1.3,1.5);
  }
  for(let i=0;i<140;i++)rock(colors(['#704d41','#ae7959','#997861']),rand()*22-11,.35+rand()*.48,rand()*5,rand()*1.5,.52,rand()*1.6,rand());
  beach();
 }else if(id==='gung'){
  boardwalk(0,-7,36,4,1.2);box('#807c70',0,.45,-8,12,1.38,6);lighthouse(-2.2,-8);
  for(let i=0;i<7;i++){
   const z=i*4-5;if(pathAt(id,2.1,z))continue;cyl('#818a8d',2.1,3.1,z,.11,4,.11);
   line('#818a8d',[2.1,5.08,z],[1.4,5.28,z],.11);
   ball('!#fff2b3',1.38,5.19,z,.39,.21,.38);
  }
  for(let i=0;i<70;i++)rock('#6c6e65',rand()*40-20,.32,-12+rand()*2,2.8,2.65,1.9,rand());
 }else{
  box('#c2b49a',0,.4,12,50,.9,3.1);
  for(let i=-2;i<=2;i++){
   const x=i*9;box('#b9b5a6',x,.39,-1,1.38,.48,24);
   for(let j=0;j<5;j++){
    const z=8.6-4.55*j;box('#d8c7ae',x+3.1,.32,z-1.86,6.9,.42,.68);
    const u=x+4.25,h=6+rand()*4;
    ball('#f6f4df',u,.5,z,5.7,1.49,2.08);
    box(colors(['#29678a','#ac3f32','#267273']),u,.64,z,5,.18,1.96);
    box('#eff3ee',u,1.21,z,2.65,.86,1.47);box('#3d5963',u,1.43,z+.75,2.15,.32,.05);
    cyl('#ccd6d9',u,h/2+.8,z,.076,h,.076);
    for(const s of [-1,1])line('#bec8c6',[u,h+.6,z],[u+s*2.2,1,z],.027);
    if((i+j)%3===0)face('#fff6db',[[u+.14,h+.3,z],[u+2.15,1.96,z],[u+.14,1.94,z]]);
   }
  }
  box('#9b9892',0,.38,-20,90,1.15,3);lighthouse(-12,-20);
 }
}
function nature(id){
 if(id==='wetland'){
  water('#527c6b');forest(28);boardwalk(0,-14,42,3.2,1);
  for(let i=0;i<1050;i++){
   const x=rand()*47-23.5,z=rand()*38-20;
   if(pathAt(id,x,z,-.59)||Math.abs(x)<1.88||Math.abs(x-8*Math.sin(z*.12)-9)<2.4)continue;
   const h=.9+rand()*1.55;
   for(let k=-1;k<=1;k++)line(colors(['#80913e','#958d38','#b4ad50','#acc45c']),[x,0,z],[x+k*.38,h*(k?.71:1),z+.2*k],.075,.11);
   ball('#f1d49c',x,h,z,.14,.48,.14,0,0,-.13);
  }
  for(const x of [-7,6]){
   box('#7e5637',x,1,-14,7,.4,6);
   for(const s of [-1,1])for(const k of [-1,1])cyl('#473728',x+s*2.6,2.5,-14+k*2,.25,4.8,.25);
   add('cone','#645134',x,5.5,-14,10,2.1,9);
  }
  box('#a2794a',0,.98,-15,14,.24,3);
 }else if(id==='fossil'){
  ground('#bc9e72');boardwalk(0,-23,17,3,.75);
  for(let i=0;i<340;i++){
   const x=rand()*65-32,z=rand()*50-25;if(pathAt(id,x,z,-1.6)||Math.abs(x)<10&&Math.abs(z)<8)continue;
   rock(colors(['#b88b5c','#a07452','#906042','#cbad7b']),x,.04,z,.5+rand()*3,.4+rand(),1+rand()*2,i);
  }
  for(let i=0;i<15;i++){
   const x=rand()*13-6.5,z=rand()*6-3;
   rock('#975538',x,.13,z,5.6,1.22,4.5,i);rock('#bd774c',x,.58,z,4.7,.85,3.7,i);
  }
  for(let i=0;i<9;i++){
   const a=i*.698,x=2.8*Math.sin(a),z=2*Math.cos(a);
   add('egg','#704e3d',x,.95,z,1.66,.6,1.56);
   add('egg',i%3?'#c2ae8d':'#e2cda4',x,1.13,z,1.28,1.22,1.28);
   for(let j=0;j<18;j++){const t=rand()*6.28,r=rand()*.56;rock('#958066',x+r*Math.sin(t),1.13+.61*Math.sqrt(1-r*r/.41),z+r*Math.cos(t),.08,.05,.08);}
  }
  box('#493526',-5.5,1.06,4,.19,2.2,.19);textSign('공룡알 화석',-5.5,2,4.14,3.65,.78);
 }else{
  ground('#8ca961');forest(24);
  box('#e0c9a6',0,.012,12,7,.12,20);
  box('#8c9794',0,.32,-2,23,.7,12);
  for(let i=-12;i<12;i++){
   const x=i*.9+.45;
   for(let j=0;j<4;j++)box(colors(['#8cc1cd','#79aec3','#96c5c5','#6796a4']),x,1.45+j*1.26,-2,.875,1.24,11.2);
   box('#e8e3d6',x-.45,3.37,3.69,.076,5.36,.13);
   for(const side of [-1,1]){
    for(let j=0;j<7;j++){
     const y=6+Math.pow(j/7,1.55)*2.95+.55*(i/12)**6;
     const z=-2+side*(6.5-j);
     box('#90bdca',x,y,z,.91,.12,1.32,0,side*Math.atan(.14+j*.092));
     box('#dfdfcf',x-.45,y+.1,z,.063,.09,1.34,0,side*Math.atan(.14+j*.092));
    }
   }
  }
  for(const side of [-1,1]){
   face('#72a8b6',[[side*10.8,5.7,-7.62],[side*10.8,5.7,3.62],[side*10.8,8.9,-2]]);
   for(let i=-5;i<=5;i++)box('#e5e9e0',side*10.83,3.36,-2+i,.14,5.4,.094);
   for(let i=0;i<5;i++)box('#e5e9e0',side*10.87,.78+i*1.26,-2,.1,.072,11.28);
  }
  for(let i=0;i<5;i++)box('#e5e9e0',0,.78+i*1.26,3.68,21.6,.073,.13);
  box('#56626a',0,8.9,-2,22.6,.23,.42);
  for(let s of [-1,1])for(let i=0;i<5;i++)flowers(s*(5.5+i*1.6),7+i%2*3,55,2.12);
  textSign('우리꽃식물원',0,4.05,3.91,5.6,1.12);box('#355665',0,2.04,3.84,3,2.7,.2);
 }
}
function roof(x,y,z,w,d,rise){
 const steps=44;
 for(let i=0;i<steps;i++){
  const t=(i+.5)/steps*2-1,px=x+w*t/2,lift=.67*t**6;
  for(const s of [-1,1]){
   const at=f=>[px,y+lift*(1-f*.6)+rise*f**1.65,z+s*d/2*(1-f)];
   for(let k=0;k<6;k++){
    const a=at(k/6),b=at((k+1)/6),dy=b[1]-a[1],dz=b[2]-a[2];
    box(i%2?'#364654':'#455361',px,(a[1]+b[1])*.5,(a[2]+b[2])*.5,w/steps+.032,.18,Math.hypot(dz,dy)+.09,0,s*Math.atan2(dy,Math.abs(dz)));
    line('#596370',[px,a[1]+.115,a[2]],[px,b[1]+.115,b[2]],.106,.106,'bar');
   }
   for(let j=0;j<3;j++)box(['#e2c893','#25615a','#aa4a36'][j],px,y+lift-.13-j*.105,z+s*(d*.5-.045-j*.09),w/steps+.03,.126,.22);
   ball('#93a5a2',px,y+lift-.06,z+s*(d/2+.06),.144,.144,.12);
  }
  box('#596674',px,y+rise+.15+lift*.4,z,w/steps+.06,.33,.47);
 }
 for(const s of [-1,1])face('#a25337',[[x+s*w*.39,y-.1,z-d*.45],[x+s*w*.39,y+rise,z],[x+s*w*.39,y-.1,z+d*.45]]);
}
function heritage(id){
 ground('#98b361');forest(20,true);
 box('#d8c097',0,.014,8,26,.12,20);
 if(id==='jeam'){
  box('#c9c5b8',0,.13,0,18,.25,10);
  for(let i=0;i<4;i++)box('#a8a699',0,.2+i*.29,2,5-i*.75,.32,4-i*.55);
  box('#c4c0ab',0,4.25,2,1.48,6.4,1.32);
  textSign('三一運動殉國紀念塔',0,4.27,2.675,1.28,5.82,'#c1bca9','#363431',true);
  box('#ddd8ca',0,2.35,-9,20,4.8,8);box('#435367',-2,2,-4.93,14,3.97,.21);
  for(let i=-8;i<6;i++)box('#9eaab0',i,2,-4.76,.09,4,.15);
  box('#ece5d8',-2,4.2,-5,15,.29,2.3);
  box('#9f4945',-5,5.6,-8,1.45,2.4,1.5);add('cone','#ad4844',-5,9,-8,2.36,6,2.36);
  box('#353535',-5,12.4,-8,.115,1.83,.115);box('#353535',-5,12.72,-8,1.23,.115,.115);
  for(const s of [-1,1])for(let i=0;i<5;i++)flowers(5.4*s,i*2-2,32,1.56);
  return;
 }
 const royal=id==='royal',w=royal?11:15;
 if(royal){
  ball('#7aa046',0,.18,-13,30,6.5,14);ball('#93ad51',0,3.16,-13,6,3.9,6);
  for(const s of [-1,1]){box('#64402c',s*7,.74,-10,1.4,1.5,1.4);for(let i=0;i<7;i++)cyl('#c4bba2',i*1.44-4.32,3.3,-10,.17,1.2,.17);}
  box('#cbb38d',0,.08,10,7,.19,26);
  for(let j=0;j<18;j++)for(let i=-1;i<2;i++)box('#a49c8d',i*1.04,.25,4+j*1.1,1.01,.29,1.08);
  for(const s of [-1,1])cyl('#a43725',s*2.7,3.1,10,.25,6.2,.25);
  for(const y of [5.1,5.89])box('#a33225',0,y,10,6.2,.17,.19);
  for(let i=-9;i<=9;i++)cyl('#b23d2a',i*.26,5.72,10,.082,1.32,.082);
  disk('#bb392f',0,5.67,10,.96,.21,.96,0,Math.PI/2);
  disk('#224f71',0,5.53,10.14,.57,.063,.57,0,Math.PI/2);
 }
 box('#b3afa3',0,.52,0,w+2,1.1,8.6);
 for(let i=0;i<6;i++)box('#c5bfb4',0,.13+i*.16,6-i*.34,4.2,.25,.38);
 box('#873827',0,3,-.55,w-3,4,4.6);
 for(let s of [-1,1])for(let j=0;j<5;j++){const x=(j-2)*(w-3)/4;
  cyl('#d4c9ad',x,1.25,s*2.8,.75,.4,.75);cyl('#982f23',x,3.43,s*2.8,.45,4.3,.45);
  for(let k=0;k<4;k++)box(k%2?'#33887a':'#923727',x,4.82+k*.2,s*2.8,.61+k*.34,.18,.65+k*.29);
 }
 for(let j=0;j<4;j++)box(['#22736b','#ad3824','#efaa57','#1f6456'][j],0,5+j*.18,0,w-1,.18,6.44);
 for(let i=-8;i<=8;i++){
  const x=i*(w-2)/17;
  box('#26756d',x,5.52,3.69,.23,.18,1.8,0,-.14);ball('#ffcb6a',x,5.62,4.6,.19,.19,.11);
 }
 if(!royal){
  for(let j=-5;j<=5;j++){box('#38796c',j,3.06,1.83,.92,3.48,.15);
   for(let i=0;i<6;i++)box('#8db89b',j-.39+.15*i,3.38,1.919,.035,2.35,.05);
   for(let i=0;i<10;i++)box('#98c19a',j,2.33+i*.23,1.93,.92,.035,.045);}
  textSign('大 雄 寶 殿',0,5.19,3.91,3.72,.96);
 }else{
  for(let s of [-1,1])for(const z of [4,6])cyl('#953523',s*2.53,2.94,z,.4,3.95,.4);
  roof(0,5.1,5.22,7,5.8,1.32);
 }
 roof(0,5.98,0,w+1,9.52,2.38);
}
// Horizontal framing at the subject, eye elevation, azimuth, focus height.
const views={lake:[30,.36,2.96,2.5],yeoul:[22,.44,.16,1],central:[35,.49,.22,1],jebu:[24,.26,-.25,5],gung:[24,.24,.38,2],marina:[41,.56,-.46,2],fossil:[17,.73,.19,1],wetland:[19,.25,.17,1.2],garden:[32,.28,.41,3.6],royal:[24,.44,.58,3],temple:[23,.22,.39,4],jeam:[22,.23,-.31,3.9]};
// Illustrative public plazas. Dimensions other than recorded floor counts are approximate.
function schoolyard(s){
 ground('#8bad6f');
 architecture(s,{box,line,ball,disk,roof,textSign});
 // Entrance promenade, track, grass field and white markings.
 box('#e1d5c1',0,.012,4,42,.12,8);
 box('#bc6348',0,.016,18,38,.12,21);
 for(let i=0;i<12;i++)box(i%2?'#5b996a':'#579262',-14.85+i*2.7,.025,18,2.7,.12,16);
 const stripe=(x,z,w,d)=>box('#f6f7dc',x,.102,z,w,.025,d);
 stripe(0,18,.09,14);
 for(const sign of [-1,1]){
  stripe(0,18+7*sign,30,.11);stripe(sign*15,18,.11,14);
  stripe(sign*11.7,18,.09,7);
  for(const z of [-3.5,3.5])stripe(sign*13.35,18+z,3.3,.1);
  for(let i=0;i<3;i++)stripe(0,18+sign*(8.4+.81*i),37,.07);
  const x=15*sign;
  for(const dz of [-2,2]){
   box('#f7f8ee',x,1.15,18+dz,.14,2.16,.14);
   line('#e0e9e4',[x,2.2,18+dz],[x+sign*1.25,.12,18+dz],.08);
  }
  box('#fffdfa',x,2.2,18,.15,.14,4.13);
  for(let i=-6;i<=6;i++)line('#dce6de',[x,2.18,18+i*.31],[x+sign*1.25,.12,18+i*.31],.024);
  for(let i=0;i<7;i++)tree(sign*(21+i%2),-4+i*5,4.2+(s.variant+i)%3);
  for(let i=0;i<3;i++)box('#e0bb86',sign*(19.5+i*.6),.22+i*.36,15,.65,.38,10);
 }
 for(let i=0;i<36;i++){
  const p=j=>[Math.cos(j*Math.PI/18)*2.8,.109,18+Math.sin(j*Math.PI/18)*2.8];
  line('#f5f6e1',p(i),p(i+1),.07);
 }
}
function plaza(s){
 if(s.school)return schoolyard(s);
 const i=publicPlaces.indexOf(s),town=s.id==='cityhall',tech=s.id==='ai-center',district=s.id==='dongtan-office';
 const accent=['#155378','#007f82','#2b557f','#8a4c39','#297963','#315984'][i%6];
 const stone=['#e6e0cf','#dee8ea','#e6dbc9'][i%3],glass=tech?'#19668b':'#315568';
 ground('#849c69');
 for(let j=-6;j<=6;j++)for(let k=0;k<9;k++)
  box((j+k)%2?'#c7c7bf':'#d1cfc5',j*3,.014,k*3,2.98,.12,2.98);
 for(const side of [-1,1]){
  for(let k=0;k<(halls.has(s.id)?3:6);k++){
   tree(side*(16+k%2),k*5-3,4.8+rand()*2);
   box('#607073',side*12,.36,k*4,2,.68,3.8);
   ball('#67924d',side*12,.88,k*4,2.16,1.1,3.94);
  }
  for(const z of (halls.has(s.id)?[8]:[8,16])){
   const x=side*9;
   box('#a26c43',x,.56,z,3,.16,.7);
   for(const d of [-1,1])box('#344749',x+d,.3,z,.14,.51,.58);
   cyl('#32485a',x+side*1.7,2.2,z,.09,4.4,.09);
   ball('!#fff6c9',x+side*1.7,4.48,z,.51,.53,.51);
  }
 }
 if(halls.has(s.id)){
  const [,,,w,d,,detail]=halls.get(s.id),stadium=s.id==='manse-office';
  const model=publicDetail(buildHall(s.id),s,true),scale=tech ? .85 : (stadium?54:38)/w;
  model.scale.setScalar(scale);model.position.z=-d*scale/2;
  scene.add(model);
  // A low stone wayfinder beside the path, clear of the entrance and parked cars.
  const tint=tech?'#193574':town?'#165e59':district?'#942d3d':'#234e69';
  box('#929996',-5,.21,10,5.5,.33,1.14);
  box('#eeeae0',-5,1.04,10,5.24,1.5,.69);
  box(tint,-7.48,1.05,10,.32,1.55,.79);
  textSign(s.name,-4.85,1.31,10.36,4.82,.84,'#f3efe5',tint);
  textSign(tech?'정문   ↗':stadium?'동측 출입구   ↗':'정문   ↑',-4.85,.65,10.36,4.82,.46,tint,'white');
  for(const side of [-1,1]){
   for(let i=0;i<4;i++)tree(side*(22+i%2),3-i*5,4.8+i*.3);
  }
  return;
 }
 if(!s.area&&s.id!=='stadium'){
  architecture(s,{box,line,ball,disk,roof,textSign});
  return;
 }
 if(s.id==='stadium'){
  for(let k=0;k<72;k++){
   const a=k*Math.PI/36;
   box('#e3e7ec',20*Math.sin(a),7.98+1.2*Math.sin(a)**2,-13+16*Math.cos(a),2.39,.85,7,a,.08);
   box('#456073',20.62*Math.sin(a),3,-13+16.62*Math.cos(a),1.72,3.1,.4,a);
  }
  disk('#d7e1e1',0,3,-13,39,6,31);
  disk('#436477',0,5.4,-13,40,2,32);
  for(let j=0;j<48;j++){
   const a=j*Math.PI/24;
   box('#f6f7ec',19.9*Math.sin(a),4,-13+16*Math.cos(a),.36,8,.48,a);
   box('#fdfcf3',19*Math.sin(a),8,-13+15*Math.cos(a),3.1,.4,6,a,.22);
  }
 }else{
  const floors=s.floors||(district?8:s.area?2:3+i%2),w=town?33:tech?21:22+(i%3)*2;
  const wing=(x,z,width,n)=>{
   const h=n*3.1;
   box(stone,x,h/2,z,width,h,10);
   for(let f=0;f<n;f++){
    const y=1.55+f*3.1;
    for(const side of [-1,1]){
     box(glass,x,y,z+side*5.04,width-.6,2.16,.12);
     box(stone,x,y+1.28,z+side*5.2,width+.2,.19,.6);
     for(let a=-width/2+.53;a<width/2;a+=1.65)box('#aec7ca',x+a,y,z+side*5.15,.094,2.24,.19);
     for(let d=-4;d<5;d+=2)box(glass,x+side*(width/2+.04),y,z+d, .12,2.1,1.62);
    }
   }
   box(accent,x,h+.12,z,width+.44,.42,10.46);
   box('#acb9b9',x-1,h+.72,z-1,width*.35,1,3);
  };
  wing(0,-6,w,floors);
  if(town||district||i%3===0)for(const side of [-1,1])wing(side*(w/2+2.65),-4,5.2,Math.max(2,floors-2));
  const h=floors*3.1;
  box(tech?'#274b60':accent,0,h/2,-.46,7,h,1.18);
  for(let a=-3;a<=3;a++)box('#80adbc',a,h/2,.18,.82,h-.12,.1);
  for(let j=0;j<5;j++)box(stone,-w/2+1+j*.56,h/2,-.71,.23,h+.3,.85);
  if(tech)textSign('AI',0,h-2.6,.33,4,3,accent,'#c3ffef');
 }
 for(const side of [-1,1]){
  box('#163847',side*1.14,1.62,3,2.25,3.14,.23);
  box('#6392a5',side*1.14,1.64,3.14,2.08,2.88,.09);
  box('#e6eeec',side*.23,1.27,3.25,.05,.64,.08);
  box(stone,side*4.85,1.9,3.5,.5,3.8,.55);
 }
 box(accent,0,3.98,2.1,12,1.38,4.8);
 textSign(s.name,0,3.98,4.52,11.65,1.27,accent,'#ffffff');
 for(let i=-4;i<=4;i+=2)box('!#ffecc7',i,3.26,3.52,.63,.08,.34);
 textSign(s.area?'화성특례시  ·  광장':'화성특례시',-8,1.24,5,4.2,.89,accent,'#fff');
 box('#78878a',-8,.8,4.8,4.35,1.61,.38);
}

