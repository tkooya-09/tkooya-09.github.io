// Static, portable glTF 2.0. Instances become ordinary nodes sharing geometry.
import * as T from '/hwaseong-sia-company/src/game/three.module.js';
export function glb(root,name){
 const doc={asset:{version:'2.0',generator:'SIA Design',copyright:'SIA Drive / OSM contributors ODbL / Seo et al. CC BY 4.0 doi:10.5281/zenodo.19059275 (where applicable)'},scene:0,scenes:[{nodes:[0]}],nodes:[{name,children:[]}],meshes:[],materials:[],accessors:[],bufferViews:[],buffers:[]};
 const geometries=new Map(),materials=new Map(),meshes=new Map(),images=new Map(),parts=[];
 let offset=0;
 function chunk(array){
  const id=doc.bufferViews.push({buffer:0,byteOffset:offset,byteLength:array.byteLength})-1;
  parts.push(array);offset+=array.byteLength;
  if(offset%4){const pad=new Uint8Array(4-offset%4);parts.push(pad);offset+=pad.length}
  return id;
 }
 function attr(a,tag){
  const size=a.itemSize,idx=tag==='index',v=idx?new Uint32Array(a.count):new Float32Array(a.count*size);
  const min=[Infinity,Infinity,Infinity],max=min.map(n=>-n);
  for(let i=0;i<a.count;i++)for(let j=0;j<size;j++){
   const n=a[['getX','getY','getZ','getW'][j]](i);
   v[i*size+j]=tag==='uv'&&j===1?1-n:n;
   if(tag==='position'){min[j]=Math.min(n,min[j]);max[j]=Math.max(n,max[j])}
  }
  const ac={bufferView:chunk(v),componentType:idx?5125:5126,count:a.count,type:idx?'SCALAR':'VEC'+size};
  if(tag==='position')Object.assign(ac,{min,max});
  return doc.accessors.push(ac)-1;
 }
 function texture(map){
  if(images.has(map.uuid))return images.get(map.uuid);
  const im=map.image;if(!im?.width)return;
  const canvas=document.createElement('canvas');canvas.width=im.width;canvas.height=im.height;
  const ctx=canvas.getContext('2d');if(im.data){ctx.putImageData(new ImageData(new Uint8ClampedArray(im.data),im.width,im.height),0,0)}else ctx.drawImage(im,0,0);
  const data=Uint8Array.from(atob(canvas.toDataURL().split(',')[1]),v=>v.charCodeAt(0));
  doc.images??=[];doc.textures??=[];
  const source=doc.images.push({bufferView:chunk(data),mimeType:'image/png'})-1;
  const id=doc.textures.push({source})-1;images.set(map.uuid,id);return id;
 }
 function mesh(o,tint){
  const g=o.geometry,m=o.material,c=m.color?.clone()||new T.Color('#3a8ca0');
  if(tint)c.multiply(tint);
  if(!geometries.has(g)){
   const a=g.attributes,p={attributes:{POSITION:attr(a.position,'position')}};
   if(a.normal)p.attributes.NORMAL=attr(a.normal,'normal');
   if(a.uv)p.attributes.TEXCOORD_0=attr(a.uv,'uv');
   if(a.color)p.attributes.COLOR_0=attr(a.color,'color');
   if(g.index)p.indices=attr(g.index,'index');
   geometries.set(g,p);
  }
  const key=m.uuid+c.getHexString();
  if(!materials.has(key)){
   const pbr={baseColorFactor:[...c.toArray().map(n=>Math.min(1,Math.max(0,n))),m.opacity??1],metallicFactor:m.metalness||0,roughnessFactor:m.roughness??.82};
   const mat={pbrMetallicRoughness:pbr,doubleSided:true};
   if(m.map){const index=texture(m.map);if(index!=null)pbr.baseColorTexture={index}}
   if(m.alphaTest>0)Object.assign(mat,{alphaMode:'MASK',alphaCutoff:m.alphaTest});
   else if(m.transparent)mat.alphaMode='BLEND';
   materials.set(key,doc.materials.push(mat)-1);
  }
  const material=materials.get(key),mk=g.uuid+'-'+material;
  if(!meshes.has(mk))meshes.set(mk,doc.meshes.push({primitives:[{...geometries.get(g),material}]})-1);
  return meshes.get(mk);
 }
 const local=new T.Matrix4(),world=new T.Matrix4(),tint=new T.Color();
 root.updateWorldMatrix(true,true);
 root.traverseVisible(o=>{
  if(!o.isMesh||!o.geometry.attributes.position?.count)return;
  for(let i=0;i<(o.isInstancedMesh?o.count:1);i++){
   world.copy(o.matrixWorld);
   if(o.isInstancedMesh){o.getMatrixAt(i,local);world.multiply(local);if(o.instanceColor)o.getColorAt(i,tint)}
   if(Math.abs(world.determinant())<1e-13)continue;
   const node={mesh:mesh(o,o.instanceColor?tint:null),matrix:world.toArray()};
   if(o.name)node.name=o.name;
   doc.nodes[0].children.push(doc.nodes.push(node)-1);
  }
 });
 if(!doc.meshes.length)throw Error('empty mesh');
 doc.buffers.push({byteLength:offset});
 const json=new TextEncoder().encode(JSON.stringify(doc)),pad=new Uint8Array((4-json.length%4)%4).fill(32);
 const size=json.length+pad.length;
 return new Blob([new Uint32Array([0x46546c67,2,28+size+offset,size,0x4e4f534a]),json,pad,new Uint32Array([offset,0x004e4942]),...parts],{type:'model/gltf-binary'});
}
