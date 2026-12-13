import * as T from '/hwaseong-sia-company/src/game/three.module.js';
import {list} from './catalog.js?v=arch2';
import {buildings} from './outlines.js?v=arch2';
import {glb} from './glb.js';
const $=id=>document.getElementById(id),canvas=document.querySelector('canvas'),stage=$('stage'),select=$('category');
const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;
renderer.setPixelRatio(Math.min(2,devicePixelRatio));
const camera=new T.PerspectiveCamera(39,1,.01,1000),scene=new T.Scene();
const sun=new T.DirectionalLight(0xfff3e4,2.05),rim=new T.DirectionalLight(0xc5defa,.76);
sun.position.set(-4,7,4);rim.position.set(4,1,-3);
scene.add(sun,rim,new T.HemisphereLight(0xf3f8ff,0xeadacb,1.72));
scene.add(sun.target);
const shadow=new T.Mesh(new T.PlaneGeometry(),new T.ShadowMaterial({opacity:.19,transparent:true,depthWrite:false}));
shadow.rotation.x=-Math.PI/2;shadow.receiveShadow=true;shadow.visible=false;scene.add(shadow);
sun.shadow.mapSize.setScalar(innerWidth<650?1024:2048);
let heading=0;
function lighting(active){
 shadow.visible=active&&!initial;sun.castShadow=active;
 if(!active){sun.position.set(-4,7,4);sun.target.position.set(0,0,0);return}
 root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});
 const r=initial?54:dimensions.length()*.64;
 shadow.scale.set(r*9,r*9,1);shadow.position.y=-.008;
 sun.target.position.copy(center);
 sun.position.set(-.75,1.24,.84).applyAxisAngle(new T.Vector3(0,1,0),heading).multiplyScalar(2*r).add(center);
 Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.1,far:6*r});
 sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00013;sun.shadow.normalBias=r*.00077;
 renderer.shadowMap.needsUpdate=true;
}
const ids=new Map(list.map(s=>[s.id,s])),key='sia-3d-shelf-v1',areas=['동탄','병점','서부'];
let pinned=new Set(),fav=false,page=0,filtered=[],current,root,version=0,full=false,spin=false,dirty=true;
try{pinned=new Set(JSON.parse(localStorage.getItem(key)||'[]'))}catch{}
const query=new URLSearchParams(location.search),start=query.get('id')||'cityhall';
let waiting=3,failed=0;
select.add(new Option('전체 자료',''));
for(const c of [...new Set(list.map(s=>s.cat)),...areas])select.add(new Option(c+(areas.includes(c)?' 건축 모형':''),c));
function tell(text){$('notice').hidden=!text;$('notice').textContent=text}
const compact=x=>x.replaceAll(/\s/g,'').toLowerCase();
function stepModel(delta){
 const count=filtered.length;
 if(!count)return;
 const pos=filtered.indexOf(current);
 const target=pos<0?(delta>0?0:count-1):(pos+delta+count)%count;
 openModel(filtered[target],full);
}
$('modelPrev').onclick=()=>stepModel(-1);
$('modelNext').onclick=()=>stepModel(1);
document.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('input,select,textarea,dialog,[contenteditable]')||document.body.classList.contains('open')||document.querySelector('dialog[open]'))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();
  document.getElementById(e.key==='ArrowLeft'?'modelPrev':'modelNext').click();
 }
});
function filter(reset=true,follow=false){
 if(reset)page=0;
 const term=compact($('search').value);
 filtered=list.filter(s=>(!fav||pinned.has(s.id))&&(!select.value||select.value===s.cat)&&(!term||compact([s.name,s.id,s.sub,s.cat,s.gu].join(' ')).includes(term)));
 const pos=filtered.indexOf(current);
 if(follow&&pos>=0)page=Math.floor(pos/40);
 $('modelCount').textContent=filtered.length?(pos<0?'결과 '+filtered.length.toLocaleString()+'개':(pos+1).toLocaleString()+' / '+filtered.length.toLocaleString()):'결과 없음';
 for(const id of ['modelPrev','modelNext'])$(id).disabled=!filtered.length||(pos===0&&filtered.length===1);
 const pages=Math.ceil(filtered.length/40);page=Math.min(page,Math.max(0,pages-1));
 $('results').textContent=filtered.length.toLocaleString()+'건'+(waiting?' · 건물 자료 로딩 중':failed?' · 일부 건물 로딩 실패':'');
 $('page').textContent=(pages?page+1:0)+' / '+pages;$('prev').disabled=!page;$('next').disabled=page+1>=pages;
 $('pages').hidden=pages<2;
 const el=$('list');el.replaceChildren();
 for(const s of filtered.slice(page*40,page*40+40)){
  const b=document.createElement('button'),sub=document.createElement('small');
  b.textContent=(pinned.has(s.id)?'★ ':'')+s.name;sub.textContent=s.cat+'  /  '+s.sub;
  b.append(sub);b.classList.toggle('active',s===current);
  b.onclick=()=>openModel(s);el.append(b);
 }
 if(!filtered.length)el.textContent=fav?'별표를 눌러 자료를 보관하세요.':'일치하는 자료가 없습니다.';
 if(reset)el.scrollTop=0;
 if(follow)el.querySelector('.active')?.scrollIntoView({block:'nearest'});
 $('favorites').classList.toggle('active',fav);$('pack').hidden=!fav||!pinned.size;
}
$('search').oninput=select.onchange=()=>filter();
$('favorites').onclick=()=>{fav=!fav;select.value=$('search').value='';filter()};
$('all').onclick=()=>{fav=false;select.value=$('search').value='';filter()};
$('prev').onclick=()=>{page--;filter(false);$('list').scrollTop=0};
$('next').onclick=()=>{page++;filter(false);$('list').scrollTop=0};
$('help').onclick=()=>document.querySelector('dialog').showModal();
$('browse').onclick=()=>document.body.classList.toggle('open');
stage.onpointerdown=()=>document.body.classList.remove('open');
function star(){$('quick').textContent=pinned.has(current.id)?'★':'☆';$('quick').classList.toggle('active',pinned.has(current.id))}
$('quick').onclick=()=>{
 if(!current)return;
 if(!pinned.delete(current.id))pinned.add(current.id);
 try{localStorage.setItem(key,JSON.stringify([...pinned]))}catch{alert('이 브라우저에서는 보관함이 임시로만 유지됩니다.')}
 star();filter(false);
};
const target=new T.Vector3(),center=new T.Vector3();
let angle=.46,elev=.34,dist=12,initial,dimensions,scale=1;
function sightScale(){return current.cat==='관광지'?1.37:1}
function fit(){
 const aspect=stage.clientWidth/stage.clientHeight;
 dist=initial?initial[0]*(sightScale())/(.87*Math.min(1.22,aspect)):Math.max(dimensions.x*.91+dimensions.z*.4,dimensions.z*.93,dimensions.y*aspect*1.43)*1.76/aspect+dimensions.z*.38;
 if(!initial)dist=Math.max(dist,dimensions.length()*1.13);
 if(!initial&&(current.campus||areas.includes(current.cat))){
  const theta=heading+.43,c=Math.abs(Math.cos(theta)),s=Math.abs(Math.sin(theta));
  const w=c*dimensions.x+s*dimensions.z,d=c*dimensions.z+s*dimensions.x;
  dist=Math.max(w*1.72/aspect,(dimensions.y*.94+d*.33)*2.08)+d*.33;
 }
 dirty=true;
}
function home(){target.copy(center);angle=initial?.[2]??(heading+.43);elev=initial?.[1]??.34;scale=1;fit()}
function dispose(obj){
 obj.removeFromParent();
 obj.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map?.dispose();o.material.dispose();if(o.isInstancedMesh)o.dispose()}});
}
async function openModel(s,whole=false){
 const token=++version;document.body.classList.remove('open');current=s;full=whole&&!!s.campus;
 star();filter(false,true);
 $('name').textContent=s.name;$('kind').textContent=s.cat+'   /   '+s.sub;
 $('campus').hidden=!s.campus;$('campus').textContent=full?'건물만':'주변 포함';
 $('download').disabled=$('png').disabled=true;$('info').textContent=$('note').textContent='';
 tell('모형을 준비하고 있습니다');
 if(root){dispose(root);root=null}
 try{
  const obj=await s.make(full);
  if(token!==version){dispose(obj.root||obj);return}
  root=obj.root||obj;initial=obj.view;
  const bounds=new T.Box3().setFromObject(root);
  if(!Number.isFinite(bounds.max.x))throw Error('empty model');
  dimensions=bounds.getSize(new T.Vector3());bounds.getCenter(center);
  if(initial)center.set(0,initial[3],0);
  else if(full||s.area||s.id==='stadium'){
   center.set(0,4,s.school?5:-4);initial=[s.school?81:73,.46,.38,4];
  }else{
   const group=new T.Group();group.add(root);group.position.set(-center.x,-bounds.min.y,-center.z);root=group;center.set(0,dimensions.y/2,0);
  }
  heading=obj.userData?.front??0;scene.add(root);lighting(s.campus||areas.includes(s.cat));home();
  const url=new URL(location.href);url.search='';url.searchParams.set('id',s.id);if(full)url.searchParams.set('full','1');history.replaceState(null,'',url);
  $('info').textContent=(s.url?'원본 GLB':initial?'장소 전체 · 정적 GLB':'개별 모형 · 정적 GLB')+'   /   '+s.id;
  $('note').textContent=s.area?'이 지역은 공통 광장 모형과 지명 표지로 표현했습니다.':areas.includes(s.cat)?'지도 외곽선을 바탕으로 창호와 입구, 지붕을 재구성했습니다. 실제 외관과 다를 수 있습니다.':s.school?'학교별 이름과 공통 설계를 활용한 모형입니다. 주변 포함을 누르면 운동장도 보입니다.':initial?'장면을 돌려 보거나 확대하세요. 동작과 물결 효과는 저장되지 않습니다.':'드래그로 회전 · 휠로 확대 · 오른쪽 버튼이나 두 손가락으로 이동';
  $('download').disabled=$('png').disabled=false;tell('');
 }catch(err){if(token!==version)return;console.error(err);tell('모형을 열지 못했습니다. 목록에서 다시 선택해 주세요.')}
}
$('campus').onclick=()=>openModel(current,!full);
$('link').onclick=async()=>{try{await navigator.clipboard.writeText(location.href);$('link').textContent='복사 완료';setTimeout(()=>$('link').textContent='링크 복사',1400)}catch{prompt('모형 주소',location.href)}};
function save(data,ext){
 const a=document.createElement('a'),url=typeof data==='string'?data:URL.createObjectURL(data);
 a.href=url;a.download=(current.name+(full?'_주변포함':'')).replace(/[\\/:*?"<>|]/g,'_')+'.'+ext;
 document.body.append(a);a.click();a.remove();if(url.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(url),60000);
}
$('download').onclick=()=>{try{save(current.url||glb(root,current.name),'glb')}catch(err){console.error(err);alert('GLB 저장에 실패했습니다.')}};
$('png').onclick=()=>{render();save(canvas.toDataURL(),'png')};
function zoom(d){scale=T.MathUtils.clamp(scale*d,.08,24);dirty=true}
$('in').onclick=()=>zoom(1.27);$('out').onclick=()=>zoom(1/1.27);
$('home').onclick=()=>{if(spin)$('spin').click();home()};
$('top').onclick=()=>{angle=0;elev=1.5707;dirty=true};
$('front').onclick=()=>{angle=heading;elev=0;dirty=true};
$('spin').onclick=()=>{spin=!spin;$('spin').classList.toggle('active',spin);$('spin').textContent=spin?'회전 정지':'자동 회전'};
const pointers=new Map();
canvas.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0016))};
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);pointers.set(e.pointerId,[e.clientX,e.clientY])};
canvas.onpointerup=canvas.onpointercancel=e=>pointers.delete(e.pointerId);
canvas.onpointermove=e=>{
 const p=pointers.get(e.pointerId);if(!p||!root)return;
 const q=[...pointers.values()].find(v=>v!==p),x=e.clientX,y=e.clientY,dx=x-p[0],dy=y-p[1];
 if(q)zoom(Math.hypot(q[0]-x,q[1]-y)/Math.max(1,Math.hypot(q[0]-p[0],q[1]-p[1])));
 if(q||e.buttons===2||e.shiftKey){
  const unit=dist/scale*.709/canvas.clientHeight/(q?2:1);
  target.add(new T.Vector3(-dx*unit,dy*unit,0).applyQuaternion(camera.quaternion));
 }else{angle-=dx*.009;elev=T.MathUtils.clamp(elev+dy*.009,-1.55,1.5707)}
 pointers.set(e.pointerId,[x,y]);dirty=true;
};
new ResizeObserver(()=>{renderer.setSize(stage.clientWidth,stage.clientHeight,false);if(root)fit()}).observe(stage);
function render(){
 if(!root)return;
 const r=dist/scale;camera.aspect=stage.clientWidth/stage.clientHeight;camera.far=Math.max(r*5,800);camera.near=Math.max(.003,r*.0005);camera.updateProjectionMatrix();
 camera.position.set(Math.sin(angle)*Math.cos(elev),Math.sin(elev),Math.cos(angle)*Math.cos(elev)).multiplyScalar(r).add(target);camera.lookAt(target);
 renderer.render(scene,camera);dirty=false;
}
let prev=0;
function frame(t){requestAnimationFrame(frame);if(spin){angle+=Math.min(t-prev,60)*.00034;dirty=true}prev=t;if(dirty)render()}
frame(0);filter();
if(ids.has(start))openModel(ids.get(start),query.has('full'));
for(const area of areas)buildings(area).then(rows=>{
 for(const row of rows){list.push(row);ids.set(row.id,row)}
 if(!version&&ids.has(start))openModel(ids.get(start));
}).catch(e=>{failed++;console.error(e)}).finally(()=>{waiting--;filter(false);if(!waiting&&!version)openModel(ids.get('cityhall'))});
import {zip} from './bundle.js';
$('pack').onclick=async()=>{
 const button=$('pack'),chosen=[...pinned].map(id=>ids.get(id));
 if(chosen.some(s=>!s))return alert('아직 불러오지 못한 모형이 있습니다. 건물 자료를 모두 불러온 뒤 다시 시도하세요.');
 button.disabled=true;
 try{
  const files=zip(),index=['SIA 3D 디자인 자료실','게임용 재구성 자료 · 학교 등은 건물만 포함','© OpenStreetMap contributors ODbL https://www.openstreetmap.org/copyright','Seo et al. CC BY 4.0 https://doi.org/10.5281/zenodo.19059275 (일부 건물 외곽선 및 높이 변환)',''];
  for(const [i,s] of chosen.entries()){
   button.textContent=(i+1)+' / '+chosen.length+' 준비 중';
   await new Promise(resolve=>setTimeout(resolve,10));
   let data;
   if(s.url){const r=await fetch(s.url);if(!r.ok)throw Error(s.name);data=await r.blob()}
   else{
    const m=await s.make(false),o=m.root||m;
    if(!m.view&&!s.area&&s.id!=='stadium'){
     const b=new T.Box3().setFromObject(o),center=b.getCenter(new T.Vector3());
     o.position.sub(new T.Vector3(center.x,b.min.y,center.z));
    }
    data=glb(o,s.name);dispose(o);
   }
   const file=String(i+1).padStart(3,'0')+'_'+s.name.replace(/[\\/:*?"<>|]/g,'_')+'.glb';
   await files.add(file,data);index.push(file+'  '+location.origin+'/design/?id='+encodeURIComponent(s.id));
  }
  await files.add('목록.txt',new Blob([index.join('\n')]));
  const a=document.createElement('a');a.href=URL.createObjectURL(files.finish());a.download='SIA-3D.zip';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 }catch(e){console.error(e);alert('묶음 저장에 실패했습니다. 모형별로 저장해 주세요.')}
 finally{button.disabled=false;button.textContent='보관함 GLB 묶음 저장'}
};
