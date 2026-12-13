import * as T from '/hwaseong-sia-company/src/game/three.module.js';
const trim='#e9e8df',metal='#697986',dark='#273d49',bronze='#a77e52',pale='#c0cbcf';
const panes=['#396178','#4a768a','#65919e','#426a80','#365d72','#567b88'];
// Each part is a real solid. Grouping by finish keeps the preview inexpensive.
export function kit(root){
 const buckets=new Map(),obj=new T.Object3D();
 function box(color,x,y,z,w,h,d,finish='stone',yaw=0,pitch=0,roll=0){
  if(Math.min(w,h,d)<=0)return;
  obj.position.set(x,y,z);obj.rotation.set(pitch,yaw,roll,'YXZ');obj.scale.set(w,h,d);obj.updateMatrix();
  if(!buckets.has(finish))buckets.set(finish,[]);
  buckets.get(finish).push([obj.matrix.clone(),new T.Color(color)]);
 }
 function face(x,z,angle=0){
  const c=Math.cos(angle),s=Math.sin(angle);
  return (col,u,y,t,w,h,d,mat,tilt=0)=>box(col,x+c*u+s*t,y,z-s*u+c*t,w,h,d,mat,angle,tilt);
 }
 function flush(){
  const cube=new T.BoxGeometry();
  for(const [finish,parts] of buckets){
   const mat=new T.MeshStandardMaterial({roughness:finish==='glass'?.23:finish==='metal'?.44:.82,metalness:finish==='glass'?.27:finish==='metal'?.38:.02});
   const m=new T.InstancedMesh(cube,mat,parts.length);
   m.name=({glass:'창호 유리',metal:'금속 프레임',stone:'외벽과 마감',wood:'목재 루버',solar:'옥상 패널'})[finish]||finish;
   parts.forEach(([matrix,col],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,col)});
   m.castShadow=m.receiveShadow=true;root.add(m);
  }
 }
 return {box,face,flush};
}
function solar(b,x,y,z,n=3){
 for(let i=0;i<n;i++){
  const u=x+1.34*(i-(n-1)/2);
  for(const q of [-1,1])b(metal,u,y+.24-q*.11,z+q*.72,.07,.48-q*.22,.09,'metal');
  b(pale,u,y+.52,z,1.32,.082,2.08,'metal',.15);
  b('#234465',u,y+.569,z,1.25,.033,2,'solar',.15);
  for(let a=-1;a<=1;a++)b('#829bad',u,y+.596-a*.076,z+a*.5,1.25,.012,.017,'metal',.15);
  b('#829bad',u,y+.596,z,.018,.012,2,'metal',.15);
 }
}
function air(b,x,y,z){
 b('#afbabe',x,y+.57,z,1.8,1.14,1.25,'metal');
 b(dark,x,y+.6,z+.634,1.61,.8,.03);
 for(let j=0;j<7;j++)b(pale,x,y+.25+j*.115,z+.67,1.64,.035,.07,'metal');
 b(trim,x,y+1.16,z,1.92,.09,1.35);
}
function entry(b,w,y=0){
 b('#515e66',0,y+.06,.92,w+.75,.12,1.95);
 b('#abb0ad',0,y+.16,.73,w+.43,.12,1.51);
 b(dark,0,y+1.34,.12,w,2.67,.22);
 for(const q of [-1,1]){
  b('#315269',q*w*.237,y+1.37,.25,w*.437,2.28,.07,'glass');
  b(pale,q*.08,y+1.27,.34,.041,.62,.1,'metal');
  b(bronze,q*(w/2+.06),y+1.41,.21,.14,2.82,.45,'metal');
  b(metal,q*w*.42,y+2.68,.72,.075,.088,1.55,'metal',.09);
 }
 b('#374954',0,y+2.85,.81,w+.82,.15,1.72,'metal');
 b('#b6d9de',0,y+2.95,.8,w+.67,.064,1.53,'glass');
 b('#ffdc94',0,y+2.76,1.49,w*.85,.028,.08);
}
function opening(b,u,y,w,h,seed,balcony){
 b(dark,u,y,.054,w+.17,h+.16,.132,'metal');
 b(panes[seed%6],u,y,.129,w,h,.04,'glass');
 if(seed%5<2)b(seed%2?'#aebbb4':'#96aeb5',u-w*.21,y+h*.29,.156,w*.54,h*.39,.018);
 b(pale,u+w*.076,y,.178,.046,h,.075,'metal');
 b(metal,u,y+h*.25,.18,w,.046,.08,'metal');
 b(trim,u,y-h/2-.1,.12,w+.32,.09,.41);
 if(!balcony)return;
 const lo=y-h/2-.25;
 b('#eceae1',u,lo,.5,w+.52,.16,1.13);
 b('#638996',u,lo+.52,1.01,w+.38,.76,.052,'glass');
 b(dark,u,lo+.99,1.01,w+.5,.062,.07,'metal');
 for(const j of [-1,0,1])b('#d8dedc',u+j*(w*.5+.2),lo+.52,1.05,.047,.99,.058,'metal');
 for(const q of [-1,1])b(pale,u+q*(w*.5+.21),lo+.54,.53,.066,1.03,1.04);
}
const palettes=[['#e7d9bf','#935843','#594741'],['#eee9db','#897666','#364b58'],['#d6dce0','#597081','#394e60'],['#f4f1e7','#82929a','#354d60']];
function pitched(root,points,y,rise,b){
 const p=points.slice();
 if(p[0].distanceTo(p[1])>p[1].distanceTo(p[2]))p.push(p.shift());
 const [a,c,d,e]=p.map(v=>new T.Vector3(v.x,y,-v.y));
 const l=a.clone().lerp(c,.5),r=d.clone().lerp(e,.5);l.y+=rise;r.y+=rise;
 const geo=new T.BufferGeometry().setFromPoints([a,c,l,d,e,r,a,l,r,a,r,e,c,d,r,c,r,l]);geo.computeVertexNormals();
 const roof=new T.Mesh(geo,new T.MeshStandardMaterial({color:rise>1.6?'#536b7b':'#854a3d',side:T.DoubleSide}));root.add(roof);
 const v=r.clone().sub(l),angle=Math.atan2(-v.z,v.x),mid=l.clone().lerp(r,.5);
 b('#394757',mid.x,mid.y+.035,mid.z,v.length()+.18,.13,.22,'metal',angle);
 for(let j=0,n=Math.min(90,Math.ceil(v.length()/.7));j<=n;j++){
  const t=j/n,apex=l.clone().lerp(r,t);
  for(const edge of [a.clone().lerp(e,t),c.clone().lerp(d,t)]){
   const dif=edge.clone().sub(apex),center=edge.clone().lerp(apex,.5);
   b(rise>1.6?'#748995':'#aa6d53',center.x,center.y+.036,center.z,.065,.063,dif.length()+.09,'metal',Math.atan2(dif.x,dif.z),Math.asin(rise/dif.length()));
  }
 }
}
export function detailedOutline(raw,h,k,holes=[],sign=''){
 const root=new T.Group(),{box,face,flush}=kit(root);
 const [ox,oz]=raw[0],ring=pts=>pts.filter(([x,z],i)=>!i||x!==pts[i-1][0]||z!==pts[i-1][1]).map(([x,z])=>new T.Vector2(x-ox,oz-z));
 const path=ring(raw);if(path[0].equals(path.at(-1)))path.pop();
 const shape=new T.Shape(path);shape.holes=holes.map(p=>new T.Path(ring(p)));
 const factory=k===2,home=k===0,apt=k===3;
 const seed=Math.abs(Math.round(ox*91+oz*47));
 const [wall,accent,base]=palettes[k],n=Math.max(1,Math.min(65,Math.round(h/(factory?5:3.15)))),pitch=h/n;
 const mass=new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false});mass.rotateX(-Math.PI/2);
 const material=new T.MeshStandardMaterial({color:wall,side:T.DoubleSide});
 if(home||k===1){
  // Offset brick courses on houses, larger stone joints on shops.
  const cv=document.createElement('canvas');cv.width=cv.height=256;
  const ctx=cv.getContext('2d');ctx.fillStyle=home?'#dacfc1':'#b1ada6';ctx.fillRect(0,0,256,256);
  const rows=home?16:4,dy=256/rows,dx=home?44:128;
  for(let r=0;r<rows;r++)for(let j=-1;j<=256/dx;j++){
   ctx.fillStyle=home?['#b7765f','#ad654b','#c88e70','#c78365'][Math.abs(31*j+7*r+seed)%4]:['#efece3','#e2e2da','#ffffff'][Math.abs(j+r*2+seed)%3];
   ctx.fillRect(j*dx+(home&&r%2?22:0),r*dy,dx-1.5,dy-1.5);
  }
  const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=4;
  material.map=map;material.color.set('#ffffff');
  const {position,normal,uv}=mass.attributes;
  for(let i=0;i<position.count;i++){
   const u=Math.abs(normal.getX(i))>.7?position.getZ(i):position.getX(i);
   uv.setXY(i,u/(home?1.55:2.8),position.getY(i)/(home?1.55:2.8));
  }
 }
 const core=new T.Mesh(mass,material);root.add(core);
 const edges=path.map((p,i)=>p.distanceTo(path[(i+1)%path.length]));
 const main=edges.indexOf(Math.max(...edges)),dir=Math.sign(T.ShapeUtils.area(path))||1;
 const slope=(home||factory)&&path.length===4&&!holes.length&&Math.min(...edges)>2;
 if(slope){
  const rise=factory?2:1.4;
  pitched(root,path,h,rise,box);
  if(factory){
   const p=path.slice();if(p[0].distanceTo(p[1])>p[1].distanceTo(p[2]))p.push(p.shift());
   const mid=p[0].clone().lerp(p[1],.5),end=p[2].clone().lerp(p[3],.5);
   const length=mid.distanceTo(end),v=face(mid.x,-mid.y,Math.atan2(end.y-mid.y,end.x-mid.x));
   const count=Math.min(24,Math.max(1,Math.floor(length/14))),span=Math.min(9,length/count*.68);
   for(let i=0;i<count;i++){
    const x=(i+.5)*length/count;
    v('#65757e',x,h+rise,0,span,1.76,1.64,'metal');
    for(const side of [-1,1])for(let j=0;j<4;j++)v(dark,x,h+rise+.19+j*.17,.835*side,span-.34,.098,.11,'metal');
    v('#d4dcdb',x,h+rise+.94,0,span+.32,.16,2.08,'metal');
   }
   if(length>65&&mid.distanceTo(p[0])>9){
    for(const side of [-1,1]){
     for(const fraction of [.25,.55]){
      const start=mid.clone().lerp(p[side<0?0:1],fraction);
      const stop=end.clone().lerp(p[side<0?3:2],fraction);
      const b=face(start.x,-start.y,Math.atan2(stop.y-start.y,stop.x-start.x));
      const len=stop.distanceTo(start),N=Math.ceil(len/19);
      for(let j=0;j<N;j++){
       b('#abc7ca',(j+.5)*len/N,h+rise*(1-fraction)+.23,0,len/N*.84,.34,2.1,'glass');
       for(let k=-2;k<=2;k++)b('#e5eeee',(j+.5+k*.167)*len/N,h+rise*(1-fraction)+.42,0,.12,.07,2.18,'metal');
      }
     }
    }
   }
  }
 }
 else{
  const roof=new T.ShapeGeometry(shape);roof.rotateX(-Math.PI/2);
  const deck=new T.Mesh(roof,new T.MeshStandardMaterial({color:factory?'#627484':'#91a6a1',side:T.DoubleSide}));deck.position.y=h+.017;root.add(deck);
 }
 const density=Math.min(1,410/(n*edges.reduce((a,x)=>a+x,0)/4));
 path.forEach((p,i)=>{
  const q=path[(i+1)%path.length],w=edges[i];if(w<.18)return;
  const angle=Math.atan2((q.y-p.y)*dir,(q.x-p.x)*dir);
  const b=face((p.x+q.x)/2,-(p.y+q.y)/2,angle);
  if(i===main)root.userData.front=angle;
  b(base,0,.25,.035,w,.5,.08);
  b(accent,0,h-.19,.055,w,.28,.14);
  b(trim,0,h-.024,.08,w+.12,.12,.32);
  if(!slope){b('#c4cbc9',0,h+.24,-.06,w,.48,.19);b('#606f7b',0,h+.51,-.06,w+.08,.07,.27,'metal')}
  if(w<1.5)return;
  const bays=Math.max(1,Math.floor(w/(factory?6.3:3.35)*density));
  const step=w/bays,front=i===main,door=Math.floor((bays-1)/2);
  if(w>4)for(const j of [-1,1])b(accent,j*(w/2-.21),h*.5,.075,.28,h-.24,.17);
  if(home&&w>3){
   b('#414f57',0,h-.135,.214,w+.24,.155,.17,'metal');
   const edge=w/2-.21;
   b('#56636b',edge,h*.5,.204,.108,h-.17,.117,'metal');
   for(let y=.35;y<h-.15;y+=1.7)b(pale,edge,y,.204,.147,.052,.15,'metal');
   if(front&&pitch>2.35)for(let f=1;f<n;f++)b('#ebe0cd',0,f*pitch,.05,w,.095,.14);
  }
  if(factory&&w>4){
   b('#38516a',0,h*.89,.08,w,Math.max(.25,h*.044),.19,'metal');
   b('#64869c',0,h*.835,.084,w,Math.max(.09,h*.018),.19,'metal');
   if(w>18){
    const count=Math.min(45,Math.ceil(w/10));
    for(let j=1;j<count;j++)b('#94a4a8',-w/2+j*w/count,h*.43,.095,.22,h*.84,.22,'metal');
    if(h>9)for(let f=1;f<n;f++){
     b('#415764',0,pitch*f,.118,w-.8,.42,.16,'metal');
     b('#e9edec',0,pitch*f-.28,.19,w-.8,.14,.44);
    }
   }
   for(let u=-w/2+.65;u<w/2-.35;u+=Math.max(.59,w/86))b('#abb8c1',u,h*.5,.025,.049,h-.62,.058,'metal');
  }
  for(let j=0;j<bays;j++){
   const x=step*(j+.5)-w/2,t=seed+i*97+j*43;
   if(apt&&step>3&&j%4===0)b(accent,x-step*.43,h*.5,.084,.36,h-.44,.19);
   for(let floor=0;floor<n;floor++){
    if(!floor&&front&&(j===door||factory&&w>42&&Math.abs(j-door)<=2)&&h>2.95&&step>=2.4){
     if(factory&&step>4.1&&h>4){
      const width=Math.min(5,step-.6);
      b(dark,x,1.94,.13,width,3.88,.26);
      for(let a=0;a<16;a++)b('#96a5ad',x,.24+a*.225,.27,width-.36,.207,.09,'metal');
      b(base,x,3.94,.68,width+.2,.16,1.41,'metal');
      for(const q of [-1,1])b('#efb632',x+q*(width/2-.14),.46,.51,.16,.92,.17);
     }else{
      const width=Math.min(step-1,home?1.44:2.48);
      entry((col,u,...args)=>b(col,x+u,...args),width);
      if(step>3.05&&home)for(const side of [-1,1]){
       const u=x+side*1.14;
       b(dark,u,1.87,.12,.19,.46,.22,'metal');
       b('#ffe7a9',u,1.88,.24,.14,.31,.15,'glass');
       b('#756250',u,.225,.53,.49,.45,.49);
       for(let j=0;j<3;j++)b(['#3b7358','#58945a','#4e7949'][j],u+(j-1)*.13,.56,.53,.13,j===1?.67:.4,.28);
      }
     }
     continue;
    }
    if(pitch<1.4)continue;
    const balcony=apt&&floor>0&&step>2.9&&w>=7&&(j+seed)%3!==1&&density>.66;
    const bw=Math.min(step*(factory?.8:.65),factory?30:3.3),bh=Math.min(factory?1.25:balcony?2.18:1.72,pitch*.62);
    opening(b,x,pitch*(floor+(factory?.68:.54)),bw,bh,t+floor*11,balcony);
   }
  }
  if(!home&&!factory&&w>3)for(let j=1;j<n;j++)b(j%5===0?accent:trim,0,j*pitch,.047,w,.12,.19);
  if(front&&sign&&h>6&&w>5){
   const cv=document.createElement('canvas');cv.width=768;cv.height=128;
   const ctx=cv.getContext('2d');ctx.fillStyle=base;ctx.fillRect(0,0,768,128);ctx.fillStyle='white';ctx.font='bold 80px system-ui';ctx.textAlign='center';ctx.fillText(sign,384,92,715);
   const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;
   const width=Math.min(6,w*.73),o=new T.Mesh(new T.PlaneGeometry(width,width/6),new T.MeshBasicMaterial({map}));
   const y=h-.51;b(base,0,y,.61,width+.14,width/6+.11,1.24);
   o.position.set((p.x+q.x)/2+1.24*Math.sin(angle),y,-(p.y+q.y)/2+1.24*Math.cos(angle));o.rotation.y=angle;root.add(o);
  }
 });
 if(!slope){
  const inside=(p,x,y)=>p.reduce((v,a,i)=>{const q=p[(i+1)%p.length];return (a.y>y)!==(q.y>y)&&x<(q.x-a.x)*(y-a.y)/(q.y-a.y)+a.x?!v:v},false);
  const rings=[path,...holes.map(ring)],bounds=new T.Box2().setFromPoints(path),mid=bounds.getCenter(new T.Vector2());
  const fits=(x,z,r)=>[-r,0,r].every(a=>[-r,0,r].every(b=>inside(path,x+a,-z+b)&&!rings.slice(1).some(loop=>inside(loop,x+a,-z+b))));
  const x=mid.x,z=-mid.y;
  if(fits(x,z,2.2)){
   box('#d9d9cc',x,h+1.1,z,3.65,2.2,3.2);box(base,x,h+2.24,z,3.91,.17,3.45);
   box(metal,x,h+1,z+1.62,1.12,2,.07,'metal');
   for(let i=0;i<6;i++)box(dark,x+1.13,h+1.2+i*.09,z+1.64,.64,.05,.08);
   if(fits(x+4,z,1.68))air(face(0,0),x+4,h,z);
   if(fits(x-5,z,2.15))solar(face(0,0),x-5,h,z);
  }
 }
 flush();return root;
}

// Additional detail follows the original facade coordinates, including curved wings.
export function publicDetail(root,s,hall=false){
 const {box,face,flush}=kit(root),front=face(0,0);
 const size=new T.Vector3(),pos=new T.Vector3(),q=new T.Quaternion(),m=new T.Matrix4();
 const panels=[];
 root.traverse(o=>{
  if(!o.isInstancedMesh||o.geometry.type!=='BoxGeometry')return;
  for(let i=0;i<o.count;i++){
   o.getMatrixAt(i,m);m.decompose(pos,q,size);
   const {x,y,z}=pos,{x:w,y:h,z:d}=size;
   if(!hall&&w>=5&&d>=7&&h>=5.8&&Math.abs(y-h/2)<.08){
    const b=face(x,z);
    for(const side of [-1,1]){
     b('#acb4b4',0,h+.48,side*(d/2-.1),w,.39,.18);
     b(dark,0,h+.695,side*(d/2-.1),w+.04,.055,.23,'metal');
     b('#b5bfc0',side*(w/2-.1),h+.47,0,.18,.38,d);
     b(metal,side*(w/2-.1),h+.69,0,.22,.06,d,'metal');
    }
    b('#97a6a6',0,h+.32,0,w-.36,.05,d-.36);
    if(w>16){
     air(b,-w*.29,h+.36,-1.8);
     solar(b,w*.27,h+.36,-1.9);
     if(s.school)solar(b,-w*.27,h+.36,1.55);
    }
   }
   // Narrow return windows were unframed in the driving model.
   if(w<.18&&h>1.75&&h<3.1&&d>=1.1&&d<2.6){
    for(const dir of [-1,1]){
     box(metal,x,y,z+dir*d*.5,w+.15,h+.12,.067,'metal');
     box(trim,x,y+dir*h*.5,z,w+.32,.088,d+.22);
    }
    box(pale,x,y,z,w+.12,h,.064,'metal');
    box(metal,x,y+.4,z,w+.12,.042,d,'metal');
   }
   if(w>4.4&&d>.09&&d<.18&&h>1.9&&h<3.25)panels.push({x,y,z,w,h,angle:2*Math.atan2(q.y,q.w)});
  }
 });
 for(const {x,y,z,w,h,angle} of panels){
  const b=face(x,z,angle),n=Math.max(2,Math.round(w/(hall?2.15:1.62))),pitch=w/n;
  for(const side of [-1,1]){
   b('#435463',0,y-h/2,side*.14,w,.095,.21,'metal');
   b(pale,0,y+h*.21,side*.145,w,.055,.092,'metal');
   if(!hall)b(trim,0,y+h/2,side*.24,w+.1,.115,.52);
   for(let j=0;j<n;j++){
    const u=(j+.5)*pitch-w/2,k=Math.abs(Math.round(53*x+31*y+7*z)+j*17);
    b(panes[k%6],u,y,side*.094,pitch-.09,h-.11,.018,'glass');
    b(k%4?metal:trim,u-pitch*.485,y,side*.143,.062,h,.13,'metal');
    if(k%5===0)b('#b0c1bf',u,y+h*.27,side*.109,pitch-.14,h*.38,.015);
   }
  }
 }
 if(hall){
  const site={cityhall:[0,15.2,13],'ai-center':[8.5,12.88,7.4],'byeongjeom-office':[-3,8.7,11],'hyohaeng-office':[-4,6.6,10],'dongtan-office':[0,20.3,14],'manse-office':[0,88.5,17]}[s.id];
  const [x,z,w]=site,b=face(x,z);
  for(let j=-4;j<=4;j++)b(metal,w*j/9,5.055,2.1,.048,.085,4.19,'metal');
  for(let j=0;j<4;j++)b('#fbf6ea',0,.165+j*.18,5.68-j*.8,w+.98,.04,.08);
  for(const dir of [-1,1]){
   b(bronze,dir*(w*.5+.43),4.31,4.155,.095,1.02,.13,'metal');
   for(let j=0;j<4;j++)b('#ce9a56',dir*(w*.48+j*.12),2,1.91,.046,3.68,.22,'wood');
  }
  if(s.id==='cityhall'){
   for(let j=-3;j<=3;j++)if(j){
    const a=j*.105,h=(Math.abs(j)===3?4:5)*4.05;
    const v=face(143*Math.sin(a),13+143*(Math.cos(a)-1),a);
    for(const side of [-1,1]){
     v(trim,0,h+.68,side*10.89-11,15.2,.5,.2);
     v(metal,0,h+.96,side*10.89-11,15.31,.09,.26,'metal');
     solar(v,side*3.3,h+.44,-5.2,4);
    }
    for(let k=-3;k<=3;k++)v(pale,k*2.17-1.04,h/2,.33,.125,h,.63,'metal');
    for(let k=-1;k<=1;k++)for(let l=0;l<5;l++)v(dark,k*3,h+1.72,-12.5+l*.4,2.1,.075,.09,'metal');
   }
  }else if(s.id==='ai-center'){
   for(const side of [-1,1]){
    front(trim,2,16.35,side*12.35,28,.68,.29);
    front(metal,2,16.72,side*12.35,28,.07,.34,'metal');
    solar(front,side*6,16.16,4,6);
   }
   for(const y of [6.47,10.46])for(const x of [-11.5,-8.8,-5,-2.7,.7,3.9,7.1,10.25,13.3]){
    if(y>8&&x===-8.8)continue;
    front(pale,x,y-1.33,12.72,x< -1?.97:1.37,.087,.51,'metal');
    front(metal,x,y+.31,12.76,x< -1?.66:1.1,.054,.08,'metal');
   }
  }
 }else if(!s.area&&s.id!=='stadium'){
  let cx,cz;
  for(const child of root.children)if(child.isMesh&&child.material.map&&Math.abs(child.position.y-3.65)<.04){cx=child.position.x;cz=child.position.z-1.91}
  if(cx!=null){
   const b=face(cx,cz);
   b('#445765',0,.09,2.13,8.55,.15,3.13);
   for(let i=0;i<3;i++)b(['#a7a79f','#c5c2b9','#e9e2d3'][i],.0,.112+i*.079,2.48-i*.29,7.36,.149,3-i*.58);
   for(const side of [-1,1]){
    const u=side*3.31;
    for(let j=0;j<4;j++)b(metal,u,.64,1.16+j*.83,.058,.96,.058,'metal');
    b(bronze,u,1.11,2.41,.095,.085,2.65,'metal');
    b(pale,u,.69,2.41,.055,.044,2.62,'metal');
    for(let j=0;j<4;j++)b(bronze,side*(3.52+.16*j),1.64,1.57,.067,3.21,.22,'wood');
    b(dark,side*4.98,.37,1.1,1.33,.74,1.31);
    b('#e2dbca',side*4.98,.76,1.1,1.44,.12,1.42);
    for(let j=0;j<7;j++)b(j%2?'#458460':'#608546',side*4.98+.32*Math.cos(j),.91,1.1+.32*Math.sin(j),.46,.43+.23*Math.sin(j*3),.46);
   }
   b(metal,0,4.085,0,9.34,.09,3.9,'metal');
   for(let j=-2;j<=2;j++)b('#bdcfd4',j*1.18-.55,1.62,.766,.062,2.78,.09,'metal');
  }
  if(s.school){
   for(const child of [...root.children])if(child.isMesh&&child.material.map&&Math.abs(child.position.y-5.52)<.001){
    root.remove(child);child.geometry.dispose();child.material.map.dispose();child.material.dispose();
   }
   const w=28+2*(s.variant%3),n=s.kind==='초등학교'?3:s.kind==='중학교'?4:5;
   for(const side of [-1,1]){
    const count=n-(side===(s.variant%2?1:-1)?1:0);
    const b=face(side*(w/2-2),1.36);
    for(let f=1;f<=count;f++){
     b('#9d6446',0,f*3.32-.19,.21,5.86,.27,.45,'wood');
     b(trim,0,f*3.32,.29,6.08,.1,.66);
    }
    for(let j=0;j<4;j++)b('#b5845e',2.27+j*.132,count*1.66,.32,.076,count*3.32,.48,'wood');
   }
   for(let j=-10;j<=10;j++)front(bronze,j*.272,n*3.32+2.19,.71,.096,.24,.67,'wood');
  }
 }
 flush();
 return root;
}
