/* 회차 데이터 [그림, 장면 설명, 가로, 세로] — 새 회차는 여기에 한 묶음만 추가하면 됩니다. 6화부터는 네이버 도전만화로 연결 */
var SEASON=1;
var NAVER='https://comic.naver.com/challenge/list?titleId=857683';
var EPISODES=[
  {no:1, title:'불합격자', endNote:'면접장 앞에서 구두를 닦아 본 모든 분께 드리는 이야기입니다.', cuts:[
    ['img/1_01.jpg',"면접 대기실에서 도윤은 구두에 묻은 흙을 휴지로 닦는다.",667,466],
    ['img/1_02.jpg',"면접 대기실에서 도윤은 구두에 묻은 흙을 휴지로 닦는다.",428,313],
    ['img/1_03.jpg',"면접 대기실에서 도윤은 구두에 묻은 흙을 휴지로 닦는다.",635,395],
    ['img/1_04.jpg',"옆 지원자들이 경력을 이야기하는 동안 그는 아르바이트 경험을 적은 지원서를 접었다 편다.",667,395],
    ['img/1_05.jpg',"옆 지원자들이 경력을 이야기하는 동안 그는 아르바이트 경험을 적은 지원서를 접었다 편다.",592,377],
    ['img/1_06.jpg',"옆 지원자들이 경력을 이야기하는 동안 그는 아르바이트 경험을 적은 지원서를 접었다 편다.",676,324],
    ['img/1_07.jpg',"이름이 불리자 꺼진 휴대전화에 얼굴을 비춰 웃는 표정을 만든다.",633,407],
    ['img/1_08.jpg',"이름이 불리자 꺼진 휴대전화에 얼굴을 비춰 웃는 표정을 만든다.",690,465],
    ['img/1_09.jpg',"면접관은 도윤의 인상과 태도를 칭찬한 뒤 실무 경력을 묻는다.",676,380],
    ['img/1_10.jpg',"면접관은 도윤의 인상과 태도를 칭찬한 뒤 실무 경력을 묻는다.",575,368],
    ['img/1_11.jpg',"면접관은 도윤의 인상과 태도를 칭찬한 뒤 실무 경력을 묻는다.",690,422],
    ['img/1_12.jpg',"도윤은 매장과 배달 현장에서 해결했던 일을 설명하지만 질문은 다시 정규직 경력으로 돌아온다.",553,336],
    ['img/1_13.jpg',"도윤은 매장과 배달 현장에서 해결했던 일을 설명하지만 질문은 다시 정규직 경력으로 돌아온다.",670,359],
    ['img/1_14.jpg',"도윤은 매장과 배달 현장에서 해결했던 일을 설명하지만 질문은 다시 정규직 경력으로 돌아온다.",672,418],
    ['img/1_15.jpg',"건물을 나서는 순간 다른 회사의 불합격 문자가 도착한다.",690,506],
    ['img/1_16.jpg',"건물을 나서는 순간 다른 회사의 불합격 문자가 도착한다.",565,302],
    ['img/1_17.jpg',"집에 돌아온 도윤은 어머니에게 아직 결과를 기다리는 중이라고 말한다.",680,487],
    ['img/1_18.jpg',"집에 돌아온 도윤은 어머니에게 아직 결과를 기다리는 중이라고 말한다.",690,597],
    ['img/1_19.jpg',"집에 돌아온 도윤은 어머니에게 아직 결과를 기다리는 중이라고 말한다.",455,355],
    ['img/1_20.jpg',"어머니가 다음 면접 교통비를 내밀자 그는 월급을 받으면 먼저 돌려주겠다고 한다.",684,326],
    ['img/1_21.jpg',"어머니가 다음 면접 교통비를 내밀자 그는 월급을 받으면 먼저 돌려주겠다고 한다.",668,440],
    ['img/1_22.jpg',"어머니가 다음 면접 교통비를 내밀자 그는 월급을 받으면 먼저 돌려주겠다고 한다.",668,421],
    ['img/1_23.jpg',"방에서 통장 잔액을 확인한 뒤 야간 배달 시간을 늘린다.",372,278],
    ['img/1_24.jpg',"방에서 통장 잔액을 확인한 뒤 야간 배달 시간을 늘린다.",672,266],
    ['img/1_25.jpg',"민재는 빌려주는 오토바이의 브레이크와 타이어를 함께 확인한다.",690,454],
    ['img/1_26.jpg',"민재는 빌려주는 오토바이의 브레이크와 타이어를 함께 확인한다.",586,399],
    ['img/1_27.jpg',"민재는 빌려주는 오토바이의 브레이크와 타이어를 함께 확인한다.",690,441],
    ['img/1_28.jpg',"도윤이 이번 달까지만 신세를 지겠다고 하자 민재는 기간보다 안전이 먼저라고 답한다.",690,389],
    ['img/1_29.jpg',"도윤이 이번 달까지만 신세를 지겠다고 하자 민재는 기간보다 안전이 먼저라고 답한다.",690,637],
    ['img/1_30.jpg',"도윤이 이번 달까지만 신세를 지겠다고 하자 민재는 기간보다 안전이 먼저라고 답한다.",676,430],
    ['img/1_31.jpg',"출발한 도윤은 한 건을 마칠 때마다 정장값을 얼마나 갚았는지 계산한다.",573,280],
    ['img/1_32.jpg',"출발한 도윤은 한 건을 마칠 때마다 정장값을 얼마나 갚았는지 계산한다.",690,313],
    ['img/1_33.jpg',"마지막 배달을 마친 도윤이 초록 신호에 교차로로 들어선다.",671,352],
    ['img/1_34.jpg',"마지막 배달을 마친 도윤이 초록 신호에 교차로로 들어선다.",674,520],
    ['img/1_35.jpg',"교차하는 도로에서는 고양이를 피하려던 승용차가 방향을 틀어 붉은 신호를 지나 들어온다.",490,240],
    ['img/1_36.jpg',"교차하는 도로에서는 고양이를 피하려던 승용차가 방향을 틀어 붉은 신호를 지나 들어온다.",690,588],
    ['img/1_37.jpg',"도윤이 브레이크를 잡지만 피할 거리는 부족하다.",690,554],
    ['img/1_38.jpg',"도윤이 브레이크를 잡지만 피할 거리는 부족하다.",561,303],
    ['img/1_39.jpg',"충돌 뒤 긴 침묵을 지나 도로에 떨어진 휴대전화가 보이고, 어머니의 메시지인 밥 남겨 뒀어가 떠 있다.",690,988]
  ]},
  {no:2, title:'내게 물어봐 주세요', endNote:'“제가 듣고 결정할게요.”<br>도윤이 처음으로 스스로 고르겠다고 말합니다.', cuts:[
    ['img/2_01.jpg',"병실 천장 아래 제목이 보이고 도윤이 눈을 뜬다.",676,335],
    ['img/2_02.jpg',"병실 천장 아래 제목이 보이고 도윤이 눈을 뜬다.",676,289],
    ['img/2_03.jpg',"어머니는 “도윤아…",676,398],
    ['img/2_04.jpg',"엄마야.”라며 울음을 터뜨린다.",676,419],
    ['img/2_05.jpg',"“살아 있는 게 기적이야…”라는 말을 듣고 도윤은 “엄마…",677,347],
    ['img/2_06.jpg',"왜 울어.”라고 묻는다.",677,341],
    ['img/2_07.jpg',"어머니가 붙잡은 손 위로 고개를 떨구자 도윤은 반대 손을 뻗는다.",585,320],
    ['img/2_08.jpg',"마지막에는 어머니가 아들의 손을 뺨에 대고 운다.",677,429],
    ['img/2_09.jpg',"병실 문이 열리고 서지한이 “들어가도 되겠습니까?”라고 묻는다.",672,405],
    ['img/2_10.jpg',"병실 문이 열리고 서지한이 “들어가도 되겠습니까?”라고 묻는다.",680,396],
    ['img/2_11.jpg',"도윤이 고개를 돌리자 그는 “엔트릭의 서지한입니다.”라고 자신을 소개한다.",680,402],
    ['img/2_12.jpg',"명함에는 엔트릭과 뇌과학 연구라는 문구가 적혀 있다.",459,272],
    ['img/2_13.jpg',"도윤의 “저를…",675,458],
    ['img/2_14.jpg',"아세요?”라는 질문에 박사는 자신이 사고를 낸 운전자라고 밝힌다.",677,380],
    ['img/2_15.jpg',"어머니는 아들의 손을 더 꼭 쥔다.",521,249],
    ['img/2_16.jpg',"박사는 깊이 고개를 숙여 사과한다.",675,506],
    ['img/2_17.jpg',"서지한은 그날 갑자기 고양이가 튀어나왔다고 설명한다.",677,385],
    ['img/2_18.jpg',"서지한은 그날 갑자기 고양이가 튀어나왔다고 설명한다.",677,291],
    ['img/2_19.jpg',"밤길의 차량 앞에 고양이가 나타나고 박사가 피하려고 핸들을 꺾는 회상이 이어진다.",677,354],
    ['img/2_20.jpg',"차량이 교차로에서 도윤의 배달 오토바이 쪽으로 향한다.",677,361],
    ['img/2_21.jpg',"충돌 뒤 도로에 떨어진 장갑과 휴대전화가 보인다.",680,301],
    ['img/2_22.jpg',"충돌 뒤 도로에 떨어진 장갑과 휴대전화가 보인다.",680,363],
    ['img/2_23.jpg',"병실로 돌아온 박사는 “도윤 씨를 들이받았습니다.”라고 말한 뒤 “제 잘못입니다.”라고 책임을 인정한다.",680,350],
    ['img/2_24.jpg',"도윤은 말없이 박사를 바라본다.",680,371],
    ['img/2_25.jpg',"도윤은 “그래서…",676,473],
    ['img/2_26.jpg',"도윤은 “그래서…",527,275],
    ['img/2_27.jpg',"다리가…”라며 이불 아래를 내려다본다.",677,426],
    ['img/2_28.jpg',"손으로 이불을 움켜쥐지만 다리는 움직이지 않는다.",678,343],
    ['img/2_29.jpg',"어머니는 “척추를 많이 다쳤대.”라고 울먹이고 박사는 신경 손상도 크다고 들었다고 말한다.",674,477],
    ['img/2_30.jpg',"도윤이 다시 걸을 수 있느냐고 묻자 박사는 곧바로 답하지 못한다.",674,356],
    ['img/2_31.jpg',"어머니는 입을 가리고 운다.",674,373],
    ['img/2_32.jpg',"세 사람 사이에 긴 침묵이 흐른다.",674,324],
    ['img/2_33.jpg',"박사가 책임을 피하지 않겠다고 말하자 도윤은 “그 말로…",674,408],
    ['img/2_34.jpg',"박사가 책임을 피하지 않겠다고 말하자 도윤은 “그 말로…",675,501],
    ['img/2_35.jpg',"돌아오나요.”라고 되묻는다.",675,334],
    ['img/2_36.jpg',"박사는 항변하지 않는다.",675,372],
    ['img/2_37.jpg',"어머니는 도윤의 손목에 손을 얹고 아들이 말하도록 기다린다.",672,403],
    ['img/2_38.jpg',"박사는 뇌와 신경을 연구한다고 설명하며 연구 서류를 꺼내지만 아직 펼치지 않는다.",642,294],
    ['img/2_39.jpg',"확실하지 않은 방법임을 먼저 밝히고 설명을 들어보겠느냐고 묻는다.",671,290],
    ['img/2_40.jpg',"도윤은 “제가 듣고 결정할게요.”라고 답한다.",672,404]
  ]},
  {no:3, title:'가해자의 제안', endNote:'다시 걷는다는 말보다,<br>내가 선택할 수 있는 것부터 적어 보았습니다.', cuts:[
    ['img/3_01.jpg',"박사는 사고 처리와 치료비 지원을 실험 참여 여부와 분리하겠다고 말한다.",677,467],
    ['img/3_02.jpg',"박사는 사고 처리와 치료비 지원을 실험 참여 여부와 분리하겠다고 말한다.",676,376],
    ['img/3_03.jpg',"박사는 사고 처리와 치료비 지원을 실험 참여 여부와 분리하겠다고 말한다.",676,381],
    ['img/3_04.jpg',"도윤은 연구에 참여해야 책임을 지겠다는 뜻인지 확인한다.",676,358],
    ['img/3_05.jpg',"도윤은 연구에 참여해야 책임을 지겠다는 뜻인지 확인한다.",673,462],
    ['img/3_06.jpg',"도윤은 연구에 참여해야 책임을 지겠다는 뜻인지 확인한다.",465,307],
    ['img/3_07.jpg',"박사는 거절해도 기존 치료와 배상 절차가 이어진다는 내용을 서면으로 남긴다.",673,414],
    ['img/3_08.jpg',"박사는 거절해도 기존 치료와 배상 절차가 이어진다는 내용을 서면으로 남긴다.",673,393],
    ['img/3_09.jpg',"박사는 자신이 엔트릭에서 개발 중인 뇌 칩의 임상 자료를 펼친다.",675,410],
    ['img/3_10.jpg',"박사는 자신이 엔트릭에서 개발 중인 뇌 칩의 임상 자료를 펼친다.",675,334],
    ['img/3_11.jpg',"박사는 자신이 엔트릭에서 개발 중인 뇌 칩의 임상 자료를 펼친다.",675,375],
    ['img/3_12.jpg',"영상에는 손상 신호를 보조하는 칩과 연결된 허리·다리의 로봇 장치가 나온다.",675,310],
    ['img/3_13.jpg',"영상에는 손상 신호를 보조하는 칩과 연결된 허리·다리의 로봇 장치가 나온다.",674,420],
    ['img/3_14.jpg',"영상에는 손상 신호를 보조하는 칩과 연결된 허리·다리의 로봇 장치가 나온다.",673,327],
    ['img/3_15.jpg',"그는 회복을 보장할 수 없고 재활과 정비가 필요하다고 설명하며 도윤의 질문을 기다린다.",674,382],
    ['img/3_16.jpg',"그는 회복을 보장할 수 없고 재활과 정비가 필요하다고 설명하며 도윤의 질문을 기다린다.",674,391],
    ['img/3_17.jpg',"재활공학자 한서연이 휠체어를 타고 방문해 장치 사용과 일상 적응을 따로 설명한다.",675,375],
    ['img/3_18.jpg',"재활공학자 한서연이 휠체어를 타고 방문해 장치 사용과 일상 적응을 따로 설명한다.",675,338],
    ['img/3_19.jpg',"재활공학자 한서연이 휠체어를 타고 방문해 장치 사용과 일상 적응을 따로 설명한다.",675,356],
    ['img/3_20.jpg',"도윤이 자신도 치료를 받지 않았느냐고 묻자 서연은 필요한 도움을 자기 방식으로 고른다고 답한다.",675,332],
    ['img/3_21.jpg',"도윤이 자신도 치료를 받지 않았느냐고 묻자 서연은 필요한 도움을 자기 방식으로 고른다고 답한다.",674,453],
    ['img/3_22.jpg',"도윤이 자신도 치료를 받지 않았느냐고 묻자 서연은 필요한 도움을 자기 방식으로 고른다고 답한다.",674,374],
    ['img/3_23.jpg',"그녀는 침대 옆 호출기를 도윤의 손에 맞춘다.",674,343],
    ['img/3_24.jpg',"그녀는 침대 옆 호출기를 도윤의 손에 맞춘다.",674,367],
    ['img/3_25.jpg',"어머니는 도윤이 다시 일어서는 모습을 상상하다 감정을 감추지 못한다.",672,453],
    ['img/3_26.jpg',"어머니는 도윤이 다시 일어서는 모습을 상상하다 감정을 감추지 못한다.",672,351],
    ['img/3_27.jpg',"어머니는 도윤이 다시 일어서는 모습을 상상하다 감정을 감추지 못한다.",672,364],
    ['img/3_28.jpg',"도윤은 자신도 원하지만 어머니를 안심시키기 위해 바로 결정하고 싶지는 않다고 말한다.",671,433],
    ['img/3_29.jpg',"도윤은 자신도 원하지만 어머니를 안심시키기 위해 바로 결정하고 싶지는 않다고 말한다.",677,399],
    ['img/3_30.jpg',"도윤은 자신도 원하지만 어머니를 안심시키기 위해 바로 결정하고 싶지는 않다고 말한다.",677,396],
    ['img/3_31.jpg',"박사는 대답을 재촉하지 않고 독립된 의료진 상담 일정을 남긴다.",677,388],
    ['img/3_32.jpg',"박사는 대답을 재촉하지 않고 독립된 의료진 상담 일정을 남긴다.",678,415],
    ['img/3_33.jpg',"도윤은 연구 동의서 옆에 기존 재활 계획을 나란히 놓는다.",673,521],
    ['img/3_34.jpg',"도윤은 연구 동의서 옆에 기존 재활 계획을 나란히 놓는다.",673,395],
    ['img/3_35.jpg',"도윤은 연구 동의서 옆에 기존 재활 계획을 나란히 놓는다.",673,430],
    ['img/3_36.jpg',"두 계획 모두 비용과 시간을 요구하지만 실험 치료에만 이해하지 못한 항목이 많다.",673,366],
    ['img/3_37.jpg',"두 계획 모두 비용과 시간을 요구하지만 실험 치료에만 이해하지 못한 항목이 많다.",673,403],
    ['img/3_38.jpg',"두 계획 모두 비용과 시간을 요구하지만 실험 치료에만 이해하지 못한 항목이 많다.",673,382],
    ['img/3_39.jpg',"그는 빈 종이에 질문을 쓰기 시작하고 첫 줄에 내 의사는 어디까지 반영되는지 적는다.",673,362],
    ['img/3_40.jpg',"그는 빈 종이에 질문을 쓰기 시작하고 첫 줄에 내 의사는 어디까지 반영되는지 적는다.",674,412]
  ]},
  {no:4, title:'서명하는 사람', endNote:'같은 결정을 해야만 가족인 것은 아니라고 생각합니다.<br>도윤이 제 이름을 직접 적습니다.', cuts:[
    ['img/4_01.jpg',"독립 의료진은 도윤에게 동의서의 내용을 자기 말로 설명해 보라고 요청한다.",682,543],
    ['img/4_02.jpg',"독립 의료진은 도윤에게 동의서의 내용을 자기 말로 설명해 보라고 요청한다.",683,379],
    ['img/4_03.jpg',"독립 의료진은 도윤에게 동의서의 내용을 자기 말로 설명해 보라고 요청한다.",684,361],
    ['img/4_04.jpg',"도윤은 기억이 흐려지는 대목을 숨기지 않고 다시 듣겠다고 한다.",687,378],
    ['img/4_05.jpg',"도윤은 기억이 흐려지는 대목을 숨기지 않고 다시 듣겠다고 한다.",681,491],
    ['img/4_06.jpg',"도윤은 기억이 흐려지는 대목을 숨기지 않고 다시 듣겠다고 한다.",681,483],
    ['img/4_07.jpg',"상담자는 이해할 시간을 나누어 제공하고 바로 서명할 필요는 없다고 말한다.",680,417],
    ['img/4_08.jpg',"상담자는 이해할 시간을 나누어 제공하고 바로 서명할 필요는 없다고 말한다.",680,384],
    ['img/4_09.jpg',"민재는 사고 전 오토바이를 빌려준 일이 마음에 걸려 어떤 결정을 하든 돕겠다고 한다.",677,521],
    ['img/4_10.jpg',"민재는 사고 전 오토바이를 빌려준 일이 마음에 걸려 어떤 결정을 하든 돕겠다고 한다.",677,424],
    ['img/4_11.jpg',"도윤은 어느 쪽을 고르라는 말 대신 어려운 질문을 해 달라고 부탁한다.",677,445],
    ['img/4_12.jpg',"도윤은 어느 쪽을 고르라는 말 대신 어려운 질문을 해 달라고 부탁한다.",677,387],
    ['img/4_13.jpg',"두 사람은 수술 후에도 일을 구하지 못할 경우를 생각하며 생활비를 계산한다.",678,487],
    ['img/4_14.jpg',"두 사람은 수술 후에도 일을 구하지 못할 경우를 생각하며 생활비를 계산한다.",678,495],
    ['img/4_15.jpg',"도윤은 “계획대로 안 돼도 버틸 방법은 있어야겠네.”라고 말한다.",678,327],
    ['img/4_16.jpg',"도윤은 “계획대로 안 돼도 버틸 방법은 있어야겠네.”라고 말한다.",678,360],
    ['img/4_17.jpg',"어머니는 아들이 실험 대상이 되는 것이 두렵다며 처음으로 반대 의견을 분명하게 말한다.",690,486],
    ['img/4_18.jpg',"어머니는 아들이 실험 대상이 되는 것이 두렵다며 처음으로 반대 의견을 분명하게 말한다.",690,412],
    ['img/4_19.jpg',"어머니는 아들이 실험 대상이 되는 것이 두렵다며 처음으로 반대 의견을 분명하게 말한다.",690,431],
    ['img/4_20.jpg',"도윤은 그 두려움을 듣고도 자신에게는 시도해 보고 싶은 마음이 있다고 답한다.",690,403],
    ['img/4_21.jpg',"도윤은 그 두려움을 듣고도 자신에게는 시도해 보고 싶은 마음이 있다고 답한다.",677,491],
    ['img/4_22.jpg',"도윤은 그 두려움을 듣고도 자신에게는 시도해 보고 싶은 마음이 있다고 답한다.",677,431],
    ['img/4_23.jpg',"둘은 같은 결정을 해야만 가족인 것은 아니라는 사실을 배운다.",678,376],
    ['img/4_24.jpg',"둘은 같은 결정을 해야만 가족인 것은 아니라는 사실을 배운다.",677,458],
    ['img/4_25.jpg',"도윤은 연구 기록의 사용 범위와 공개 행사 참여 여부를 분리해 달라고 요구한다.",679,528],
    ['img/4_26.jpg',"도윤은 연구 기록의 사용 범위와 공개 행사 참여 여부를 분리해 달라고 요구한다.",682,461],
    ['img/4_27.jpg',"도윤은 연구 기록의 사용 범위와 공개 행사 참여 여부를 분리해 달라고 요구한다.",679,495],
    ['img/4_28.jpg',"서연은 요구를 문서에 반영하고 언제든 질문할 담당자를 적어 준다.",680,373],
    ['img/4_29.jpg',"서연은 요구를 문서에 반영하고 언제든 질문할 담당자를 적어 준다.",677,463],
    ['img/4_30.jpg',"서연은 요구를 문서에 반영하고 언제든 질문할 담당자를 적어 준다.",679,439],
    ['img/4_31.jpg',"박사는 일정을 늦추더라도 설명이 끝난 뒤 진행하라고 연구팀에 지시한다.",678,416],
    ['img/4_32.jpg',"박사는 일정을 늦추더라도 설명이 끝난 뒤 진행하라고 연구팀에 지시한다.",679,350],
    ['img/4_33.jpg',"도윤은 직접 펜을 잡아 수술 동의서에 자신의 이름, 강도윤을 적는다.",677,673],
    ['img/4_34.jpg',"도윤은 직접 펜을 잡아 수술 동의서에 자신의 이름, 강도윤을 적는다.",641,344],
    ['img/4_35.jpg',"어머니의 손이 종이 위로 다가오다가 멈추자 도윤이 그 손을 잡고 “다녀올게.”라고 말한다.",677,410],
    ['img/4_36.jpg',"어머니의 손이 종이 위로 다가오다가 멈추자 도윤이 그 손을 잡고 “다녀올게.”라고 말한다.",677,434],
    ['img/4_37.jpg',"수술실로 향하는 침대 위에서 도윤은 “깨어나면 제게 먼저 말해 주세요.”라고 부탁한다.",678,441],
    ['img/4_38.jpg',"수술실로 향하는 침대 위에서 도윤은 “깨어나면 제게 먼저 말해 주세요.”라고 부탁한다.",678,475],
    ['img/4_39.jpg',"의료진은 “결과는 제가 직접 설명해 드릴게요.”라고 답한다.",678,498],
    ['img/4_40.jpg',"의료진은 “결과는 제가 직접 설명해 드릴게요.”라고 답한다.",678,421]
  ]},
  {no:5, title:'두 번째 몸', endNote:'제가 움직인 건지, 장치가 움직인 건지.<br>발끝 하나에서 시작합니다.', cuts:[
    ['img/5_01.jpg',"수술 전 확인에서 의료진은 도윤의 이름과 계획된 장치, 허용한 절차를 다시 읽는다.",678,459],
    ['img/5_02.jpg',"수술 전 확인에서 의료진은 도윤의 이름과 계획된 장치, 허용한 절차를 다시 읽는다.",678,487],
    ['img/5_03.jpg',"수술 전 확인에서 의료진은 도윤의 이름과 계획된 장치, 허용한 절차를 다시 읽는다.",682,430],
    ['img/5_04.jpg',"박사는 자신이 연구 책임자여도 수술의 모든 판단을 혼자 내리지 못하게 별도 담당을 둔다.",682,410],
    ['img/5_05.jpg',"박사는 자신이 연구 책임자여도 수술의 모든 판단을 혼자 내리지 못하게 별도 담당을 둔다.",680,493],
    ['img/5_06.jpg',"박사는 자신이 연구 책임자여도 수술의 모든 판단을 혼자 내리지 못하게 별도 담당을 둔다.",680,409],
    ['img/5_07.jpg',"도윤은 마지막 질문을 마친 뒤 마취에 동의한다.",676,428],
    ['img/5_08.jpg',"도윤은 마지막 질문을 마친 뒤 마취에 동의한다.",676,493],
    ['img/5_09.jpg',"수술 장면은 의료진의 손과 장치 상태, 복도에서 기다리는 가족의 시간으로 교차한다.",678,440],
    ['img/5_10.jpg',"수술 장면은 의료진의 손과 장치 상태, 복도에서 기다리는 가족의 시간으로 교차한다.",678,445],
    ['img/5_11.jpg',"수술 장면은 의료진의 손과 장치 상태, 복도에서 기다리는 가족의 시간으로 교차한다.",680,428],
    ['img/5_12.jpg',"서연은 보조장치의 기본 동작과 안전 정지 상태를 확인한다.",680,418],
    ['img/5_13.jpg',"서연은 보조장치의 기본 동작과 안전 정지 상태를 확인한다.",679,473],
    ['img/5_14.jpg',"서연은 보조장치의 기본 동작과 안전 정지 상태를 확인한다.",679,392],
    ['img/5_15.jpg',"박사는 일정 압박을 주는 연락을 끄고 수술팀의 판단을 기다린다.",681,498],
    ['img/5_16.jpg',"박사는 일정 압박을 주는 연락을 끄고 수술팀의 판단을 기다린다.",681,504],
    ['img/5_17.jpg',"도윤은 회복실에서 깨어나 다리에 관한 감각을 정확히 표현하지 못한다.",669,445],
    ['img/5_18.jpg',"도윤은 회복실에서 깨어나 다리에 관한 감각을 정확히 표현하지 못한다.",669,427],
    ['img/5_19.jpg',"도윤은 회복실에서 깨어나 다리에 관한 감각을 정확히 표현하지 못한다.",677,479],
    ['img/5_20.jpg',"담당자는 움직이라고 재촉하지 않고 통증과 어지럼, 기억 상태를 하나씩 확인한다.",677,543],
    ['img/5_21.jpg',"담당자는 움직이라고 재촉하지 않고 통증과 어지럼, 기억 상태를 하나씩 확인한다.",682,397],
    ['img/5_22.jpg',"담당자는 움직이라고 재촉하지 않고 통증과 어지럼, 기억 상태를 하나씩 확인한다.",682,564],
    ['img/5_23.jpg',"도윤은 어머니에게 바로 서 보이겠다는 말을 삼킨다.",682,431],
    ['img/5_24.jpg',"도윤은 어머니에게 바로 서 보이겠다는 말을 삼킨다.",682,460],
    ['img/5_25.jpg',"서연은 장치가 연결됐다는 사실과 독립적으로 움직일 수 있다는 사실은 다르다고 설명한다.",681,476],
    ['img/5_26.jpg',"서연은 장치가 연결됐다는 사실과 독립적으로 움직일 수 있다는 사실은 다르다고 설명한다.",681,430],
    ['img/5_27.jpg',"서연은 장치가 연결됐다는 사실과 독립적으로 움직일 수 있다는 사실은 다르다고 설명한다.",682,670],
    ['img/5_28.jpg',"화면의 작은 신호가 도윤의 시도에 반응하지만 움직임은 아직 제한된다.",680,598],
    ['img/5_29.jpg',"화면의 작은 신호가 도윤의 시도에 반응하지만 움직임은 아직 제한된다.",680,505],
    ['img/5_30.jpg',"화면의 작은 신호가 도윤의 시도에 반응하지만 움직임은 아직 제한된다.",680,441],
    ['img/5_31.jpg',"도윤은 발끝의 변화가 자기 의지와 맞는지 여러 번 확인한다.",682,486],
    ['img/5_32.jpg',"도윤은 발끝의 변화가 자기 의지와 맞는지 여러 번 확인한다.",682,505],
    ['img/5_33.jpg',"밤에 도윤은 발가락을 움직이려다 실패하고 다시 시도한다.",678,554],
    ['img/5_34.jpg',"밤에 도윤은 발가락을 움직이려다 실패하고 다시 시도한다.",678,439],
    ['img/5_35.jpg',"밤에 도윤은 발가락을 움직이려다 실패하고 다시 시도한다.",680,510],
    ['img/5_36.jpg',"의료진이 쉬어도 된다고 말하자 그는 마지막 한 번만 해 보겠다고 한다.",680,491],
    ['img/5_37.jpg',"의료진이 쉬어도 된다고 말하자 그는 마지막 한 번만 해 보겠다고 한다.",677,527],
    ['img/5_38.jpg',"의료진이 쉬어도 된다고 말하자 그는 마지막 한 번만 해 보겠다고 한다.",677,503],
    ['img/5_39.jpg',"작은 움직임이 생기지만 화면은 축하 문구 대신 다음 재활 일정과 확인 항목을 표시한다.",673,476],
    ['img/5_40.jpg',"작은 움직임이 생기지만 화면은 축하 문구 대신 다음 재활 일정과 확인 항목을 표시한다.",673,548]
  ]}
];

(function(){
  var $=function(id){return document.getElementById(id)};
  var home=$('home'), reader=$('reader'), track=$('track'), strip=$('strip');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ep=null, slides=[], pages=[], N=0, CUTS=0, idx=0, vertical=false, autoTimer=null, AUTO_MS=3500, io=null;
  var P='frontier-s'+SEASON+'-';

  function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function load(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function pos(no){var v=parseInt(load(P+'ep'+no+'-pos'),10); return isNaN(v)?0:v;}
  function done(no){return load(P+'ep'+no+'-done')==='1';}

  function soonCard(no){
    var a=document.createElement('a'); a.className='ep soon naver'; a.href=NAVER; a.target='_blank'; a.rel='noopener noreferrer';
    a.setAttribute('aria-label',no+'화부터 네이버 도전만화에서 이어 보기, 새 창');
    a.innerHTML='<span class="thumb">네이버</span><span class="meta"><span class="no"><b>'+no+'화부터</b></span><span class="ttl">네이버에서 이어 보기</span><span class="state">네이버 도전만화 · 새 창</span></span><span class="arrow" aria-hidden="true">›</span>';
    return a;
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

  var pickVertical=load('frontier-mode')==='v';
  function setPick(v){$('pickH').setAttribute('aria-pressed',String(!v)); $('pickV').setAttribute('aria-pressed',String(v));}
  setPick(pickVertical);
  $('pickH').addEventListener('click',function(){pickVertical=false; setPick(false); store('frontier-mode','h')});
  $('pickV').addEventListener('click',function(){pickVertical=true; setPick(true); store('frontier-mode','v')});

  function build(k){
    ep=EPISODES[k]; track.innerHTML=''; strip.innerHTML='';
    $('rTitle').innerHTML='<span>'+ep.no+'화</span>'+ep.title;
    ep.cuts.forEach(function(c,ci){
      var f=document.createElement('figure'); f.className='slide';
      f.innerHTML='<div class="page"><img src="'+src(ep,ci)+'"'+(c[2]?' width="'+c[2]+'" height="'+c[3]+'"':'')+' alt="'+c[1].replace(/"/g,'&quot;')+'"></div>';
      track.appendChild(f);
    });
    var nextEp=EPISODES[k+1];
    var end=document.createElement('figure'); end.className='slide endSlide';
    end.innerHTML='<div class="page"><div class="endCard">'+
      '<h2>'+ep.no+'화 끝</h2>'+(ep.endNote?'<p>'+ep.endNote+'</p>':'')+
      '<p>'+(nextEp?'다음은 '+nextEp.no+'화 「'+nextEp.title+'」':(ep.no+1)+'화부터는 네이버 도전만화에서 이어집니다')+'</p>'+
      '<div class="row">'+(nextEp?'<button class="btn primary" type="button" data-act="next">'+nextEp.no+'화 보기</button>':'<a class="btn primary" href="'+NAVER+'" target="_blank" rel="noopener noreferrer">'+(ep.no+1)+'화 네이버에서 보기</a>')+
      '<button class="btn" type="button" data-act="list">목록으로</button>'+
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
    if(!silent){ pickVertical=v; setPick(v); store('frontier-mode',v?'v':'h'); }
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
