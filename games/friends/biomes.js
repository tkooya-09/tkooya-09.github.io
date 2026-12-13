import {gameMap} from '/hwaseong-sia-company/sculta/photo.js'
export const areas=['🌲 솔바람 숲','🌵 노을 사막','🐚 산호 바다','❄️ 별빛 설산']
const palettes=[
 ['a5d75f','4c9554','436e44','leaf','f7f890'],
 ['ffcd83','d78149','bf603b','sand','ffebb3'],
 ['ffe1a0','4ccebf','29afc3','sand','edffff'],
 ['eaf7ff','a4c7ec','6896c5','snow','ffffff']
]
export function biome(T,parent,page){
 const id=page%4,[surface,rim,base,photo,tone]=palettes[id]
 const scene=new T.Group();parent.add(scene)
 let seed=301+page*103
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const geometry={round:new T.SphereGeometry(1,12,8),cone:new T.ConeGeometry(1,1,9),pole:new T.CylinderGeometry(1,1,1,12),stone:new T.DodecahedronGeometry(1),box:new T.BoxGeometry()}
 const temp=new T.Object3D(),groups={}
 function stamp(form,c,x,y,z,w,h,d=w,tilt=0,yaw=0){
  temp.position.set(x,y,z);temp.rotation.set(0,yaw,tilt,'YXZ');temp.scale.set(w,h,d);temp.updateMatrix()
  ;(groups[form]??=[]).push([temp.matrix.clone(),new T.Color('#'+c)])
 }
 const circle=(r,y,c,photo,rep=3)=>{
  const map=photo?gameMap(T,photo,rep):null
  const mesh=new T.Mesh(new T.CircleGeometry(r,96),new T.MeshStandardMaterial({color:'#'+c,map,bumpMap:map,bumpScale:.013,roughness:.88}))
  mesh.rotation.x=-Math.PI/2;mesh.position.y=y;scene.add(mesh);return mesh
 }
 circle(5.86,.003,surface,photo)
 circle(6.03,-.032,rim)
 circle(45,-.82,base,id===2?null:photo,12)
 stamp('pole',rim,0,-.54,0,6,1,6)
 const sea=id===2
 function tree(x,z,h,snow=false){
  stamp('pole','795637',x,h*.23,z,.09,h*.5)
  for(let a=0;a<3;a++){
   const w=h*(.32-a*.052),y=h*(.45+.21*a)
   stamp('cone',snow?'39797b':['237650','349959','76b848'][a],x,y,z,w,h*.56)
   if(snow)stamp('cone','f5fbff',x,y+.091*h,z,w*.88,h*.45)
  }
 }
 function cactus(x,z,h){
  stamp('round','498f60',x,h*.46,z,.145,h*.55)
  for(let d of [-1,1]){
   stamp('round','519f62',x+.16*d,h*.43,z,.21,.081,.1)
   stamp('round','519f62',x+.3*d,h*.57,z,.097,h*.22)
  }
  stamp('round','eb6080',x,h,z,.11,.084)
 }
 for(let i=0;i<30;i++){
  const a=(i+.15)*Math.PI/15,x=Math.sin(a),z=Math.cos(a),r=5.57
  const h=(.73+.7*rand())*(z>.45?.34:1)
  if(id===0){
   if(i%3===0&&z<.52)tree(x*r,z*r,h*1.35)
   else{
    stamp('round','59a744',r*x,.11,r*z,.35,.19,.33)
    for(let j=0;j<3;j++)stamp('round',['fffccd','fe8092','ffca48'][j],x*r+.13*(j-1),.29,z*r+rand()*.12,.076,.075)
   }
  }else if(id===1){
   if(i%4===0&&z<.5)cactus(x*r,z*r,h)
   else stamp('stone',i%2?'cd7448':'f2a55e',r*x,.06,r*z,.31,h*.34,.29,.12,a)
  }else if(sea){
   stamp('round','fff9e4',6.03*x,-.046,6.03*z,.65,.108,.19,0,a)
   if(i%6===2&&z<.48){
    stamp('pole','bd7b44',r*x,h*.51,r*z,.088,h)
    for(let j=0;j<6;j++)stamp('round',j%2?'45964c':'85c953',x*r+Math.sin(j*1.047)*.33,h,r*z+Math.cos(j*1.047)*.33,.14,.09,.53,0,j*1.047)
   }else if(i%2===0){
    for(let j=0;j<5;j++)stamp('round','f28f78',r*x+.14*Math.sin(j*1.257),.093,r*z+.14*Math.cos(j*1.257),.061,.067,.154,0,j*1.257)
   }
  }else{
   if(i%4===1&&z<.45)tree(x*r,z*r,h*1.2,true)
   else stamp('stone',i%2?'d9ecff':'b4d3f7',r*x,.1,r*z,.38,.29*h,.31,0,a)
  }
 }
 for(let i=0;i<42;i++){
  const a=i*2.4,r=7.2+rand()*4.6,x=r*Math.sin(a),z=r*Math.cos(a)
  if(z>2.1&&Math.abs(x)<5.5)continue
  const h=.96+rand()*2.8
  if(id===0)tree(x,z,h)
  if(id===1){
   if(i%3)stamp('round','ecac5d',x,-.75,z,2.1,h*.46,1.7,0,a)
   else for(let j=0;j<3;j++)stamp('pole',['b05a37','ea924b','ffb860'][j],x,h*(.14+j*.25)-.73,z,1-j*.17,h*.27)
  }
  if(id===3){
   stamp('cone','769dc8',x,h/2-.72,z,1.65,h)
   stamp('cone','f3fcff',x,h*.8-.708,z,.69,.42*h)
  }
 }
 // Small visual trail at the five collection sites.
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){
  const a=i*1.256637,r=1.32+j*.5
  stamp('round',id===3?'abcded':id===0?'cee588':'efbb73',Math.sin(a)*r,.011,Math.cos(a)*r,.096,.014,.143,0,a)
 }
 const owned=[]
 for(const [key,items] of Object.entries(groups)){
  const mat=new T.MeshStandardMaterial({roughness:.8})
  const mesh=new T.InstancedMesh(geometry[key],mat,items.length)
  items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,c)})
  mesh.frustumCulled=false;scene.add(mesh);owned.push(mesh)
 }
 let boat
 if(sea){
  boat=new T.Group();scene.add(boat)
  function make(g,color,y){const o=new T.Mesh(g,new T.MeshStandardMaterial({color}));o.position.y=y;boat.add(o);return o}
  make(new T.SphereGeometry(.65,16,10),0xd5563f,.02).scale.set(1,.35,.51)
  make(new T.CylinderGeometry(.035,.035,1.45),0x764228,.7)
  const sail=new T.BufferGeometry()
  sail.setAttribute('position',new T.Float32BufferAttribute([0,.33,0,.72,.33,0,0,1.43,0],3));sail.computeVertexNormals()
  make(sail,0xfff4ce,0).material.side=T.DoubleSide
 }
 const particles=new Float32Array((id===3?145:66)*3)
 for(let i=0;i<particles.length;i++)particles[i]=rand()
 const geo=new T.BufferGeometry(),attr=new T.BufferAttribute(particles.slice(),3)
 geo.setAttribute('position',attr)
 const motes=new T.Points(geo,new T.PointsMaterial({color:'#'+tone,size:sea?.096:.065,transparent:true,opacity:id===1?.55:.9,depthWrite:false}))
 motes.frustumCulled=false;scene.add(motes)
 return {
  tick(ms){
   const t=ms*.001
   if(boat){boat.position.set(Math.sin(t*.24)*3.9,-.51+Math.sin(t*2)*.07,-6.54);boat.rotation.z=.1*Math.sin(2*t)}
   for(let i=0;i<particles.length;i+=3){
    const a=particles[i],b=particles[i+1],c=particles[i+2]
    if(sea){const r=6.36+3*c+.2*Math.sin(t+a*12);attr.setXYZ(i/3,Math.sin(a*6.28)*r,-.73+Math.sin(t*2+7*b)*.07,Math.cos(a*6.28)*r)}
    else if(id===3)attr.setXYZ(i/3,14*a-7+.37*Math.sin(t+b*9),5.5*((b+t*.19)%1),14*c-7)
    else if(id===1)attr.setXYZ(i/3,14*((a+t*.126)%1)-7,.09+b*.48,14*c-7)
    else attr.setXYZ(i/3,12*a-6+.4*Math.sin(t+9*c),b*1.66+.43+.31*Math.sin(t+5*a),12*c-6)
   }
   attr.needsUpdate=true
  },
  dispose(){
   parent.remove(scene)
   for(const m of owned)m.dispose()
   const geos=new Set(Object.values(geometry))
   scene.traverse(o=>{if(o.geometry)geos.add(o.geometry);o.material?.dispose()})
   for(const g of geos)g.dispose()
  }
 }
}
