const $=id=>document.getElementById(id)
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d')
const colors=['#263651','#764ec8','#396ce7','#28b5d1','#218958','#86bf43','#ffcb33','#ff8b28','#e94449','#f36aae','#87472b','#abafba']
const names='남색 보라 파랑 하늘 초록 연두 노랑 주황 빨강 분홍 갈색 회색'.split(' ')
const modes=[...document.querySelectorAll('[data-mode]')]
let color=colors[2],mode='pen',pointer=null,stroke=null
const strokes=[],future=[]
function select(value){
 mode=value
 for(const b of modes)b.setAttribute('aria-pressed',String(b.dataset.mode===mode))
}
for(const b of modes)b.onclick=()=>select(b.dataset.mode)
colors.forEach((c,i)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-label',names[i]);b.setAttribute('aria-pressed',String(c===color))
 b.innerHTML='<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="'+c+'"/><circle cx="12" cy="11" r="4" fill="#ffffff55"/></svg>'
 b.onclick=()=>{
  color=c
  for(const el of $('palette').children)el.setAttribute('aria-pressed',String(el===b))
  if(mode==='erase')select('pen')
 }
 $('palette').append(b)
})
function paper(){
 ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height)
}
function mark(s,p,last){
 ctx.fillStyle=ctx.strokeStyle=s.mode==='erase'?'white':s.color
 const [x,y]=p,r=s.size
 function dot(a,b,d){ctx.beginPath();ctx.arc(a,b,d,0,2*Math.PI);ctx.fill()}
 if(s.mode==='star'){
  ctx.beginPath()
  for(let i=0;i<10;i++){
   const a=i*Math.PI/5-Math.PI/2,d=i%2?r*.48:r
   ctx.lineTo(x+Math.cos(a)*d,y+Math.sin(a)*d)
  }
  ctx.closePath();ctx.fill()
 }else if(s.mode==='flower'){
  for(let i=0;i<6;i++)dot(x+.6*r*Math.cos(i*Math.PI/3),y+.6*r*Math.sin(i*Math.PI/3),r*.4)
  ctx.fillStyle='#ffe387';dot(x,y,r*.34)
 }else if(!last)dot(x,y,r/2)
 else{
  ctx.lineWidth=r;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...last);ctx.lineTo(x,y);ctx.stroke()
 }
}
function controls(){
 $('undo').disabled=!strokes.length;$('redo').disabled=!future.length
}
function repaint(){
 paper()
 for(const s of strokes){
  if(s.mode==='clear')paper()
  else s.points.forEach((p,i)=>mark(s,p,s.points[i-1]))
 }
 controls()
}
function draw(e){
 if(pointer!==e.pointerId)return
 const box=canvas.getBoundingClientRect()
 const p=[(e.clientX-box.left)*canvas.width/box.width,(e.clientY-box.top)*canvas.height/box.height]
 const last=stroke.points.at(-1)
 if(last&&stroke.stamp&&Math.hypot(p[0]-last[0],p[1]-last[1])<stroke.size*1.9)return
 mark(stroke,p,last);stroke.points.push(p)
}
canvas.onpointerdown=e=>{
 if(pointer!==null||e.button!==0)return
 pointer=e.pointerId;canvas.setPointerCapture(pointer)
 const stamp=mode==='star'||mode==='flower',size=Number(document.querySelector('input').value)
 stroke={mode,color,stamp,size:stamp?34+size:mode==='erase'?size+35:size,points:[]}
 strokes.push(stroke);future.length=0;draw(e);controls()
}
canvas.onpointermove=draw
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
 if(pointer===e.pointerId){pointer=null;stroke=null}
}
$('undo').onclick=()=>{if(strokes.length)future.push(strokes.pop());repaint()}
$('redo').onclick=()=>{if(future.length)strokes.push(future.pop());repaint()}
$('clear').onclick=()=>{
 if(strokes.length&&strokes.at(-1).mode!=='clear'){
  strokes.push({mode:'clear'});future.length=0;paper();controls()
  $('msg').textContent='취소를 누르면 이전 그림이 돌아와요.'
 }
}
$('save').onclick=()=>{
 const a=document.createElement('a');a.download='Sia-'+Date.now()+'.png'
 a.href=canvas.toDataURL('image/png');a.click()
 $('msg').textContent='그림을 PNG로 저장해요. 다운로드 목록을 확인해 주세요.'
}
const ideas=[$('idea').textContent,'꽃밭에서 노는 공룡은 무슨 색일까?','바닷속에 나만의 집을 그려 봐요.','별이 가득한 밤하늘에 로켓을 그려 봐요.','가족과 함께 갈 놀이동산을 그려 볼까?','오늘 가장 재미있었던 일을 그려 봐요.']
let idea=0
$('next').onclick=()=>{$('idea').textContent=ideas[++idea%ideas.length]}
repaint()
