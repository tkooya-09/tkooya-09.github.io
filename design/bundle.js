// Offline ZIP store writer for the user's selection. No data leaves the browser.
const table=Uint32Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?(n>>>1)^0xedb88320:n>>>1;return n>>>0});
const enc=new TextEncoder(),u16=n=>[n&255,(n>>>8)&255],u32=n=>[...u16(n),...u16(n>>>16)];
export function zip(){
 const files=[],directory=[];let pos=0,len=0,count=0;
 return {
  async add(name,blob){
   const bytes=new Uint8Array(await blob.arrayBuffer()),key=enc.encode(name),now=new Date();
   let crc=-1;for(const b of bytes)crc=table[(crc^b)&255]^(crc>>>8);
   const fields=[...u16(20),...u16(2048),0,0,...u16(now.getHours()*2048+now.getMinutes()*32+(now.getSeconds()>>1)),...u16((now.getFullYear()-1980)*512+(now.getMonth()+1)*32+now.getDate()),...u32(~crc),...u32(bytes.length),...u32(bytes.length),...u16(key.length),0,0];
   const header=new Uint8Array([80,75,3,4,...fields,...key]),entry=new Uint8Array([80,75,1,2,20,0,...fields,0,0,0,0,0,0,0,0,0,0,...u32(pos),...key]);
   files.push(header,blob);directory.push(entry);pos+=header.length+bytes.length;len+=entry.length;count++;
  },
  finish(){return new Blob([...files,...directory,new Uint8Array([80,75,5,6,0,0,0,0,...u16(count),...u16(count),...u32(len),...u32(pos),0,0])],{type:'application/zip'})}
 };
}
