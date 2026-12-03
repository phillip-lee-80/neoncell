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
      { name: 'NEON CELL (CEN EV)', display: '5.84e+08', value: 5.84, max: 6.5, highlight: true },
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
      { name: 'NEON CELL (CEN EV)', display: '115.8 nm', value: 115.8, max: 320, highlight: true },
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
      { name: 'NEON CELL (CEN EV)', display: '106.5 nm', value: 106.5, max: 260, highlight: true },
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
      { name: 'NEON CELL (CEN EV)', display: '34.0 nm', value: 34.0, max: 140, highlight: true },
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
    items: ['뉴런플렉스 / QEEG-32FX 뇌파검사 (8·16·24ch)', 'PRP 신의료기술 (실손 연계)', '3D 바디스캐너 인체종합보고서', '코로나이저 심혈관 정밀검사', '헤마퓨어 광양자 혈액정화 시스템']
  },
  {
    category: '와튼젤리 & 차세대 파이프라인',
    icon: '❖',
    items: ['첨생법 연계 와튼젤리 치료 · VIP 항노화 프로그램', '퀀텀 발생기 (수액·앰플 처리기) & 퀀텀 치료기', '수면장애 전용 케어 디바이스 (샘플 완료)', '더마글루 (병의원 · 약국 · 가정용 · 기업용)', 'ST1 AI 기반 맞춤 추천 · 경과 추적 CRM']
  }
]

export const qeegWorkflowTabs = {
  awake: {
    id: 'awake',
    code: 'STEP 01',
    label: '각성 뇌파 (Awake)',
    title: '간편한 캡(Cap) 방식 · 3분 약식 측정 & 실시간 잡음 제거',
    desc: '개별 센서 부착 없이 전용 QEEG Cap으로 10~50kΩ 임피던스를 실시간 확인한 뒤 측정합니다. 개안/폐안(Eyes Open/Closed) 알파파 억제 평가와 AI 자동 잡음 제거로 깨끗한 Raw EEG 데이터를 확보합니다.',
    points: ['전용 QEEG Cap 적용 (개별 센서 방식도 지원)', '실시간 AI 잡음 제거 (움직임·근전도·눈깜빡임)', '약식 측정 기능으로 3분 내 신속 검사 가능', '실시간 2D/3D 브레인 맵핑 및 데이터 신뢰지수(Good Data Ratio) 제공']
  },
  ps: {
    id: 'ps',
    code: 'STEP 02',
    label: '광자극 검사 (PS)',
    title: '환자 맞춤형 시퀀스 · 보험수가 필수 광자극(Photic Stimulation)',
    desc: '2Hz~22Hz 등 개별 환자 상태에 최적화된 주파수 시퀀스를 자유롭게 설정할 수 있으며, 광자극 ON/OFF 상태 표시와 알파 방추파(Spindle) 반응 패턴을 정밀 분석합니다.',
    points: ['개별 환자 맞춤형 광자극 주파수·시간 시퀀스 설정', '건강보험 요양급여 청구 필수 요건 충족', '광자극 가이드 및 반응 파형 실시간 시각화', '간질·두통·광과민성 신경 반응 정밀 평가']
  },
  hv: {
    id: 'hv',
    code: 'STEP 03',
    label: '과호흡 검사 (HV)',
    title: '과호흡(Hyperventilation) 가이드 & 대뇌 피질 반응 평가',
    desc: '일반호흡과 과호흡 상태를 직관적으로 표시하고 검사 가이드를 제공하여, 광자극 검사와 함께 건강보험 급여 적용을 위한 필수 프로토콜을 32FX 한 대로 원스톱 완료합니다.',
    points: ['일반호흡 / 과호흡 상태 실시간 마킹 및 가이드', '광자극 + 과호흡 원스톱 진행으로 보험 삭감 예방', 'Monopolar / Bipolar 다양한 커스텀 몽타주 지원', '뇌혈류 변화에 따른 서파 출현 및 이상 패턴 포착']
  },
  ai: {
    id: 'ai',
    code: 'STEP 04',
    label: 'AI 정량 리포트',
    title: '연령별 표준맵 비교 · 딥러닝 AI 요약 리포트 & 실시간 AI 채팅',
    desc: '연령별 정상 표준맵(Reference Map)과 환자맵(Patient Map)을 원클릭 비교하고, PDR·Coherence·Reactivity·AP Gradient 등 핵심 지표에 대한 AI 임상 요약 리포트와 치료 전후 비교를 제공합니다.',
    points: ['2D/3D Brain Map · LORETA MRI 템플릿 · BEAM 리포트', 'AI 분석 리포트(임상 요약) 및 AI 실시간 질의응답 채팅', '원클릭 치료 전/후 경과 비교 및 온라인 결과 확인', '국제 표준 EDF 포맷 지원 (NeuroGuide · eLORETA 완벽 호환)']
  }
}

export const qeegHealthIndices = [
  {
    code: 'INDEX 01',
    title: '주의력 · 집행기능 지수',
    en: 'Attention / Executive',
    desc: '집중력 유지, 계획 수립 및 과제 수행 등 전두엽 실행·통제 능력을 정량 평가합니다.',
    tags: ['ADHD', '학습장애', 'Peak Performance']
  },
  {
    code: 'INDEX 02',
    title: '감정조절 · 정서안정 지수',
    en: 'Emotion Regulation',
    desc: 'ACC 비율 및 감정 조절 관련 뇌 영역의 기능적 균형과 정서 안정도를 분석합니다.',
    tags: ['우울증', '불안·강박', 'PTSD·스트레스']
  },
  {
    code: 'INDEX 03',
    title: '뇌 노화 · 발달 유지 지수',
    en: 'Brain Aging & Reserve',
    desc: '연령별 표준 DB 대비 현재 뇌 노화 속도와 인지 기능 유지 수준을 종합 평가합니다.',
    tags: ['치매 조기경향', '경도인지장애', '뇌 노화']
  },
  {
    code: 'INDEX 04',
    title: '각성 · 수면 밸런스 지수',
    en: 'Arousal / Sleep Balance',
    desc: '낮 동안의 적정 각성(SEF-90)과 밤의 안정적 수면 리듬 균형을 평가합니다.',
    tags: ['수면장애', '만성피로', '과각성·저각성']
  },
  {
    code: 'INDEX 05',
    title: '스트레스 · 통증 저항 지수',
    en: 'Stress-Pain Vulnerability',
    desc: '스트레스 자극 민감도와 만성·신경성 통증에 대한 대뇌 저항력을 분석합니다.',
    tags: ['만성통증', '편두통·두통', '어지럼증']
  },
  {
    code: 'INDEX 06',
    title: '종합 뇌 웰니스 지수',
    en: 'Brain Wellness Index',
    desc: '전반적인 두뇌 건강 점수(100점 만점)와 뇌파 품질지수로 예방·항노화 관리를 설계합니다.',
    tags: ['두뇌건강점수', '질병 예방', '항노화 연계']
  }
]

export const qeegInsuranceTable = [
  {
    category: '나-614가(2)',
    code: 'FA141010',
    desc: '각성뇌파 디지털 18채널 이상 (성인)',
    clinic: '153,280원',
    hospital: '132,970원',
    koreanMed: '161,790원',
    highlight: true
  },
  {
    category: '나-614가(2)',
    code: 'FA141610',
    desc: '각성뇌파 디지털 18채널 이상 (6세 미만 50% 가산)',
    clinic: '204,370원',
    hospital: '177,300원',
    koreanMed: '215,720원',
    highlight: true
  },
  {
    category: '나-614',
    code: 'F6141010',
    desc: '각성뇌파 디지털 18채널 미만 (성인)',
    clinic: '105,240원',
    hospital: '91,300원',
    koreanMed: '111,080원',
    highlight: false
  },
  {
    category: '나-614',
    code: 'F6141610',
    desc: '각성뇌파 디지털 18채널 미만 (6세 미만 50% 가산)',
    clinic: '140,320원',
    hospital: '121,730원',
    koreanMed: '148,110원',
    highlight: false
  }
]

export const qeegSpecs = [
  { stat: '8~32 ch', title: '유연한 멀티 채널 구성', desc: '8·16·24·32ch 디지털 EEG + EOG·ECG·EMG 3보조채널 지원' },
  { stat: '24-bit', title: '초정밀 저잡음 계측', desc: '내부잡음 <0.2μVrms · CMRR >100dB · 최대 2,000 SPS/ch' },
  { stat: '2 min', title: '자동 보정기 무상 제공', desc: '국내 유일 자동 캘리브레이터 기본 제공으로 초기 정확도 영구 유지' },
  { stat: '79.8%', title: '딥러닝 AI 임상 검증', desc: '동국대·서강대 AI 공동연구(592명 ADHD) 및 서울대병원 신경과 임상협약' }
]

export const partnerSteps = [
  {
    num: '01',
    title: '1차 정밀 진단 & 원내 유입',
    desc: '뇌파검사(QEEG), 경동맥 초음파, 골밀도, 3D 바디스캐너 등 기존 보유 장비 및 급여·실손 연계 항목으로 환자 1차 정밀 데이터를 확보합니다.'
  },
  {
    num: '02',
    title: '2차 NEON CELL 재생 프로토콜',
    desc: '진단 결과에 맞춰 와튼젤리 고순도 엑소좀, 무바늘 더셀젯, 더마핑크 멜라닌케어, 위너스템셀 등 고부가가치 맞춤형 솔루션을 적용합니다.'
  },
  {
    num: '03',
    title: '아카데미 · 마케팅 · 소모품 원스톱',
    desc: '표준 영업제안서, 원내 마케팅 지원, 실무 교육 아카데미(자격증 관리) 및 전용 앰플·실린지 안정 공급까지 ST1이 전 과정을 동행합니다.'
  }
]
