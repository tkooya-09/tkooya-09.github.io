import {collection,extra} from '/hwaseong-sia-company/sculta/collection.js?v=hd2'
// Five offset species groups per variant. Each 1–100 variant appears in exactly five islands.
export function roster(page){
 const variant=Math.floor(page/5)+1
 return Array.from({length:10},(_,index)=>{
  const plant=index>=5,j=index%5,group=plant?2:1
  const species=(page%5+j*5+(plant?2:0))%25
  return {plant,j,variant,species,k:(plant?45:20)+species,name:extra[group][species]}
 })
}
export function habitat(T,world,reset,playing){
 const $=id=>document.getElementById(id),root=new T.Group()
 world.add(root)
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.63})
 const ball=new T.SphereGeometry(1,18,12),cube=new T.BoxGeometry()
 const ground=new T.CircleGeometry(1,24),shade=new T.MeshBasicMaterial({color:0x294d36,transparent:true,opacity:.17,depthWrite:false})
 const pieces=[],badges=new Set()
 let page=0,playingNow=false
 try{
  page=Number(localStorage.siaHabitatPage)||0
  for(const n of JSON.parse(localStorage.siaHabitatBadges||'[]'))if(Number.isInteger(n)&&n>=0&&n<500)badges.add(n)
 }catch{}
 const requested=Number(new URLSearchParams(location.search).get('island'))
 if(Number.isInteger(requested)&&requested>0&&requested<=500)page=requested-1
 if(!Number.isInteger(page)||page<0||page>=500)page=0
 function bake(row){
  // Bake per-vertex colour to keep each tree or animal to one draw call.
  const xyz=[],norm=[],rgb=[],indices=[],tmp=new T.Object3D(),v=new T.Vector3(),nm=new T.Matrix3(),tint=new T.Color()
  collection(row.k,row.variant,null,(type,c,x,y,z,w,h,d,angle)=>{
   const g=type==='C'?new T.CylinderGeometry(d,w,h,18):type==='B'?cube:ball
   tmp.position.set(x,y,z);tmp.rotation.z=-angle*Math.PI/180
   if(type==='C')tmp.scale.setScalar(1);else tmp.scale.set(w,h,d)
   tmp.updateMatrix();nm.getNormalMatrix(tmp.matrix);tint.set('#'+c)
   const offset=xyz.length/3
   for(let i=0;i<g.attributes.position.count;i++){
    v.fromBufferAttribute(g.attributes.position,i).applyMatrix4(tmp.matrix);xyz.push(v.x,v.y,v.z)
    v.fromBufferAttribute(g.attributes.normal,i).applyNormalMatrix(nm);norm.push(v.x,v.y,v.z)
    rgb.push(tint.r,tint.g,tint.b)
   }
   for(const i of g.index.array)indices.push(i+offset)
   if(type==='C')g.dispose()
  })
  const g=new T.BufferGeometry()
  for(const [label,array] of [['position',xyz],['normal',norm],['color',rgb]])g.setAttribute(label,new T.Float32BufferAttribute(array,3))
  g.setIndex(indices);g.computeBoundingBox()
  const bounds=g.boundingBox,size=bounds.getSize(new T.Vector3()),mid=bounds.getCenter(new T.Vector3())
  const mag=(row.plant?1.48:1.21)/Math.max(size.x,size.y,size.z)
  g.translate(-mid.x,-bounds.min.y,-mid.z);g.scale(mag,mag,mag)
  const model=new T.Mesh(g,mat);model.name=row.name+' '+row.variant+'번'
  const angle=(row.j+(row.plant?.5:0))*Math.PI*.4,r=row.plant?4.51:4.57
  const x=r*Math.sin(angle),z=r*Math.cos(angle)
  const disk=new T.Mesh(ground,shade);disk.rotation.x=-Math.PI/2
  disk.position.set(x,.026,z);disk.scale.set(.49,.32,1)
  model.position.set(x,.026,z);root.add(model,disk)
  pieces.push({...row,model,disk,x,z,angle,at:-1e6})
 }
 function update(){
  $('zoneNo').textContent=(page+1)+' / 500'
  $('zoneSmall').textContent='🌿 '+(page+1)+'섬'
  $('albumCount').textContent='완료한 섬 '+badges.size+' / 500'
  $('zoneIndex').value=page+1
  $('seenHere').textContent=badges.has(page)?'★ 탐험 완료':'별 5개를 모아 보세요'
 }
 function openPage(i){
  page=(i+500)%500
  for(const {model} of pieces)model.geometry.dispose()
  pieces.length=0;root.clear();$('speciesList').replaceChildren()
  for(const item of roster(page)){
   bake(item)
   const a=document.createElement('a')
   a.href='/hwaseong-sia-company/sculta/?q='+encodeURIComponent(item.name+' '+item.variant+'번')
   a.textContent=(item.plant?'🌱 ':'🐾 ')+item.name+' '+item.variant+'번'
   a.target='_blank';a.rel='noopener';$('speciesList').append(a)
  }
  try{localStorage.siaHabitatPage=page}catch{}
  update()
 }
 const dialog=$('zoneDialog')
 function pick(i){if(dialog.open)dialog.close();openPage(i);reset(true)}
 $('zoneSmall').onclick=$('zoneShow').onclick=()=>{update();dialog.showModal()}
 $('zoneClose').onclick=()=>dialog.close()
 $('zoneGo').onclick=()=>{if($('zoneIndex').reportValidity())pick(Number($('zoneIndex').value)-1)}
 $('zoneBack').onclick=()=>pick(page-1);$('zoneForward').onclick=$('newIsland').onclick=()=>pick(page+1)
 for(const group of [1,2])for(const [i,name] of extra[group].entries())$('chooseSpecies').add(new Option(name,(group-1)*25+i))
 $('findHabitat').onclick=()=>{
  if(!$('variant').reportValidity())return
  const k=+$('chooseSpecies').value
  pick((+$('variant').value-1)*5+(k%5+(k>=25?3:0))%5)
 }
 openPage(page)
 return {
  start(on){root.visible=playingNow=on;$('zoneSmall').hidden=!on;for(const p of pieces)p.at=-1e6},
  greet(j,t,won){
   const p=pieces[j];p.at=t
   if(won){badges.add(page);try{localStorage.siaHabitatBadges=JSON.stringify([...badges])}catch{}update()}
   else $('hint').textContent=p.name+' 친구가 인사해요!'
  },
  tick(t){
   if(!playingNow||!playing())return
   for(const p of pieces){
    const {model,disk,angle,x,z,plant}=p,u=t*.001+p.j*2.7
    if(plant){model.rotation.z=.052*Math.sin(1.8*u);model.rotation.y=.37+angle;continue}
    const tau=Math.max(0,Math.min(1,(t-p.at)/750))
    const step=.19*Math.sin(u),hop=.43*4*tau*(1-tau)
    model.position.set(x+Math.cos(angle)*step,.026+hop+.014*Math.abs(Math.sin(u*3)),z-Math.sin(angle)*step)
    model.rotation.y=-Math.sin(angle)*.52+.21*Math.sin(u*.84)+Math.PI*2*tau
    model.rotation.z=.048*Math.sin(3*u)
    disk.position.x=model.position.x;disk.position.z=model.position.z;disk.scale.set(.49-hop*.25,.32-hop*.15,1)
   }
  }
 }
}
