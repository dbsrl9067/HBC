import { Member, Publication, NewsItem, ResearchArea } from './types';

export const LAB_NAME = "HBC Lab";
export const LAB_NAME_KO = "HBC Lab";
export const UNIVERSITY_NAME = "Chungbuk National University, Dept. of Psychology";
export const UNIVERSITY_NAME_KO = "충북대학교 심리학과";

export const LAB_CONTACT = {
  piNameKo: "유성은 교수",
  piNameEn: "Prof. Sungeun You",
  piEmail: "syou@chungbuk.ac.kr",
  piOfficePhone: "043-261-3612",
  deptOfficePhone: "043-261-2188",
  deptOfficeFax: "043-261-2189",
  zipCode: "28644",
  addressKo: "충청북도 청주시 서원구 충대로 1, 충북대학교 사회과학대학(N15) 459호",
  addressEn: "Room 459, Social Science Building (N15), Chungbuk National University, 1 Chungdae-ro, Seowon-gu, Cheongju, Chungbuk 28644, Republic of Korea",
  buildingName: "충북대학교 사회과학대학(N15)",
  roomNumber: "459호 (교수연구실 및 HBC Lab)",
  mapLinks: {
    naver: "https://map.naver.com/p/search/%EC%B6%A9%EB%B6%81%EB%8C%80%ED%95%99%EA%B5%90%20%EC%82%AC%ED%9A%8C%EA%B3%BC%ED%95%99%EB%8C%80%ED%95%99",
    kakao: "https://map.kakao.com/?q=%EC%B6%A9%EB%B6%81%EB%8C%80%ED%95%99%EA%B5%90%20%EC%82%AC%ED%9A%8C%EA%B3%BC%ED%95%99%EB%8C%80%ED%95%99",
    google: "https://www.google.com/maps/search/?api=1&query=%EC%B6%A9%EB%B6%81%EB%8C%80%ED%95%99%EA%B5%90+%EC%82%AC%ED%9A%8C%EA%B3%BC%ED%95%99%EB%8C%80%ED%95%99"
  }
};

export const NEWS: NewsItem[] = [
  {
    id: 'n1',
    date: '2024.03.01',
    title: 'New Academic Year Begins',
    content: 'We welcome our new Master\'s and PhD students for the Spring 2024 semester.',
    imageUrls: [
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=800&auto=format&fit=crop&q=80'
    ]
  },
  {
    id: 'n2',
    date: '2024.02.15',
    title: 'Recruiting Participants for Research',
    content: 'We are looking for participants for a study on stress and coping mechanisms in crisis situations.'
  }
];

// Structure: PI (1), PhD (4), Masters (8: 3x5th, 3x3rd, 2x1st)
export const MEMBERS: Member[] = [
  {
    id: 'pi',
    name: 'Dr. Sungeun You',
    role: 'Principal Investigator',
    email: 'syou@chungbuk.ac.kr',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&auto=format&fit=crop&q=80',
    researchInterests: ['Crisis Psychology', 'Trauma & PTSD', 'Suicide Prevention', 'Clinical Intervention'],
    education: `The University of Texas at Austin 심리학과 박사 (Ph.D. in Clinical Psychology)
서울대학교 대학원 심리학과 임상심리학 석사 (M.A.)
서울대학교 심리학과 학사 (B.A.)`,
    experience: `충북대학교 심리학과 교수 (2012 - 현재)
보건복지부 정신건강임상심리사 1급
한국임상심리학회 공인 임상심리전문가
한국트라우마스트레스학회 이사 / 학술위원
국가트라우마센터 및 재난심리지원 정책 자문위원`,
    bio: `충북대학교 심리학과 교수로서 Health, Behavior, and Crisis(HBC) 연구실을 이끌고 있습니다. 위기 심리학, 외상 후 스트레스 장애(PTSD), 자살 예방 및 회복탄력성 증진을 위한 임상적·경험적 개입 방안을 집중적으로 연구하고 있습니다.`
  }
];

export const RESEARCH_AREAS: ResearchArea[] = [
  {
    id: 'r1',
    title: 'Crisis Intervention',
    description: 'Developing effective psychological intervention strategies for individuals and communities facing acute crises and disasters.',
    imageUrl: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&auto=format&fit=crop&q=80',
    link: '#',
    period: '2021 - Present',
    fullDescription: '위기 개입(Crisis Intervention) 연구는 급성 스트레스, 외상성 사건 및 대규모 사회·자연재난 직후 개인이 겪는 심리적 혼란과 기능 손상을 신속히 완화하고 만성화를 예방하기 위한 심리학적 개입 전략을 탐구합니다. 현장 적용 가능한 심리적 응급처치(PFA, Psychological First Aid) 프로토콜을 고도화하고, 고위험군을 즉각 식별할 수 있는 디지털 위기 선별 도구를 개발하고 있습니다.',
    objectives: [
      '급성 재난 및 사회적 위기 발생 시 현장 중심 심리적 응급처치(PFA) 효과성 검증',
      '위기 취약성 조기 선별을 위한 디지털 바이오마커 및 실시간 모니터링 도구 개발',
      '지역사회 및 공공기관 연계형 다학제 심리회복 지원 거버넌스 모델 구축'
    ],
    keyTopics: [
      '심리적 응급처치 (PFA)',
      '급성 스트레스 반응 및 조기 개입',
      '재난 피해자 및 유가족 심리지원',
      '디지털 헬스케어 기반 위기 선별'
    ],
    methodology: '혼합 연구방법(Mixed Methods Research), 준실험 설계(Quasi-Experimental Design), 생체신호(심박변이도 HRV, 피부전도도) 기반 스트레스 반응 측정 및 종단적 추적조사',
    funding: '한국연구재단(NRF) 중견연구자지원사업 / 재난안전기술 R&D'
  },
  {
    id: 'r2',
    title: 'Trauma & Resilience',
    description: 'Investigating the mechanisms of trauma processing and the factors that contribute to psychological resilience and post-traumatic growth.',
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&auto=format&fit=crop&q=80',
    link: '#',
    period: '2020 - Present',
    fullDescription: '외상 및 회복탄력성(Trauma & Resilience) 연구는 심각한 심리적 외상(Trauma)을 경험한 후 발생하는 외상 후 스트레스 장애(PTSD)의 발병 기전과, 이에 대항하여 개인을 보호하고 회복으로 이끄는 심리적 완충 요인을 집중적으로 규명합니다. 특히 고통을 넘어 성장을 경험하는 외상 후 성장(PTG, Post-Traumatic Growth) 과정과 수용전념치료(ACT) 및 인지행동적 개입의 치유 메커니즘을 과학적으로 검증합니다.',
    objectives: [
      '외상 기억 재경험과 감정조절 곤란 간의 신경인지적 메커니즘 분석',
      '외상 생존자의 심리적 회복탄력성을 매개하는 보호요인(지지망, 자기자비, 인지유연성) 규명',
      '외상 후 성장(PTG) 촉진을 위한 단계별 임상 심리치료 프로그램 개발 및 효과성 검증'
    ],
    keyTopics: [
      '외상 후 스트레스 장애 (PTSD)',
      '외상 후 성장 (Post-Traumatic Growth)',
      '회복탄력성 (Resilience) 및 심리적 보호요인',
      '수용전념치료 (ACT) 및 인지행동치료'
    ],
    methodology: '구조방정식 모형(SEM), 생태순간평가(EMA, Ecological Momentary Assessment), 임상 시험(RCT) 및 장기 추적 코호트 분석',
    funding: '한국연구재단(NRF) 기본연구지원사업'
  },
  {
    id: 'r3',
    title: 'Suicide Prevention',
    description: 'Researching behavioral indicators and preventive measures for suicide risk reduction in vulnerable populations.',
    imageUrl: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800&auto=format&fit=crop&q=80',
    link: '#',
    period: '2022 - Present',
    fullDescription: '자살 예방(Suicide Prevention) 연구는 심각한 심리적 위기에 처한 고위험군 개인의 행동 지표와 대인관계적 위험 요인을 조기에 포착하고, 실효성 있는 자살 예방 안전망을 구축하는 것을 목표로 합니다. 조인너(Thomas Joiner)의 대인관계 심리학적 자살이론을 한국 문화적 맥락에 적용하여 좌절된 소속감과 짐스러움의 지각을 완화하고 생명존중 문화를 확산하기 위한 근거 기반의 개입 모델을 제시합니다.',
    objectives: [
      '대인관계 심리학적 자살이론 기반 한국형 자살위험 예측 및 선별 모델 수립',
      '응급실 및 지역 정신건강센터 기반 고위험군 사후관리 및 안전계획(Safety Planning) 효과 분석',
      '청소년 및 청년 취약 집단의 언어 패턴 및 온라인 위기 신호 탐지 알고리즘 연구'
    ],
    keyTopics: [
      '대인관계 심리학적 자살 이론',
      '자살 고위험군 조기 경보 지표',
      '안전계획 개입 (Safety Planning Intervention)',
      '응급실 기반 위기 사후관리 체계'
    ],
    methodology: '자연어 처리(NLP) 기반 텍스트 분석, 생존분석(Survival Analysis), 다기관 협력 코호트 역학 조사 및 표준화 척도 타당화',
    funding: '보건복지부 정신건강기술개발사업'
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'p1',
    title: "나는 범죄피해자입니다 - 트라우마 치유 안내서",
    authors: ["유성은", "외"],
    venue: "북하우스 (Book)",
    year: 2025,
    tags: ["Trauma", "Book", "Healing"],
    doi: "https://search.shopping.naver.com/book/catalog/47372863625",
    link: "#"
  },
  {
    id: 'p2',
    title: "주요어 추출방식을 활용한 텍스트 분석 기반 한국 성인의 스트레스 경험목록과 우울 및 불안과의 관계",
    authors: ["문혜주", "신유철", "이성우", "이소정", "오유나", "이우열", "유성은 (S. You)"],
    venue: "한국심리학회지: 임상심리 연구와 실제 (Korean Journal of Clinical Psychology: Research and Practice)",
    year: 2024,
    tags: ["Stress", "Text Analysis", "Depression"],
    doi: "https://doi.org/10.15842/CPKJOURNAL.PUB.10.1.51",
    link: "#"
  },
  {
    id: 'p3',
    title: "자살 시도 계획 수준 및 충동성에 대한 심리사회적 예측 요인: 의사결정나무분석을 이용하여",
    authors: ["김효중", "유성은 (S. You)"],
    venue: "한국심리학회지: 임상 (Korean Journal of Clinical Psychology)",
    year: 2021,
    tags: ["Suicide Prevention", "Impulsivity", "Decision Tree"],
    doi: "https://doi.org/10.6289/JKCP.2021.40.3.177",
    link: "#"
  },
  {
    id: 'p4',
    title: "자살행동의 근거기반치료",
    authors: ["김효중", "유성은 (S. You)"],
    venue: "Korean Journal of Clinical Psychology",
    year: 2019,
    tags: ["Suicide", "Evidence-Based Treatment"],
    doi: "https://scholar.google.co.kr/scholar?q=%EC%9E%90%EC%82%B4%ED%96%89%EB%8F%99%EC%9D%98+%EA%B7%BC%EA%B1%B0%EA%B8%B0%EB%B0%98%EC%B9%98%EB%A3%8C",
    link: "#"
  },
  {
    id: 'p5',
    title: "외상경험자의 탄력성과 자살행동의 관계: 탄력성은 자살행동의 보호요인이 되는가?",
    authors: ["장은량", "유성은 (S. You)"],
    venue: "한국심리학회지: 임상 (Korean Journal of Clinical Psychology)",
    year: 2014,
    tags: ["Trauma", "Resilience", "Suicidal Behavior"],
    doi: "https://doi.org/10.15842/kjcp.2014.33.2.005",
    link: "#"
  },
  {
    id: 'p6',
    title: "완벽주의적 성향, 사회적 지지, 스트레스에 대한 대처방식이 중년 여성의 우울에 미치는 영향",
    authors: ["유성은", "권정혜"],
    venue: "한국심리학회지: 임상 (Korean Journal of Clinical Psychology)",
    year: 1997,
    tags: ["Perfectionism", "Depression", "Middle-aged Women"],
    doi: "https://scholar.google.co.kr/scholar?q=완벽주의적+성향,+사회적+지지,+스트레스에+대한+대처방식이+중년+여성의+우울에+미치는+영향",
    link: "#"
  },
  {
    id: 'p7',
    title: "Social connectedness and mental health before and during the COVID-19 pandemic in a Korean community sample",
    authors: ["Sungeun You", "et al."],
    venue: "PLoS One",
    year: 2023,
    tags: ["COVID-19", "Mental Health", "Social Connectedness"],
    doi: "https://doi.org/10.1371/journal.pone.0292219",
    link: "#"
  },
  {
    id: 'p8',
    title: "Predictive Validity and Cutoff Scores of the Revised Suicide Crisis Inventory in Korean Adults: A One-Year Follow-Up Study",
    authors: ["Sungeun You", "et al."],
    venue: "Psychiatry Investigation",
    year: 2025,
    tags: ["Suicide Crisis", "Assessment", "Korean Adults"],
    doi: "https://doi.org/10.30773/pi.2025.0109",
    link: "#"
  },
  {
    id: 'p9',
    title: "Cross-national presence and sociodemographic correlates of the suicide crisis syndrome",
    authors: ["Megan L. Rogers", "Sungeun You", "et al."],
    venue: "Journal of Affective Disorders",
    year: 2023,
    tags: ["Suicide Crisis Syndrome", "Cross-national"],
    doi: "https://doi.org/10.1016/j.jad.2023.02.076",
    link: "#"
  },
  {
    id: 'p10',
    title: "Protective role of coping flexibility in PTSD and depressive symptoms following trauma",
    authors: ["Sungeun You", "et al."],
    venue: "Personality and Individual Differences",
    year: 2015,
    tags: ["Coping Flexibility", "PTSD", "Depression", "Trauma"],
    doi: "https://doi.org/10.1016/j.paid.2015.03.007",
    link: "#"
  },
  {
    id: 'p11',
    title: "Stressful life events and suicidal behavior in adults with alcohol use disorders: Role of event severity, timing, and type",
    authors: ["Sungeun You", "et al."],
    venue: "Drug and Alcohol Dependence",
    year: 2012,
    tags: ["Stressful Life Events", "Suicidal Behavior", "Alcohol Use Disorders"],
    doi: "https://doi.org/10.1016/j.drugalcdep.2011.07.013",
    link: "#"
  },
  {
    id: 'p12',
    title: "Cutoff scores and predictive validity of the Acute Suicidal Affective Disturbance Inventory (ASADI) for future suicide attempts and suicidal ideation with intent",
    authors: ["Sungeun You", "et al."],
    venue: "Psychiatry Research",
    year: 2026,
    tags: ["ASADI", "Suicide Attempts", "Predictive Validity"],
    doi: "https://doi.org/10.1016/j.psychres.2026.116950",
    link: "#"
  },
  {
    id: 'p13',
    title: "Childhood physical abuse, aggression, and suicide attempts among criminal offenders",
    authors: ["Sungeun You", "Marc T. Swogger", "Sarah Cashman-Brown", "Kenneth R. Conner"],
    venue: "Psychiatry Research",
    year: 2011,
    tags: ["Childhood Abuse", "Aggression", "Criminal Offenders", "Suicide Attempts"],
    doi: "https://doi.org/10.1016/j.psychres.2010.07.036",
    link: "#"
  },
  {
    id: 'p14',
    title: "Stressful life events and depressive symptoms: Influences of gender, event severity, and depression history",
    authors: ["Sungeun You", "Kenneth R. Conner"],
    venue: "Journal of Nervous and Mental Disease",
    year: 2009,
    tags: ["Stressful Life Events", "Depression", "Gender"],
    doi: "https://doi.org/10.1097/NMD.0b013e3181be7841",
    link: "#"
  },
  {
    id: 'p15',
    title: "Emotions and suicidal ideation among depressed women with childhood sexual abuse histories",
    authors: ["Sungeun You", "et al."],
    venue: "Suicide and Life-Threatening Behavior",
    year: 2012,
    tags: ["Childhood Sexual Abuse", "Depression", "Suicidal Ideation"],
    doi: "https://doi.org/10.1111/j.1943-278X.2012.00086.x",
    link: "#"
  },
  {
    id: 'p16',
    title: "Associations Between Long-Term and Near-Term Stressful Life Events, Suicide Crisis Syndrome, and Suicidal Ideation",
    authors: ["Megan L. Rogers", "Sungeun You", "Igor Galynker", "et al."],
    venue: "International Journal of Stress Management",
    year: 2022,
    tags: ["Suicide Crisis Syndrome", "Stressful Life Events", "Suicidal Ideation"],
    doi: "https://doi.org/10.1037/str0000272",
    link: "#"
  },
  {
    id: 'p17',
    title: "How do perceptions of public health measures affect experience of unmet healthcare needs among older Korean adults during COVID-19 pandemic?",
    authors: ["Sungeun You", "et al."],
    venue: "Preventive Medicine Reports",
    year: 2022,
    tags: ["COVID-19", "Public Health", "Older Adults", "Healthcare Needs"],
    doi: "https://doi.org/10.1016/j.pmedr.2022.101735",
    link: "#"
  },
  {
    id: 'p18',
    title: "Comparison of Baseline Characteristics between Community-based and Hospital-based Suicidal Ideators and Its Implications for Tailoring Strategies for Suicide Prevention",
    authors: ["Sungeun You", "Hong Jin Jeon", "Sang Jin Rhee", "Yong Min Ahn", "et al."],
    venue: "Comprehensive Psychiatry",
    year: 2019,
    tags: ["Suicide Prevention", "Suicidal Ideation", "Community vs Hospital"],
    doi: "https://doi.org/10.1016/j.comppsych.2018.11.002",
    link: "#"
  },
  {
    id: 'p19',
    title: "The Revised Suicide Crisis Inventory (SCI-2): Factor Structure, Internal Consistency, and Validity in a Brazilian Sample",
    authors: ["Sungeun You", "et al."],
    venue: "Archives of Suicide Research",
    year: 2023,
    tags: ["Suicide Crisis Inventory", "Assessment", "Brazilian Sample"],
    doi: "https://doi.org/10.1080/13811118.2023.2282658",
    link: "#"
  },
  {
    id: 'p20',
    title: "Psychosocial Support During the COVID-19 Outbreak in Korea: Activities of Multidisciplinary Mental Health Professionals",
    authors: ["Sungeun You", "et al."],
    venue: "Journal of Korean Medical Science",
    year: 2020,
    tags: ["COVID-19", "Psychosocial Support", "Mental Health"],
    doi: "https://doi.org/10.3346/jkms.2020.35.e211",
    link: "#"
  },
  {
    id: 'p21',
    title: "Reactive control in suicide ideators and attempters: An examination of the congruency sequence effect in cognitive and emotional Simon tasks",
    authors: ["Sungeun You", "et al."],
    venue: "PLOS One",
    year: 2023,
    tags: ["Reactive Control", "Suicide Attempts", "Cognitive Flexbility"],
    doi: "https://doi.org/10.1371/journal.pone.0295041",
    link: "#"
  },
  {
    id: 'p22',
    title: "Implications of Increased Trait Impulsivity on Psychopathology and Experienced Stress in the Victims of Early Trauma With Suicidality",
    authors: ["Sungeun You", "et al."],
    venue: "Journal of Nervous and Mental Disease",
    year: 2018,
    tags: ["Trait Impulsivity", "Early Trauma", "Suicidality", "Stress"],
    doi: "https://doi.org/10.1097/NMD.0000000000000884",
    link: "#"
  }
];