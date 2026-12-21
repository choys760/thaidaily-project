// 태국어 커리큘럼 데이터
// 각 줄: [화자, 태국어, 한국어 뜻, 발음, 질문여부]
//   화자: "me"(나) / "you"(상대)
//   발음: 음절은 "한글|로마자|성조" (공백 구분), 단어는 " / " 로 구분
//   성조: M 평성, L 저성, F 하강성, H 고성, R 상승성
//   질문여부: 1이면 문장 끝 ครับ → (여성) คะ
// 새 주차는 WEEKS 배열에 같은 형식으로 추가하면 됩니다.

window.WEEKS = [
{
  week: 1, title: "첫 만남과 기본 생존", goal: "인사·자기소개·부탁·못 알아들었을 때·숫자",
  scenes: [
  { id: "w1s1", title: "인사와 안부", icon: "👋", lines: [
    ["me","สวัสดีครับ","안녕하세요","싸|sa|L 왓|wat|L 디|dii|M / 크랍|khrap|H"],
    ["you","สวัสดีค่ะ สบายดีไหมคะ","안녕하세요, 잘 지내세요?","싸|sa|L 왓|wat|L 디|dii|M / 카|kha|F / 싸|sa|L 바이|baai|M 디|dii|M / 마이|mai|R / 카|kha|H"],
    ["me","สบายดีครับ แล้วคุณล่ะครับ","잘 지내요. 당신은요?","싸|sa|L 바이|baai|M 디|dii|M / 크랍|khrap|H / 래우|laew|H / 쿤|khun|M / 라|la|F / 크랍|khrap|H",1],
    ["you","สบายดีค่ะ ขอบคุณค่ะ","잘 지내요, 고마워요","싸|sa|L 바이|baai|M 디|dii|M / 카|kha|F / 컵|khawp|L 쿤|khun|M / 카|kha|F"],
    ["me","วันนี้อากาศร้อนมากนะครับ","오늘 날씨 정말 덥네요","완|wan|M 니|nii|H / 아|aa|M 깟|kaat|L / 런|rawn|H / 막|maak|F / 나|na|H / 크랍|khrap|H"],
    ["you","ใช่ค่ะ ร้อนมาก","맞아요, 엄청 더워요","차이|chai|F / 카|kha|F / 런|rawn|H / 막|maak|F"],
    ["me","แล้วเจอกันใหม่นะครับ","다음에 또 만나요","래우|laew|H / 쩌|joe|M 깐|kan|M / 마이|mai|L / 나|na|H / 크랍|khrap|H"],
    ["you","ค่ะ โชคดีนะคะ","네, 잘 가요(행운을 빌어요)","카|kha|F / 촉|chook|F 디|dii|M / 나|na|H / 카|kha|H"]
  ]},
  { id: "w1s2", title: "자기소개", icon: "🙋", lines: [
    ["you","คุณชื่ออะไรคะ","이름이 뭐예요?","쿤|khun|M / 츠|chue|F / 아|a|L 라이|rai|M / 카|kha|H"],
    ["me","ผมชื่อมินจุนครับ","제 이름은 민준이에요 (본인 이름으로 바꿔 말하기)","폼|phom|R / 츠|chue|F / 민|min|M 쭌|jun|M / 크랍|khrap|H"],
    ["you","มาจากประเทศอะไรคะ","어느 나라에서 왔어요?","마|maa|M / 짝|jaak|L / 쁘라|pra|L 텟|theet|F / 아|a|L 라이|rai|M / 카|kha|H"],
    ["me","ผมมาจากเกาหลีครับ","한국에서 왔어요","폼|phom|R / 마|maa|M / 짝|jaak|L / 까오|kao|M 리|lii|R / 크랍|khrap|H"],
    ["you","มาเที่ยวหรือมาทำงานคะ","여행 왔어요, 일하러 왔어요?","마|maa|M / 티여우|thiao|F / 르|rue|R / 마|maa|M / 탐|tham|M 응안|ngaan|M / 카|kha|H"],
    ["me","มาทำงานครับ","일하러 왔어요","마|maa|M / 탐|tham|M 응안|ngaan|M / 크랍|khrap|H"],
    ["you","พูดภาษาไทยเก่งนะคะ","태국어 잘하시네요","풋|phuut|F / 파|phaa|M 싸|saa|R 타이|thai|M / 껭|keng|L / 나|na|H / 카|kha|H"],
    ["me","ได้นิดหน่อยครับ กำลังเรียนอยู่","조금 해요. 지금 배우는 중이에요","다이|daai|F / 닛|nit|H 너이|noi|L / 크랍|khrap|H / 깜|kam|M 랑|lang|M / 리얀|rian|M / 유|yuu|L"]
  ]},
  { id: "w1s3", title: "부탁·감사·사과", icon: "🙏", lines: [
    ["me","ขอโทษครับ","실례합니다 / 죄송해요","커|khaw|R 톳|thoot|F / 크랍|khrap|H"],
    ["you","ไม่เป็นไรค่ะ","괜찮아요","마이|mai|F / 뻰|pen|M / 라이|rai|M / 카|kha|F"],
    ["me","ช่วยหน่อยได้ไหมครับ","좀 도와주실 수 있어요?","추어이|chuay|F / 너이|noi|L / 다이|daai|F / 마이|mai|R / 크랍|khrap|H",1],
    ["you","ได้ค่ะ มีอะไรคะ","그럼요, 무슨 일이에요?","다이|daai|F / 카|kha|F / 미|mii|M / 아|a|L 라이|rai|M / 카|kha|H"],
    ["me","ช่วยถ่ายรูปให้หน่อยครับ","사진 좀 찍어 주세요","추어이|chuay|F / 타이|thaai|L / 룹|ruup|F / 하이|hai|F / 너이|noi|L / 크랍|khrap|H"],
    ["you","ได้เลยค่ะ หนึ่ง สอง สาม","물론이죠. 하나, 둘, 셋","다이|daai|F / 르어이|loei|M / 카|kha|F / 능|nueng|L / 썽|song|R / 쌈|saam|R"],
    ["me","ขอบคุณมากครับ","정말 고마워요","컵|khawp|L 쿤|khun|M / 막|maak|F / 크랍|khrap|H"],
    ["you","ยินดีค่ะ","천만에요","인|yin|M 디|dii|M / 카|kha|F"]
  ]},
  { id: "w1s4", title: "못 알아들었을 때", icon: "👂", lines: [
    ["you","วันนี้จะไปไหนคะ","오늘 어디 가세요?","완|wan|M 니|nii|H / 짜|ja|L / 빠이|pai|M / 나이|nai|R / 카|kha|H"],
    ["me","ขอโทษครับ ไม่เข้าใจ","죄송해요, 못 알아들었어요","커|khaw|R 톳|thoot|F / 크랍|khrap|H / 마이|mai|F / 카오|khao|F 짜이|jai|M"],
    ["me","พูดช้าๆ หน่อยได้ไหมครับ","천천히 말해 주실래요?","풋|phuut|F / 차|chaa|H 차|chaa|H / 너이|noi|L / 다이|daai|F / 마이|mai|R / 크랍|khrap|H",1],
    ["you","ได้ค่ะ จะไปไหนคะ","네. 어디 가세요?","다이|daai|F / 카|kha|F / 짜|ja|L / 빠이|pai|M / 나이|nai|R / 카|kha|H"],
    ["me","อ๋อ เข้าใจแล้วครับ","아, 이제 알겠어요","오|o|R / 카오|khao|F 짜이|jai|M / 래우|laew|H / 크랍|khrap|H"],
    ["me","จะไปตลาดครับ","시장에 가요","짜|ja|L / 빠이|pai|M / 따|ta|L 랏|laat|L / 크랍|khrap|H"],
    ["you","ไปตลาดไหนคะ","어느 시장이요?","빠이|pai|M / 따|ta|L 랏|laat|L / 나이|nai|R / 카|kha|H"],
    ["me","อีกครั้งได้ไหมครับ","한 번 더 말해 주실래요?","익|iik|L / 크랑|khrang|H / 다이|daai|F / 마이|mai|R / 크랍|khrap|H",1]
  ]},
  { id: "w1s5", title: "숫자와 가격", icon: "💰", lines: [
    ["me","อันนี้เท่าไหร่ครับ","이거 얼마예요?","안|an|M 니|nii|H / 타오|thao|F 라이|rai|L / 크랍|khrap|H",1],
    ["you","ร้อยยี่สิบบาทค่ะ","120밧이에요","러이|roi|H / 이|yii|F 씹|sip|L / 밧|baat|L / 카|kha|F"],
    ["me","แล้วอันนั้นล่ะครับ","그럼 저건요?","래우|laew|H / 안|an|M 난|nan|H / 라|la|F / 크랍|khrap|H",1],
    ["you","อันนั้นห้าสิบบาทค่ะ","저건 50밧이에요","안|an|M 난|nan|H / 하|haa|F 씹|sip|L / 밧|baat|L / 카|kha|F"],
    ["me","เอาสองอันครับ","두 개 주세요","아오|ao|M / 썽|song|R / 안|an|M / 크랍|khrap|H"],
    ["you","ทั้งหมดร้อยบาทค่ะ","전부 100밧이에요","탕|thang|H 못|mot|L / 러이|roi|H / 밧|baat|L / 카|kha|F"],
    ["me","นี่ครับ ห้าร้อย มีทอนไหมครับ","여기요, 500밧인데 거스름돈 있어요?","니|nii|F / 크랍|khrap|H / 하|haa|F 러이|roi|H / 미|mii|M / 턴|thawn|M / 마이|mai|R / 크랍|khrap|H",1],
    ["you","มีค่ะ ทอนสี่ร้อยค่ะ","있어요. 400밧 거슬러 드릴게요","미|mii|M / 카|kha|F / 턴|thawn|M / 씨|sii|L 러이|roi|H / 카|kha|F"]
  ]}
  ]
},
{
  week: 2, title: "식당과 카페", goal: "자리 잡기·주문·맛 표현·계산",
  scenes: [
  { id: "w2s1", title: "자리 잡고 메뉴 받기", icon: "🪑", lines: [
    ["you","สวัสดีค่ะ กี่ท่านคะ","어서 오세요, 몇 분이세요?","싸|sa|L 왓|wat|L 디|dii|M / 카|kha|F / 끼|kii|L 탄|than|F / 카|kha|H"],
    ["me","สองคนครับ","두 명이에요","썽|song|R / 콘|khon|M / 크랍|khrap|H"],
    ["you","เชิญทางนี้ค่ะ","이쪽으로 오세요","천|choen|M / 탕|thaang|M 니|nii|H / 카|kha|F"],
    ["me","ขอเมนูหน่อยครับ","메뉴판 좀 주세요","커|khaw|R / 메|mee|M 누|nuu|M / 너이|noi|L / 크랍|khrap|H"],
    ["me","มีเมนูภาษาอังกฤษไหมครับ","영어 메뉴 있어요?","미|mii|M / 메|mee|M 누|nuu|M / 파|phaa|M 싸|saa|R / 앙|ang|M 끄릿|krit|L / 마이|mai|R / 크랍|khrap|H",1],
    ["you","มีค่ะ รอสักครู่นะคะ","있어요, 잠시만 기다려 주세요","미|mii|M / 카|kha|F / 러|raw|M / 싹|sak|L 크루|khruu|F / 나|na|H / 카|kha|H"],
    ["me","แนะนำอะไรดีครับ","뭐가 맛있어요? (추천해 주세요)","내|nae|H 남|nam|M / 아|a|L 라이|rai|M / 디|dii|M / 크랍|khrap|H",1],
    ["you","ต้มยำกุ้งอร่อยมากค่ะ","똠얌꿍이 정말 맛있어요","똠|tom|F 얌|yam|M / 꿍|kung|F / 아|a|L 러이|roi|L / 막|maak|F / 카|kha|F"]
  ]},
  { id: "w2s2", title: "음식 주문하기", icon: "🍛", lines: [
    ["you","รับอะไรดีคะ","뭘로 하시겠어요?","랍|rap|H / 아|a|L 라이|rai|M / 디|dii|M / 카|kha|H"],
    ["me","เอาผัดกะเพราหมูสับครับ","팟까프라오 무쌉(돼지고기 바질볶음) 주세요","아오|ao|M / 팟|phat|L / 까|ka|L 프라오|phrao|M / 무|muu|R / 쌉|sap|L / 크랍|khrap|H"],
    ["you","ทานเผ็ดได้ไหมคะ","매운 거 드실 수 있어요?","탄|thaan|M / 펫|phet|L / 다이|daai|F / 마이|mai|R / 카|kha|H"],
    ["me","เผ็ดนิดหน่อยครับ","조금만 맵게 해 주세요","펫|phet|L / 닛|nit|H 너이|noi|L / 크랍|khrap|H"],
    ["you","ใส่ไข่ดาวไหมคะ","계란 프라이 올려 드릴까요?","싸이|sai|L / 카이|khai|L 다오|daao|M / 마이|mai|R / 카|kha|H"],
    ["me","ใส่ครับ ไม่ใส่ผักชีนะครับ","올려 주세요. 고수는 빼 주세요","싸이|sai|L / 크랍|khrap|H / 마이|mai|F / 싸이|sai|L / 팍|phak|L 치|chii|M / 나|na|H / 크랍|khrap|H"],
    ["you","รับน้ำอะไรดีคะ","음료는 뭘로 하시겠어요?","랍|rap|H / 남|naam|H / 아|a|L 라이|rai|M / 디|dii|M / 카|kha|H"],
    ["me","น้ำเปล่าขวดหนึ่งครับ","생수 한 병 주세요","남|naam|H / 쁠라오|plao|L / 쿠엇|khuat|L / 능|nueng|L / 크랍|khrap|H"]
  ]},
  { id: "w2s3", title: "카페에서", icon: "☕", lines: [
    ["you","รับอะไรดีคะ","뭐 드릴까요?","랍|rap|H / 아|a|L 라이|rai|M / 디|dii|M / 카|kha|H"],
    ["me","กาแฟเย็นแก้วหนึ่งครับ","아이스 커피 한 잔 주세요","까|kaa|M 패|fae|M / 옌|yen|M / 깨우|kaew|F / 능|nueng|L / 크랍|khrap|H"],
    ["you","หวานปกติไหมคะ","단맛은 보통으로 할까요?","완|waan|R / 뽁|pok|L 까|ka|L 띠|ti|L / 마이|mai|R / 카|kha|H"],
    ["me","หวานน้อยครับ","덜 달게 해 주세요","완|waan|R / 너이|noi|H / 크랍|khrap|H"],
    ["you","ทานที่นี่หรือกลับบ้านคะ","드시고 가세요, 포장하세요?","탄|thaan|M / 티|thii|F 니|nii|F / 르|rue|R / 끌랍|klap|L 반|baan|F / 카|kha|H"],
    ["me","กลับบ้านครับ","포장이요","끌랍|klap|L 반|baan|F / 크랍|khrap|H"],
    ["you","ทั้งหมดหกสิบห้าบาทค่ะ","모두 65밧입니다","탕|thang|H 못|mot|L / 혹|hok|L 씹|sip|L 하|haa|F / 밧|baat|L / 카|kha|F"],
    ["me","สแกนจ่ายได้ไหมครับ","QR로 결제돼요?","싸|sa|L 깬|kaen|M / 짜이|jaai|L / 다이|daai|F / 마이|mai|R / 크랍|khrap|H",1]
  ]},
  { id: "w2s4", title: "맛 표현하기", icon: "😋", lines: [
    ["you","อาหารเป็นยังไงบ้างคะ","음식 어떠세요?","아|aa|M 한|haan|R / 뻰|pen|M / 양|yang|M 응아이|ngai|M / 방|baang|F / 카|kha|H"],
    ["me","อร่อยมากครับ","정말 맛있어요","아|a|L 러이|roi|L / 막|maak|F / 크랍|khrap|H"],
    ["me","แต่เผ็ดไปหน่อยครับ","근데 좀 너무 매워요","때|tae|L / 펫|phet|L / 빠이|pai|M / 너이|noi|L / 크랍|khrap|H"],
    ["you","เอาน้ำเพิ่มไหมคะ","물 더 드릴까요?","아오|ao|M / 남|naam|H / 펌|phoem|F / 마이|mai|R / 카|kha|H"],
    ["me","เอาครับ ขอน้ำแข็งด้วยครับ","네, 얼음도 주세요","아오|ao|M / 크랍|khrap|H / 커|khaw|R / 남|nam|H 캥|khaeng|R / 두어이|duay|F / 크랍|khrap|H"],
    ["you","ได้ค่ะ อิ่มหรือยังคะ","네. 배부르세요?","다이|daai|F / 카|kha|F / 임|im|L / 르|rue|R 양|yang|M / 카|kha|H"],
    ["me","อิ่มแล้วครับ","배불러요","임|im|L / 래우|laew|H / 크랍|khrap|H"],
    ["me","วันหลังจะมาอีกนะครับ","다음에 또 올게요","완|wan|M 랑|lang|R / 짜|ja|L / 마|maa|M / 익|iik|L / 나|na|H / 크랍|khrap|H"]
  ]},
  { id: "w2s5", title: "계산하기", icon: "🧾", lines: [
    ["me","เช็คบิลด้วยครับ","계산할게요(계산서 주세요)","첵|chek|H 빈|bin|M / 두어이|duay|F / 크랍|khrap|H"],
    ["you","ได้ค่ะ ทั้งหมดสามร้อยห้าสิบบาทค่ะ","네, 전부 350밧입니다","다이|daai|F / 카|kha|F / 탕|thang|H 못|mot|L / 쌈|saam|R 러이|roi|H 하|haa|F 씹|sip|L / 밧|baat|L / 카|kha|F"],
    ["me","จ่ายด้วยบัตรได้ไหมครับ","카드로 계산돼요?","짜이|jaai|L / 두어이|duay|F / 밧|bat|L / 다이|daai|F / 마이|mai|R / 크랍|khrap|H",1],
    ["you","ขอโทษค่ะ รับแต่เงินสดค่ะ","죄송해요, 현금만 받아요","커|khaw|R 톳|thoot|F / 카|kha|F / 랍|rap|H / 때|tae|L / 응언|ngoen|M 쏫|sot|L / 카|kha|F"],
    ["me","ไม่เป็นไรครับ นี่ครับ","괜찮아요. 여기 있어요","마이|mai|F / 뻰|pen|M / 라이|rai|M / 크랍|khrap|H / 니|nii|F / 크랍|khrap|H"],
    ["you","ทอนห้าสิบบาทค่ะ","50밧 거스름돈이요","턴|thawn|M / 하|haa|F 씹|sip|L / 밧|baat|L / 카|kha|F"],
    ["me","ไม่ต้องทอนครับ","잔돈은 괜찮아요","마이|mai|F / 떵|tawng|F / 턴|thawn|M / 크랍|khrap|H"],
    ["you","ขอบคุณมากค่ะ แล้วมาใหม่นะคะ","정말 감사합니다. 또 오세요","컵|khawp|L 쿤|khun|M / 막|maak|F / 카|kha|F / 래우|laew|H / 마|maa|M / 마이|mai|L / 나|na|H / 카|kha|H"]
  ]}
  ]
},
{
  week: 3, title: "이동과 길찾기", goal: "택시·길 묻기·지하철·흥정·호텔",
  scenes: [
  { id: "w3s1", title: "택시·그랩 세우기", icon: "🚕", lines: [
    ["you","ไปไหนครับ","어디 가세요? (기사님)","빠이|pai|M / 나이|nai|R / 크랍|khrap|H"],
    ["me","ไปสยามพารากอนครับ","시암 파라곤 가요","빠이|pai|M / 싸|sa|L 얌|yaam|R / 파|phaa|M 라|raa|M 껀|kawn|M / 크랍|khrap|H"],
    ["me","เปิดมิเตอร์ได้ไหมครับ","미터기 켜 주실래요?","뻣|poet|L / 미|mi|H 떠|toe|M / 다이|daai|F / 마이|mai|R / 크랍|khrap|H",1],
    ["me","ตรงไปเรื่อยๆ ครับ","계속 쭉 가 주세요","뜨롱|trong|M / 빠이|pai|M / 르어이|rueai|F 르어이|rueai|F / 크랍|khrap|H"],
    ["me","ข้างหน้าเลี้ยวขวาครับ","이 앞에서 우회전해 주세요","캉|khaang|F 나|naa|F / 리여우|liao|H / 콰|khwaa|R / 크랍|khrap|H"],
    ["me","อีกนานไหมครับ","얼마나 더 걸려요?","익|iik|L / 난|naan|M / 마이|mai|R / 크랍|khrap|H",1],
    ["you","ประมาณสิบนาทีครับ รถติดมาก","10분 정도요. 차가 많이 막혀요","쁘라|pra|L 만|maan|M / 씹|sip|L / 나|naa|M 티|thii|M / 크랍|khrap|H / 롯|rot|H / 띳|tit|L / 막|maak|F"],
    ["me","จอดตรงนี้เลยครับ","여기서 세워 주세요","쩟|jawt|L / 뜨롱|trong|M 니|nii|H / 르어이|loei|M / 크랍|khrap|H"]
  ]},
  { id: "w3s2", title: "길 묻기", icon: "🗺️", lines: [
    ["me","ขอโทษครับ ห้องน้ำอยู่ที่ไหนครับ","실례합니다, 화장실 어디 있어요?","커|khaw|R 톳|thoot|F / 크랍|khrap|H / 헝|hawng|F 남|naam|H / 유|yuu|L / 티|thii|F 나이|nai|R / 크랍|khrap|H",1],
    ["you","ตรงไปแล้วเลี้ยวซ้ายค่ะ","쭉 가서 좌회전하세요","뜨롱|trong|M / 빠이|pai|M / 래우|laew|H / 리여우|liao|H / 싸이|saai|H / 카|kha|F"],
    ["me","ไกลไหมครับ","멀어요?","끌라이|klai|M / 마이|mai|R / 크랍|khrap|H",1],
    ["you","ไม่ไกลค่ะ เดินไปได้","안 멀어요, 걸어갈 수 있어요","마이|mai|F / 끌라이|klai|M / 카|kha|F / 던|doen|M / 빠이|pai|M / 다이|daai|F"],
    ["me","สถานีรถไฟฟ้าอยู่ที่ไหนครับ","BTS(지상철)역은 어디예요?","싸|sa|L 타|thaa|R 니|nii|M / 롯|rot|H 파이|fai|M 파|faa|H / 유|yuu|L / 티|thii|F 나이|nai|R / 크랍|khrap|H",1],
    ["you","อยู่ข้างหน้าห้างนั้นค่ะ","저 백화점 앞에 있어요","유|yuu|L / 캉|khaang|F 나|naa|F / 항|haang|F / 난|nan|H / 카|kha|F"],
    ["me","เดินกี่นาทีครับ","걸어서 몇 분이에요?","던|doen|M / 끼|kii|L / 나|naa|M 티|thii|M / 크랍|khrap|H",1],
    ["you","ประมาณห้านาทีค่ะ","5분 정도요","쁘라|pra|L 만|maan|M / 하|haa|F / 나|naa|M 티|thii|M / 카|kha|F"]
  ]},
  { id: "w3s3", title: "BTS·지하철 타기", icon: "🚆", lines: [
    ["me","ไปอโศกต้องลงสถานีไหนครับ","아속 가려면 어느 역에서 내려요?","빠이|pai|M / 아|a|L 쏙|sook|L / 떵|tawng|F / 롱|long|M / 싸|sa|L 타|thaa|R 니|nii|M / 나이|nai|R / 크랍|khrap|H",1],
    ["you","ลงที่สถานีอโศกค่ะ","아속역에서 내리세요","롱|long|M / 티|thii|F / 싸|sa|L 타|thaa|R 니|nii|M / 아|a|L 쏙|sook|L / 카|kha|F"],
    ["me","ต้องเปลี่ยนสายไหมครับ","갈아타야 해요?","떵|tawng|F / 쁠리얀|plian|L / 싸이|saai|R / 마이|mai|R / 크랍|khrap|H",1],
    ["you","เปลี่ยนที่สยามค่ะ","시암에서 갈아타세요","쁠리얀|plian|L / 티|thii|F / 싸|sa|L 얌|yaam|R / 카|kha|F"],
    ["me","ซื้อตั๋วที่ไหนครับ","표는 어디서 사요?","쓰|sue|H / 뚜어|tua|R / 티|thii|F 나이|nai|R / 크랍|khrap|H",1],
    ["you","ซื้อที่ตู้ หรือแตะบัตรก็ได้ค่ะ","발매기에서 사거나 카드를 찍어도 돼요","쓰|sue|H / 티|thii|F / 뚜|tuu|F / 르|rue|R / 때|tae|L / 밧|bat|L / 꺼|kaw|F 다이|daai|F / 카|kha|F"],
    ["me","รถไฟขบวนนี้ไปหมอชิตไหมครับ","이 열차 머칫 가요?","롯|rot|H 파이|fai|M / 카|kha|L 부언|buan|M / 니|nii|H / 빠이|pai|M / 머|maw|R 칫|chit|H / 마이|mai|R / 크랍|khrap|H",1],
    ["you","ไม่ใช่ค่ะ ต้องไปอีกฝั่งค่ะ","아니요, 반대편으로 가셔야 해요","마이|mai|F 차이|chai|F / 카|kha|F / 떵|tawng|F / 빠이|pai|M / 익|iik|L / 팡|fang|L / 카|kha|F"]
  ]},
  { id: "w3s4", title: "툭툭·오토바이 흥정", icon: "🛺", lines: [
    ["me","ไปตลาดนัดจตุจักรเท่าไหร่ครับ","짜뚜짝 시장까지 얼마예요?","빠이|pai|M / 따|ta|L 랏|laat|L 낫|nat|H / 짜|ja|L 뚜|tu|L 짝|jak|L / 타오|thao|F 라이|rai|L / 크랍|khrap|H",1],
    ["you","สองร้อยบาทครับ","200밧이요","썽|song|R 러이|roi|H / 밧|baat|L / 크랍|khrap|H"],
    ["me","แพงไปครับ ร้อยห้าสิบได้ไหม","너무 비싸요. 150밧 돼요?","팽|phaeng|M / 빠이|pai|M / 크랍|khrap|H / 러이|roi|H 하|haa|F 씹|sip|L / 다이|daai|F / 마이|mai|R"],
    ["you","ไม่ได้ครับ ร้อยแปดสิบ","안 돼요. 180밧이요","마이|mai|F / 다이|daai|F / 크랍|khrap|H / 러이|roi|H 뺏|paet|L 씹|sip|L"],
    ["me","โอเคครับ ไปเลย","좋아요, 가요","오|oo|M 케|khee|M / 크랍|khrap|H / 빠이|pai|M / 르어이|loei|M"],
    ["me","ช้าๆ หน่อยครับ กลัว","천천히 가 주세요, 무서워요","차|chaa|H 차|chaa|H / 너이|noi|L / 크랍|khrap|H / 끌루어|klua|M"],
    ["you","ถึงแล้วครับ","도착했어요","틍|thueng|R / 래우|laew|H / 크랍|khrap|H"],
    ["me","ขอบคุณครับ นี่ครับ ร้อยแปดสิบ","고마워요. 여기 180밧이요","컵|khawp|L 쿤|khun|M / 크랍|khrap|H / 니|nii|F / 크랍|khrap|H / 러이|roi|H 뺏|paet|L 씹|sip|L"]
  ]},
  { id: "w3s5", title: "호텔 체크인", icon: "🏨", lines: [
    ["me","สวัสดีครับ เช็คอินครับ","안녕하세요, 체크인이요","싸|sa|L 왓|wat|L 디|dii|M / 크랍|khrap|H / 첵|chek|H 인|in|M / 크랍|khrap|H"],
    ["you","จองไว้หรือยังคะ","예약하셨어요?","쩡|jawng|M / 와이|wai|H / 르|rue|R 양|yang|M / 카|kha|H"],
    ["me","จองไว้แล้วครับ ชื่อคิมมินจุน","예약했어요. 이름은 김민준이에요","쩡|jawng|M / 와이|wai|H / 래우|laew|H / 크랍|khrap|H / 츠|chue|F / 킴|khim|M 민|min|M 쭌|jun|M"],
    ["you","ขอดูหนังสือเดินทางหน่อยค่ะ","여권 좀 보여 주세요","커|khaw|R / 두|duu|M / 낭|nang|R 쓰|sue|R / 던|doen|M 탕|thaang|M / 너이|noi|L / 카|kha|F"],
    ["me","อาหารเช้ากี่โมงครับ","조식은 몇 시예요?","아|aa|M 한|haan|R / 차오|chaao|H / 끼|kii|L / 몽|moong|M / 크랍|khrap|H",1],
    ["you","หกโมงถึงสิบโมงค่ะ","6시부터 10시까지요","혹|hok|L 몽|moong|M / 틍|thueng|R / 씹|sip|L 몽|moong|M / 카|kha|F"],
    ["me","รหัสไวไฟคืออะไรครับ","와이파이 비밀번호가 뭐예요?","라|ra|H 핫|hat|L / 와이|wai|M 파이|fai|M / 크|khue|M / 아|a|L 라이|rai|M / 크랍|khrap|H",1],
    ["you","อยู่ในซองนี้ค่ะ ห้องแปดศูนย์สองค่ะ","이 봉투 안에 있어요. 802호예요","유|yuu|L / 나이|nai|M / 썽|sawng|M / 니|nii|H / 카|kha|F / 헝|hawng|F / 뺏|paet|L / 쑨|suun|R / 썽|song|R / 카|kha|F"]
  ]}
  ]
},
{
  week: 4, title: "쇼핑과 생활", goal: "흥정·편의점·옷 사기·마사지·약국",
  scenes: [
  { id: "w4s1", title: "시장에서 흥정", icon: "🛍️", lines: [
    ["me","เสื้อตัวนี้เท่าไหร่ครับ","이 옷 얼마예요?","쓰아|suea|F / 뚜어|tua|M / 니|nii|H / 타오|thao|F 라이|rai|L / 크랍|khrap|H",1],
    ["you","ตัวละสามร้อยค่ะ","한 벌에 300밧이에요","뚜어|tua|M / 라|la|H / 쌈|saam|R 러이|roi|H / 카|kha|F"],
    ["me","แพงจังเลยครับ ลดได้ไหม","너무 비싸네요. 깎아 줄 수 있어요?","팽|phaeng|M / 짱|jang|M / 르어이|loei|M / 크랍|khrap|H / 롯|lot|H / 다이|daai|F / 마이|mai|R"],
    ["you","ซื้อสองตัว ห้าร้อยค่ะ","두 벌 사시면 500밧이요","쓰|sue|H / 썽|song|R / 뚜어|tua|M / 하|haa|F 러이|roi|H / 카|kha|F"],
    ["me","สองตัวสี่ร้อยได้ไหมครับ","두 벌에 400밧 돼요?","썽|song|R / 뚜어|tua|M / 씨|sii|L 러이|roi|H / 다이|daai|F / 마이|mai|R / 크랍|khrap|H",1],
    ["you","สี่ร้อยห้าสิบค่ะ ราคาสุดท้ายแล้ว","450밧이요. 마지막 가격이에요","씨|sii|L 러이|roi|H 하|haa|F 씹|sip|L / 카|kha|F / 라|raa|M 카|khaa|M / 쑷|sut|L 타이|thaai|H / 래우|laew|H"],
    ["me","โอเคครับ เอาสองตัว","좋아요, 두 벌 살게요","오|oo|M 케|khee|M / 크랍|khrap|H / 아오|ao|M / 썽|song|R / 뚜어|tua|M"],
    ["you","ขอบคุณค่ะ ใส่ถุงให้นะคะ","감사해요. 봉투에 넣어 드릴게요","컵|khawp|L 쿤|khun|M / 카|kha|F / 싸이|sai|L / 퉁|thung|R / 하이|hai|F / 나|na|H / 카|kha|H"]
  ]},
  { id: "w4s2", title: "편의점", icon: "🏪", lines: [
    ["me","น้ำอยู่ตรงไหนครับ","물은 어디 있어요?","남|naam|H / 유|yuu|L / 뜨롱|trong|M / 나이|nai|R / 크랍|khrap|H",1],
    ["you","อยู่ในตู้เย็นด้านหลังค่ะ","뒤쪽 냉장고 안에 있어요","유|yuu|L / 나이|nai|M / 뚜|tuu|F 옌|yen|M / 단|daan|F 랑|lang|R / 카|kha|F"],
    ["you","ทั้งหมดแปดสิบเก้าบาทค่ะ รับถุงไหมคะ","모두 89밧이에요. 봉투 필요하세요?","탕|thang|H 못|mot|L / 뺏|paet|L 씹|sip|L 까오|kao|F / 밧|baat|L / 카|kha|F / 랍|rap|H / 퉁|thung|R / 마이|mai|R / 카|kha|H"],
    ["me","ไม่รับครับ","봉투는 괜찮아요","마이|mai|F / 랍|rap|H / 크랍|khrap|H"],
    ["you","อุ่นไหมคะ","데워 드릴까요?","운|un|L / 마이|mai|R / 카|kha|H"],
    ["me","อุ่นครับ ขอช้อนด้วยครับ","데워 주세요. 숟가락도 주세요","운|un|L / 크랍|khrap|H / 커|khaw|R / 천|chawn|H / 두어이|duay|F / 크랍|khrap|H"],
    ["me","จ่ายด้วยบัตรนี้ได้ไหมครับ","이 카드로 계산돼요?","짜이|jaai|L / 두어이|duay|F / 밧|bat|L / 니|nii|H / 다이|daai|F / 마이|mai|R / 크랍|khrap|H",1],
    ["you","ได้ค่ะ แตะตรงนี้ได้เลยค่ะ","네, 여기에 대세요","다이|daai|F / 카|kha|F / 때|tae|L / 뜨롱|trong|M 니|nii|H / 다이|daai|F / 르어이|loei|M / 카|kha|F"]
  ]},
  { id: "w4s3", title: "옷 가게 (입어 보기)", icon: "👕", lines: [
    ["me","ลองได้ไหมครับ","입어 봐도 돼요?","렁|lawng|M / 다이|daai|F / 마이|mai|R / 크랍|khrap|H",1],
    ["you","ได้ค่ะ ห้องลองอยู่ตรงนั้นค่ะ","네, 피팅룸은 저쪽이에요","다이|daai|F / 카|kha|F / 헝|hawng|F 렁|lawng|M / 유|yuu|L / 뜨롱|trong|M 난|nan|H / 카|kha|F"],
    ["me","เล็กไปหน่อยครับ","좀 작아요","렉|lek|H / 빠이|pai|M / 너이|noi|L / 크랍|khrap|H"],
    ["me","มีไซส์ใหญ่กว่านี้ไหมครับ","이것보다 큰 사이즈 있어요?","미|mii|M / 싸이|sai|M / 야이|yai|L / 꽈|kwaa|L / 니|nii|H / 마이|mai|R / 크랍|khrap|H",1],
    ["you","มีค่ะ ไซส์แอลค่ะ","있어요. L 사이즈예요","미|mii|M / 카|kha|F / 싸이|sai|M / 앤|aen|M / 카|kha|F"],
    ["me","มีสีอื่นไหมครับ","다른 색 있어요?","미|mii|M / 씨|sii|R / 은|uen|L / 마이|mai|R / 크랍|khrap|H",1],
    ["you","มีสีดำกับสีขาวค่ะ","검정이랑 흰색 있어요","미|mii|M / 씨|sii|R 담|dam|M / 깝|kap|L / 씨|sii|R 카오|khaao|R / 카|kha|F"],
    ["me","เอาสีดำครับ","검정으로 할게요","아오|ao|M / 씨|sii|R 담|dam|M / 크랍|khrap|H"]
  ]},
  { id: "w4s4", title: "마사지 가게", icon: "💆", lines: [
    ["me","นวดไทยชั่วโมงละเท่าไหร่ครับ","타이 마사지 한 시간에 얼마예요?","누엇|nuat|F / 타이|thai|M / 추어|chua|F 몽|moong|M / 라|la|H / 타오|thao|F 라이|rai|L / 크랍|khrap|H",1],
    ["you","ชั่วโมงละสามร้อยค่ะ","한 시간에 300밧이에요","추어|chua|F 몽|moong|M / 라|la|H / 쌈|saam|R 러이|roi|H / 카|kha|F"],
    ["me","นวดเท้าหนึ่งชั่วโมงครับ","발 마사지 한 시간 할게요","누엇|nuat|F / 타오|thao|H / 능|nueng|L / 추어|chua|F 몽|moong|M / 크랍|khrap|H"],
    ["you","แรงไหมคะ","세기 괜찮으세요? (세요?)","랭|raeng|M / 마이|mai|R / 카|kha|H"],
    ["me","เบาๆ หน่อยครับ เจ็บ","좀 약하게 해 주세요, 아파요","바오|bao|M 바오|bao|M / 너이|noi|L / 크랍|khrap|H / 쩹|jep|L"],
    ["you","แบบนี้โอเคไหมคะ","이 정도 괜찮아요?","뱁|baep|L / 니|nii|H / 오|oo|M 케|khee|M / 마이|mai|R / 카|kha|H"],
    ["me","สบายมากครับ","아주 시원하고 좋아요","싸|sa|L 바이|baai|M / 막|maak|F / 크랍|khrap|H"],
    ["me","นี่ทิปครับ ขอบคุณมาก","이건 팁이에요. 고마워요","니|nii|F / 팁|thip|H / 크랍|khrap|H / 컵|khawp|L 쿤|khun|M / 막|maak|F"]
  ]},
  { id: "w4s5", title: "약국 (아플 때)", icon: "💊", lines: [
    ["you","เป็นอะไรคะ","어디가 불편하세요?","뻰|pen|M / 아|a|L 라이|rai|M / 카|kha|H"],
    ["me","ปวดหัวครับ แล้วก็เป็นไข้","머리가 아파요. 그리고 열이 나요","뿌엇|puat|L / 후어|hua|R / 크랍|khrap|H / 래우|laew|H / 꺼|kaw|F / 뻰|pen|M / 카이|khai|F"],
    ["you","เป็นมากี่วันแล้วคะ","며칠 됐어요?","뻰|pen|M / 마|maa|M / 끼|kii|L / 완|wan|M / 래우|laew|H / 카|kha|H"],
    ["me","สองวันแล้วครับ","이틀 됐어요","썽|song|R / 완|wan|M / 래우|laew|H / 크랍|khrap|H"],
    ["you","แพ้ยาอะไรไหมคะ","약 알레르기 있으세요?","패|phae|H / 야|yaa|M / 아|a|L 라이|rai|M / 마이|mai|R / 카|kha|H"],
    ["me","ไม่แพ้ครับ","알레르기 없어요","마이|mai|F / 패|phae|H / 크랍|khrap|H"],
    ["you","กินยานี้วันละสามครั้ง หลังอาหารค่ะ","이 약을 하루 세 번, 식후에 드세요","낀|kin|M / 야|yaa|M / 니|nii|H / 완|wan|M / 라|la|H / 쌈|saam|R / 크랑|khrang|H / 랑|lang|R / 아|aa|M 한|haan|R / 카|kha|F"],
    ["me","ขอบคุณครับ ต้องจ่ายเท่าไหร่ครับ","고마워요. 얼마 내면 돼요?","컵|khawp|L 쿤|khun|M / 크랍|khrap|H / 떵|tawng|F / 짜이|jaai|L / 타오|thao|F 라이|rai|L / 크랍|khrap|H",1]
  ]}
  ]
}
];
