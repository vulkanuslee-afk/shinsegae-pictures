import type { Project } from '../types/project';

/**
 * 즐거운재가간호요양센터 계약 전 검토용 최종 픽스 제안서 & 온라인 마케팅 대행 계약서 데이터
 */
export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'rejoice-care-master',
    isSeeded: true,
    clientName: '즐거운재가간호요양센터',
    clientEnglishName: 'REJOICE SENIOR CENTER',
    projectTitle: '광역 디지털 마케팅 및 치매 인지재활 브랜딩 제안',
    subtitle:
      '2026 경기도 통합돌봄도시 시범사업 수행기관 × 서울대 의대 연구진 개발 태블릿 인지훈련 기반 차별화 전략 (3개월 파일럿)',
    category: '치매 인지재활 · 광역 마케팅',
    proposalDate: '2026년 12월 18일',
    status: '계약 전 검토',
    logoAsset: {
      source: 'static',
      url: './assets/rejoice-care/logo.png',
      originalName: 'logo.png',
    },
    darkLogoAsset: {
      source: 'static',
      url: './assets/rejoice-care/logo_dark.png',
      originalName: 'logo_dark.png',
    },
    summary: {
      coreObjective:
        '화성시가 선정한 원스톱패키지 수행기관이자 요양보호사 107명 규모의 대형 전문 센터이지만, 7.5개월간 블로그 공백으로 신규 문의 통로가 끊긴 상태입니다. 일반 재활이 아닌 "치매 전문 인지재활" 메인 포지셔닝과 차량 15~45분권 핵심 4거점 멀티핀 광고, 3개월 48편 집중 블로그 복구로 실제 상담 문의를 확보합니다.',
      targetArea: '동탄 장지동 거점 차량 15~45분권 핵심 4거점 (화성·수원·용인·평택)',
      targetAudience: '부모님 돌봄을 결정하는 35~54세 자녀 세대 (여성 집중)',
      heroMetrics: [
        {
          label: '화성시 원스톱패키지',
          value: '수행기관',
          note: '화성시 협약 3개 기관 중 1곳 (2026.4)',
          tone: 'navy',
        },
        {
          label: '요양보호사 규모',
          value: '107명',
          note: '동탄·화성권 대형 전문 센터',
          tone: 'blue',
        },
        {
          label: '블로그 3개월 복구',
          value: '총 48편',
          note: '7.5개월 공백 → 주 5·4·3회 집중 발행',
          tone: 'gold',
        },
        {
          label: '3개월 파일럿 대행비',
          value: '월 80만 원',
          note: 'VAT 별도 (정상가 150만 원 대비 할인)',
          tone: 'rose',
        },
      ],
      keyStrengths: [
        {
          label: '서울대 의대 연구진 개발 태블릿 인지훈련',
          detail:
            '서울대 의대 연구진이 개발한 인지훈련 태블릿·어플을 치매전문 요양보호사의 인지활동형 방문요양에 접목한 과학적·체계적 인지 자극 프로그램',
        },
        {
          label: '화성특례시 간호요양 원스톱패키지 수행기관',
          detail:
            '2026 경기도 통합돌봄도시 시범사업(총사업비 1억 8,800만 원, 150명 대상) 협약 3개 기관 중 1곳 — 장기요양 1~5등급 방문간호 1인 50만 원 추가 지원, 등급 외 A·B 및 급성기 퇴원환자 1인 100만 원 한도 지원',
        },
        {
          label: '통합 케어 시스템 (한 기관 원스톱 연계)',
          detail:
            '방문간호 · 방문요양 · 방문목욕을 한 기관에서 연계해 실시간 상태 공유와 골든타임 확보',
        },
      ],
      complianceNote:
        '노인장기요양보험법(제35조 제5·6항 본인부담금 면제·감경 및 수급자 유인 금지), 의료법, 표시·광고법 및 메타 광고 정책을 전 콘텐츠 게시 전 사전 검수합니다. 어르신 얼굴은 서면 동의 시에만 노출하며 기본 구도는 손·태블릿·교구 중심으로 촬영합니다.',
      legalStandardNotice:
        '본인부담금은 법령이 정한 기준(재가급여 일반 15%, 감경 9%·6%, 기초생활수급자 면제)에 따라 정해지며, 실제 감경 여부는 국민건강보험공단 기준에 따릅니다.',
      regularPriceSummary: '월 150만 원',
      pilotPriceSummary: '월 80만 원',
      adSpendNotice:
        '메타(인스타그램) 광고비는 대행사 마진 0%로 센터 명의 결제수단으로 메타에 직접 결제합니다. 권장 월 30만 원 (최소 15만 원 이상 범위 조정 가능)',
      costBreakdown: {
        agencyFee: '월 80만 원',
        agencyVatNote: '부가가치세 8만 원 별도 · 정상가 월 150만 원 대비 특별가',
        monthlyWithVat: '월 88만 원 (VAT 포함)',
        total3Months: '3개월 총액 264만 원 (VAT 포함)',
        adSpend: '월 30만 원 권장 (최소 15만 원~)',
        combinedMonthly: '월 합계 110만 원 (대행비 VAT 별도)',
      },
      targetHubs: [
        {
          rank: 1,
          region: '화성 동탄1·2신도시 + 오산 세교',
          distance: '5~7km',
          reason: '3049 여성 밀도 1위(19.44%), 화성 통합돌봄 직결',
        },
        {
          rank: 2,
          region: '수원 영통·광교신도시',
          distance: '18.9km',
          reason: '고소득 맞벌이 밀집, 태블릿 인지재활 고반응',
        },
        {
          rank: 3,
          region: '용인 기흥(동백·구성)·수지(죽전·성복)',
          distance: '16~23km',
          reason: '고령인구 13.8만 명 초대형 배후 수요',
        },
        {
          rank: 4,
          region: '평택 고덕신도시·지제역 권역',
          distance: '18.6km',
          reason: '남동탄 역방향 정체 적음, 평택 고령 9.5만 명 배후',
        },
      ],
      excludedRegions: [
        '화성 서부 (만세구)',
        '안성시',
        '용인 처인구 외곽',
        '평택 서부 (안중·포승)',
        '성남 분당 북부',
      ],
      adSimulation: {
        budget: '월 30만 원',
        reach: '약 1만 명 (1인당 평균 2.5회)',
        inquiries: '월 10건 목표 (5~15건)',
        impressions: '21,000~37,000회',
        clicks: '250~500회',
        note: '핵심 4거점 멀티핀 기준 보수 추정치(CPM 8,000~14,000원, CPC 600~1,200원, 클릭 대비 문의 전환 2~3%). 첫 2주 실제 단가 확인 후 목표 재조정.',
      },
      blogRoadmap: [
        {
          month: '1개월차',
          stage: '점화기',
          count: '20편',
          cadence: '주 5회 발행',
          focus: '7.5개월 휴면 공백 깨우기 + 경쟁 적은 세부 키워드 선점',
          keywords: ['동탄 욕창 방문간호', '동탄 소변줄 교체', '위루관', '장지동 방문요양', '등급 전 돌봄 공백'],
        },
        {
          month: '2개월차',
          stage: '확장기',
          count: '16편',
          cadence: '주 4회 발행',
          focus: '블로그 지수 상승 후 중형 지역·비용 키워드 공략',
          keywords: ['동탄2신도시 방문간호', '화성 방문간호 비용', '본인부담금', '동탄 방문요양 추천'],
        },
        {
          month: '3개월차',
          stage: '상위 점유',
          count: '12편',
          cadence: '주 3회 발행',
          focus: '메인 키워드 상위권 진입 목표 + 네이버 플레이스·클립 유입 결합',
          keywords: ['동탄 방문간호', '동탄 방문요양'],
        },
      ],
      monthlyDeliverables: [
        {
          category: '인스타그램 콘텐츠',
          regularScope: '월 8개 · 주 2회 (화·금)',
          pilotScope:
            '릴스 4편 + 카드뉴스 4편 (센터장·간호사 실사 출연, 태블릿 인지훈련 시연 · 릴스는 인스타·유튜브 쇼츠·네이버 클립·틱톡 동시 배포)',
        },
        {
          category: '현장 방문 촬영',
          regularScope: '월 1회 (출장비 별도 없음)',
          pilotScope: '월 1회 센터 방문 촬영 및 케어 서비스 사례 방문 촬영',
        },
        {
          category: '네이버 블로그 운영',
          regularScope: '3개월 총 48편 (편당 1,500자 이상)',
          pilotScope: '1개월차 20편(주 5회) · 2개월차 16편(주 4회) · 3개월차 12편(주 3회) · 고유 사진·파일명·장소 태그 최적화',
        },
        {
          category: '인스타그램 광역 광고',
          regularScope: '상시 운영 · 2주 단위 점검',
          pilotScope: '차량 15~45분권 4거점 멀티핀 · 35~54세 남녀 타겟 · 월간 성과 리포트 제출',
        },
        {
          category: '법령·초상권 사전 검수',
          regularScope: '전 콘텐츠 게시 전 검수',
          pilotScope: '노인장기요양보험법·의료법·메타 광고 정책 준수 및 초상권 서면 동의서 양식 제공',
        },
      ],
      packages: [],
      timeline: [
        {
          step: '매월 1회',
          title: '센터·케어 현장 촬영',
          detail: '센터장·간호사 실사 출연 및 태블릿 인지훈련·현장 사례 방문 촬영 (출장비 포함)',
        },
        {
          step: '매주 화·금',
          title: '릴스·카드뉴스 게시',
          detail: '주 2회 인스타그램 게시 + 릴스는 유튜브 쇼츠·네이버 클립·틱톡 동시 배포',
        },
        {
          step: '2주마다',
          title: '광고 성과 점검',
          detail: '4거점 멀티핀 단가·반응 분석 후 효율 높은 소재로 예산 집중 최적화',
        },
        {
          step: '매월 말',
          title: '월간 성과 리포트',
          detail: '노출·도달·클릭·상담 문의, 블로그 발행 현황 및 다음 달 개선안 보고',
        },
      ],
    },
    pdfDocuments: [
      {
        id: 'rejoice-proposal-final',
        title: '즐거운재가간호요양센터 광역 디지털 마케팅 및 치매 인지재활 브랜딩 제안서',
        shortLabel: '마케팅 제안서 (9p)',
        category: '계약 전 검토 제안서',
        fileSizeLabel: '276 KB',
        description:
          '차별화 포지셔닝(서울대 태블릿 인지훈련·화성시 원스톱패키지), 월간 제공 내역(플랜 B), 반경 30km 4거점 멀티핀 타겟, 블로그 3개월 48편 전략, 비용 구조 및 법령 안전 기준 (총 9페이지)',
        asset: {
          source: 'static',
          url: './assets/rejoice-care/proposal.pdf',
          originalName: '즐거운재가간호요양센터_마케팅제안서_신세계픽쳐스.pdf',
        },
      },
      {
        id: 'rejoice-contract-final',
        title: '온라인 마케팅 대행 계약서 (3개월 파일럿 · 별첨 포함)',
        shortLabel: '대행 계약서 (4p)',
        category: '계약서 초안',
        fileSizeLabel: '129 KB',
        description:
          '계약 기간(3개월 파일럿), 업무 범위, 대금(월 80만 원 VAT 별도 / 3개월 264만 원 VAT 포함), 광고비 분리 결제, 확인·승인(3영업일·수정 2회), 초상권·법령 준수 및 별첨 월간 제공 내역 (총 4페이지)',
        asset: {
          source: 'static',
          url: './assets/rejoice-care/contract.pdf',
          originalName: '즐거운재가간호요양센터_마케팅대행계약서_신세계픽쳐스.pdf',
        },
      },
    ],
    sampleVideos: [],
    referenceImages: [],
    createdAt: '2026-12-18T00:00:00.000Z',
    updatedAt: '2026-12-18T00:00:00.000Z',
  },
];
