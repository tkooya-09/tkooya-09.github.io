import * as T from "/hwaseong-sia-company/src/game/three.module.js";

// Footprints in quarter-metres, aligned with the regional road coordinates.
// Window patterns, roof finishes and colours are illustrative.
function facade(kind){
 const c=document.createElement('canvas');c.width=c.height=256;
 const g=c.getContext('2d');
 function rect(color,x,y,w,h){g.fillStyle=color;g.fillRect(x,y,w,h);}
 rect(['#e7d1ac','#e7e6de','#c4cdd1','#f8f6ee'][kind],0,0,256,256);
 if(kind===0){
  for(let y=0;y<256;y+=8){
   rect('#ac765c',0,y,256,7);
   for(let x=y%16?0:10;x<256;x+=20)rect('#bd8b6c',x,y,1,7);
  }
 }else if(kind===2){
  for(let x=0;x<256;x+=8)rect('#9ea9af',x,0,2,256);
  rect('#435b71',0,0,256,18);rect('#596575',0,215,256,41);
 }else{
  rect('#9aa3a6',0,0,256,5);rect('#d7d7d2',0,5,256,6);
  rect('#b8bdba',0,0,3,256);
  if(kind===3)rect('#8b9eaa',0,0,24,256);
 }
 const x=[52,14,21,42][kind],y=[64,30,50,38][kind],h=[106,174,51,144][kind],w=256-2*x;
 rect('#616566',x-5,y-5,w+10,h+14);
 const glass=g.createLinearGradient(0,y,0,y+h);
 glass.addColorStop(0,'#324958');glass.addColorStop(.5,'#7a99a6');glass.addColorStop(1,'#3c545e');
 rect(glass,x,y,w,h);
 for(let i=x;i<x+w;i+=w/(kind===0?2:4))rect('#e0e3e0',i,y,4,h);
 rect('#cbd3d3',x,y+h*.63,w,3);rect('#edeae1',x-9,y+h+3,w+18,6);
 if(kind===3)for(let i=x;i<x+w;i+=10)rect('#b2bcc0',i,y+h-30,2,31);
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
 map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;
 return map;
}
const shades=[0xffffff,0xf1e6d7,0xd9dfe2,0xfff3dc,0xf1edeb];
function block(rows,materials){
 const group=new T.Group();
 const parts=materials.map(()=>({pos:[],uv:[],colors:[]}));
 const tri=(part,a,b,c,tint,uv=[0,0,1,0,1,1])=>{
  part.pos.push(...a,...b,...c);part.uv.push(...uv);
  for(let i=0;i<3;i++)part.colors.push(tint.r,tint.g,tint.b);
 };
 for(const row of rows){
  const [kind,n,x,z]=row,h=kind===2?Math.max(6,n*4):n*3.12+.52;
  const seed=Math.abs(x*31+z),tint=new T.Color(shades[seed%shades.length]);
  const ring=[];
  for(let i=2;i<row.length;i+=2)ring.push(new T.Vector2(row[i]/4,row[i+1]/4));
  const roof=new T.Color((kind===0?[0x754837,0x425663,0x595557]:kind===2?[0x526e87,0x617d80,0xa6b2b8]:[0x778880,0x908e89,0x82948b])[seed%3]);
  const top=ring.map(p=>[p.x,h,p.y]);
  for(let i=0;i<top.length;i++){
   const a=top[i],b=top[(i+1)%top.length],u=[a[0],0,a[2]],v=[b[0],0,b[2]];
   const cols=Math.max(1,Math.round(Math.hypot(a[0]-b[0],a[2]-b[2])/(kind===2?8:4)));
   tri(parts[kind],u,v,b,tint,[0,0,cols,0,cols,n]);tri(parts[kind],u,b,a,tint,[0,0,cols,n,0,n]);
  }
  if(top.length===4&&(kind===0||kind===2)){
   if(ring[0].distanceTo(ring[1])>ring[1].distanceTo(ring[2]))top.push(top.shift());
   const [a,b,c,d]=top;
   const ridge=(s,t)=>[(s[0]+t[0])/2,h+(kind===2?2:1.4),(s[2]+t[2])/2];
   const l=ridge(a,b),r=ridge(c,d);
   for(const face of [[a,b,l],[c,d,r],[a,l,r],[a,r,d],[b,c,r],[b,r,l]])tri(parts[4],...face,roof);
  }else for(const [a,b,c] of T.ShapeUtils.triangulateShape(ring,[]))tri(parts[4],top[a],top[b],top[c],roof);
 }
 parts.forEach(({pos,uv,colors},i)=>{
  if(!pos.length)return;
  const geo=new T.BufferGeometry();
  for(const [k,values,size] of [['position',pos,3],['color',colors,3],['uv',uv,2]])geo.setAttribute(k,new T.Float32BufferAttribute(values,size));
  geo.computeVertexNormals();
  const mesh=new T.Mesh(geo,materials[i]);mesh.castShadow=true;mesh.receiveShadow=true;group.add(mesh);
 });
 return group;
}

import {loadDistrictBuildings} from '/hwaseong-sia-company/src/byeongjeom-buildings.js';
const data='/hwaseong-sia-company/data/';
async function read(name){
 const r=await fetch(data+name);if(!r.ok)throw Error(name);
 if(!name.endsWith('.gz'))return r.json();
 const bytes=await r.arrayBuffer();
 return new Uint8Array(bytes)[0]===31?new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json():JSON.parse(new TextDecoder().decode(bytes));
}
const types=['주택','일반 건물','공장','공동주택'];
export async function buildings(area){
 const rows=[];
 if(area==='서부'){
  const files=await Promise.all([0,1,2].map(i=>read('west-buildings/'+i+'.gz')));
  files.flat().forEach((row,i)=>rows.push({id:'w-'+i,name:types[row[0]]+' · 서부 '+i,cat:area,sub:row[1]+'층 추정',make:()=>block([row],[0,1,2,3,4].map(k=>new T.MeshLambertMaterial({map:k===row[0]?facade(k):null,vertexColors:true,side:T.DoubleSide})))}));
  return rows;
 }
 const east=area==='동탄',a=(await read(east?'dongtan-game.gz':'byeongjeom-city.gz')).buildings;
 if(east){
  const [info,labels]=await Promise.all([read('dongtan-buildings.json'),read('dongtan-apartment-names.json')]);
  for(const [i,d] of Object.entries(info))a[i][3]=d;
  for(const [estate,members] of labels)for(const [id,unit,x,z] of members)if(a[id]?.[0][0][0]===x&&a[id][0][0][1]===z)a[id].apartmentSign=[estate,unit];
 }else await loadDistrictBuildings(a);
 a.forEach((b,i)=>{
  const [path,h,,[kind,label]=[]]=b,k=kind==='apartments'?3:['industrial','warehouse','factory'].includes(kind)?2:['house','detached'].includes(kind)?0:1;
  const title=b.apartmentSign?.filter(Boolean).join(' ')||label||types[k];
  rows.push({id:(east?'d-':'b-')+i,cat:area,name:title+' · '+area+' '+i,sub:types[k]+' / '+h+'m',make:()=>outline(path,h,k,b.holes||[])});
 });
 return rows;
}
function outline(path,h,k,holes){
 const ring=pts=>pts.map(([x,z])=>new T.Vector2(x,-z));
 const shape=new T.Shape(ring(path));shape.holes=holes.map(p=>new T.Path(ring(p)));
 const group=new T.Group(),roof=new T.ShapeGeometry(shape);roof.rotateX(-Math.PI/2);
 const top=new T.Mesh(roof,new T.MeshStandardMaterial({color:0xa3b4c1,side:T.DoubleSide}));top.position.y=h;group.add(top);
 const pos=[],uv=[];
 for(const loop of [path,...holes])loop.forEach(([x,z],i)=>{
  const [u,v]=loop[(i+1)%loop.length],l=Math.hypot(u-x,v-z);if(l<.02)return;
  const w=Math.max(1,Math.round(l/(k===2?8:4))),n=Math.max(1,Math.round(h/3.2));
  pos.push(x,0,z,x,h,z,u,h,v,x,0,z,u,h,v,u,0,v);uv.push(0,0,0,n,w,n,0,0,w,n,w,0);
 });
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
 group.add(new T.Mesh(g,new T.MeshStandardMaterial({map:facade(k),side:T.DoubleSide})));return group;
}
