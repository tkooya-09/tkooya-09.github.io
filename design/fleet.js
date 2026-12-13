import * as T from '/hwaseong-sia-company/src/game/three.module.js';
const length=v=>v.bus?10.4:v.bike?2.08:4.45;
export function vehicle(kind){
 const bodies=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial({roughness:.47,metalness:.22}),1800);
 const tires=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,12),new T.MeshLambertMaterial(),320);
 // Round the body corners without allocating a mesh per vehicle.
 const shell=new T.BoxGeometry(1,1,1,6,5,8);
 const pos=shell.attributes.position;
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
  const end=Math.max(0,(Math.abs(z)-.375)*8);
  pos.setXYZ(i,x*(1-.13*end),y*(1-.13*end-.12*Math.pow(2*x,6)),z*(1-.034*Math.pow(2*x,6)));
 }
 shell.computeVertexNormals();
 const hull=new T.InstancedMesh(shell,bodies.material,36);
 const lamps=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),224);
 const group=new T.Group();group.name='화성 시내 교통';
 const root=new T.Object3D(),piece=new T.Object3D(),matrix=new T.Matrix4(),color=new T.Color();
 for(const m of [bodies,tires,hull,lamps]){m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;group.add(m);}
 function part(c,x,y,z,w,h,l,tilt=0,wheel=false,batch=null){
  const m=batch||(wheel?tires:bodies);
  piece.position.set(x,y,z);piece.scale.set(w,h,l);piece.rotation.set(tilt,0,wheel?Math.PI/2:0);piece.updateMatrix();
  m.setMatrixAt(m.count,matrix.multiplyMatrices(root.matrix,piece.matrix));m.setColorAt(m.count++,color.setHex(c));
 }

  bodies.count=tires.count=hull.count=lamps.count=0;
  for(const v of [{[kind]:true,color:0x4264a0}]){
   const glass=0x203944,paint=v.bus?0x167caa:v.taxi?0xf1a72b:v.color,half=length(v)/2,w=v.bus?1.19:.9;
   if(v.bike){
    // Compact scooter, rear carrier, front fairing and seated rider.
    for(const end of [-1,1]){
     part(0x192028,0,.32,end*.72,.31,.16,.31,0,true);
     part(0x9eabb5,0,.32,end*.72,.17,.18,.17,0,true);
     part(0x5d6771,end*.21,.54,-.63,.055,.65,.06,.27);
     part(0x27344a,end*.205,.72,-.09,.135,.19,.52,.24);
     part(0x26324a,end*.205,.51,-.25,.14,.4,.15,-.12);
     part(0x222933,end*.205,.29,-.29,.16,.12,.29);
     part(0x227886,end*.255,1.18,-.32,.13,.15,.55,-.32);
    }
    part(0xd84434,0,.52,.1,.45,.31,1.25);
    part(0x202933,0,.81,.17,.47,.19,.87);
    part(0xd84434,0,.84,-.68,.46,.57,.25,.22);
    part(0x303c43,0,1.1,-.57,.84,.08,.09);
    part(0x227886,0,1.13,-.06,.45,.62,.3,-.2);
    part(0xffcd45,0,1.61,-.16,.395,.42,.43,0,false,hull);
    part(0x152334,0,1.63,-.36,.35,.17,.08);
    part(0x374554,0,1,.69,.56,.48,.54);
    part(0xfffae2,0,.92,-.83,.26,.14,.09,0,false,lamps);
    part(0xff342a,0,.67,.98,.28,.1,.07,0,false,lamps);
    continue;
   }
   if(v.bus){
    part(0xf3f6ef,0,1.67,0,2.38,2.81,10.4);
    part(paint,0,.85,0,2.41,1.17,10.43);
    part(glass,0,2.16,0,2.42,1.31,10.45);
    part(0xdde4e4,0,3.21,.8,1.8,.28,4.3);
    part(0x15232a,0,2.83,-5.24,2.32,.36,.06);
    part(0xf2bc49,0,2.84,-5.28,1.45,.12,.04);
    for(let k=-4;k<=4;k+=1.35)part(0x101f25,0,2.18,k,2.45,1.32,.09);
    for(const k of [-3.97,.5]){
     part(0x162e3b,1.22,1.57,k,.05,2.55,1.29);
     part(0x879da0,1.25,1.57,k,.03,2.5,.05);
    }
    for(let k=0;k<4;k++)part(0x1c424d,0,.99+k*.11,5.23,1.36,.045,.03);
   }else{
    part(paint,0,.69,0,1.82,.77,4.45,0,false,hull);
    part(0x17272e,0,.62,2.19,1.57,.32,.12);
    part(paint,0,1.04,1.79,1.65,.09,.65);
    part(0x334954,0,.43,-2.19,1.48,.06,.11);
    for(const side of [-1,1]){
     part(0x121e24,side*.824,1.29,.08,.045,.53,.12);
     part(0xb5b9b8,side*.827,1.06,.13,.04,.035,2.42);
     for(const z of [-.13,1.02])part(0xc3c6c8,side*.909,.9,z,.035,.05,.21);
     part(0x202831,side*.905,.39,0,.04,.07,2.22);
    }
    part(glass,0,1.24,.13,1.64,.62,2.31);
    part(paint,0,1.565,.13,1.66,.09,2.31);
    part(glass,0,1.27,-1.2,1.64,.76,.09,.67);
    part(glass,0,1.28,1.44,1.64,.75,.09,-.62);
    part(0x1b2227,0,.59,-2.24,1,.27,.04);
    part(0x182128,0,.36,0,1.81,.15,4.47);
    part(0x141e23,0,1.28,.06,1.69,.55,.11);
   }
   if(v.taxi){
    part(0x253445,0,1.645,0,.76,.09,.33);
    part(0xf6fbff,0,1.77,0,.66,.21,.25,0,false,lamps);
    for(const k of [-1,1]){
     part(0x184665,k*.917,.81,.22,.036,.125,2.64);
     for(let j=0;j<4;j++)part(0xffffff,k*.94,.81,.2+j*.27,.035,.12,.14);
    }
   }
   const braking=false;
   if(braking)part(0xff3928,0,v.bus?2.98:1.5,v.bus?5.25:1.36,.66,.065,.05,0,false,lamps);
   for(const s of [-1,1]){
    part(0xfff2cc,s*w*.73,.83,-half-.015,.39,.11,.09,0,false,lamps);
    part(braking?0xff2418:0x8a1d21,s*w*.69,.87,half+.012,.47,braking?.16:.09,.1,0,false,lamps);
    part(paint,s*(w+.075),v.bus?2.3:1.13,-half+(v.bus?.37:1.14),.19,.14,.24);
    const r=v.bus?.5:.34;
    for(const t of [-1,1]){
     const p=t*(v.bus?3.28:1.45);
     part(0x151a1d,s*(w-.07),r,p,r,.23,r,0,true);
     part(0x98a1a8,s*(w+.055),r,p,r*.57,.035,r*.57,0,true);
    }
   }
   part(0xf6f5ed,0,.61,half+.055,.48,.14,.03);
  }

 group.rotation.y=Math.PI;
 return group;
}
