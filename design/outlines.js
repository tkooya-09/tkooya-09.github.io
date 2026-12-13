import {detailedOutline} from './detail.js';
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
  files.flat().forEach((row,i)=>rows.push({id:'w-'+i,name:types[row[0]]+' · 서부 '+i,cat:area,sub:row[1]+'층 추정',make:()=>{
   const path=[];for(let j=2;j<row.length;j+=2)path.push([row[j]/4,row[j+1]/4]);
   return detailedOutline(path,row[0]===2?Math.max(6,row[1]*4):row[1]*3.12+.52,row[0]);
  }}));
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
  rows.push({id:(east?'d-':'b-')+i,cat:area,name:title+' · '+area+' '+i,sub:types[k]+' / '+h+'m',make:()=>detailedOutline(path,h,k,b.holes||[],k===3?title:'')});
 });
 return rows;
}
