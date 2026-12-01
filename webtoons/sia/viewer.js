/* 회차 데이터 — 새 회차는 여기에 한 묶음만 추가하면 됩니다 */
var SEASON=1;
var EPISODES=[
  {no:1, title:'탄생', endNote:'봄날에 이름을 얻은 아이가, 가을에 우리에게 왔다.<br>시아의 이야기는 이제 시작입니다.', cuts:[
    ['img/1_01.jpg','아카시아 향기가 바람에 실려 오던 봄날. 강변 산책길을 걷는 아빠와 배가 부른 엄마.'],
    ['img/1_02.jpg','엄마가 배를 감싸며 웃는다. "우리 아기 이름, 뭐가 좋을까?"'],
    ['img/1_03.jpg','모자를 쓴 안경 낀 아빠가 턱을 괴고. "부르기 편하고 예쁜 이름이면 좋겠는데."'],
    ['img/1_04.jpg','하얀 아카시아 꽃송이가 흐드러진 가지. "와, 향기 좋다."'],
    ['img/1_05.jpg','엄마가 꽃가지에 손을 뻗으며. "아카시아가 피었네."'],
    ['img/1_06.jpg','아빠가 꽃을 올려다보다 무언가 떠올린다. "아카시아… 시아?"'],
    ['img/1_07.jpg','엄마가 환하게 웃으며. "시아. 이름 예쁘다."'],
    ['img/1_08.jpg','손을 잡고 걷는 두 사람. 아빠: "그럼 시아라고 부를까?" 엄마: "응, 좋아."'],
    ['img/1_09.jpg','두 사람이 배 위에 손을 포갠다. "시아야, 가을에 만나."'],
    ['img/1_10.jpg','그리고 그해 10월. 창밖에는 단풍이 물들고, 벽에는 10월 달력.'],
    ['img/1_11.jpg','병원 침대에서 갓 태어난 아기를 안은 엄마와 곁의 아빠. "시아야, 안녕."'],
    ['img/1_12.jpg','보랏빛 꽃무늬 이불에 싸여 곤히 잠든 시아. 봄날에 이름을 얻은 아이가, 가을에 우리에게 왔다. 시아의 이야기는 이제 시작입니다.']
  ]},
  {no:2, title:'이게 나야!', endNote:'조용하다가도 신나면 누구보다 바쁜 아이.<br>이게 시아다!', cuts:[
    ['img/2_01.jpg','나는 다섯 살, 시아. 보라색 리본을 단 시아가 손을 흔든다. "이제 말도 제법 잘해!"'],
    ['img/2_02.jpg','기억력도 꽤 좋다. 시아가 아빠를 가리키며 "아빠, 어제 놀이터 간다고 했잖아." 아빠는 머리를 긁적인다.'],
    ['img/2_03.jpg','그리고 중요한 건… 손거울을 들고 윙크하며. "내가 생각보다 귀엽다는 거다."'],
    ['img/2_04.jpg','제1신공, 귀여움 공격! 두 손을 모으고 초롱초롱한 눈으로. "아빠아… 한 번만?"'],
    ['img/2_05.jpg','아빠가 활짝 웃으며 "그래, 놀이터 가자!" 시아도 신이 났다. 대체로 잘 통한다.'],
    ['img/2_06.jpg','엄마한테는 안 통한다. 시아: "장난감은 나중에 치우면 안 돼?" 엄마: "치우고 가자."'],
    ['img/2_07.jpg','그렇다면 두 번째 신공! 눈물을 글썽이며 손가락을 치켜든다. "샤우팅 전술!"'],
    ['img/2_08.jpg','소파에 엎드려 손가락을 빠는 시아. 속마음: "평소에도 득음 연습 중…" 엄마 목소리: "시아야, 손가락 빼자."'],
    ['img/2_09.jpg','내 생각엔 다른 애들보다 두 배는 크다. 장난감 사이에 엎드려 우는 시아. "으아아아앙!"'],
    ['img/2_10.jpg','이것도 엄마한테는 안 통한다. 뾰로통한 시아 옆에서 엄마가 웃으며 장난감을 담는다. "다 울었으면 같이 치우자."'],
    ['img/2_11.jpg','처음엔 조금 쑥스럽지만, 놀이터에서 아빠 다리 뒤에 숨은 시아. 친구: "시아야, 같이 놀자!" 시아: "…응!"'],
    ['img/2_12.jpg','운동도 좋고, 친구들도 좋다. 친구들과 손잡고 뛰어노는 시아를 엄마 아빠가 흐뭇하게 본다. "같이 뛰자!" 조용하다가도 신나면 누구보다 바쁜 아이. 이게 나다!']
  ]},
  {no:3, title:'아빠가 모르는 노래', endNote:'당분간 골든은… 아빠 없을 때 듣자.', cuts:[
    ['img/3_01.jpg','요즘 나는 골든을 연습한다. 장난감 마이크를 들고 신나게 노래하는 시아. "Up up up"'],
    ['img/3_02.jpg','마이크를 든 시아가 손뼉 치는 엄마를 올려다본다. 속마음: "나도 엄마처럼 노래 잘하고 싶다."'],
    ['img/3_03.jpg','할머니를 위한 가족 행사에서도, 엄마가 마이크를 잡고 노래하고 할머니가 손뼉을 친다.'],
    ['img/3_04.jpg','내 생일에도 엄마가 노래하면… 생일 케이크 앞에서 시아가 감탄한다. "우와, 가수 같아요!"'],
    ['img/3_05.jpg','미래의 가수 시아. 마이크를 들고 손가락을 치켜든다. "나도 연습하면 되겠지!"'],
    ['img/3_06.jpg','주말, 놀이공원 가는 길. 대관람차가 보이는 놀이공원 입구로 차가 달려간다.'],
    ['img/3_07.jpg','카시트에 앉은 시아: "엄마, 골든 틀어 주세요!" 엄마: "그래."'],
    ['img/3_08.jpg','차 화면에 「골든」이 켜지고, 시아가 신나서 따라 부른다. "Up up up"'],
    ['img/3_09.jpg','눈을 감고 흥얼거리는 시아. 속마음: "역시! 이 노래는 시원해서 좋아."'],
    ['img/3_10.jpg','운전하던 아빠가 반갑게. "오! 이 노래 아빠도 알지!"'],
    ['img/3_11.jpg','아빠의 고음 진입. 눈을 질끈 감고 목청껏. "아아아↗"'],
    ['img/3_12.jpg','멍해진 시아 옆에서 엄마가 웃음을 참는다. 속마음: "노래가… 어디 갔지?"'],
    ['img/3_13.jpg','귀를 막고 소리치는 시아. "아빠! 하지 마아!"'],
    ['img/3_14.jpg','아빠는 뿌듯한 얼굴로. "왜? 지금 잘 올라갔는데?" 자신감은 이미 정상.'],
    ['img/3_15.jpg','시아가 엄마에게 매달린다. "엄마, 다른 거 틀어 줘. 아빠 노래 듣기 싫어!"'],
    ['img/3_16.jpg','턱을 괴고 골똘히 생각하는 시아. 속마음: "작전 변경. 아빠가 모르는 노래를 찾아야 한다."'],
    ['img/3_17.jpg','번뜩 떠오른 시아가 손가락을 치켜든다. "티니핑 노래 틀어 주세요!"'],
    ['img/3_18.jpg','화면에 「티니핑」이 켜지자 아빠가 고개를 갸웃한다. "이건… 잘 모르겠네." "그럼 이번엔 듣기만 하자."'],
    ['img/3_19.jpg','두 주먹을 쥐고 흐뭇하게 웃는 시아. 속마음: "성공. 드디어 평화가 왔다."'],
    ['img/3_20.jpg','놀이공원에 도착할 무렵, 아빠가 흥얼거린다. "이 노래도 배워 볼까?" 시아는 불안한 얼굴. 당분간 골든은… 아빠 없을 때 듣자.']
  ]},
  {no:4, title:'그림놀이', endNote:'완벽한 거짓말이다. 높은 데 사자도 그리다니, 난 대단해!<br>엄마 아빠는 눈빛으로만 웃었다.', cuts:[
    ['img/4_01.jpg','요즘 나는 이름 쓰기와 그림놀이에 푹 빠졌다. 책상에서 크레파스로 열심히 쓰는 시아.'],
    ['img/4_02.jpg','시아가 「시아 시아 시아 시아」라고 쓴 종이를 자랑스럽게 든다. "이건 내 이름!"'],
    ['img/4_03.jpg','엄마가 읽어 주는 책에는… 엄마 품에 기대 토끼 그림책을 보는 시아.'],
    ['img/4_04.jpg','책을 들여다보며 고개를 갸웃. 속마음: "암호가 잔뜩 있다. 아, 글자라고 했지?"'],
    ['img/4_05.jpg','아직 쓸 줄 아는 건 내 이름뿐. 해와 꽃 옆에 「시아」라고 쓴 그림을 들고. "서명은 할 수 있다!"'],
    ['img/4_06.jpg','글자는 어려워도, 그림은 좋다. 신나게 꽃을 그리는 시아.'],
    ['img/4_07.jpg','노랑과 파랑 크레파스가 겹쳐 초록이 된다. "노랑이랑 파랑이 초록이 됐어!"'],
    ['img/4_08.jpg','두 팔을 벌리고 놀란 얼굴. 속마음: "색깔들은 변신도 한다!"'],
    ['img/4_09.jpg','그런데 아빠는 그림을 너무 잘 그린다. 아빠가 종이에 사자를 쓱쓱 그리고, 시아가 감탄하며 본다.'],
    ['img/4_10.jpg','크레파스를 쥔 아빠 손을 빤히 보며. 속마음: "아빠 손에는 뭐가 들었나?"'],
    ['img/4_11.jpg','엄마가 무지개 상자를 보여 준다. 「유리 색연필」. "이건 유리에 그리는 색연필이야."'],
    ['img/4_12.jpg','베란다 유리창 앞에서. 시아: "아빠! 오늘은 그림 대결이야!" 아빠: "좋지!"'],
    ['img/4_13.jpg','나의 필살기. 비장한 얼굴로 분홍 색연필을 쥔다. 속마음: "며칠 동안 갈고닦은 토끼!"'],
    ['img/4_14.jpg','유리창에 분홍 토끼를 그린다. 속마음: "귀는 길게! 볼은 동그랗게!"'],
    ['img/4_15.jpg','아빠는 사자를 그렸다. 유리창 높은 곳에 커다란 주황 사자를 쓱쓱.'],
    ['img/4_16.jpg','두둥. 커다란 사자 아래 조그만 토끼를 시아가 올려다본다.'],
    ['img/4_17.jpg','먹구름 아래 풀이 죽은 시아. 속마음: "결과는… 처참했다."'],
    ['img/4_18.jpg','엄마가 들어와 유리창을 보고. "어머! 이 사자 누가 그렸어? 정말 잘 그렸다!"'],
    ['img/4_19.jpg','두 주먹을 쥐고. 속마음: "나도 칭찬받고 싶다."'],
    ['img/4_20.jpg','손수건을 든 아빠를 곁눈질하며 씩 웃는 시아. 속마음: "이 정도는 아빠도 이해해 주겠지?"'],
    ['img/4_21.jpg','시아가 사자를 가리키며 "내가 그렸어요!" 아빠: "…?"'],
    ['img/4_22.jpg','엄마가 높은 곳의 사자를 가리키며. "이 높은 데를 어떻게 그렸니? 대단한데?" 시아는 신이 났다.'],
    ['img/4_23.jpg','허리에 손을 얹고 으쓱. 속마음: "엄마의 칭찬은 너무 기분 좋다!" 뒤에서 아빠가 입을 가리고 웃는다.'],
    ['img/4_24.jpg','사자와 토끼 그림 앞에 선 세 식구. 시아 속마음: "완벽한 거짓말이다. 높은 데 사자도 그리다니, 난 대단해!" 엄마 아빠는 눈빛으로만 웃었다.']
  ]},
  {no:5, title:'출근', endNote:'천사의 취향은 확고했다.<br>오늘도 지각이다.', cuts:[
    ['img/5_01.jpg','잠든 아이는 천사가 따로 없다. 토끼 인형 옆에서 곤히 잠든 시아.'],
    ['img/5_02.jpg','잠옷 차림의 아빠가 잠든 시아를 흐뭇하게 내려다본다. 너무 귀엽고, 사랑스럽다.'],
    ['img/5_03.jpg','턱을 괴고 시아 곁에 누운 아빠. 속마음: "조금만 더 자게 둘까…"'],
    ['img/5_04.jpg','시계는 08:35. 깜짝 놀란 아빠. "앗! 늦었다!"'],
    ['img/5_05.jpg','아빠가 시아를 안아 일으킨다. "시아야, 일어나자!" 시아: "으응…"'],
    ['img/5_06.jpg','천사는 다시 잠들었다. 이불 속으로 쏙 들어가 쿨쿨.'],
    ['img/5_07.jpg','눈도 못 뜬 시아에게 옷을 입히는 아빠. "팔! 팔 넣어 줘!" 시아: "졸려…"'],
    ['img/5_08.jpg','멜빵 원피스를 입은 시아 옆에서 서랍을 뒤지는 아빠. "양말 한 짝 어디 갔지?"'],
    ['img/5_09.jpg','시아가 아빠 어깨를 가리킨다. "아빠 어깨…" 아빠 어깨에 양말이 붙어 있다. 아빠: "어?"'],
    ['img/5_10.jpg','머리 묶기는 시간과의 싸움. 땀을 흘리며 졸린 시아의 머리를 묶는 아빠.'],
    ['img/5_11.jpg','양 갈래로 묶은 머리. 아빠: "됐다. 완벽해!"'],
    ['img/5_12.jpg','정장을 입은 아빠가 한 팔로 시아를 안고 분홍 운동화를 든다. "신발은 내려가서 신자."'],
    ['img/5_13.jpg','가방, 아이, 신발. 출근 준비 끝. 시아를 안고 복도를 뛰어가는 아빠.'],
    ['img/5_14.jpg','엘리베이터 앞에서 한숨 돌리는 아빠. "휴… 이제 가기만 하면 돼."'],
    ['img/5_15.jpg','시아가 번쩍 눈을 뜬다. "잠깐."'],
    ['img/5_16.jpg','분홍 운동화를 손으로 밀어내며 단호하게. "오늘은 그거 안 신어."'],
    ['img/5_17.jpg','진땀 흘리는 아빠. "응? 늘 신던 분홍 운동화잖아." 시아는 뾰로통하다.'],
    ['img/5_18.jpg','반짝이는 검정 구두를 떠올리며. "검정색 보석 구두! 그거 신고 갈 거야."'],
    ['img/5_19.jpg','천사의 취향은 확고했다. 엘리베이터에서 다시 집으로 올라가는 지친 아빠.'],
    ['img/5_20.jpg','어린이집 앞, 보석 구두를 신고 뽐내는 시아. "아빠, 반짝반짝 예쁘지?" 시계를 보는 아빠: "응… 예쁘다." 오늘도 지각이다.']
  ]},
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
