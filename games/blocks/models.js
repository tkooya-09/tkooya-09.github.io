import * as T from '/hwaseong-sia-company/src/game/three.module.js';
import {GLTFLoader} from '/hwaseong-sia-company/src/game/vendor/loaders/GLTFLoader.js';
export const names=['코리요','스포츠카','택시','시내버스','오토바이','트럭','아파트','주택','카페','시청','공장','학교','직선 도로','커브 도로','교차로','횡단보도','보도블록','잔디','가로등','형광등','신호등','정류장','벤치','울타리','활엽수','소나무','꽃밭','분수','바위','연못'];
const chalk=0xfff8e5,ink=0x273857,glass=0x4489aa,red=0xf35143,green=0x24ae7f,gold=0xffbe35,blue=0x2975eb;
const cube=new T.BoxGeometry(),sphere=new T.IcosahedronGeometry(1,1),tube=new T.CylinderGeometry(1,1,1,20);
const materials=new Map();
export const lamps=[];
function mat(c,lit=false){
 const k=c+'-'+lit;
 if(!materials.has(k)){
  const m=new T.MeshStandardMaterial({color:c,roughness:.77,flatShading:true});
  materials.set(k,m);
  if(lit)lamps.push(m);
 }
 return materials.get(k);
}
export function model(i){
 const g=new T.Group();
 function add(geo,c,x,y,z,a,b,d,lit=false){
  const m=new T.Mesh(geo,mat(c,lit));m.position.set(x,y,z);m.scale.set(a,b,d);m.castShadow=m.receiveShadow=true;g.add(m);return m;
 }
 const B=(...a)=>add(cube,...a),S=(...a)=>add(sphere,...a),C=(c,x,y,z,r,h,lit)=>add(tube,c,x,y,z,r,h,r,lit);
 function tree(x,z,h,pine){
  C(0x895335,x,h*.22,z,.09,h*.46);
  if(pine)for(let k=0;k<3;k++)add(new T.ConeGeometry(1,1,9),[0x157961,0x1b956b,0x44bc76][k],x,h*(.44+k*.19),z,.49-k*.09,h*.48,.49-k*.09);
  else {S(0x3eb655,x,h*.62,z,.54,h*.36,.52);S(0x86cf38,x+.08,h*.8,z,.4,h*.24,.4)}
 }
 if(i===0){S(green,0,.63,0,.53,.62,.51);S(gold,0,1.18,0,.65,.54,.6);for(const x of [-.2,.2])S(ink,x,1.24,.56,.06,.09,.05)}
 if(i>=1&&i<=5){
  const c=[0,red,gold,blue,0xee4434,0xff7740][i],bus=i===3,bike=i===4,truck=i===5,w=bike?.38:bus?.86:.82,l=bus?1.88:1.55;
  for(const z of [-1,1])for(const side of bike?[0]:[-1,1]){
   const x=side*w*.48,r=bike?.245:.175;
   C(0x20283b,x,r,z*l*.33,r,.16).rotation.z=Math.PI/2;
   C(0xb4cee3,x,r,z*l*.33,r*.52,.174).rotation.z=Math.PI/2;
  }
  if(bike){
   B(red,0,.43,0,.35,.27,.85);B(ink,0,.6,-.19,.38,.1,.56);
   B(ink,0,.58,.43,.1,.78,.12).rotation.x=-.24;B(ink,0,.92,.35,.69,.07,.08);
   S(chalk,0,.76,.52,.13,.13,.09,true);S(red,0,.61,.29,.26,.19,.25);
  }else{
   B(c,0,.36,0,w,.37,l);B(chalk,0,.22,0,w+.02,.085,l+.02);
   for(const x of [-.27,.27]){B(chalk,x,.4,l/2,.17,.1,.035,true);B(red,x,.4,-l/2,.17,.11,.035,true)}
   if(truck)B(chalk,0,.85,-.32,.91,.87,1);
   const d=bus?1.81:truck?.53:.91,z=truck?.48:-.04;
   B(ink,0,.67,z,w*.93,bus?.48:.32,d);B(c,0,bus?.95:.85,z,w*.98,.095,d+.04);
   B(glass,0,.68,z+d/2,w*.82,bus?.34:.23,.018);
   for(let j=0;j<(bus?5:2);j++)B(glass,0,.69,z-d/2+(j+.5)*d/(bus?5:2),w*.95,bus?.32:.21,d/(bus?5:2)-.045);
   if(i===2)B(chalk,0,.97,0,.4,.16,.2,true);
  }
 }
 if(i>=6&&i<=11){
  const n=[6,1,1,3,1,2][i-6],c=[blue,red,0xf46757,green,0x69809c,gold][i-6],h=n*.58+.42;
  B(i===8?0xffcd87:chalk,0,h/2,0,1.53,h,1.32);
  for(let j=0;j<n;j++){
   for(let k=-1;k<=1;k++)B((j+k)%3===0?0xffcf76:glass,k*.46,.64+j*.58,0,.33,.33,1.34,(j+k)%3===0);
   for(const z of [-.34,.34])B(glass,0,.65+j*.58,z,1.55,.29,.37);
   B(c,0,.43+j*.58,0,1.58,.055,1.37);
  }
  B(ink,0,.29,.69,.38,.58,.08);B(glass,0,.25,.74,.29,.42,.03);
  B(c,0,h,0,1.7,.14,1.46);
  if(i===7||i===11){for(const x of [-1,1])B(c,.422*x,h+.23,0,1,.13,1.54).rotation.z=-x*.48;B(chalk,.5,h+.48,-.3,.18,.52,.22)}
  if(i===8)for(let j=-3;j<=3;j++)B(j%2?red:chalk,j*.23,.87,.79,.23,.13,.39).rotation.x=.27;
  if(i===9){B(chalk,0,1,.77,1.54,.14,.45);for(let k=-2;k<=2;k++)C(chalk,k*.32,.51,.86,.054,.99);C(0x3b9c9e,0,h+.22,0,.52,.36);S(gold,0,h+.56,0,.15,.21,.15)}
  if(i===10)for(const x of [-.5,.45]){C(red,x,h+.41,-.33,.15,.87);C(chalk,x,h+.63,-.33,.155,.17)}
  if(i===6)B(chalk,0,h+.18,0,.73,.32,.71);
 }
 if(i>=12&&i<=17){
  B(i===17?0x92d75d:i===16?0xd1dce1:0x52617b,0,-.09,0,1.987,.18,1.987);
  if(i===12)for(const x of [-.86,0,.86])for(const z of [-.5,.5])B(x?chalk:gold,x,.005,z,.045,.01,x?.99:.55);
  if(i===13){
   for(const r of [.14,1,1.86]){const arc=new T.Mesh(new T.RingGeometry(r-.024,r+.024,28,1,Math.PI/2,Math.PI/2),mat(r===1?gold:chalk));arc.rotation.x=-Math.PI/2;arc.position.set(1,.01,1);g.add(arc)}
  }
  if(i===14)for(const x of [-1,1])for(const z of [-1,1])B(chalk,.85*x,.005,.85*z,.29,.01,.29);
  if(i===15)for(let j=-3;j<=3;j++)B(chalk,j*.25,.005,0,.15,.01,1.04);
  if(i===16)for(const x of [-.5,.5])for(const z of [-.5,.5])B(0xe7e3d6,x,.004,z,.97,.008,.97);
 }
 if(i>=18&&i<=20){
  C(ink,-.46,1,0,.053,2);C(ink,-.46,.12,0,.135,.25);
  if(i!==20){
   B(ink,.04,2,0,1.1,.09,.12);
   B(i===18?ink:0xbacbde,.25,1.94,0,i===18?.71:1.54,.1,.34);
   for(const z of [-.09,.09])B(i===18?0xffd681:0xe6fcff,.25,1.86,z,i===18?.61:1.46,.08,.1,true);
   const bulb=new T.PointLight(i===18?0xffc065:0xb3e7ff,0,3.8);bulb.position.set(.25,1.73,0);g.add(bulb);
  }else{
   B(ink,-.46,1.64,0,.41,1.03,.28);
   [red,gold,green].forEach((c,j)=>S(c,-.46,1.95-j*.31,.15,.118,.118,.055,true));
  }
 }
 if(i===21||i===22){
  for(const x of [-.57,.57])B(ink,x,.22,0,.09,.44,.38);
  for(let j=0;j<3;j++)B(0xb66536,0,.45,(j-1)*.16,1.53,.095,.14);
  B(0xd88740,0,.72,-.21,1.52,.26,.08);
  if(i===21){for(const x of [-.78,.78])B(ink,x,.84,-.37,.09,1.67,.08);B(blue,0,1.68,0,1.88,.13,1.12);B(chalk,0,1.42,-.37,1.48,.18,.09,true)}
 }
 if(i===23){for(const x of [-.8,-.4,0,.4,.8])B(chalk,x,.38,0,.19,.76,.13);for(const y of [.22,.57])B(chalk,0,y,0,2,.11,.12)}
 if(i===24||i===25)tree(0,0,1.97,i===25);
 if(i===26)for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){S(green,j*.44,.18,k*.42,.32,.23,.3);S([red,gold,chalk][(j+k+3)%3],j*.44,.43,k*.42,.16,.15,.16)}
 if(i===27){C(chalk,0,.16,0,.88,.32);C(0x21c0ef,0,.33,0,.8,.07);C(chalk,0,.7,0,.14,.75);C(chalk,0,.96,0,.51,.14);C(0x21c0ef,0,1.04,0,.44,.04);S(0x65dcff,0,1.25,0,.15,.32,.15)}
 if(i===28){S(0x8797ac,-.15,.35,0,.59,.62,.52);S(0xb4b7bc,.42,.21,.25,.37,.35,.42)}
 if(i===29){C(0x30bceb,0,.026,0,.91,.052);for(let j=0;j<9;j++)S(0xa7b8bc,.82*Math.cos(j),.07,.82*Math.sin(j),.2,.13,.2);C(green,.2,.07,-.38,.23,.05)}
 return g;
}
export async function originals(i){
 const m=(await new GLTFLoader().loadAsync('/hwaseong-sia-company/assets/'+(i?'sportscar/sportscar':'koriyo-sculpt/koriyo')+'.glb')).scene;
 const b=new T.Box3().setFromObject(m),s=b.getSize(new T.Vector3()),p=b.getCenter(new T.Vector3());
 const root=new T.Group();root.scale.setScalar(i?1.78/Math.max(s.x,s.z):1.85/s.y);
 m.position.sub(new T.Vector3(p.x,b.min.y,p.z));m.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});root.add(m);return root;
}
