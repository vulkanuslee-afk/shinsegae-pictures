import React, { useState } from 'react';
import {
  Target,
  MapPin,
  Users,
  ShieldCheck,
  Award,
  Check,
  Info,
  CalendarClock,
  Image as ImageIcon,
  FileText,
  Film,
  X,
} from 'lucide-react';
import type { DetailTab, Project, ReferenceImageItem } from '../types/project';
import { useAssetUrl } from '../hooks/useAssetUrl';

interface SummaryTabProps {
  project: Project;
  onJumpTab: (tab: DetailTab) => void;
}

const GalleryCard: React.FC<{
  item: ReferenceImageItem;
  onPreview: (url: string, item: ReferenceImageItem) => void;
}> = ({ item, onPreview }) => {
  const url = useAssetUrl(item.asset);
  if (!url) return null;

  return (
    <button
      type="button"
      onClick={() => onPreview(url, item)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left transition hover:border-[#C8A97E] hover:shadow-card"
    >
      <div
        className={`flex h-48 items-center justify-center p-5 ${
          item.variant === 'dark' ? 'bg-[#0F172A]' : 'bg-slate-50'
        }`}
      >
        <img
          src={url}
          alt={item.caption}
          className="max-h-full max-w-full object-contain transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-3.5">
        <div className="text-xs font-semibold text-[#0F172A]">{item.caption}</div>
        <div className="mt-1 truncate text-[11px] text-slate-400">{item.title}</div>
      </div>
    </button>
  );
};

export const SummaryTab: React.FC<SummaryTabProps> = ({ project, onJumpTab }) => {
  const { summary } = project;
  const [lightbox, setLightbox] = useState<{
    url: string;
    item: ReferenceImageItem;
  } | null>(null);

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      {/* Quick Jump CTA Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => onJumpTab('pdf')}
          className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left shadow-card transition hover:border-[#C8A97E]"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F172A] text-[#C8A97E]">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#0F172A]">
                제안서 · 콘티 PDF 바로 보기
              </div>
              <div className="text-xs text-slate-500">
                총 {project.pdfDocuments.length}건 인앱 슬라이드 뷰어 지원
              </div>
            </div>
          </div>
          <span className="rounded-lg bg-[#FBF7F0] px-2.5 py-1 text-xs font-semibold text-[#8A6D43]">
            열기
          </span>
        </button>

        <button
          type="button"
          onClick={() => onJumpTab('video')}
          className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left shadow-card transition hover:border-[#C8A97E]"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F172A] text-[#C8A97E]">
              <Film className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#0F172A]">
                9:16 숏폼 샘플 쇼케이스
              </div>
              <div className="text-xs text-slate-500">
                총 {project.sampleVideos.length}편 스마트폰 목업 즉시 재생
              </div>
            </div>
          </div>
          <span className="rounded-lg bg-[#FBF7F0] px-2.5 py-1 text-xs font-semibold text-[#8A6D43]">
            재생
          </span>
        </button>
      </div>

      {/* Core Objective Card */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
        <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#A8895E]">
          <Target className="h-4 w-4" />
          PROJECT OBJECTIVE
        </div>
        <h2 className="mt-2 text-xl font-bold text-[#0F172A]">프로젝트 핵심 목표</h2>
        <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
          {summary.coreObjective}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 border border-slate-100">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#A8895E]" />
            <div>
              <div className="text-xs font-semibold text-slate-500">광역 타겟 권역</div>
              <div className="mt-1 text-sm font-bold text-[#0F172A]">{summary.targetArea}</div>
            </div>
          </div>
          <div className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 border border-slate-100">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#A8895E]" />
            <div>
              <div className="text-xs font-semibold text-slate-500">핵심 의사결정 타겟</div>
              <div className="mt-1 text-sm font-bold text-[#0F172A]">
                {summary.targetAudience}
              </div>
            </div>
          </div>
        </div>

        {/* Key Strengths */}
        {summary.keyStrengths.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-3">
            {summary.keyStrengths.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#0F172A] text-[10px] text-[#C8A97E]">
                    {index + 1}
                  </span>
                  {item.label}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        )}

        {/* Legal Compliance Highlight */}
        {summary.complianceNote && (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 px-4 py-3.5 text-emerald-900">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div className="text-xs leading-relaxed sm:text-sm">
              <span className="font-bold">법적 위험 제로(Zero) 준수 원칙: </span>
              {summary.complianceNote}
            </div>
          </div>
        )}
      </section>

      {/* Pricing Comparison Table */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#A8895E]">
              PROPOSAL TERMS & COMPARISON
            </div>
            <h2 className="mt-1 text-xl font-bold text-[#0F172A]">
              제안 조건 비교표 & 월간 산출물
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 rounded-2xl bg-[#0F172A] px-4 py-2.5 text-white shadow-sm">
            <span className="text-xs text-slate-300">정상가</span>
            <span className="text-xs text-slate-400 line-through">
              {summary.regularPriceSummary}
            </span>
            <span className="text-[#C8A97E]">→</span>
            <span className="text-xs font-semibold text-[#E6D2B5]">파일럿 제안가</span>
            <span className="text-base font-extrabold text-[#C8A97E]">
              {summary.pilotPriceSummary}
            </span>
          </div>
        </div>

        {/* Meta Ad Spend Separate Badge */}
        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#C8A97E]/50 bg-[#FBF7F0] px-4 py-3 text-xs font-medium text-[#7A5E35] sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A8895E]" />
          <div>
            <span className="font-bold text-[#0F172A]">[필수 안내] </span>
            {summary.adSpendNotice}
          </div>
        </div>

        {/* Optional Package Options Grid (Shown prominently for quote confirmation) */}
        {summary.packages.length > 0 && (
          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-[#0F172A]">
                진행 패키지 견적 및 확정 조건 (VAT 별도)
              </h3>
              <span className="rounded-full bg-[#0F172A] px-3 py-1 text-[11px] font-bold text-[#E6D2B5]">
                현재 단계: {project.status}
              </span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {summary.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 transition ${
                    pkg.isRecommended
                      ? 'border-[#C8A97E] bg-[#0F172A] text-white shadow-premium ring-2 ring-[#C8A97E]/40'
                      : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          pkg.isRecommended
                            ? 'bg-[#C8A97E] text-[#0F172A]'
                            : 'bg-white border border-slate-200 text-slate-600'
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    </div>
                    <div className="mt-3 text-base font-bold">{pkg.name}</div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="text-xs line-through text-slate-400">
                        {pkg.regularPrice}
                      </span>
                    </div>
                    <div
                      className={`text-lg font-extrabold ${
                        pkg.isRecommended ? 'text-[#E6D2B5]' : 'text-[#0F172A]'
                      }`}
                    >
                      {pkg.pilotPrice}
                    </div>
                    <div
                      className={`mt-1 text-[11px] ${
                        pkg.isRecommended ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {pkg.adBudgetNote}
                    </div>

                    <ul className="mt-4 space-y-2 border-t border-current/10 pt-3.5 text-xs leading-relaxed">
                      {pkg.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check
                            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                              pkg.isRecommended ? 'text-[#C8A97E]' : 'text-[#A8895E]'
                            }`}
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Comparison Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0F172A] text-white">
                <th className="px-4 py-3.5 text-xs font-semibold tracking-wide">구분 / 산출물</th>
                <th className="px-4 py-3.5 text-xs font-semibold tracking-wide text-slate-300">
                  정상가 기준 ({summary.regularPriceSummary})
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold tracking-wide text-[#E6D2B5]">
                  파일럿 파트너십 제안 ({summary.pilotPriceSummary})
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {summary.monthlyDeliverables.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                  <td className="px-4 py-3.5 font-semibold text-[#0F172A]">{row.category}</td>
                  <td className="px-4 py-3.5 text-slate-500">{row.regularScope}</td>
                  <td className="px-4 py-3.5 font-semibold text-[#0F172A] bg-[#FBF7F0]/45">
                    {row.pilotScope}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 14-Day Execution Timeline */}
      {summary.timeline.length > 0 && (
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A8895E]">
            <CalendarClock className="h-4 w-4" />
            EXECUTION ROADMAP
          </div>
          <h2 className="mt-1 text-xl font-bold text-[#0F172A]">계약 확정 시 실행 일정</h2>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {summary.timeline.map((step, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4"
              >
                <span className="inline-block rounded-lg bg-[#0F172A] px-2.5 py-1 text-[11px] font-bold text-[#C8A97E]">
                  {step.step}
                </span>
                <div className="mt-2.5 text-sm font-bold text-[#0F172A]">{step.title}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{step.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Brand Identity & Reference Gallery */}
      {project.referenceImages.length > 0 && (
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A8895E]">
            <ImageIcon className="h-4 w-4" />
            BRAND ASSETS & REFERENCES
          </div>
          <h2 className="mt-1 text-xl font-bold text-[#0F172A]">
            클라이언트 브랜드 로고 · 참고 시안 갤러리
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            이미지를 클릭하면 크게 확인할 수 있습니다.
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.referenceImages.map((item) => (
              <GalleryCard
                key={item.id}
                item={item}
                onPreview={(url, selected) => setLightbox({ url, item: selected })}
              />
            ))}
          </div>
        </section>
      )}

      {/* Production Agency Credentials Footer */}
      <section className="rounded-3xl bg-[#0F172A] p-6 text-white shadow-card sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#C8A97E]">
              <Award className="h-4 w-4" />
              SHINSEGAE PICTURES · 제안사 프로필
            </div>
            <h3 className="text-lg font-bold">신세계픽쳐스 (대표 이현민)</h3>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              대기업 마케팅 6년 실무 · 전국 지자체·공공기관 정책 홍보 영상 30회 이상 수상 · 기획부터
              촬영·편집·AI 재연까지 대표 직접 원스톱 수행
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-200 space-y-1">
            <div>사업자등록번호: 815-35-01664 (일반과세자)</div>
            <div>연락처: 010-9996-7797 · 동탄 거점 활동</div>
            <div className="text-[#C8A97E]">전자세금계산서 정식 발행</div>
          </div>
        </div>
      </section>

      {/* Image Lightbox Modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              className={`flex max-h-[75vh] items-center justify-center p-6 ${
                lightbox.item.variant === 'dark' ? 'bg-[#0F172A]' : 'bg-slate-50'
              }`}
            >
              <img
                src={lightbox.url}
                alt={lightbox.item.caption}
                className="max-h-[68vh] max-w-full object-contain"
              />
            </div>
            <div className="px-5 py-3.5 bg-white border-t border-slate-100">
              <div className="text-sm font-bold text-[#0F172A]">{lightbox.item.caption}</div>
              <div className="text-xs text-slate-400">{lightbox.item.title}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
