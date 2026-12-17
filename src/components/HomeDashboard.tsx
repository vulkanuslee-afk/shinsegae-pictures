import React from 'react';
import {
  FileText,
  Film,
  ArrowUpRight,
  Plus,
  Pencil,
  Trash2,
  Sparkles,
  CheckCircle2,
  Building2,
  RotateCcw,
  Clapperboard,
  Monitor,
  Smartphone,
  MapPin,
  ChevronRight,
} from 'lucide-react';
import type { DetailTab, Project } from '../types/project';
import { FILMOGRAPHY_ITEMS } from '../data/filmography';
import { useAssetUrl } from '../hooks/useAssetUrl';

interface HomeDashboardProps {
  projects: Project[];
  activeProjectId: string;
  presentationMode: boolean;
  onOpenProject: (projectId: string, tab?: DetailTab) => void;
  onOpenFilmography: (initialFilmId?: string) => void;
  onCreateProject: () => void;
  onEditProject: (projectId: string) => void;
  onDeleteProject: (project: Project) => void;
  onResetSeeded?: () => void;
}

const ProjectLogoBadge: React.FC<{ project: Project }> = ({ project }) => {
  const logoUrl = useAssetUrl(project.logoAsset);
  if (logoUrl) {
    return (
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-1.5 shadow-sm flex items-center justify-center">
        <img
          src={logoUrl}
          alt={`${project.clientName} 로고`}
          className="h-full w-full object-contain"
        />
      </div>
    );
  }
  return (
    <div className="h-16 w-16 shrink-0 rounded-2xl bg-[#0F172A] text-[#C8A97E] flex items-center justify-center shadow-sm">
      <Building2 className="h-7 w-7" />
    </div>
  );
};

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  projects,
  activeProjectId,
  presentationMode,
  onOpenProject,
  onOpenFilmography,
  onCreateProject,
  onEditProject,
  onDeleteProject,
  onResetSeeded,
}) => {
  const totalPdfs = projects.reduce((sum, p) => sum + p.pdfDocuments.length, 0);
  const totalVideos = projects.reduce((sum, p) => sum + p.sampleVideos.length, 0);
  const previewFilms = FILMOGRAPHY_ITEMS.slice(0, 4);
  const primaryProjectId =
    projects.find((p) => p.id === activeProjectId)?.id ?? projects[0]?.id ?? '';

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      {/* Hero Banner with Interactive Quick-Entry Boxes */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0F172A] px-6 py-7 text-white shadow-premium sm:px-8 sm:py-9">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C8A97E 0%, transparent 70%)' }}
        />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A97E]/30 bg-[#C8A97E]/10 px-3 py-1 text-xs font-semibold tracking-wider text-[#E6D2B5]">
              <Sparkles className="h-3.5 w-3.5 text-[#C8A97E]" />
              CLIENT PRESENTATION SUITE
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              신세계픽쳐스 기획안 포트폴리오
            </h1>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              맞춤형 제안서·9:16 샘플 쇼케이스부터 전국 지자체·공공기관 {FILMOGRAPHY_ITEMS.length}편 실전 필모그래피까지,
              클라이언트 미팅 현장에서 바로 열어보는 전용 프로덕션 브리핑 앱입니다.
            </p>
          </div>

          {/* Clickable Quick-Access Stat Tiles */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenFilmography()}
              className="group relative flex flex-col items-center justify-center rounded-2xl border border-[#C8A97E]/30 bg-white/[0.07] px-3.5 py-3 text-center backdrop-blur-sm transition duration-150 hover:-translate-y-0.5 hover:border-[#C8A97E] hover:bg-white/[0.14] active:scale-[0.97] focus:outline-none focus:ring-2 focus:ring-[#C8A97E]"
            >
              <ArrowUpRight className="absolute right-2 top-2 h-3.5 w-3.5 text-[#C8A97E]/70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8A97E]" />
              <div className="text-xl font-bold text-[#C8A97E] sm:text-2xl">
                {FILMOGRAPHY_ITEMS.length}편
              </div>
              <div className="mt-1 flex items-center gap-0.5 text-[11px] font-semibold text-slate-200 group-hover:text-white">
                <span>필모그래피</span>
              </div>
            </button>

            <button
              type="button"
              disabled={!primaryProjectId}
              onClick={() => primaryProjectId && onOpenProject(primaryProjectId, 'pdf')}
              className="group relative flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] px-3.5 py-3 text-center backdrop-blur-sm transition duration-150 hover:-translate-y-0.5 hover:border-[#C8A97E] hover:bg-white/[0.14] active:scale-[0.97] disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-[#C8A97E]"
            >
              <ArrowUpRight className="absolute right-2 top-2 h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8A97E]" />
              <div className="text-xl font-bold text-white sm:text-2xl">{totalPdfs}건</div>
              <div className="mt-1 flex items-center gap-0.5 text-[11px] font-semibold text-slate-200 group-hover:text-white">
                <span>제안서 PDF</span>
              </div>
            </button>

            <button
              type="button"
              disabled={!primaryProjectId}
              onClick={() => primaryProjectId && onOpenProject(primaryProjectId, 'video')}
              className="group relative flex flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.07] px-3.5 py-3 text-center backdrop-blur-sm transition duration-150 hover:-translate-y-0.5 hover:border-[#C8A97E] hover:bg-white/[0.14] active:scale-[0.97] disabled:opacity-40 focus:outline-none focus:ring-2 focus:ring-[#C8A97E]"
            >
              <ArrowUpRight className="absolute right-2 top-2 h-3.5 w-3.5 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C8A97E]" />
              <div className="text-xl font-bold text-white sm:text-2xl">{totalVideos}편</div>
              <div className="mt-1 flex items-center gap-0.5 text-[11px] font-semibold text-slate-200 group-hover:text-white">
                <span>샘플 영상</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Section Heading: Registered Client Proposals */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#0F172A] sm:text-xl">
            등록된 클라이언트 기획안
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            카드나 항목 버튼을 터치하면 기획 요약 · 인앱 PDF 뷰어 · 9:16 숏폼 쇼케이스로 바로 이동합니다.
          </p>
        </div>
        {!presentationMode && (
          <div className="flex items-center gap-2">
            {onResetSeeded && !projects.some((p) => p.id === 'rejoice-care-master') && (
              <button
                type="button"
                onClick={onResetSeeded}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                기본 기획안 복원
              </button>
            )}
            <button
              type="button"
              onClick={onCreateProject}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1E293B]"
            >
              <Plus className="h-4 w-4 text-[#C8A97E]" />새 기획안 등록
            </button>
          </div>
        )}
      </div>

      {/* Project Cards (Whole card + inner action chips intuitively clickable) */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {projects.map((project, idx) => (
          <article
            key={project.id}
            onClick={() => onOpenProject(project.id, 'summary')}
            className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card transition duration-200 hover:-translate-y-0.5 hover:border-[#C8A97E]/70 hover:shadow-premium active:scale-[0.995] sm:p-6"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-4 min-w-0">
                  <ProjectLogoBadge project={project} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center rounded-full bg-[#0F172A] px-2.5 py-0.5 text-[11px] font-semibold text-[#E6D2B5]">
                        #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-[#FBF7F0] border border-[#C8A97E]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#8A6D43]">
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                        <CheckCircle2 className="h-3 w-3" />
                        {project.status}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold leading-snug text-[#0F172A] sm:text-xl">
                      {project.clientName}
                      <span className="mx-1.5 font-normal text-slate-300">—</span>
                      <span className="text-[#1E293B]">{project.projectTitle}</span>
                    </h3>
                  </div>
                </div>

                {!presentationMode && (
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditProject(project.id);
                      }}
                      title="기획안 수정"
                      className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-[#0F172A]"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    {!project.isSeeded && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteProject(project);
                        }}
                        title="기획안 삭제"
                        className="rounded-xl p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-slate-600">
                {project.subtitle}
              </p>

              {/* Direct-Jump Interactive Chips */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenProject(project.id, 'pdf');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#C8A97E] hover:bg-[#FBF7F0] active:scale-[0.97]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#A8895E]" />
                  <span>제안서 PDF {project.pdfDocuments.length}건</span>
                  <ChevronRight className="h-3 w-3 text-slate-400" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenProject(project.id, 'video');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#0F172A] transition hover:border-[#C8A97E] hover:bg-[#FBF7F0] active:scale-[0.97]"
                >
                  <Film className="h-3.5 w-3.5 text-[#A8895E]" />
                  <span>샘플 영상 {project.sampleVideos.length}편</span>
                  <ChevronRight className="h-3 w-3 text-slate-400" />
                </button>
                {project.summary.targetArea && (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#C8A97E]/35 bg-[#FBF7F0] px-3 py-1.5 text-xs font-semibold text-[#7A5E35]">
                    <MapPin className="h-3.5 w-3.5 text-[#A8895E]" />
                    <span className="max-w-[240px] truncate">{project.summary.targetArea}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Footer Action Row */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
              <span className="text-xs text-slate-400">제안 기준 · {project.proposalDate}</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenProject(project.id, 'video');
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#C8A97E] hover:bg-[#FBF7F0]"
                >
                  영상 바로보기
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenProject(project.id, 'summary');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1E293B]"
                >
                  프레젠테이션 열기
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A97E]" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Filmography Preview Showcase Section */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#A8895E]">
              <Clapperboard className="h-3.5 w-3.5" />
              MULTI-GENRE · MULTI-FORMAT FILMOGRAPHY
            </div>
            <h2 className="mt-1 text-lg font-bold text-[#0F172A] sm:text-xl">
              신세계픽쳐스 대표 필모그래피 ({FILMOGRAPHY_ITEMS.length}편)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              썸네일을 터치하면 해당 영상을 바로 재생하며, 16:9 가로형 4K·드론부터 9:16 숏폼까지 모든 제작 포맷을 확인하실 수 있습니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenFilmography()}
            className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1E293B] sm:self-center"
          >
            전체 필모그래피 보기
            <ArrowUpRight className="h-3.5 w-3.5 text-[#C8A97E]" />
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {previewFilms.map((film) => (
            <button
              key={film.id}
              type="button"
              onClick={() => onOpenFilmography(film.id)}
              className="group relative overflow-hidden rounded-2xl bg-[#0B1120] text-left aspect-[16/10] transition hover:ring-2 hover:ring-[#C8A97E] active:scale-[0.98]"
            >
              <img
                src={film.thumbnailUrl}
                alt={film.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-bold text-[#E6D2B5] backdrop-blur-sm">
                {film.format === '16:9' ? (
                  <Monitor className="h-2.5 w-2.5" />
                ) : (
                  <Smartphone className="h-2.5 w-2.5" />
                )}
                {film.resolutionBadge}
              </span>
              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white">
                <div className="text-[10px] text-[#E6D2B5]">{film.regionOrClient}</div>
                <div className="truncate text-xs font-bold">{film.title}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Floating Action Button (Hidden in Presentation Mode) */}
      {!presentationMode && (
        <button
          type="button"
          onClick={onCreateProject}
          className="fixed bottom-20 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-3.5 text-sm font-semibold text-white shadow-premium ring-1 ring-[#C8A97E]/40 transition hover:scale-[1.02] hover:bg-[#1E293B] active:scale-[0.98] lg:bottom-8 lg:right-8"
        >
          <Plus className="h-4 w-4 text-[#C8A97E]" />
          <span>새 기획안 등록</span>
        </button>
      )}
    </div>
  );
};
