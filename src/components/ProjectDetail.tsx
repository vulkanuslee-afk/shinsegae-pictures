import React from 'react';
import {
  ArrowLeft,
  LayoutDashboard,
  FileText,
  Film,
  Pencil,
  Building2,
} from 'lucide-react';
import type { DetailTab, Project, SampleVideoItem } from '../types/project';
import { useAssetUrl } from '../hooks/useAssetUrl';
import { SummaryTab } from './SummaryTab';
import { PdfViewerTab } from './PdfViewerTab';
import { VideoShowcaseTab } from './VideoShowcaseTab';

interface ProjectDetailProps {
  project: Project;
  activeTab: DetailTab;
  presentationMode: boolean;
  onChangeTab: (tab: DetailTab) => void;
  onBackHome: () => void;
  onEditProject: () => void;
  onUpdateVideo: (videoId: string, patch: Partial<SampleVideoItem>) => void;
}

export const ProjectDetail: React.FC<ProjectDetailProps> = ({
  project,
  activeTab,
  presentationMode,
  onChangeTab,
  onBackHome,
  onEditProject,
  onUpdateVideo,
}) => {
  // Prefer dark-surface logo in navy banner, fallback to primary logo
  const darkLogoUrl = useAssetUrl(project.darkLogoAsset);
  const lightLogoUrl = useAssetUrl(project.logoAsset);

  return (
    <div className="space-y-5">
      {/* Client Header Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0F172A] px-5 py-5 text-white shadow-premium sm:px-7 sm:py-6">
        <div
          className="pointer-events-none absolute -right-16 -bottom-24 h-56 w-56 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C8A97E 0%, transparent 70%)' }}
        />

        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:bg-white/20"
              aria-label="홈으로 돌아가기"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {darkLogoUrl ? (
              <div className="hidden sm:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-1.5 backdrop-blur-sm">
                <img
                  src={darkLogoUrl}
                  alt={`${project.clientName} 로고`}
                  className="h-full w-full object-contain"
                />
              </div>
            ) : lightLogoUrl ? (
              <div className="hidden sm:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white p-1.5">
                <img
                  src={lightLogoUrl}
                  alt={`${project.clientName} 로고`}
                  className="h-full w-full object-contain"
                />
              </div>
            ) : (
              <div className="hidden sm:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#C8A97E]">
                <Building2 className="h-7 w-7" />
              </div>
            )}

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#C8A97E]/20 border border-[#C8A97E]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#E6D2B5]">
                  {project.category}
                </span>
                <span className="text-[11px] text-slate-400">{project.proposalDate}</span>
              </div>
              <h1 className="mt-1.5 text-lg font-bold leading-snug sm:text-2xl">
                {project.clientName}
                <span className="mx-1.5 font-normal text-slate-500">—</span>
                <span className="text-[#E6D2B5]">{project.projectTitle}</span>
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                {project.subtitle}
              </p>
            </div>
          </div>

          {!presentationMode && (
            <button
              type="button"
              onClick={onEditProject}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20 md:self-center"
            >
              <Pencil className="h-3.5 w-3.5 text-[#C8A97E]" />
              기획안 관리
            </button>
          )}
        </div>

        {/* 3-Tab Switcher */}
        <div className="relative mt-5 flex items-center gap-2 overflow-x-auto no-scrollbar border-t border-white/10 pt-4">
          <button
            type="button"
            onClick={() => onChangeTab('summary')}
            className={`inline-flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              activeTab === 'summary'
                ? 'bg-[#C8A97E] text-[#0F172A] shadow-sm'
                : 'bg-white/5 text-slate-200 hover:bg-white/10'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            기획 요약
          </button>

          <button
            type="button"
            onClick={() => onChangeTab('pdf')}
            className={`inline-flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              activeTab === 'pdf'
                ? 'bg-[#C8A97E] text-[#0F172A] shadow-sm'
                : 'bg-white/5 text-slate-200 hover:bg-white/10'
            }`}
          >
            <FileText className="h-4 w-4" />
            제안서 PDF
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                activeTab === 'pdf'
                  ? 'bg-[#0F172A]/15 text-[#0F172A]'
                  : 'bg-white/10 text-[#E6D2B5]'
              }`}
            >
              {project.pdfDocuments.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onChangeTab('video')}
            className={`inline-flex shrink-0 items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
              activeTab === 'video'
                ? 'bg-[#C8A97E] text-[#0F172A] shadow-sm'
                : 'bg-white/5 text-slate-200 hover:bg-white/10'
            }`}
          >
            <Film className="h-4 w-4" />
            샘플 영상 쇼케이스
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                activeTab === 'video'
                  ? 'bg-[#0F172A]/15 text-[#0F172A]'
                  : 'bg-white/10 text-[#E6D2B5]'
              }`}
            >
              {project.sampleVideos.length}
            </span>
          </button>
        </div>
      </section>

      {/* Active Tab Content */}
      {activeTab === 'summary' && <SummaryTab project={project} onJumpTab={onChangeTab} />}
      {activeTab === 'pdf' && <PdfViewerTab documents={project.pdfDocuments} />}
      {activeTab === 'video' && (
        <VideoShowcaseTab
          clientName={project.clientName}
          videos={project.sampleVideos}
          presentationMode={presentationMode}
          onUpdateVideo={onUpdateVideo}
        />
      )}
    </div>
  );
};
