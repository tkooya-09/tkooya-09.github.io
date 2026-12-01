/* 회차 데이터 — 새 회차는 여기에 한 묶음만 추가하면 됩니다 */
var SEASON=1;
var EPISODES=[
  {no:25, title:'물아일체', endNote:'눈을 감으면 계곡, 눈을 뜨면 키즈카페.<br>아빠는 아직 계곡에 있다.', cuts:[
    ['img/25_01.jpg','타이틀 「물아일체」. 계곡 바위 위에서 명상하는 아빠. 드디어 조용한 곳에 왔다.'],
    ['img/25_02.jpg','(아무도 나를 부르지 않는다.)'],
    ['img/25_03.jpg','햇살 비치는 숲. 바람 소리.'],
    ['img/25_04.jpg','계곡물이 졸졸졸….'],
    ['img/25_05.jpg','물소리.'],
    ['img/25_06.jpg','무릎 위 손, 나뭇잎이 사락.'],
    ['img/25_07.jpg','(이게 진짜 휴식이지.)'],
    ['img/25_08.jpg','"후우…."'],
    ['img/25_09.jpg','머리카락이 휘날린다. 위이이잉— ?'],
    ['img/25_10.jpg','(바람이… 좀 세네?)'],
    ['img/25_11.jpg','미용실 의자에 앉은 아빠. 눈을 떴다.'],
    ['img/25_12.jpg','거울 속 자신을 보는 아빠. (어… 미용실인가?)'],
    ['img/25_13.jpg','빗으로 머리를 슥슥.'],
    ['img/25_14.jpg','드라이어 바람 위이이잉— (아, 바람이 이거였구나.)'],
    ['img/25_15.jpg','볼에 붓이 톡톡.'],
    ['img/25_16.jpg','(화장도 해 주네?)'],
    ['img/25_17.jpg','보라색 모자를 쏙.'],
    ['img/25_18.jpg','거울 속 모자 쓴 아빠. (이건 좀….)'],
    ['img/25_19.jpg','머리에 롤을 돌돌돌.'],
    ['img/25_20.jpg','(파마까지. 서비스가 좋네.)'],
    ['img/25_21.jpg','다시 숲. 여기는 자연이다.'],
    ['img/25_22.jpg','졸졸졸….'],
    ['img/25_23.jpg','눈을 뜨면 미용실. 롤을 톡.'],
    ['img/25_24.jpg','눈을 감으면 숲.'],
    ['img/25_25.jpg','그런데 사람들이 쳐다본다. 웃음을 참는 사람들.'],
    ['img/25_26.jpg','땀 한 방울. (파마가… 잘 나왔나?)'],
    ['img/25_27.jpg','거울을 보며 (그래. 여긴 미용실이다.)'],
    ['img/25_28.jpg','(잠깐만 눈을 감자.)'],
    ['img/25_29.jpg','여긴 키즈카페다. 매트 위 아빠에게 시아와 친구가 미용실 놀이 중.'],
    ['img/25_30.jpg','(바위인 줄 알았는데… 매트였다.)'],
    ['img/25_31.jpg','휴대폰으로 찍는 엄마. "자기야, 잘 어울린다!"'],
    ['img/25_32.jpg','시아가 내민 손거울 속 롤 머리. (사람들이 그래서 쳐다봤구나….)'],
    ['img/25_33.jpg','다시 숲. "손님! 고개 똑바로 하세요!"'],
    ['img/25_34.jpg','(이 목소리는…?)'],
    ['img/25_35.jpg','빗을 든 시아. "손님, 아직 안 끝났어요."'],
    ['img/25_36.jpg','장난감 드라이어를 든 친구. "위이이잉—"'],
    ['img/25_37.jpg','모자를 씌우는 시아. "우리 가게 단골 손님이야!"'],
    ['img/25_38.jpg','숲도, 미용실도 꿈이고 상상이었다.'],
    ['img/25_39.jpg','현실은 오늘도 키즈카페. 머릿속엔 계곡.'],
    ['img/25_40.jpg','엄마: "자기야, 이제 집에 가자." 아빠: "잠깐… 나 아직 계곡이야."']
  ]}
];

(function(){
  var $=function(id){return document.getElementById(id)};
  var home=$('home'), reader=$('reader'), track=$('track'), strip=$('strip');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ep=null, slides=[], pages=[], N=0, CUTS=0, idx=0, vertical=false, autoTimer=null, AUTO_MS=3500, io=null;
  var P='sia-s'+SEASON+'-';

  function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function pos(no){var v=parseInt(load(P+'ep'+no+'-pos'),10); return isNaN(v)?0:v;}
  function done(no){return load(P+'ep'+no+'-done')==='1';}

  function soonCard(no){
    var soon=document.createElement('div'); soon.className='ep soon'; soon.setAttribute('aria-label',no+'화 준비 중');
    soon.innerHTML='<span class="thumb">준비 중</span><span class="meta"><span class="no"><b>'+no+'화</b></span><span class="ttl">다음 이야기</span><span class="state">곧 공개</span></span><span></span>';
    return soon;
  }
  $('epTotal').textContent='시즌 '+SEASON+' · 작업실 공개 '+EPISODES.length+'편';
  var ctaTarget=0;
  $('mainCta').addEventListener('click',function(){open(ctaTarget,pos(EPISODES[ctaTarget].no))});
  function renderHome(){
    var box=$('eps'); box.innerHTML='';
    var lastNo=0;
    EPISODES.forEach(function(e,k){
      lastNo=e.no;
      var p=pos(e.no), d=done(e.no), state, cls='state';
      if(p>0){state='이어 보기 · '+(p+1)+'컷부터'; cls+=' go';}
      else if(d){state='다 봤어요 · 다시 보기';}
      else state=e.cuts.length+'컷';
      var b=document.createElement('button'); b.type='button'; b.className='ep';
      b.setAttribute('aria-label',e.no+'화 '+e.title+', '+state);
      b.innerHTML='<img class="thumb" alt="" src="img/c'+e.no+'.jpg">'+
        '<span class="meta"><span class="no"><b>'+e.no+'화</b>'+(e.isNew&&!d&&p===0?'<span class="new">NEW</span>':'')+'</span>'+
        '<span class="ttl">'+e.title+'</span><span class="'+cls+'">'+state+'</span></span><span class="arrow" aria-hidden="true">›</span>';
      b.addEventListener('click',function(){open(k,pos(e.no))});
      box.appendChild(b);
    });
    box.appendChild(soonCard(lastNo+1));
    var FIRST=EPISODES[0].no+'화부터 보기', target=0, label=FIRST;
    for(var k=0;k<EPISODES.length;k++){var e=EPISODES[k]; if(pos(e.no)>0){target=k; label=e.no+'화 이어 보기'; break;} }
    if(label===FIRST){ for(k=0;k<EPISODES.length;k++){ if(!done(EPISODES[k].no)){target=k; label=k===0?FIRST:EPISODES[k].no+'화 보기'; break;} } }
    $('mainCta').textContent=label; ctaTarget=target;
  }

  var pickVertical=load('sia-mode')==='v';
  function setPick(v){$('pickH').setAttribute('aria-pressed',String(!v)); $('pickV').setAttribute('aria-pressed',String(v));}
  setPick(pickVertical);
  $('pickH').addEventListener('click',function(){pickVertical=false; setPick(false); store('sia-mode','h')});
  $('pickV').addEventListener('click',function(){pickVertical=true; setPick(true); store('sia-mode','v')});

  function build(k){
    ep=EPISODES[k]; track.innerHTML=''; strip.innerHTML='';
    $('rTitle').innerHTML='<span>'+ep.no+'화</span>'+ep.title;
    ep.cuts.forEach(function(c,ci){
      var f=document.createElement('figure'); f.className='slide';
      f.innerHTML='<div class="page"><img src="'+src(ep,ci)+'" alt="'+c[1].replace(/"/g,'&quot;')+'"></div>';
      track.appendChild(f);
    });
    var nextEp=EPISODES[k+1];
    var end=document.createElement('figure'); end.className='slide endSlide';
    end.innerHTML='<div class="page"><div class="endCard">'+
      '<h2>'+ep.no+'화 끝</h2>'+(ep.endNote?'<p>'+ep.endNote+'</p>':'')+
      '<p>'+(nextEp?'다음은 '+nextEp.no+'화 「'+nextEp.title+'」':(ep.no+1)+'화는 준비 중입니다')+'</p>'+
      '<div class="row">'+(nextEp?'<button class="btn primary" type="button" data-act="next">'+nextEp.no+'화 보기</button>':'')+
      '<button class="btn'+(nextEp?'':' primary')+'" type="button" data-act="list">목록으로</button>'+
      '<button class="btn" type="button" data-act="again">처음부터 다시</button></div></div></div>';
    end.querySelector('[data-act="list"]').addEventListener('click',toHome);
    end.querySelector('[data-act="again"]').addEventListener('click',function(){go(0)});
    if(nextEp) end.querySelector('[data-act="next"]').addEventListener('click',function(){open(k+1,0)});
    track.appendChild(end);

    slides=[].slice.call(track.children); N=slides.length; CUTS=N-1;
    pages=slides.map(function(s){return s.querySelector('.page')});
    slides.forEach(function(s,i){
      var t=document.createElement('button'); t.type='button';
      if(i<CUTS){t.innerHTML='<img alt="" src="'+src(ep,i)+'">'; t.setAttribute('aria-label',(i+1)+'컷');}
      else {t.className='endThumb'; t.textContent='끝'; t.setAttribute('aria-label','마지막 화면');}
      t.addEventListener('click',function(){stopAuto(); go(i)}); strip.appendChild(t);
      if(i<CUTS)['l','r'].forEach(function(side){
        var b=document.createElement('button'); b.className='tap '+side; b.type='button'; b.tabIndex=-1; b.setAttribute('aria-hidden','true');
        b.innerHTML='<span>'+(side==='l'?'‹':'›')+'</span>';
        b.addEventListener('click',function(){stopAuto(); go(side==='l'?idx-1:idx+1)}); s.appendChild(b);
      });
    });
  }
  function src(e,i){return e.cuts[i][0];}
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

  function render(){
    var end=idx===N-1;
    $('count').innerHTML= end ? '<b>끝</b>' : '<b>'+(idx+1)+'</b> / '+CUTS;
    $('prog').style.width=((idx+1)/N*100)+'%';
    $('prev').disabled=idx===0;
    $('next').textContent= end ? (EPISODES[EPISODES.indexOf(ep)+1] ? '다음 화' : '처음부터') : '다음';
    [].forEach.call(strip.children,function(t,i){t.setAttribute('aria-current',i===idx?'true':'false')});
    var cur=strip.children[idx]; if(cur && !vertical) strip.scrollTo({left:cur.offsetLeft-strip.clientWidth/2+cur.offsetWidth/2,behavior:'smooth'});
    store(P+'ep'+ep.no+'-pos',String(end?0:idx));
    if(end) store(P+'ep'+ep.no+'-done','1');
  }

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

  function setVertical(v,silent){
    vertical=v; stopAuto();
    reader.classList.toggle('vertical',v);
    $('modeBtn').textContent= v ? '넘겨 보기' : '세로 보기';
    if(!silent){ pickVertical=v; setPick(v); store('sia-mode',v?'v':'h'); }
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

  document.addEventListener('keydown',function(e){
    if(reader.hidden) return;
    if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault(); stopAuto(); if(idx<N-1) go(idx+1);}
    else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault(); stopAuto(); go(idx-1);}
    else if(e.key===' ' && !vertical && e.target.tagName!=='BUTTON'){e.preventDefault(); autoTimer?stopAuto():startAuto();}
    else if(e.key==='Escape'){toHome();}
  });
  addEventListener('resize',function(){ if(!reader.hidden && !vertical){track.scrollLeft=idx*track.clientWidth; paint();} });

  function fromHash(){
    var m=/^#ep(\d+)$/.exec(location.hash);
    if(m){ var k=EPISODES.findIndex(function(e){return e.no===+m[1]}); if(k>-1){ if(!ep||ep.no!==+m[1]||reader.hidden) open(k,pos(+m[1])); return; } }
    if(!reader.hidden){ stopAuto(); reader.hidden=true; home.hidden=false; renderHome(); }
  }
  addEventListener('hashchange',fromHash);
  renderHome(); fromHash();
})();
