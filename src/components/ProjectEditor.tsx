import React, { useState } from 'react';
import {
  Save,
  ArrowLeft,
  Upload,
  FileText,
  Film,
  Image as ImageIcon,
  Trash2,
  ArrowUp,
  ArrowDown,
  Plus,
  Loader2,
  CheckCircle2,
} from 'lucide-react';
import type {
  AssetRef,
  PdfDocumentItem,
  Project,
  ReferenceImageItem,
  SampleVideoItem,
} from '../types/project';
import { formatBytes, storeBlobFile, stripExtension } from '../storage/db';
import { useAssetUrl } from '../hooks/useAssetUrl';

interface ProjectEditorProps {
  initialProject?: Project | null;
  onSave: (project: Project) => Promise<void>;
  onCancel: () => void;
}

function createEmptyProject(): Project {
  const now = new Date().toISOString();
  const ym = `${new Date().getFullYear()}년 ${new Date().getMonth() + 1}월`;
  return {
    id: `proj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    isSeeded: false,
    clientName: '',
    projectTitle: '',
    subtitle: '',
    category: 'SNS · 숏폼 영상 브랜딩',
    proposalDate: ym,
    status: '제안 준비',
    summary: {
      coreObjective: '',
      targetArea: '',
      targetAudience: '',
      keyStrengths: [
        { label: '핵심 차별화 포인트 1', detail: '' },
      ],
      complianceNote: '관련 업종 광고 심의 및 초상권 규정을 준수하여 안전하게 제작합니다.',
      regularPriceSummary: '월 150만 원',
      pilotPriceSummary: '월 70만 원',
      adSpendNotice: '메타(인스타그램) 광고비 실비 별도 · 클라이언트 사업자 카드 직접 결제',
      monthlyDeliverables: [
        {
          category: '숏폼 영상 제작 (9:16)',
          regularScope: '월 4편 기획·촬영·편집',
          pilotScope: '월 2~4편 제작 + 3개 채널 동시 등록',
        },
        {
          category: '블로그 · SNS 운영',
          regularScope: '주 1~2회 검색 최적화 발행',
          pilotScope: '영상 연동 주 1회(월 4편) 발행',
        },
        {
          category: '광고 세팅 · 성과 리포트',
          regularScope: '타겟 광고 세팅 및 월간 리포트',
          pilotScope: '지역 타겟 광고 세팅 및 월간 결과 보고서',
        },
      ],
      packages: [],
      timeline: [],
    },
    pdfDocuments: [],
    sampleVideos: [],
    referenceImages: [],
    createdAt: now,
    updatedAt: now,
  };
}

const LogoPreview: React.FC<{ asset?: AssetRef }> = ({ asset }) => {
  const url = useAssetUrl(asset);
  if (!url) {
    return (
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-slate-400">
        <ImageIcon className="h-6 w-6" />
      </div>
    );
  }
  return (
    <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5">
      <img src={url} alt="로고 미리보기" className="h-full w-full object-contain" />
    </div>
  );
};

export const ProjectEditor: React.FC<ProjectEditorProps> = ({
  initialProject,
  onSave,
  onCancel,
}) => {
  const [draft, setDraft] = useState<Project>(() =>
    initialProject ? structuredClone(initialProject) : createEmptyProject()
  );
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingRefImg, setUploadingRefImg] = useState(false);
  const [saving, setSaving] = useState(false);
  const [pdfDragActive, setPdfDragActive] = useState(false);
  const [videoDragActive, setVideoDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const isEditing = Boolean(initialProject);

  const updateSummary = <K extends keyof Project['summary']>(
    key: K,
    value: Project['summary'][K]
  ) => {
    setDraft((prev) => ({
      ...prev,
      summary: {
        ...prev.summary,
        [key]: value,
      },
    }));
  };

  const handleLogoFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingLogo(true);
    try {
      const asset = await storeBlobFile(files[0]);
      setDraft((prev) => ({ ...prev, logoAsset: asset }));
    } finally {
      setUploadingLogo(false);
    }
  };

  const handlePdfFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingPdf(true);
    try {
      const added: PdfDocumentItem[] = [];
      for (const file of Array.from(files)) {
        if (!file.name.toLowerCase().endsWith('.pdf') && file.type !== 'application/pdf') {
          continue;
        }
        const asset = await storeBlobFile(file);
        const displayTitle = stripExtension(file.name);
        added.push({
          id: `pdf_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          title: displayTitle,
          shortLabel: displayTitle.length > 16 ? `${displayTitle.slice(0, 16)}…` : displayTitle,
          category: '제안 문서',
          fileSizeLabel: formatBytes(file.size),
          description: '',
          asset,
        });
      }
      if (added.length > 0) {
        setDraft((prev) => ({
          ...prev,
          pdfDocuments: [...prev.pdfDocuments, ...added],
        }));
      }
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleVideoFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingVideo(true);
    try {
      const added: SampleVideoItem[] = [];
      for (const file of Array.from(files)) {
        const lower = file.name.toLowerCase();
        const isVideo =
          file.type.startsWith('video/') ||
          lower.endsWith('.mp4') ||
          lower.endsWith('.mov') ||
          lower.endsWith('.webm');
        if (!isVideo) continue;

        const asset = await storeBlobFile(file);
        const displayTitle = stripExtension(file.name);
        added.push({
          id: `vid_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          title: displayTitle,
          headline: displayTitle,
          planningPoints: [
            '초반 3초 핵심 훅으로 타겟 고객의 시선 집중',
            '클라이언트 강점과 상담 전환 CTA를 깔끔하게 연결',
          ],
          productionTags: ['9:16 숏폼', '샘플 영상'],
          fileSizeLabel: formatBytes(file.size),
          aspectRatio: '9:16',
          asset,
        });
      }
      if (added.length > 0) {
        setDraft((prev) => ({
          ...prev,
          sampleVideos: [...prev.sampleVideos, ...added],
        }));
      }
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleReferenceImageFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploadingRefImg(true);
    try {
      const added: ReferenceImageItem[] = [];
      for (const file of Array.from(files)) {
        if (!file.type.startsWith('image/')) continue;
        const asset = await storeBlobFile(file);
        const title = stripExtension(file.name);
        added.push({
          id: `img_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
          title,
          caption: title,
          variant: 'light',
          asset,
        });
      }
      if (added.length > 0) {
        setDraft((prev) => ({
          ...prev,
          referenceImages: [...prev.referenceImages, ...added],
        }));
      }
    } finally {
      setUploadingRefImg(false);
    }
  };

  const moveItem = <T,>(list: T[], index: number, direction: -1 | 1): T[] => {
    const nextIdx = index + direction;
    if (nextIdx < 0 || nextIdx >= list.length) return list;
    const copy = [...list];
    const [item] = copy.splice(index, 1);
    copy.splice(nextIdx, 0, item);
    return copy;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.clientName.trim() || !draft.projectTitle.trim()) {
      setErrorMsg('클라이언트명과 프로젝트명을 반드시 입력해 주세요.');
      return;
    }
    setErrorMsg(null);
    setSaving(true);
    try {
      await onSave({
        ...draft,
        clientName: draft.clientName.trim(),
        projectTitle: draft.projectTitle.trim(),
        subtitle:
          draft.subtitle.trim() ||
          `${draft.clientName.trim()} 맞춤형 영상 제작 및 SNS 마케팅 프레젠테이션`,
        summary: {
          ...draft.summary,
          coreObjective:
            draft.summary.coreObjective.trim() ||
            `${draft.clientName.trim()}의 핵심 강점을 숏폼 영상과 디지털 채널로 효과적으로 전달하여 실제 문의 전환을 이끌어냅니다.`,
          keyStrengths: draft.summary.keyStrengths.filter(
            (k) => k.label.trim() || k.detail.trim()
          ),
        },
        updatedAt: new Date().toISOString(),
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-28 lg:pb-12">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-[#0F172A]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#A8895E]">
              {isEditing ? 'EDIT PROPOSAL' : 'NEW PROPOSAL'}
            </div>
            <h1 className="text-xl font-bold text-[#0F172A] sm:text-2xl">
              {isEditing ? `${draft.clientName} 기획안 수정` : '새 클라이언트 기획안 등록'}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            취소
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E293B] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin text-[#C8A97E]" />
            ) : (
              <Save className="h-4 w-4 text-[#C8A97E]" />
            )}
            <span>IndexedDB 영구 저장</span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      {/* Section 1: Basic Info & Logo */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#0F172A]">1. 기본 프로젝트 정보 & 로고</h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
            <CheckCircle2 className="h-3.5 w-3.5" />
            오프라인 브라우저 영구 저장
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-4">
          <LogoPreview asset={draft.logoAsset} />
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-[#0F172A]">클라이언트 브랜드 로고 (선택)</div>
            <p className="text-[11px] text-slate-500">
              PNG / JPG / WEBP 파일을 업로드하면 홈 카드와 헤더 영역에 자동 배치됩니다.
            </p>
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#C8A97E]">
              {uploadingLogo ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5 text-[#A8895E]" />
              )}
              <span>로고 이미지 선택</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleLogoFiles(e.target.files)}
              />
            </label>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#0F172A]">
              클라이언트명 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={draft.clientName}
              onChange={(e) => setDraft((p) => ({ ...p, clientName: e.target.value }))}
              placeholder="예: 동탄 서울바른정형외과"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0F172A]">
              프로젝트명 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={draft.projectTitle}
              onChange={(e) => setDraft((p) => ({ ...p, projectTitle: e.target.value }))}
              placeholder="예: 광역 숏폼 브랜딩 및 인스타 리드 기획안"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0F172A]">카테고리</label>
            <input
              type="text"
              value={draft.category}
              onChange={(e) => setDraft((p) => ({ ...p, category: e.target.value }))}
              placeholder="예: 병의원 · 요양 · 로컬 브랜딩"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#0F172A]">진행 상태</label>
              <select
                value={draft.status}
                onChange={(e) =>
                  setDraft((p) => ({
                    ...p,
                    status: e.target.value as Project['status'],
                  }))
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
              >
                <option value="제안 준비">제안 준비</option>
                <option value="파일럿 협의">파일럿 협의</option>
                <option value="견적·계약 확인">견적·계약 확인</option>
                <option value="진행 중">진행 중</option>
                <option value="완료">완료</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0F172A]">제안 기준일</label>
              <input
                type="text"
                value={draft.proposalDate}
                onChange={(e) => setDraft((p) => ({ ...p, proposalDate: e.target.value }))}
                placeholder="2026년 12월"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#0F172A]">한 줄 부제목 (카드 요약)</label>
          <input
            type="text"
            value={draft.subtitle}
            onChange={(e) => setDraft((p) => ({ ...p, subtitle: e.target.value }))}
            placeholder="예: 반경 20km 광역 타겟 9:16 숏폼 + 네이버 블로그 검색 최적화 마스터 플랜"
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
          />
        </div>
      </section>

      {/* Section 2: Summary & Pricing */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card space-y-4">
        <h2 className="text-base font-bold text-[#0F172A]">2. 기획 요약 · 제안가 · 산출물</h2>

        <div>
          <label className="block text-xs font-bold text-[#0F172A]">프로젝트 핵심 목표</label>
          <textarea
            rows={3}
            value={draft.summary.coreObjective}
            onChange={(e) => updateSummary('coreObjective', e.target.value)}
            placeholder="핵심 캠페인 목표, 광역 타겟 전략, 기대 전환 흐름을 입력하세요."
            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="block text-xs font-bold text-[#0F172A]">타겟 지역</label>
            <input
              type="text"
              value={draft.summary.targetArea}
              onChange={(e) => updateSummary('targetArea', e.target.value)}
              placeholder="예: 동탄·화성 반경 20~30km 광역"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0F172A]">핵심 타겟층</label>
            <input
              type="text"
              value={draft.summary.targetAudience}
              onChange={(e) => updateSummary('targetAudience', e.target.value)}
              placeholder="예: 30~40대 보호자 결정층"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label className="block text-xs font-bold text-[#0F172A]">정상가 요약</label>
            <input
              type="text"
              value={draft.summary.regularPriceSummary}
              onChange={(e) => updateSummary('regularPriceSummary', e.target.value)}
              placeholder="월 150만 원"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0F172A]">파일럿 제안가 요약</label>
            <input
              type="text"
              value={draft.summary.pilotPriceSummary}
              onChange={(e) => updateSummary('pilotPriceSummary', e.target.value)}
              placeholder="월 70만 원"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-[#0F172A]">메타 광고비 안내</label>
            <input
              type="text"
              value={draft.summary.adSpendNotice}
              onChange={(e) => updateSummary('adSpendNotice', e.target.value)}
              placeholder="메타 광고비 실비 별도"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* Monthly Deliverables Table Editor */}
        <div className="pt-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#0F172A]">제안 조건 비교표 항목</label>
            <button
              type="button"
              onClick={() =>
                updateSummary('monthlyDeliverables', [
                  ...draft.summary.monthlyDeliverables,
                  { category: '', regularScope: '', pilotScope: '' },
                ])
              }
              className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-[#0F172A] hover:bg-slate-200"
            >
              <Plus className="h-3.5 w-3.5" />행 추가
            </button>
          </div>
          <div className="mt-2.5 space-y-2">
            {draft.summary.monthlyDeliverables.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3 md:grid-cols-12"
              >
                <input
                  type="text"
                  value={row.category}
                  onChange={(e) => {
                    const next = [...draft.summary.monthlyDeliverables];
                    next[idx] = { ...next[idx], category: e.target.value };
                    updateSummary('monthlyDeliverables', next);
                  }}
                  placeholder="산출물 항목"
                  className="md:col-span-3 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={row.regularScope}
                  onChange={(e) => {
                    const next = [...draft.summary.monthlyDeliverables];
                    next[idx] = { ...next[idx], regularScope: e.target.value };
                    updateSummary('monthlyDeliverables', next);
                  }}
                  placeholder="정상가 기준 범위"
                  className="md:col-span-4 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={row.pilotScope}
                  onChange={(e) => {
                    const next = [...draft.summary.monthlyDeliverables];
                    next[idx] = { ...next[idx], pilotScope: e.target.value };
                    updateSummary('monthlyDeliverables', next);
                  }}
                  placeholder="파일럿 제안 범위"
                  className="md:col-span-4 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateSummary(
                      'monthlyDeliverables',
                      draft.summary.monthlyDeliverables.filter((_, i) => i !== idx)
                    )
                  }
                  className="md:col-span-1 flex items-center justify-center rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-600 py-2"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Multi-PDF Drag & Drop Upload */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">
              3. 제안서 · 콘티 PDF 다중 업로드 ({draft.pdfDocuments.length}건)
            </h2>
            <p className="text-xs text-slate-500">
              여러 개의 PDF를 드래그 앤 드롭하면 원본 파일명이 표시 제목으로 자동 매핑됩니다.
            </p>
          </div>
        </div>

        <label
          onDragOver={(e) => {
            e.preventDefault();
            setPdfDragActive(true);
          }}
          onDragLeave={() => setPdfDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setPdfDragActive(false);
            handlePdfFiles(e.dataTransfer.files);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
            pdfDragActive
              ? 'border-[#C8A97E] bg-[#FBF7F0]'
              : 'border-slate-300 bg-[#F8FAFC] hover:border-[#0F172A]'
          }`}
        >
          {uploadingPdf ? (
            <Loader2 className="h-8 w-8 animate-spin text-[#A8895E]" />
          ) : (
            <FileText className="h-8 w-8 text-[#A8895E]" />
          )}
          <div className="mt-2 text-sm font-bold text-[#0F172A]">
            PDF 파일을 여기로 끌어다 놓거나 클릭해서 선택하세요
          </div>
          <div className="mt-1 text-xs text-slate-500">
            다중 선택 지원 · IndexedDB 로컬 Blob 영구 저장
          </div>
          <input
            type="file"
            accept=".pdf,application/pdf"
            multiple
            className="hidden"
            onChange={(e) => {
              handlePdfFiles(e.target.files);
              e.target.value = '';
            }}
          />
        </label>

        {draft.pdfDocuments.length > 0 && (
          <div className="space-y-2.5">
            {draft.pdfDocuments.map((doc, idx) => (
              <div
                key={doc.id}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:flex-row sm:items-center"
              >
                <div className="flex-1 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <label className="text-[10px] font-bold text-slate-500">
                      문서 표시 제목 ({doc.fileSizeLabel})
                    </label>
                    <input
                      type="text"
                      value={doc.title}
                      onChange={(e) => {
                        const next = [...draft.pdfDocuments];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setDraft((p) => ({ ...p, pdfDocuments: next }));
                      }}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500">상단 칩 라벨</label>
                    <input
                      type="text"
                      value={doc.shortLabel}
                      onChange={(e) => {
                        const next = [...draft.pdfDocuments];
                        next[idx] = { ...next[idx], shortLabel: e.target.value };
                        setDraft((p) => ({ ...p, pdfDocuments: next }));
                      }}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-1 self-end sm:self-center">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        pdfDocuments: moveItem(p.pdfDocuments, idx, -1),
                      }))
                    }
                    className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 disabled:opacity-30 hover:text-[#0F172A]"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === draft.pdfDocuments.length - 1}
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        pdfDocuments: moveItem(p.pdfDocuments, idx, 1),
                      }))
                    }
                    className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 disabled:opacity-30 hover:text-[#0F172A]"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((p) => ({
                        ...p,
                        pdfDocuments: p.pdfDocuments.filter((d) => d.id !== doc.id),
                      }))
                    }
                    className="rounded-lg border border-slate-200 bg-white p-2 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 4: Multi-Video Upload + Metadata + Reorder */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card space-y-4">
        <div>
          <h2 className="text-base font-bold text-[#0F172A]">
            4. 샘플 영상(MP4/MOV/WEBM) 다중 업로드 & 콘티 포인트 ({draft.sampleVideos.length}편)
          </h2>
          <p className="text-xs text-slate-500">
            9:16 숏폼 쇼케이스에 순서대로 표시되며, 영상별 제목·기획 포인트·순서를 자유롭게 관리합니다.
          </p>
        </div>

        <label
          onDragOver={(e) => {
            e.preventDefault();
            setVideoDragActive(true);
          }}
          onDragLeave={() => setVideoDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setVideoDragActive(false);
            handleVideoFiles(e.dataTransfer.files);
          }}
          className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-6 text-center transition ${
            videoDragActive
              ? 'border-[#C8A97E] bg-[#FBF7F0]'
              : 'border-slate-300 bg-[#F8FAFC] hover:border-[#0F172A]'
          }`}
        >
          {uploadingVideo ? (
            <Loader2 className="h-8 w-8 animate-spin text-[#A8895E]" />
          ) : (
            <Film className="h-8 w-8 text-[#A8895E]" />
          )}
          <div className="mt-2 text-sm font-bold text-[#0F172A]">
            MP4 / MOV / WEBM 영상 파일을 끌어다 놓거나 클릭해서 추가하세요
          </div>
          <div className="mt-1 text-xs text-slate-500">
            다중 업로드 지원 · 오프라인 상태에서도 IndexedDB Blob으로 즉시 재생
          </div>
          <input
            type="file"
            accept="video/mp4,video/quicktime,video/webm,.mp4,.mov,.webm"
            multiple
            className="hidden"
            onChange={(e) => {
              handleVideoFiles(e.target.files);
              e.target.value = '';
            }}
          />
        </label>

        {draft.sampleVideos.length > 0 && (
          <div className="space-y-3">
            {draft.sampleVideos.map((vid, idx) => (
              <div
                key={vid.id}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-[#0F172A] px-2.5 py-1 text-xs font-bold text-[#C8A97E]">
                      #{idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      원본명: {vid.title} ({vid.fileSizeLabel})
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          sampleVideos: moveItem(p.sampleVideos, idx, -1),
                        }))
                      }
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 disabled:opacity-30 hover:text-[#0F172A]"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === draft.sampleVideos.length - 1}
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          sampleVideos: moveItem(p.sampleVideos, idx, 1),
                        }))
                      }
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-500 disabled:opacity-30 hover:text-[#0F172A]"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          sampleVideos: p.sampleVideos.filter((v) => v.id !== vid.id),
                        }))
                      }
                      className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  <div>
                    <label className="text-[11px] font-bold text-[#0F172A]">
                      영상 표시 제목 (헤드라인)
                    </label>
                    <input
                      type="text"
                      value={vid.headline}
                      onChange={(e) => {
                        const next = [...draft.sampleVideos];
                        next[idx] = { ...next[idx], headline: e.target.value };
                        setDraft((p) => ({ ...p, sampleVideos: next }));
                      }}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#0F172A]">
                      제작 방식 태그 (쉼표 구분)
                    </label>
                    <input
                      type="text"
                      value={vid.productionTags.join(', ')}
                      onChange={(e) => {
                        const next = [...draft.sampleVideos];
                        next[idx] = {
                          ...next[idx],
                          productionTags: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        };
                        setDraft((p) => ({ ...p, sampleVideos: next }));
                      }}
                      className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#0F172A]">
                    콘티 · 기획 포인트 (줄바꿈으로 구분)
                  </label>
                  <textarea
                    rows={3}
                    value={vid.planningPoints.join('\n')}
                    onChange={(e) => {
                      const next = [...draft.sampleVideos];
                      next[idx] = {
                        ...next[idx],
                        planningPoints: e.target.value.split('\n'),
                      };
                      setDraft((p) => ({ ...p, sampleVideos: next }));
                    }}
                    className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs leading-relaxed"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Section 5: Optional Reference Images */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-[#0F172A]">
              5. 참고 시안 이미지 갤러리 ({draft.referenceImages.length}장)
            </h2>
            <p className="text-xs text-slate-500">
              로고 시안, 촬영 레퍼런스, 무드보드 이미지를 추가할 수 있습니다.
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#C8A97E]">
            {uploadingRefImg ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5 text-[#A8895E]" />
            )}
            <span>이미지 추가</span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                handleReferenceImageFiles(e.target.files);
                e.target.value = '';
              }}
            />
          </label>
        </div>

        {draft.referenceImages.length > 0 && (
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {draft.referenceImages.map((img, idx) => (
              <div
                key={img.id}
                className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5"
              >
                <input
                  type="text"
                  value={img.caption}
                  onChange={(e) => {
                    const next = [...draft.referenceImages];
                    next[idx] = { ...next[idx], caption: e.target.value };
                    setDraft((p) => ({ ...p, referenceImages: next }));
                  }}
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={() =>
                    setDraft((p) => ({
                      ...p,
                      referenceImages: p.referenceImages.filter((r) => r.id !== img.id),
                    }))
                  }
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </form>
  );
};
