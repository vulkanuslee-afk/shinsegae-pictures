export type FilmFormat = '16:9' | '9:16';
export type FilmTopic = '정책·도시 브랜딩' | '관광·로컬 투어' | '다큐·스토리텔링';

export interface FilmographyItem {
  id: string;
  title: string;
  originalFileName: string;
  regionOrClient: string;
  topic: FilmTopic;
  format: FilmFormat;
  resolutionBadge: string;
  duration: string;
  summary: string;
  productionTags: string[];
  videoUrl: string;
  thumbnailUrl: string;
}

export const FILMOGRAPHY_CAPABILITIES = [
  {
    title: '지자체 · 공공 정책 홍보',
    desc: '화성·서울·송파·금천·남양주 등 행정 규정과 법적 기준을 철저히 준수하는 신뢰형 정책 콘텐츠',
    badge: '공공 · 정책',
  },
  {
    title: '4K 가로형 시네마틱 · 드론',
    desc: '16:9 와이드 4K 시네마틱·항공 드론·한영 자막 다큐멘터리까지 방송급 퀄리티로 직접 촬영',
    badge: '16:9 4K · 드론',
  },
  {
    title: '9:16 고전환 숏폼 · 릴스',
    desc: '초반 3초 시선 집중 훅, 속도감 있는 트랜지션, 모바일 최적화 자막으로 높은 완시청률 구현',
    badge: '9:16 숏폼',
  },
  {
    title: '드라마 · 레트로 · 스토리텔링',
    desc: '흑백 감성 단편, 인문 스토리, 지역 관광, AI 상황 재연까지 브랜드 성격에 맞춘 맞춤 연출',
    badge: '맞춤 스토리',
  },
];

export const FILMOGRAPHY_ITEMS: FilmographyItem[] = [
  {
    id: 'film-01',
    title: '백만 화성',
    originalFileName: '이현민_백만화성.mp4',
    regionOrClient: '화성특례시',
    topic: '정책·도시 브랜딩',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '1:00',
    summary:
      '백만 특례시로 도약하는 화성의 야경 드론쇼와 도시 활력을 생동감 있는 리듬으로 담아낸 지역 브랜딩 숏폼',
    productionTags: ['드론쇼 현장촬영', '도시 브랜딩', '화성시', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_01.mp4',
    thumbnailUrl: './assets/filmography/thumb_01.jpg',
  },
  {
    id: 'film-03',
    title: '강화, 다시 열리는 땅',
    originalFileName: '강화다시열리는땅_이현민.mp4',
    regionOrClient: '인천 강화군',
    topic: '다큐·스토리텔링',
    format: '16:9',
    resolutionBadge: '4K 16:9',
    duration: '2:00',
    summary:
      '역사와 자연이 공존하는 강화의 서사를 4K 와이드 시네마틱 구도와 깊이 있는 색보정으로 완성한 지역 홍보 필름',
    productionTags: ['16:9 가로형', '4K 시네마틱', '역사·문화', '기관 홍보필름'],
    videoUrl: './assets/filmography/film_03.mp4',
    thumbnailUrl: './assets/filmography/thumb_03.jpg',
  },
  {
    id: 'film-04',
    title: '서울을 잡았지',
    originalFileName: '1서울을 잡았치 완성본.mp4',
    regionOrClient: '서울특별시',
    topic: '정책·도시 브랜딩',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '0:59',
    summary:
      '기후동행카드 등 시민이 바로 체감하는 서울시 핵심 정책 혜택을 직관적인 연출과 모션 자막으로 쉽게 풀어낸 정책 홍보 숏폼',
    productionTags: ['서울 정책홍보', '정보 전달형', '생활 혜택', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_04.mp4',
    thumbnailUrl: './assets/filmography/thumb_04.jpg',
  },
  {
    id: 'film-05',
    title: '남양주, 어? 이런 데가 있었어?',
    originalFileName: '남양주이현민완성본.mp4',
    regionOrClient: '남양주시',
    topic: '관광·로컬 투어',
    format: '9:16',
    resolutionBadge: '4K 9:16',
    duration: '1:00',
    summary:
      '4K 세로형 초고화질 촬영과 속도감 있는 스피드 램프·트랜지션으로 숨은 명소를 유쾌하게 소개하는 바이럴 숏폼',
    productionTags: ['4K 세로형', '스피드 트랜지션', '바이럴 릴스', '로컬 투어'],
    videoUrl: './assets/filmography/film_05.mp4',
    thumbnailUrl: './assets/filmography/thumb_05.jpg',
  },
  {
    id: 'film-06',
    title: '굿 시티, 금천',
    originalFileName: '굿시티_금천_이현민.mp4',
    regionOrClient: '서울 금천구',
    topic: '정책·도시 브랜딩',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '1:00',
    summary:
      '도심 속 살기 좋은 금천의 변화와 인프라를 세련된 컷 편집과 경쾌한 템포로 전달한 지자체 브랜딩 숏폼',
    productionTags: ['지자체 홍보', '도시 라이프', '모션 자막', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_06.mp4',
    thumbnailUrl: './assets/filmography/thumb_06.jpg',
  },
  {
    id: 'film-07',
    title: '하하호호 송파',
    originalFileName: '하하호호송파이현민.mov',
    regionOrClient: '서울 송파구',
    topic: '정책·도시 브랜딩',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '1:15',
    summary:
      '가족과 이웃이 함께 웃는 송파의 일상과 지역 문화 공간을 따뜻한 시선으로 담아낸 주민 공감형 홍보 숏폼',
    productionTags: ['가족·생활 공감', '지자체 브랜딩', '친근한 톤', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_07.mp4',
    thumbnailUrl: './assets/filmography/thumb_07.jpg',
  },
  {
    id: 'film-08',
    title: '한 끼의 연대가 만든 문화의 집, ACC',
    originalFileName: '한 끼의 연대가 만든 문화의 집 ACC_이현민.mp4',
    regionOrClient: '국립아시아문화전당 (ACC)',
    topic: '다큐·스토리텔링',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '1:00',
    summary:
      '주먹밥 한 끼에 담긴 연대의 기억을 1인칭 감성 스토리텔링으로 풀어내 공간의 의미를 각인시킨 문화 기관 숏폼',
    productionTags: ['인문 스토리텔링', '공공 문화기관', '감동 연출', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_08.mp4',
    thumbnailUrl: './assets/filmography/thumb_08.jpg',
  },
  {
    id: 'film-09',
    title: '제물포 로망스',
    originalFileName: '제물포_로망쓰_이현민_수정본.mp4',
    regionOrClient: '인천 제물포',
    topic: '다큐·스토리텔링',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '0:55',
    summary:
      '1883년 개항장의 정취를 흑백 모노톤 필름 룩과 축음기 사운드 연출로 구현한 드라마틱 레트로 숏폼',
    productionTags: ['흑백 시네마틱', '레트로 드라마', '사운드 디자인', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_09.mp4',
    thumbnailUrl: './assets/filmography/thumb_09.jpg',
  },
  {
    id: 'film-10',
    title: '달콤 상주',
    originalFileName: '달콤상주__이현민.mp4',
    regionOrClient: '경북 상주시',
    topic: '관광·로컬 투어',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '1:00',
    summary:
      '상주만의 특색 있는 매력과 감성 스폿을 다채로운 색감과 경쾌한 편집으로 녹여낸 지역 관광 홍보 숏폼',
    productionTags: ['지역 특색 브랜딩', '컬러 그레이딩', '관광 홍보', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_10.mp4',
    thumbnailUrl: './assets/filmography/thumb_10.jpg',
  },
  {
    id: 'film-11',
    title: '대구 여행길',
    originalFileName: '대구여행길클린본.mp4',
    regionOrClient: '대구광역시',
    topic: '관광·로컬 투어',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '1:01',
    summary:
      '도심과 자연을 잇는 대구의 대표 여행 코스를 깔끔한 동선 연출과 클린 영상미로 정리한 트래블 숏폼',
    productionTags: ['여행 코스 가이드', '짐벌 워킹샷', '로컬 투어', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_11.mp4',
    thumbnailUrl: './assets/filmography/thumb_11.jpg',
  },
  {
    id: 'film-12',
    title: '땡큐 양양',
    originalFileName: '땡큐양양_이현민.mp4',
    regionOrClient: '강원 양양군',
    topic: '관광·로컬 투어',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '1:00',
    summary:
      '동해 바다와 양양의 자유로운 감성을 시원한 구도와 트렌디한 컷 구성으로 표현한 힐링 여행 숏폼',
    productionTags: ['힐링 감성', '여행 릴스', '트렌디 편집', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_12.mp4',
    thumbnailUrl: './assets/filmography/thumb_12.jpg',
  },
  {
    id: 'film-13',
    title: '바라던 바다',
    originalFileName: '바라던 바다.mp4',
    regionOrClient: '해양 감성 필름',
    topic: '관광·로컬 투어',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '1:00',
    summary:
      '노을빛 바다와 교량을 드론 항공뷰로 유려하게 포착해 보는 이의 마음을 사로잡는 감성 브랜딩 숏폼',
    productionTags: ['드론 항공뷰', '선셋 색보정', '감성 필름', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_13.mp4',
    thumbnailUrl: './assets/filmography/thumb_13.jpg',
  },
  {
    id: 'film-14',
    title: '한 번 더, 여수',
    originalFileName: '한번더여수.mp4',
    regionOrClient: '전남 여수시',
    topic: '관광·로컬 투어',
    format: '9:16',
    resolutionBadge: 'FHD 9:16',
    duration: '0:40',
    summary:
      '다시 찾고 싶은 여수의 풍경과 여운을 40초 안에 압축해 높은 완시청률을 이끌어내는 임팩트 관광 숏폼',
    productionTags: ['40초 임팩트', '관광 브랜딩', '압축 스토리', '9:16 숏폼'],
    videoUrl: './assets/filmography/film_14.mp4',
    thumbnailUrl: './assets/filmography/thumb_14.jpg',
  },
];
