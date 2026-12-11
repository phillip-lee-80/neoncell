export const heroMetrics = [
  {
    value: '5.84×10⁸',
    unit: '/mL',
    label: '와튼젤리 고순도 엑소좀 농도',
    sub: '글루타치온 모니터링 선별'
  },
  {
    value: '115.8',
    unit: 'nm',
    label: '초균일 나노 엑소좀 입자',
    sub: '표준편차 34.0nm · 모공 대비 초미세'
  },
  {
    value: '3.0',
    unit: 'mm+',
    label: '무바늘 정밀 침투',
    sub: '진피·SMAS층 통증/다운타임 Zero'
  },
  {
    value: '30+',
    unit: 'Clinics',
    label: '전국 파트너 병·의원 네트워크',
    sub: 'ST1 특허 41건 · 매출 31.9배 성장'
  }
]

export const brandColors = [
  {
    name: 'Obsidian Bio-Navy',
    role: 'Primary Canvas',
    hex: '#060B14',
    desc: '신뢰감 있는 메디컬 권위와 빛나는 세포 에너지를 극대화하는 딥 바이오 캔버스'
  },
  {
    name: 'Neon Bio-Cyan',
    role: 'Primary Brand Accent',
    hex: '#00F0D8',
    desc: '고순도 와튼젤리 엑소좀의 생명력과 에어젯의 청정 전달력을 상징'
  },
  {
    name: 'Cellular Violet',
    role: 'Tech & Quantum Accent',
    hex: '#7B61FF',
    desc: '1MHz 고주파·퀀텀 바이오·AI 정밀 진단 플랫폼의 차세대 테크놀로지'
  },
  {
    name: 'Photonics Rose',
    role: '630nm LED & DermaPink',
    hex: '#FF4D8D',
    desc: '630nm 레드 LED 광선 재생, 더마핑크 멜라닌 생기 케어, 이너 바이탈리티'
  },
  {
    name: 'Clinical Pearl',
    role: 'Pure Typography',
    hex: '#F4F8FC',
    desc: '식약처 기준 준수 및 QC/QA 기반의 투명하고 깨끗한 의학적 신뢰'
  }
]

export const exosomeBenchmarks = {
  concentration: {
    label: '파티클 농도 (/mL)',
    unit: '×10⁸ /mL',
    higherIsBetter: true,
    insight: '선별된 상위 1~5% 엘리트 와튼젤리 줄기세포 유래 고농도 엑소좀 (타사 K 대비 2.9배)',
    items: [
      { name: 'SUPER CELL (CEN EV)', display: '5.84e+08', value: 5.84, max: 6.5, highlight: true },
      { name: '타사 E Exosome', display: '5.26e+08', value: 5.26, max: 6.5, highlight: false },
      { name: '타사 K Exosome', display: '2.00e+08', value: 2.0, max: 6.5, highlight: false }
    ]
  },
  meanSize: {
    label: '평균 입자 크기 (nm)',
    unit: 'nm',
    higherIsBetter: false,
    insight: '50~200nm 핵심 나노 구간에 정확히 안착한 115.8nm 초미세 입자로 높은 피부 침투율 구현',
    items: [
      { name: 'SUPER CELL (CEN EV)', display: '115.8 nm', value: 115.8, max: 320, highlight: true },
      { name: '타사 K Exosome', display: '189.6 nm', value: 189.6, max: 320, highlight: false },
      { name: '타사 E Exosome', display: '302.2 nm', value: 302.2, max: 320, highlight: false }
    ]
  },
  medianSize: {
    label: '중간값 크기 (nm)',
    unit: 'nm',
    higherIsBetter: false,
    insight: '중간값 106.5nm — 불순물 응집 없이 순수 나노 엑소좀 중심으로 정제됨을 입증',
    items: [
      { name: 'SUPER CELL (CEN EV)', display: '106.5 nm', value: 106.5, max: 260, highlight: true },
      { name: '타사 K Exosome', display: '126.2 nm', value: 126.2, max: 260, highlight: false },
      { name: '타사 E Exosome', display: '235.4 nm', value: 235.4, max: 260, highlight: false }
    ]
  },
  deviation: {
    label: '입자 크기 편차 (nm)',
    unit: 'nm',
    higherIsBetter: false,
    insight: '편차 34.0nm의 압도적 균일도 — 타사 E(123.9nm) 대비 3.6배 정밀한 단일 피크 분포',
    items: [
      { name: 'SUPER CELL (CEN EV)', display: '34.0 nm', value: 34.0, max: 140, highlight: true },
      { name: '타사 K Exosome', display: '89.9 nm', value: 89.9, max: 140, highlight: false },
      { name: '타사 E Exosome', display: '123.9 nm', value: 123.9, max: 140, highlight: false }
    ]
  }
}

export const exosomeQuestions = [
  {
    badge: 'TOP 1~5%',
    q: '엘리트 와튼젤리 줄기세포',
    a: '탯줄 와튼젤리 유래 줄기세포 중 세포 품질관리 시스템으로 엄선한 상위 1~5% 핵심 세포만 사용합니다.'
  },
  {
    badge: 'PCT 25건',
    q: '글루타치온 품질 선별 플랫폼',
    a: '세계 최초 고순도 엑소좀 선별 플랫폼(PCT 특허 25개 출원)으로 원천 세포 활성을 실시간 검증합니다.'
  },
  {
    badge: 'MFDS QC/QA',
    q: '식약처 기준 전수 품질 관리',
    a: '배치별 NTA 파티클 농도·입자 크기·분포 편차까지 성적서 기반의 투명한 QC/QA를 준수합니다.'
  }
]

export const cellJetModes = {
  special: {
    id: 'special',
    name: 'SPECIAL',
    ko: '스페셜 모드',
    subtitle: 'Y존 · 외음부 · 전립선 · 민감 부위 전용',
    accent: '#FF4D8D',
    levels: [
      { range: '1~3단계', area: '외음부 민감 점막 케어', note: '저자극 초미세 분산' },
      { range: '4~6단계', area: 'Y존 (서혜부) 탄력·톤 케어', note: '더마핑크·위너스템셀 시너지' },
      { range: '7~9단계', area: '골반 · 엉덩이 밑 심부 케어', note: '골반저근 이완·순환 활성화' }
    ],
    benefits: ['질 타이트닝 및 탄력섬유 재배치', '소음순 미백·탄력 개선', '복압성 요실금·골반저 콜라겐 케어', '남성 전립선·골반 근육 활력 케어']
  },
  face: {
    id: 'face',
    name: 'FACE & NECK',
    ko: '얼굴 · 목 모드',
    subtitle: '이마 · 눈가 · 중안면 · 턱라인 · 목주름',
    accent: '#00F0D8',
    levels: [
      { range: '1~3단계', area: '이마, 눈가, 미간, 눈밑', note: '얇은 피부층 정밀 안티에이징' },
      { range: '4~6단계', area: '중안면, 코, 콧등, 심술보, 턱라인', note: '즉각 V라인 리프팅·볼륨 탄력' },
      { range: '7~9단계', area: '목주름, 이중턱, 승모근 라인', note: 'SMAS·근막층 심부 유효성분 전달' }
    ],
    benefits: ['시술 직후 확인되는 즉각적 리프팅·탄력', '팔자·눈가·목주름 및 안면 비대칭 케어', '홍조·아토피·트러블·색소침착 진정', '바늘·열손상 없는 5분 내외 간편 시술']
  },
  scalp: {
    id: 'scalp',
    name: 'SCALP',
    ko: '두피 모드',
    subtitle: '헤어라인 · 정수리 · 후두부 · 경추 순환',
    accent: '#7B61FF',
    levels: [
      { range: '1~3단계', area: '헤어라인, 측두부, 전두부', note: '모낭 자극 없는 유효 앰플 흡수' },
      { range: '4~6단계', area: '후두부, 정수리 집중 케어', note: '와튼젤리 엑소좀 두피 직접 도달' },
      { range: '7~9단계', area: '경추 · 후두하근 순환 관리', note: '두피 혈류 개선 및 긴장 완화' }
    ],
    benefits: ['고순도 와튼젤리 엑소좀 두피 집중 전달', '통증 없는 탈모 예방 및 모근 환경 개선', '1MHz 미세자극으로 두피 순환 촉진', '일상 복귀 즉시 가능 (다운타임 0)']
  },
  body: {
    id: 'body',
    name: 'BODY',
    ko: '바디 모드',
    subtitle: '림프 순환 · 국소 통증 · 체형 다이어트',
    accent: '#38BDF8',
    levels: [
      { range: '1~3단계', area: '액와 · 서혜부 림프절 순환 관리', note: '림프부종 완화 및 노폐물 배출' },
      { range: '4~6단계', area: '국소 통증 · 팔뚝/등살/허벅지', note: '체외충격파 원리 근육 이완·수축' },
      { range: '7~9단계', area: '복부 다이어트 · 허리/관절 심부', note: '심부 조직 탄력 및 라인 정돈' }
    ],
    benefits: ['어깨·목·허리·무릎 근육통 및 염증 케어', '림프부종 완화 및 부위별 바디 슬리밍', '승모근·등라인 정돈 및 체형 밸런스', '피부질환·거친 바디 피부결 개선']
  }
}

export const cellJetFeatures = [
  {
    code: '01',
    stat: '2× Burst',
    title: '듀얼 펄스 정밀 제어',
    desc: '두 번의 마이크로 버스트로 분할 분사해 약물 손실과 튐을 최소화합니다.'
  },
  {
    code: '02',
    stat: '1 MHz',
    title: '고주파 미세 자극',
    desc: '마이크로 캐비테이션으로 고농축 앰플의 점도를 낮추고 통증을 진정합니다.'
  },
  {
    code: '03',
    stat: '630 nm',
    title: '레드 LED 광선 재생',
    desc: '진피층에 직접 작용하는 630nm 파장으로 재생 촉진과 진정 효과를 더합니다.'
  },
  {
    code: '04',
    stat: '0.5 cc',
    title: '풀샷 균일 압력 전달',
    desc: '첫 방울부터 마지막 방울까지 일정한 압력으로 전량을 피부 깊숙이 주입합니다.'
  },
  {
    code: '05',
    stat: '5 Hz · 9 Lv',
    title: '연속 샷 & 9단계 조절',
    desc: '1~5연발 속도와 9단계 강도로 충격을 분산해 부드러운 무통 시술을 구현합니다.'
  },
  {
    code: '06',
    stat: '1,000,000',
    title: '스마트 워치독 & 100만 샷',
    desc: '온도·전류 실시간 제어, 압력 파형 진단, PIN 보안 및 100만 회 핸드피스 수명.'
  }
]

export const cellJetComparison = [
  { metric: '작용 원리', surgery: '절개/당김으로 물리적 주름 제거', hifu: '피부 속 열손상 유도 후 재생', neon: '미세진동 + 공기압으로 진피 3mm+ 직접 전달' },
  { metric: '효과 발현', surgery: '시술 2주 후', hifu: '시술 1개월 후', neon: '시술 직후 즉각 확인' },
  { metric: '통증 수준', surgery: '●●●●● (매우 높음)', hifu: '●●●○○ (중간)', neon: '●○○○○ (통증 거의 없음)' },
  { metric: '시술 시간', surgery: '부위별 장시간 소요', hifu: '약 20~30분', neon: '부위당 5분 이내' },
  { metric: '부작용 / 회복', surgery: '붓기·멍·흉터 가능', hifu: '색소침착·화상 가능성', neon: '다운타임 없이 즉시 일상복귀' }
]

export const articelProducts = [
  {
    step: 'STEP 01',
    ppm: '100,000 ppm',
    name: 'ARTICEL Recovery Ampoule',
    ko: '아티셀 리커버리 앰플',
    volume: '30ml / 1.01 fl.oz.',
    highlights: [
      '인체지방조직유래 줄기세포 배양액 100,000 ppm 고함량',
      '에어리스 펌프 용기로 산화 차단 · 병원급 원료 안정성',
      '6종 펩타이드 · 소듐DNA(PDRN) · 3중 히알루론산 · EGF',
      '손상 피부·시술 후 회복 촉진 및 빠른 흡수감'
    ],
    tipLabel: 'COOLING TIP',
    tip: '냉장 보관 후 1~2펌프 사용 시 쿨링감과 진정 효과가 배가됩니다.'
  },
  {
    step: 'STEP 02',
    ppm: '50,000 ppm',
    name: 'ARTICEL Recovery Cream',
    ko: '아티셀 리커버리 크림',
    volume: '50ml / 1.69 fl.oz.',
    highlights: [
      '줄기세포 배양액 50,000 ppm + 3종 세라마이드(NP·EOP·AP)',
      '앰플의 유효성분을 밀폐 흡착시키는 고보습 재생 보호막',
      '건조·탄력 저하 피부의 복원력 향상 및 리프팅 시너지',
      '건성·민감성 및 시술 후 보습 강화 고객 추천'
    ],
    tipLabel: 'NIGHT CARE TIP',
    tip: '취침 전 한 겹 더 두껍게 덧바르면 수면팩 효과로 아침 탄력과 윤기가 살아납니다.'
  }
]

export const articelPillars = [
  { num: '01', title: '콜라겐 · 엘라스틴 촉진', desc: '40대 이후 급감하는 탄력 섬유 생성을 도와 주름과 탄력을 회복합니다.' },
  { num: '02', title: '피부 세포 자생력 활성화', desc: '의학·생물학·공학 3분야 박사 협업 포뮬러로 세포 본연의 회복력을 깨웁니다.' },
  { num: '03', title: '피부 장벽 & 수분 밀폐', desc: '3중 기능성(미백·주름개선·보습)으로 겉이 아닌 속부터 건강한 광채를 채웁니다.' }
]

export const dermaPinkSteps = [
  {
    step: 'STEP 01',
    en: 'MELANIN SOFTENING',
    ko: '멜라닌 완화 단계',
    desc: '피부 속에 정체된 멜라닌을 억지로 자극·분해하지 않고, 식물 유래 AHA·BHA·PHA 6종 복합산이 부드럽게 완화합니다.'
  },
  {
    step: 'STEP 02',
    en: 'TONE REBALANCE',
    ko: '생기 리듬 회복 단계',
    desc: '피부 턴오버 주기를 정상화하여 묵은 각질과 색소 침착을 정돈하고 건강한 새 세포 생성을 돕습니다.'
  },
  {
    step: 'STEP 03',
    en: 'BRIGHT CIRCULATION',
    ko: '생기 강화 단계',
    desc: '하이드록시데실유비퀴논, 나이아신아마이드, 알부틴, 비타민C 유도체가 본연의 핑크빛 혈색과 탄력을 완성합니다.'
  }
]

export const dermaPinkProducts = [
  {
    name: 'DermaPink Ampoule',
    spec: '2ml × 10 Vials · 전문가용 집중 앰플',
    groups: [
      { cat: 'AHA / BHA / PHA', ing: '살리실산, 글라이콜릭애씨드, 만델릭애씨드, 시트릭애씨드, 락트산, 글루콘산' },
      { cat: '미백 · 항산화', ing: '하이드록시데실유비퀴논, 빅사 오레야나 종 추출물' },
      { cat: '베이스 · 보습', ing: '스쿠알란, 글리세린, 부틸렌글라이콜 (유수분 장벽 보호)' }
    ]
  },
  {
    name: 'DermaPink Cream',
    spec: '10g · 홈케어 생기 유지 크림',
    groups: [
      { cat: '미백 핵심', ing: '나이아신아마이드, 알부틴, 비타민C 유도체' },
      { cat: '진정 · 보습', ing: '병풀추출물, 판테놀, 알란토인, 히알루론산, 트레할로오스' },
      { cat: '항산화 · 탄력', ing: '유자·라즈베리·크랜베리 추출물, 아데노신' }
    ]
  }
]

export const winerCoreIngredients = [
  {
    badge: 'US FDA NDC 승인',
    title: 'Puriton 퓨리톤 복합미네랄',
    desc: '20여 년 광물의학 연구로 개발된 100% 천연 나노 콜로이드 복합 미네랄. 강력한 음이온(ORP)·원적외선으로 유해균을 억제하면서 인체 유익균 생태계를 보존합니다.'
  },
  {
    badge: '글로벌 특허 · pH 4.3',
    title: '특허 질 유산균 4종 (락토W뷰티케어)',
    desc: '한국(L. rhamnosus VG.Q1), 스웨덴(L. plantarum LB931), 이탈리아(IMC 501 / IMC 502) 특허 유산균 배합으로 건강한 약산성 pH 4.3 환경을 유지합니다.'
  },
  {
    badge: '세포 재생 펩타이드',
    title: '면역세포 배양액 콤플렉스',
    desc: 'Phyto-NEP, IFN-γ, EGF, aFGF, IGF-2 등 핵심 세포 신호 인자가 콜라겐 조직 재생과 골반저·생식계 탄력 및 면역 활력을 촉진합니다.'
  }
]

export const expansionPrograms = [
  {
    category: '에스테틱 & 아카데미',
    icon: '✦',
    items: ['미백 · 주름 · 항노화 표준 영업제안서', '더마핑크 멜라닌 케어 (3일 내 변화)', '남녀 Y존 · 시크릿 존 이너 케어', '왁싱 · 반영구 · 문제성 발톱 프로그램', '더셀젯 사용법 교육 아카데미 & 자격증 관리']
  },
  {
    category: '병·의원 진단 연계 (수가/실손)',
    icon: '◈',
    items: ['뉴로브레인 뇌파분석 · 뉴로피드백 시스템', '다이나믹 밸런스 자동평형검사 (FX731 요양급여)', 'PRP 신의료기술 (실손 연계)', '3D 바디스캐너 인체종합보고서', '헤마퓨어 광양자 혈액정화 시스템']
  },
  {
    category: '와튼젤리 & 차세대 파이프라인',
    icon: '❖',
    items: ['첨생법 연계 와튼젤리 치료 · VIP 항노화 프로그램', '퀀텀 발생기 (수액·앰플 처리기) & 퀀텀 치료기', '수면장애 전용 케어 디바이스 (샘플 완료)', '더마글루 (병의원 · 약국 · 가정용 · 기업용)', 'ST1 AI 기반 맞춤 추천 · 경과 추적 CRM']
  }
]

export const neuroBrainStats = [
  { stat: '95%', title: '원신호 대비 정확성', desc: 'One Chip 기술 하모닉 노이즈 최소화 · 115,200bps 전송' },
  { stat: '0.5초', title: '초고속 피드백', desc: '이동평균법 역치 자동 조절 · 훈련 오류 제로화' },
  { stat: '25+편', title: '학술·학위 논문 검증', desc: 'SCI급(Brain Sciences 2021) 포함 국내외 연구 입증' },
  { stat: '2분', title: '즉시 보고서 생성', desc: 'BFAR·BLEA 2P/12P 자동 분석 & AI 서술형 리포트' }
]

export const neuroBrainDevices = [
  {
    code: 'DEVICE 01',
    title: '2채널 블루투스 헤드밴드',
    tag: '전전두엽 측정 · 훈련',
    desc: '무선 블루투스 방식으로 유선 흔들림 잡파를 최소화하고, 전전두엽 뇌파 측정과 뉴로피드백 훈련을 간편하게 수행합니다.'
  },
  {
    code: 'DEVICE 02',
    title: '2채널 전문가용 측정기',
    tag: '10-20 국제표준 전극',
    desc: '국제표준 10-20 전극배치법에 따라 뇌 전체 부위의 뇌파를 정밀 측정·분석하고 맞춤형 훈련을 제공합니다.'
  },
  {
    code: 'DEVICE 03',
    title: '뉴로옵티마 (Neuroptima)',
    tag: 'PC 없는 단독 훈련 · 특허출원',
    desc: '컴퓨터 없이 헤드밴드 자체만으로 5가지 모드(Alpha·SMR·Beta·Othmer·Balance) 청각 피드백 훈련이 가능합니다.'
  },
  {
    code: 'DEVICE 04',
    title: '뇌파 제어 완구 & NeuroBOT',
    tag: '특허등록 · AI 코칭 로드맵',
    desc: '뇌파로 제어하는 자동차·기차·로봇(특허 제10-1857175호)과 실시간 움직임·잡파를 코칭하는 NeuroBOT AI 시스템으로 확장합니다.'
  }
]

export const neuroBrainReports = [
  {
    badge: 'BFAR · 일반/성인',
    title: '뇌 기능 분석 보고서 (12P / 2P)',
    items: ['3D 뇌파 그래프 & Power Spectrum', '인지기능 · 기본 뇌 활용능력 · 주의력 · 집중력', '좌우뇌 균형 · 뇌 안정도 · 정서/행동 성향', '수면문제 · 산만도 · 정신/육체적 스트레스 점수화']
  },
  {
    badge: 'BLEA · 학생/학원',
    title: '뇌 기반 학습효율 분석 보고서',
    items: ['2분 BWM 개폐안 검사로 즉시 출력 (한·영·중)', '학습 동기 · 기본 학습능력 · 학습 방해요인 진단', 'AI 자동 해석 서술형 보고서 및 개선 우선순위 제시', '입학 상담·정기 추적·학부모 피드백 활용']
  }
]

export const neuroBrainTargets = [
  { target: '학원 · 교육기관', need: '주의력·집중력 향상, 학습동기 진단', usage: '입학 상담, BLEA 정기 진단, 맞춤형 훈련' },
  { target: '아동발달 · 심리상담소', need: 'ADHD·정서·행동 비약물 솔루션', usage: '뇌파 평가 + 감각-운동(S-M) 기능성 게임 10종' },
  { target: '고령자 복지 · 치매센터', need: '인지기능 저하 및 치매 예방', usage: '성인·노인 BFAR 보고서 + 인지 뉴로피드백' },
  { target: '건기식 · 약국 · B2C', need: '섭취 전후 효과 검증 및 홈케어', usage: '2P 뇌파 비교 보고서, 모바일 Top Brain Club' }
]

export const dynamicBalanceModes = [
  { mode: 'Mode 1', title: '바로 선 자세', desc: '양발이 바닥에 닿은 기본 자세에서 체중심(COP) 분포와 미세 흔들림을 측정합니다.' },
  { mode: 'Mode 2', title: '옆 굽힘 자세', desc: '상체를 좌우로 기울이는 동작 중 체중심 변화를 측정해 좌우 비대칭성을 분석합니다.' },
  { mode: 'Mode 3', title: '앞뒤 굽힘 자세', desc: '상체를 앞뒤로 기울이는 동작 중 전후 방향 균형 제어 특성을 정밀 평가합니다.' },
  { mode: 'Mode 4', title: '쪼그려 앉고 일어서기', desc: '고관절·무릎·발목의 굽힘과 폄 동작에서 발생하는 균형 불안정성을 확인합니다.' },
  { mode: 'Mode 5', title: '한 발 서기 자세', desc: '한발 지지 상태의 체중심 변화를 양발 지지와 비교해 취약 방향을 도출합니다.' }
]

export const dynamicBalanceProtocols = [
  { step: '01', name: '눈 뜨고 30초 검사', target: '기본평형 능력', senses: '시각 · 전정감각 · 고유수용성' },
  { step: '02', name: '눈 감고 30초 검사', target: '체성감각 능력', senses: '전정감각 · 고유수용성' },
  { step: '03', name: '폼패드, 눈 뜨고 30초', target: '시각 및 전정기관', senses: '시각 · 전정감각' },
  { step: '04', name: '폼패드, 눈 감고 30초', target: '전정기관 단독 능력', senses: '전정감각 집중 평가' },
  { step: '05', name: '균형 5-Mode 검사', target: '기능적 동작 균형', senses: '압력중심(COP) · 체형 분석' }
]

export const partnerSteps = [
  {
    num: '01',
    title: '1차 정밀 진단 & 원내 유입',
    desc: '뉴로브레인 뇌파분석, 다이나믹 밸런스(FX731 자동평형검사), 3D 바디스캐너 등 급여·비급여 연계 장비로 환자 1차 정밀 데이터를 확보합니다.'
  },
  {
    num: '02',
    title: '2차 SUPER CELL 재생 프로토콜',
    desc: '진단 결과에 맞춰 와튼젤리 고순도 엑소좀, 무바늘 더셀젯, 더마핑크 멜라닌케어, 위너스템셀 등 고부가가치 맞춤형 솔루션을 적용합니다.'
  },
  {
    num: '03',
    title: '아카데미 · 마케팅 · 소모품 원스톱',
    desc: '표준 영업제안서, 원내 마케팅 지원, 실무 교육 아카데미(자격증 관리) 및 전용 앰플·실린지 안정 공급까지 ST1이 전 과정을 동행합니다.'
  }
]
