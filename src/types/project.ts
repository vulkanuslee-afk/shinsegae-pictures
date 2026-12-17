export type AssetRef =
  | {
      source: 'static';
      url: string;
      originalName?: string;
    }
  | {
      source: 'idb';
      blobKey: string;
      mimeType: string;
      originalName?: string;
    };

export interface PdfDocumentItem {
  id: string;
  /** 실제 원본 한글 파일명(확장자 제외) 매핑 */
  title: string;
  /** 상단 전환 칩용 짧은 라벨 */
  shortLabel: string;
  category: string;
  fileSizeLabel: string;
  description?: string;
  asset: AssetRef;
}

export interface SampleVideoItem {
  id: string;
  /** 실제 원본 한글 파일명(확장자 제외) 매핑 */
  title: string;
  /** 프레젠테이션용 헤드라인 */
  headline: string;
  /** 기획 포인트 목록 */
  planningPoints: string[];
  /** 제작 방식 태그 */
  productionTags: string[];
  fileSizeLabel: string;
  aspectRatio?: '9:16' | '16:9';
  asset: AssetRef;
}

export interface ReferenceImageItem {
  id: string;
  title: string;
  caption: string;
  variant?: 'light' | 'dark';
  asset: AssetRef;
}

export interface PricingPackage {
  id: string;
  name: string;
  badge: string;
  regularPrice: string;
  pilotPrice: string;
  adBudgetNote: string;
  highlights: string[];
  isRecommended?: boolean;
}

export interface ProjectSummary {
  coreObjective: string;
  targetArea: string;
  targetAudience: string;
  keyStrengths: {
    label: string;
    detail: string;
  }[];
  complianceNote: string;
  regularPriceSummary: string;
  pilotPriceSummary: string;
  adSpendNotice: string;
  monthlyDeliverables: {
    category: string;
    regularScope: string;
    pilotScope: string;
  }[];
  packages: PricingPackage[];
  timeline: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export interface Project {
  id: string;
  isSeeded?: boolean;
  clientName: string;
  clientEnglishName?: string;
  projectTitle: string;
  subtitle: string;
  category: string;
  proposalDate: string;
  status: '제안 준비' | '파일럿 협의' | '견적·계약 확인' | '진행 중' | '완료';
  logoAsset?: AssetRef;
  darkLogoAsset?: AssetRef;
  summary: ProjectSummary;
  pdfDocuments: PdfDocumentItem[];
  sampleVideos: SampleVideoItem[];
  referenceImages: ReferenceImageItem[];
  createdAt: string;
  updatedAt: string;
}

export type MainRoute = 'home' | 'detail' | 'editor' | 'filmography';
export type DetailTab = 'summary' | 'pdf' | 'video';
