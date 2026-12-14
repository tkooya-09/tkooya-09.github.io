import * as T from '/hwaseong-sia-company/src/game/three.module.js';
import {GLTFLoader} from '/hwaseong-sia-company/src/game/vendor/loaders/GLTFLoader.js';
import {structure} from '/hwaseong-sia-company/src/road-levels.js?v=city32';
import {createInteriorKit} from '/hwaseong-sia-company/src/interior-kit.js';
import {crossingPeople} from '/hwaseong-sia-company/src/crossing-people.js?v=walk26';
import {stationFrontage} from '/hwaseong-sia-company/src/station-frontage.js';
import {model,names} from '/games/blocks/models.js';
import {places,makeSite,objectPart} from './places.js?v=arch2';
import {driveModel} from '/hwaseong-sia-company/sculta/live.js';
const detailed={car:22,bus:21,taxi:25};
import {vehicle} from './fleet.js';
export const list=places.map((s,i)=>({
 ...s,cat:i<12?'관광지':s.school||s.kind==='대학'?'학교':s.area?'지역 광장':s.kind?'공공시설':'관공서',
 sub:s.kind||s.type||s.gu||(s.area?'공통 광장 모형':'공공건축'),
 campus:i>=12&&!s.area&&s.id!=='stadium',
 make:full=>makeSite(s,full)
}));
function add(cat,id,name,make,sub=cat,url=''){list.push({cat,id,name,make,sub,url})}
for(const [id,name,file] of [['koriyo','코리요','koriyo-sculpt/koriyo'],['sports','스포츠카','sportscar/sportscar']]){
 const url='/hwaseong-sia-company/assets/'+file+'.glb';
 add('차량·인물',id,name,async()=>(await new GLTFLoader().loadAsync(url)).scene,'원본 GLB',url);
}
for(const [kind,name] of Object.entries({car:'승용차',bike:'오토바이와 운전자',bus:'화성 시내버스',taxi:'택시'}))add('차량·인물',kind,name,()=>kind in detailed?driveModel(detailed[kind],{n:1}):vehicle(kind));
add('차량·인물','people','횡단보도 보행자',()=>{const g=new T.Group();crossingPeople(g,[{x:0,z:0,dx:1,dz:0,width:3,node:0,edge:{},rule:{axis:0,offset:0}}])(18,[127.097,37.2]);return g});
for(const [id,name] of Object.entries({desk:'사무용 책상',chair:'사무용 의자',monitor:'모니터',plant:'화분',window:'창문',shelf:'책장',glassPartition:'유리 칸막이',door:'자동문',rug:'카펫',sofa:'소파',cabinet:'복합기',locker:'사물함',fileCabinet:'서류 캐비닛',podium:'연단',rack:'서버 랙',ceilingLight:'천장 형광등'}))add('실내',id,name,()=>{
 const g=new T.Group(),kit=createInteriorKit({buildingId:'cityhall',obstacles:[[]]});
 kit[id](g,0,0,...(id==='rug'?[5,3]:id==='glassPartition'?[6]:[]));return g;
});
for(const [id,name] of Object.entries({beacon:'항구 등대',deck:'산책 데크',rail:'난간',flowers:'야생화 군락',tree:'녹음수',autumn:'단풍나무',roof:'전통 기와지붕',cafes:'호숫가 상가'}))add('경관',id,name,()=>objectPart(id));
add('도로·교통','station','동탄역 출입구와 정류장',()=>{const g=new T.Group();stationFrontage(g);return g});
for(const level of [-1,1])add('도로·교통',level<0?'tunnel':'bridge',level<0?'지하차도':'고가도로',()=>{
 const parts=[];structure([[-90,0],[90,0]],{a:0,b:1,level,width:11,length:180,rise:[0,0]},(...a)=>parts.push(a),[]);
 const m=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshStandardMaterial(),parts.length);
 parts.forEach(([c,x,y,z,w,h,l,dx,dz,k],i)=>{m.setMatrixAt(i,new T.Matrix4().set(-dz*w,0,-dx*l,x,0,h,-k*l,y,dx*w,0,-dz*l,z,0,0,0,1));m.setColorAt(i,new T.Color(c))});
 return m;
},'드라이브 표준 단면');
names.forEach((n,i)=>{if(i>=2)add('블록타운','block-'+i,n,()=>model(i),'추가 자료 · 조립용')});
