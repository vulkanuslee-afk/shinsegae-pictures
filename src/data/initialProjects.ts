import type { Project } from '../types/project';

/**
 * 로컬 원본 폴더(C:\Users\vulka\Desktop\즐거운간호재가요양센터)에서
 * public/assets/rejoice-care/ 로 안전 복사된 자산과 원본 한글 제목 자동 매핑 데이터
 */
export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'rejoice-care-master',
    isSeeded: true,
    clientName: '즐거운간호재가요양센터',
    clientEnglishName: 'REJOICE SENIOR CENTER',
    projectTitle: '동탄·화성 광역 홍보 마스터 기획안',
    subtitle:
      '화성특례시 공식 3대 협약기관 권위 구축 · 법적 위험 제로(Zero) · 반경 20~30km 3040 보호자 타겟 영상 브랜딩',
    category: '통합돌봄 · 방문간호 브랜딩',
    proposalDate: '2026년 12월',
    status: '견적·계약 확인',
    logoAsset: {
      source: 'static',
      url: './assets/rejoice-care/logo.png',
      originalName: 'Gemini_Generated_Image_012b20873ddb724c.png',
    },
    darkLogoAsset: {
      source: 'static',
      url: './assets/rejoice-care/logo_dark.png',
      originalName: 'Gemini_Generated_Image_131210daa357d1de.png',
    },
    summary: {
      coreObjective:
        '동탄 거점 반경 최대 30km(화성·수원·오산·용인·평택) 광역권의 30~40대 보호자 결정층에게 화성특례시 공식 3대 협약기관의 공신력과 노인전문간호사 원스톱 케어를 45초 숏폼·블로그·메타 광고로 각인시켜 실제 전화·카톡 상담 문의로 연결합니다.',
      targetArea: '동탄 장지동 거점 반경 20~30km 광역 (화성·수원·오산·용인·평택)',
      targetAudience: '부모님 퇴원·돌봄을 결정하는 30~40대 자녀 세대(보호자)',
      keyStrengths: [
        {
          label: '화성특례시 공식 3대 협약기관',
          detail:
            '간호요양 원스톱패키지 수행기관 — 장기요양 등급자 50만 원 추가 지원, 등급외·퇴원 공백기 100만 원 한도 지원 연계',
        },
        {
          label: '노인전문간호사 + 요양보호사 107명',
          detail:
            '문형진 센터장 직접 관리 · 2024년 정기평가 B등급 · 간호·요양·목욕 한 기관 원스톱 실시간 소통 체계',
        },
        {
          label: '노인장기요양보험법 100% 준수',
          detail:
            '자극적 최저가·무료 홍보 차단, 2027년 1월 개정 법정 수가(60분 66,840원) 및 표준 면책 문구 기재, 어르신 초상권 비노출 원칙',
        },
      ],
      complianceNote:
        '관공서·지자체 정책 홍보 30회 이상 수상 노하우를 바탕으로 노인장기요양보험법 및 인스타그램 심사 규정을 100% 준수하여 제작합니다.',
      regularPriceSummary: '월 150만 원',
      pilotPriceSummary: '월 70만 원',
      adSpendNotice:
        '메타(인스타그램) 광고비 실비 별도 · 대행 수수료 0원, 센터 사업자 카드 직접 결제(월 15~30만 원 권장)',
      monthlyDeliverables: [
        {
          category: '숏폼 영상 제작 (9:16)',
          regularScope: '월 4편 기획·촬영·편집 + 3개 채널 배포',
          pilotScope: '월 2~4편 제작 + 인스타·유튜브·네이버 클립 동시 등록',
        },
        {
          category: '네이버 블로그 복구·운영',
          regularScope: '주 1~2회 검색 키워드 콘텐츠 발행',
          pilotScope: '과거 중복글 정리·재가동 + 영상 연동 주 1회(월 4편) 발행',
        },
        {
          category: '인스타그램 광역 광고 세팅',
          regularScope: '반경 20~30km 타겟 세팅 · 월간 성과 리포트',
          pilotScope: '반경 20~30km 광역 세팅 · 주간 최적화 및 월간 결과 보고서',
        },
        {
          category: '제작·운영 대행료 (VAT 별도)',
          regularScope: '정상가 월 150만 원',
          pilotScope: '파일럿 특별가 월 70만 원 (3개월 파트너십 기준)',
        },
      ],
      packages: [
        {
          id: 'pkg-a',
          name: 'A. AI 결합 테스트형',
          badge: '초상권 걱정 제로 · 첫 테스트 추천',
          regularPrice: '정상가 120만 원',
          pilotPrice: '특별가 1회 50~60만 원',
          adBudgetNote: '인스타 광고비 월 15~30만 원 실비 별도',
          highlights: [
            '최초 1회 센터 방문(30분) + AI 상황 재연 결합',
            '45초 숏폼 영상 4편 제작 및 3개 채널 동시 등록',
            '반경 20~30km 광역 인스타 광고 세팅 및 2주 관리',
          ],
        },
        {
          id: 'pkg-b',
          name: 'B. 전체 현장 촬영형',
          badge: '견적 확정 · 최고의 현장 생생함',
          regularPrice: '정상가 150만 원',
          pilotPrice: '확정가 1회 80만 원',
          adBudgetNote: '인스타 광고비 월 15~30만 원 실비 별도',
          highlights: [
            '조명·마이크 풀 세팅 센터 출장 촬영',
            '45초 숏폼 영상 4편 제작 및 3개 채널 동시 등록',
            '반경 20~30km 광역 인스타 광고 세팅 및 2주 관리',
          ],
          isRecommended: true,
        },
        {
          id: 'pkg-c',
          name: 'C. 실속 정기 관리형',
          badge: '3개월 파일럿 파트너십',
          regularPrice: '정상가 월 150만 원',
          pilotPrice: '파일럿 특별가 월 70만 원',
          adBudgetNote: '인스타 광고비 월 20~30만 원 실비 별도',
          highlights: [
            '월 짧은 영상 2~4편 제작 및 인스타·유튜브·클립 동시 등록',
            '영상 연동 네이버 블로그 주 1회(월 4편) 검색 최적화 발행',
            '인스타그램 광역 광고 운영 관리 및 월간 결과 보고서',
          ],
        },
      ],
      timeline: [
        {
          step: '미팅 당일',
          title: '방향 확정 · 자료 확보',
          detail: '패키지 및 촬영일 확정 · 화성시 협약서/지정서 및 센터 내부 사진 확보',
        },
        {
          step: '1 ~ 2일 차',
          title: '촬영 및 숏폼 4편 완성',
          detail: '간호 유니폼·사원증 세팅 촬영(또는 30분 촬영+AI 결합) · 편당 수정 2회',
        },
        {
          step: '3 ~ 4일 차',
          title: '블로그 정비 · 광역 광고 개시',
          detail: '과거 중복글 비공개 및 신규 글 발행 · 네이버 지도 최신화 · 반경 20~30km 광고 시작',
        },
        {
          step: '14일 차',
          title: '2주 성과 점검 및 확장',
          detail: '노출·클릭·전화/카톡 문의 분석 → 고효율 소재 예산 집중 및 정기 운영 협의',
        },
      ],
    },
    pdfDocuments: [
      {
        id: 'rejoice-doc-01',
        title: '즐거운재가간호요양센터 SNS·영상 브랜딩 기획안 (1)',
        shortLabel: '마스터 브랜딩 기획안',
        category: '핵심 제안서',
        fileSizeLabel: '2.42 MB',
        description:
          '현황 분석, 타 센터 비교, 법적 위험 제로 원칙, 20~30km 광역 광고 전략, 패키지 단가표 및 14일 실행 일정(총 5페이지)',
        asset: {
          source: 'static',
          url: './assets/rejoice-care/doc_01.pdf',
          originalName: '즐거운재가간호요양센터 SNS·영상 브랜딩 기획안 (1).pdf',
        },
      },
      {
        id: 'rejoice-doc-02',
        title: '즐거운재가간호요양센터 숏폼 4편 촬영·편집 콘티',
        shortLabel: '숏폼 4편 콘티',
        category: '제작 콘티',
        fileSizeLabel: '1.29 MB',
        description:
          'AI 재연 + 센터장 실사 하이브리드 9:16 숏폼 4편(퇴원 막막함·화성시 3곳 혜택·2027년 비용·전문 간호) 상세 타임코드 콘티',
        asset: {
          source: 'static',
          url: './assets/rejoice-care/doc_02.pdf',
          originalName: '즐거운재가간호요양센터 숏폼 4편 촬영·편집 콘티.pdf',
        },
      },
      {
        id: 'rejoice-doc-03',
        title: '촬영용 간호 유니폼·사원증 세팅 가이드',
        shortLabel: '유니폼·사원증 가이드',
        category: '촬영 가이드',
        fileSizeLabel: '1.06 MB',
        description:
          '의료 전문성과 공신력을 극대화하는 네이비 스크럽 유니폼, 센터 사원증, 배경 협약서 배치 등 현장 촬영 준비 가이드',
        asset: {
          source: 'static',
          url: './assets/rejoice-care/doc_03.pdf',
          originalName: '촬영용 간호 유니폼·사원증 세팅 가이드.pdf',
        },
      },
      {
        id: 'rejoice-doc-04',
        title: '영상 제작 및 SNS 마케팅 대행 간이 계약서',
        shortLabel: '간이 계약서',
        category: '계약 서류',
        fileSizeLabel: '0.76 MB',
        description:
          '확정 제공 물량, 대행료 및 광고비 실비 별도 구분, 수정 범위(편당 2회), 정산 기준을 명시한 간이 계약서 초안',
        asset: {
          source: 'static',
          url: './assets/rejoice-care/doc_04.pdf',
          originalName: '영상 제작 및 SNS 마케팅 대행 간이 계약서.pdf',
        },
      },
    ],
    sampleVideos: [
      {
        id: 'rejoice-video-01',
        title: '즐거운재가간호요양센터 스토리보드1',
        headline: '[샘플 01] 보호자 공감 · 방문간호 절차 원스톱 스토리보드',
        planningPoints: [
          '초반 3~6초 훅: 퇴원 후 막막함을 느끼는 3040 보호자 현실 고민에 즉각 공감 유도',
          'AI 상황 재연 컷과 깔끔한 자막 전환으로 어르신 초상권·자택 노출 리스크 원천 차단',
          '후반부 센터 공신력(화성특례시 협약·원스톱 안내)과 상담 전화 CTA 자연 연결',
        ],
        productionTags: ['9:16 숏폼', 'AI 재연 + 실사 하이브리드', '초상권 제로', '릴스·쇼츠·클립'],
        fileSizeLabel: '73.38 MB',
        aspectRatio: '9:16',
        asset: {
          source: 'static',
          url: './assets/rejoice-care/video_01.mp4',
          originalName: '즐거운재가간호요양센터 스토리보드1.mp4',
        },
      },
      {
        id: 'rejoice-video-02',
        title: '즐거운재가간호요양센터스토리보드2',
        headline: '[샘플 02] 화성특례시 혜택 · 전문 방문간호 신뢰 구축 스토리보드',
        planningPoints: [
          '화성특례시 공식 3대 협약기관의 독점 지원 혜택과 전문 간호 차별화 포인트 시각화',
          '복잡한 장기요양 제도와 비용 구조를 3040 보호자가 한눈에 이해하는 모션 자막 구성',
          '노인장기요양보험법 표준 안내 기준을 준수한 신뢰감 있는 톤앤매너 설계',
        ],
        productionTags: ['9:16 숏폼', '신뢰 브랜딩형', '법령 준수', '광역 광고 소재'],
        fileSizeLabel: '96.45 MB',
        aspectRatio: '9:16',
        asset: {
          source: 'static',
          url: './assets/rejoice-care/video_02.mp4',
          originalName: '즐거운재가간호요양센터스토리보드2.mp4',
        },
      },
    ],
    referenceImages: [
      {
        id: 'rejoice-img-01',
        title: 'Gemini_Generated_Image_012b20873ddb724c',
        caption: '브랜드 로고 시안 (라이트 배경 · 카드/문서 표지용)',
        variant: 'light',
        asset: {
          source: 'static',
          url: './assets/rejoice-care/logo.png',
          originalName: 'Gemini_Generated_Image_012b20873ddb724c.png',
        },
      },
      {
        id: 'rejoice-img-02',
        title: 'Gemini_Generated_Image_131210daa357d1de',
        caption: '브랜드 로고 시안 (다크 네이비 배경 · 영상 엔딩/헤더용)',
        variant: 'dark',
        asset: {
          source: 'static',
          url: './assets/rejoice-care/logo_dark.png',
          originalName: 'Gemini_Generated_Image_131210daa357d1de.png',
        },
      },
    ],
    createdAt: '2026-12-17T00:00:00.000Z',
    updatedAt: '2026-12-17T00:00:00.000Z',
  },
];
