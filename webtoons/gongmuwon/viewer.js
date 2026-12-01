/* 회차 데이터 — 새 회차는 여기에 한 묶음만 추가하면 됩니다 */
var EPISODES=[
  {no:1, title:'신규 공무원이 들어왔다', cuts:[
    ['img/01.jpg','신규 공무원이 들어왔다. 신규: "안녕하세요! 오늘부터 잘 부탁드립니다!" 전길동: "드디어 막내 탈출!"'],
    ['img/02.jpg','팀장: "신규 업무 인수인계, 잘 부탁해요." 전길동이 서류 뭉치를 받으며 "네!"'],
    ['img/03.jpg','성심성의껏 알려줬다. 다만, 말투가 살갑진 않았다. 전길동: "이건 기한부터 확인하면 돼요."'],
    ['img/04.jpg','전길동 속마음: "말투가 좀… 뭐, 그런가 보다." 신규: "…네. 알겠습니다."'],
    ['img/05.jpg','인수인계로 밀린 일. 오늘도 야근이다. 책상 위 휴대폰에서 "까톡!"'],
    ['img/06.jpg','연애할 때도 이렇게 긴 카톡은 못 받아봤는데. 전길동: "설마…?" 신규에게서 온 장문의 메시지, 오후 10시 47분.'],
    ['img/07.jpg','신규의 메시지: "오늘 인수인계 때 말씀하신 방식에 기분이 나빴습니다. 앞으로 조심해 주세요. 반복되면 갑질 신고하겠습니다." 전길동: "내가… 갑질을 했다고?"'],
    ['img/08.jpg','화가 났다. 그리고 출근할 자신이 없었다. 전길동: "나도 MZ인데…" 결국 병가를 냈다.']
  ]},
  {no:3, title:'배신', cuts:[
    ['img/e3_01.jpg','오늘도 역시 쉽지 않은 하루. 전화벨이 따르릉 따르릉 울리고, 지친 얼굴로 전화를 받는다. 벽에는 "오늘도 시민을 위해" 문구.'],
    ['img/e3_02.jpg','민원, 정보공개청구, 의회 보고, 행정감사 서류가 산더미. 속마음: "하나 끝내면 세 개가 온다."'],
    ['img/e3_03.jpg','그래도 우리 팀은 서로 의지하며 버틴다. 동료: "조금만 더 힘내요!" 머그컵에는 "오늘도 수고했어요".'],
    ['img/e3_04.jpg','동료: "옆 팀 직원, 육아휴직 들어간대요." 속마음: "다행이다… 우리 팀은 아니라서."'],
    ['img/e3_05.jpg','서류 더미에 엎드려서. 속마음: "일이 너무 많다. 나도 임신이나 하고 싶다…"'],
    ['img/e3_06.jpg','결심했다. 주먹을 쥐며 "나도 아기 낳고 휴직해야겠다!"'],
    ['img/e3_07.jpg','잠옷 차림으로 침대에 앉아. 속마음: "된장. 임신도 마음대로 안 된다."'],
    ['img/e3_08.jpg','우리 남편은 오늘도 코만 골며 잔다. 드르렁…'],
    ['img/e3_09.jpg','넓은 침대에 남편과 아이 넷이 나란히 쿨쿨 잠들어 있고, 그 옆에 멍하니 앉아 있다. 참고로, 이미 넷이다.']
  ]},
  {no:4, title:'출근길', cuts:[
    ['img/e4_01.jpg','내 나이 서른다섯. 휴대폰 속 청첩장과 결혼사진을 보며. 속마음: "친구들은 한창 결혼 중이다."'],
    ['img/e4_02.jpg','나름 인기도 있는 편이었는데… 거울 앞에서 배를 잡으며. 속마음: "요즘 살이 좀 쪘나? 배도 살짝…"'],
    ['img/e4_03.jpg','오늘도 겨우 일어나 출근한다. 졸린 얼굴로 세수하고 붐비는 지하철에 오른다.'],
    ['img/e4_04.jpg','지하철에서 정장 차림의 남자를 보고. 속마음: "어? 내 이상형이다."'],
    ['img/e4_05.jpg','남자: "여기 앉으세요." 주인공: "감사합니다."'],
    ['img/e4_06.jpg','한두 번도 아니고, 매일같이. 날마다 그 남자가 자리를 양보한다. 속마음: "나만 보면 자리를 양보한다."'],
    ['img/e4_07.jpg','두근두근. 손을 모으고 볼이 빨개진 채. 속마음: "이건… 시그널이 분명하다!"'],
    ['img/e4_08.jpg','드디어 나도… 행복한 결혼 생활을! 웨딩드레스와 신혼 생활을 상상한다.'],
    ['img/e4_09.jpg','결심했다. 고백하기로.'],
    ['img/e4_10.jpg','주인공: "저… 혹시…"'],
    ['img/e4_11.jpg','남자: "앗, 죄송합니다. 혹시 몇 개월이세요?" 주인공은 충격에 굳는다.'],
    ['img/e4_12.jpg','주인공: "…5개월이요." 고백은 못 하고, 개월 수만 생겼다.']
  ]},
  {no:5, title:'죽음의 자원순환과', cuts:[
    ['img/e5_01.jpg','공무원에게도 기피 부서는 있다. 서류 더미 속에서 머리를 감싼 채. 속마음: "그중 내게 가장 헬은… 자원순환과."'],
    ['img/e5_02.jpg','예산, 민원, 현안, 집단 민원("쓰레기장 결사반대!")이 한꺼번에 몰려든다. 속마음: "없는 게 없다. 여유 빼고."'],
    ['img/e5_03.jpg','오늘은 섬 쓰레기를 치우러 간다. 집게차와 작업자들이 배에 오른다.'],
    ['img/e5_04.jpg','섬에 도착해 푸른 바다와 마을을 바라보며. 주인공: "와… 섬은 진짜 예쁘네."'],
    ['img/e5_05.jpg','다행히 쓰레기는 많지 않았다. 해안 비탈길에 쌓인 쓰레기를 보며. 속마음: "그런데…. 길이 좀 좁은데?"'],
    ['img/e5_06.jpg','집게차로 쓰레기를 싣는다. 속마음: "여기까지 왔는데 그냥 갈 순 없지."'],
    ['img/e5_07.jpg','쓰레기를 싣고 나오는데, 길이 무너졌다. 와르르! 집게차가 비탈에 걸린다.'],
    ['img/e5_08.jpg','사람 힘으로는 도저히 안 됐다. 겁에 질린 얼굴. 속마음: "눈앞이 깜깜했다."'],
    ['img/e5_09.jpg','배 난간에 기대 고개를 떨군 채. 속마음: "징계받을 각오로… 돌아가자."'],
    ['img/e5_10.jpg','언덕 위 낡은 굴착기를 발견하고. 주인공: "잠깐… 저거 포클레인 아니야?" 속마음: "한 50년은 된 것 같은데…!"'],
    ['img/e5_11.jpg','그 낡은 포클레인이 길을 다시 만들었다. 작업자들이 지켜본다.'],
    ['img/e5_12.jpg','노을 지는 배 위에서 지친 웃음. 주인공: "집게차까지… 전원 탈출." 오늘은 쓰레기보다 내가 먼저 치워질 뻔했다.']
  ]},
  {no:6, title:'승진 발표', cuts:[
    ['img/e6_01.jpg','나는 구청에서 일한다. 서류 더미 앞에서 머리를 감싸며. 속마음: "너무 힘들다…"'],
    ['img/e6_02.jpg','예산, 행정감사, 현안 서류에 전화까지. 속마음: "하나 끝나면 또 하나."'],
    ['img/e6_03.jpg','우리 구청 동료들도 민원에 지친다. 동료: "오늘도 민원 때문에 정신없었어."'],
    ['img/e6_04.jpg','어디 가나 편한 곳은 없다. 통화하는 동기들을 떠올리며. "우리 다 힘들구나…"'],
    ['img/e6_05.jpg','오늘도 야근이다. 시계는 22시 10분. 휴대폰에서 "까톡!"'],
    ['img/e6_06.jpg','승진 시기가 다가왔다. 나도 가점을 땄다! 동기 모임 단톡방: "나 이번에 승진 가점 받았어!" "나도! 이번엔 기대 중 ㅎㅎ"'],
    ['img/e6_07.jpg','휴대폰을 보며. 속마음: "가점까지 땄는데… 이번엔 되겠지…?"'],
    ['img/e6_08.jpg','그리고 발표가 났다. 승진 대상자 발표 화면을 클릭하며. "어디 보자…"'],
    ['img/e6_09.jpg','놀란 얼굴로 자신을 가리키며. 속마음: "어? 동기 중에… 나만 빠졌네?"'],
    ['img/e6_10.jpg','의자에 기대 해탈한 웃음. 속마음: "역시나… 가점은 거들 뿐." 오늘도 내가 제일 불쌍하다.']
  ]},
  {no:7, title:'만능 재주꾼', isNew:true, cuts:[
    ['img/e7_01.jpg','농특산물 축제 부스에서 앞치마를 두른 주무관이 멜론을 건넨다. "달고 맛있는 멜론 드세요!" 손님: "사장님! 하나 더 주세요!"'],
    ['img/e7_02.jpg','오늘은 씨름 선수. 모래판에서 힘겹게 버티는 주무관. 응원하는 동료: "주무관님! 버텨요!"'],
    ['img/e7_03.jpg','내일은 장구 연주자. 주민화합 한마당 무대에서 한복을 입고 장구를 친다. "덩기덕! 쿵덕!"'],
    ['img/e7_04.jpg','농번기에는 트랙터도 몬다. 어르신: "주무관! 저쪽도 부탁해!"'],
    ['img/e7_05.jpg','폭우 속 비옷을 입고 낙엽 막힌 빗물받이를 뚫는다. 동료: "물이 빠진다! 저쪽도 확인해!"'],
    ['img/e7_06.jpg','우리는 생각보다 많은 일을 한다. 그러나 아무도 우리가 공무원인 줄 모른다.'],
    ['img/e7_07.jpg','우산을 쓴 엄마와 아이가 작업하는 모습을 본다. 아이: "엄마, 저 아저씨들 힘들겠다."'],
    ['img/e7_08.jpg','지나가는 엄마의 말: "너도 나중에 공부 안 하면 저 아저씨들처럼 된다." 빗속에 주저앉은 두 공무원의 멍한 얼굴, 공무원증이 보인다. 싸아아—']
  ]}
];

(function(){
  var $=function(id){return document.getElementById(id)};
  var home=$('home'), reader=$('reader'), track=$('track'), strip=$('strip');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ep=null, slides=[], pages=[], N=0, CUTS=0, idx=0, vertical=false, autoTimer=null, AUTO_MS=3500, io=null;

  function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function pos(no){var v=parseInt(load('gs-ep'+no+'-pos'),10); return isNaN(v)?0:v;}
  function done(no){return load('gs-ep'+no+'-done')==='1';}

  /* ── 메인: 회차 목록 ── */
  function sea(e){return e.season||1}
  function lab(e){return (sea(e)>1?'시즌 '+sea(e)+' · ':'')+(e.sno||e.no)+'화'}
  function soonCard(label,title){
    var soon=document.createElement('div'); soon.className='ep soon'; soon.setAttribute('aria-label',label+' 준비 중');
    soon.innerHTML='<span class="thumb">준비 중</span><span class="meta"><span class="no"><b>'+label+'</b></span><span class="ttl">'+title+'</span><span class="state">준비 중</span></span><span></span>';
    return soon;
  }
  (function(){
    var last=EPISODES[EPISODES.length-1], S=sea(last);
    $('epTotal').textContent = S>1 ? '시즌 '+(S-1)+' 완결 · 시즌 '+S+' 연재 중' : (last.seasonEnd ? '시즌 1 완결 · 전 '+EPISODES.length+'화' : '지금까지 '+EPISODES.length+'편 공개');
  })();
  var ctaTarget=0;
  $('mainCta').addEventListener('click',function(){open(ctaTarget,pos(EPISODES[ctaTarget].no))});
  function renderHome(){
    var box=$('eps'); box.innerHTML='';
    var lastNo=0, curS=0;
    EPISODES.forEach(function(e,k){
      if(sea(e)!==curS && EPISODES.some(function(x){return sea(x)>1})){
        curS=sea(e);
        var cnt=EPISODES.filter(function(x){return sea(x)===curS}).length, fin=EPISODES.some(function(x){return sea(x)===curS&&x.seasonEnd});
        var hd=document.createElement('div'); hd.className='seasonHead'; hd.innerHTML='시즌 '+curS+' <small>'+(fin?'완결 · '+cnt+'화':'연재 중 · '+cnt+'화')+'</small>';
        box.appendChild(hd);
      }
      curS=sea(e);
      lastNo=e.no;
      var p=pos(e.no), d=done(e.no), state, cls='state';
      if(p>0){state='이어 보기 · '+(p+1)+'컷부터'; cls+=' go';}
      else if(d){state='다 봤어요 · 다시 보기';}
      else state=e.cuts.length+'컷';
      var b=document.createElement('button'); b.type='button'; b.className='ep';
      b.setAttribute('aria-label',lab(e)+' '+e.title+', '+state);
      b.innerHTML='<img class="thumb" alt="" src="'+e.cuts[0][0]+'">'+
        '<span class="meta"><span class="no"><b>'+(e.sno||e.no)+'화</b>'+(e.isNew&&!d&&p===0?'<span class="new">NEW</span>':'')+'</span>'+
        '<span class="ttl">'+e.title+'</span><span class="'+cls+'">'+state+'</span></span><span class="arrow" aria-hidden="true">›</span>';
      b.addEventListener('click',function(){open(k,pos(e.no))});
      box.appendChild(b);
    });
    var lastEp=EPISODES[EPISODES.length-1];
    if(lastEp.seasonEnd) box.appendChild(soonCard(lab({season:sea(lastEp)+1,sno:1}),'시즌 '+(sea(lastEp)+1)+'을 기다려 주세요'));
    else box.appendChild(soonCard(lab({season:sea(lastEp),sno:(lastEp.sno||lastEp.no)+1}),'곧 공개'));

    /* 큰 버튼: 이어 볼 회차가 있으면 그 회차, 아니면 안 본 첫 회차 */
    var target=0, label='1화부터 보기';
    for(var k=0;k<EPISODES.length;k++){var e=EPISODES[k]; if(pos(e.no)>0){target=k; label=lab(e)+' 이어 보기'; break;} }
    if(label==='1화부터 보기'){ for(k=0;k<EPISODES.length;k++){ if(!done(EPISODES[k].no)){target=k; label=k===0?'1화부터 보기':lab(EPISODES[k])+' 보기'; break;} } }
    $('mainCta').textContent=label; ctaTarget=target;
  }

  /* 보는 방식 */
  var pickVertical=load('gs-mode')==='v';
  function setPick(v){$('pickH').setAttribute('aria-pressed',String(!v)); $('pickV').setAttribute('aria-pressed',String(v));}
  setPick(pickVertical);
  $('pickH').addEventListener('click',function(){pickVertical=false; setPick(false); store('gs-mode','h')});
  $('pickV').addEventListener('click',function(){pickVertical=true; setPick(true); store('gs-mode','v')});

  /* ── 회차 열기 ── */
  function build(k){
    ep=EPISODES[k]; track.innerHTML=''; strip.innerHTML='';
    $('rTitle').innerHTML='<span>'+lab(ep)+'</span>'+ep.title;
    ep.cuts.forEach(function(c){
      var f=document.createElement('figure'); f.className='slide';
      f.innerHTML='<div class="page"><img src="'+c[0]+'" alt="'+c[1].replace(/"/g,'&quot;')+'"></div>';
      track.appendChild(f);
    });
    var nextEp=EPISODES[k+1];
    var end=document.createElement('figure'); end.className='slide endSlide';
    end.innerHTML='<div class="page"><div class="endCard">'+
      (ep.banner?'<img src="'+ep.banner+'" alt="'+ep.bannerAlt+'">':'')+
      (ep.seasonEnd?'<h2>시즌 '+sea(ep)+' 끝</h2><p>오늘도 버텨낸 당신에게. '+(nextEp?'이어서 시즌 '+sea(nextEp)+' 「'+nextEp.title+'」':'다음 시즌으로 돌아오겠습니다.')+'</p>':
      '<h2>'+lab(ep)+' 끝</h2><p>'+(nextEp?'다음은 '+lab(nextEp)+' 「'+nextEp.title+'」':lab({season:sea(ep),sno:(ep.sno||ep.no)+1})+'는 준비 중입니다')+'</p>')+
      '<div class="row">'+(nextEp?'<button class="btn primary" type="button" data-act="next">'+lab(nextEp)+' 보기</button>':'')+
      '<button class="btn'+(nextEp?'':' primary')+'" type="button" data-act="list">목록으로</button>'+
      '<button class="btn" type="button" data-act="again">처음부터 다시</button>'+
      (ep.seasonEnd?'<button class="btn" type="button" data-act="first">1화부터 정주행</button>':'')+'</div></div></div>';
    end.querySelector('[data-act="list"]').addEventListener('click',toHome);
    end.querySelector('[data-act="again"]').addEventListener('click',function(){go(0)});
    if(nextEp) end.querySelector('[data-act="next"]').addEventListener('click',function(){open(k+1,0)});
    var fb=end.querySelector('[data-act="first"]'); if(fb) fb.addEventListener('click',function(){open(0,0)});
    track.appendChild(end);

    slides=[].slice.call(track.children); N=slides.length; CUTS=N-1;
    pages=slides.map(function(s){return s.querySelector('.page')});
    slides.forEach(function(s,i){
      var t=document.createElement('button'); t.type='button';
      if(i<CUTS){t.innerHTML='<img alt="" src="'+ep.cuts[i][0]+'">'; t.setAttribute('aria-label',(i+1)+'컷');}
      else {t.className='endThumb'; t.textContent='끝'; t.setAttribute('aria-label','마지막 화면');}
      t.addEventListener('click',function(){stopAuto(); go(i)}); strip.appendChild(t);
      if(i<CUTS)['l','r'].forEach(function(side){
        var b=document.createElement('button'); b.className='tap '+side; b.type='button'; b.tabIndex=-1; b.setAttribute('aria-hidden','true');
        b.innerHTML='<span>'+(side==='l'?'‹':'›')+'</span>';
        b.addEventListener('click',function(){stopAuto(); go(side==='l'?idx-1:idx+1)}); s.appendChild(b);
      });
    });
  }
  function open(k,start){
    stopAuto(); build(k);
    home.hidden=true; reader.hidden=false;
    if(location.hash!=='#ep'+ep.no) location.hash='ep'+ep.no;
    setVertical(pickVertical,true);
    requestAnimationFrame(function(){ jump(start||0); track.focus({preventScroll:true}); });
  }
  function toHome(){
    stopAuto(); reader.hidden=true; home.hidden=false; renderHome(); window.scrollTo(0,0);
    if(location.hash) history.replaceState(null,'',location.pathname+location.search);
  }
  $('backBtn').addEventListener('click',toHome);

  /* ── 상태 표시 ── */
  function render(){
    var end=idx===N-1;
    $('count').innerHTML= end ? '<b>끝</b>' : '<b>'+(idx+1)+'</b> / '+CUTS;
    $('prog').style.width=((idx+1)/N*100)+'%';
    $('prev').disabled=idx===0;
    $('next').textContent= end ? (EPISODES[EPISODES.indexOf(ep)+1] ? '다음 화' : '처음부터') : '다음';
    [].forEach.call(strip.children,function(t,i){t.setAttribute('aria-current',i===idx?'true':'false')});
    var cur=strip.children[idx]; if(cur && !vertical) strip.scrollTo({left:cur.offsetLeft-strip.clientWidth/2+cur.offsetWidth/2,behavior:'smooth'});
    store('gs-ep'+ep.no+'-pos',String(end?0:idx));
    if(end) store('gs-ep'+ep.no+'-done','1');
  }

  /* ── 이동 ── */
  function jump(i){
    idx=Math.max(0,Math.min(N-1,i));
    if(vertical) slides[idx].scrollIntoView({block:'start'});
    else { track.scrollLeft=idx*track.clientWidth; paint(); }
    render();
  }
  function go(i){
    if(i>=N) i=0; if(i<0) i=0;
    idx=i;
    if(vertical) slides[i].scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
    else track.scrollTo({left:i*track.clientWidth,behavior:reduce?'auto':'smooth'});
    render();
  }
  $('prev').addEventListener('click',function(){stopAuto(); go(idx-1)});
  $('next').addEventListener('click',function(){
    stopAuto();
    if(idx===N-1){ var k=EPISODES.indexOf(ep); if(EPISODES[k+1]) open(k+1,0); else go(0); }
    else go(idx+1);
  });

  /* 책장 넘김 효과 */
  var ticking=false, settle;
  function paint(){
    ticking=false; if(vertical||reduce) return;
    var w=track.clientWidth, x=track.scrollLeft;
    for(var i=0;i<N;i++){
      var o=(i*w-x)/w, a=Math.min(Math.abs(o),1);
      pages[i].style.transform='rotateY('+(-o*18)+'deg) scale('+(1-a*.1)+')';
      pages[i].style.opacity=String(1-a*.55);
    }
  }
  track.addEventListener('scroll',function(){
    if(!ticking){ticking=true; requestAnimationFrame(paint);}
    clearTimeout(settle); settle=setTimeout(function(){
      var i=Math.round(track.scrollLeft/track.clientWidth);
      if(i!==idx && i>=0 && i<N){idx=i; render();}
    },90);
  },{passive:true});
  track.addEventListener('touchstart',stopAuto,{passive:true});

  /* 자동 넘김 */
  function startAuto(){
    if(idx===N-1) go(0);
    $('autoBtn').setAttribute('aria-pressed','true'); $('autoBtn').textContent='멈춤';
    autoTimer=setInterval(function(){ if(idx>=N-1){stopAuto(); return;} go(idx+1); },AUTO_MS);
  }
  function stopAuto(){
    if(!autoTimer) return; clearInterval(autoTimer); autoTimer=null;
    $('autoBtn').setAttribute('aria-pressed','false'); $('autoBtn').textContent='자동 넘김';
  }
  $('autoBtn').addEventListener('click',function(){autoTimer?stopAuto():startAuto()});

  /* 세로 보기 */
  function setVertical(v,silent){
    vertical=v; stopAuto();
    reader.classList.toggle('vertical',v);
    $('modeBtn').textContent= v ? '넘겨 보기' : '세로 보기';
    if(!silent){ pickVertical=v; setPick(v); store('gs-mode',v?'v':'h'); }
    if(io){io.disconnect(); io=null;}
    if(v && 'IntersectionObserver' in window){
      io=new IntersectionObserver(function(es){
        es.forEach(function(e){ if(e.isIntersecting){ var i=slides.indexOf(e.target); if(i>-1 && i!==idx){idx=i; render();} } });
      },{rootMargin:'-45% 0px -45% 0px'});
      slides.forEach(function(s){io.observe(s)});
    }
    if(!v) pages.forEach(function(p){p.style.transform='';p.style.opacity=''});
  }
  $('modeBtn').addEventListener('click',function(){ var keep=idx; setVertical(!vertical); requestAnimationFrame(function(){jump(keep)}); });

  /* 키보드 */
  document.addEventListener('keydown',function(e){
    if(reader.hidden) return;
    if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault(); stopAuto(); if(idx<N-1) go(idx+1);}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault(); stopAuto(); go(idx-1);}
    else if(e.key===' ' && !vertical && e.target.tagName!=='BUTTON'){e.preventDefault(); autoTimer?stopAuto():startAuto();}
    else if(e.key==='Escape'){toHome();}
  });
  addEventListener('resize',function(){ if(!reader.hidden && !vertical){track.scrollLeft=idx*track.clientWidth; paint();} });

  /* 주소로 바로 열기: #ep1, #ep2 */
  function fromHash(){
    var m=/^#ep(\d+)$/.exec(location.hash);
    if(m){ var k=EPISODES.findIndex(function(e){return e.no===+m[1]}); if(k>-1){ if(!ep||ep.no!==+m[1]||reader.hidden) open(k,pos(+m[1])); return; } }
    if(!reader.hidden){ stopAuto(); reader.hidden=true; home.hidden=false; renderHome(); }
  }
  addEventListener('hashchange',fromHash);
  renderHome(); fromHash();
})();
