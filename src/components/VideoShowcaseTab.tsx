import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Film,
  Sparkles,
  Tag,
  Pencil,
  Check,
  X,
  Maximize2,
  RotateCcw,
} from 'lucide-react';
import type { SampleVideoItem } from '../types/project';
import { useAssetUrl } from '../hooks/useAssetUrl';

interface VideoShowcaseTabProps {
  clientName: string;
  videos: SampleVideoItem[];
  presentationMode: boolean;
  onUpdateVideo: (videoId: string, patch: Partial<SampleVideoItem>) => void;
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const VideoShowcaseTab: React.FC<VideoShowcaseTabProps> = ({
  clientName,
  videos,
  presentationMode,
  onUpdateVideo,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Inline editing state (Admin mode only)
  const [isEditingMeta, setIsEditingMeta] = useState(false);
  const [draftHeadline, setDraftHeadline] = useState('');
  const [draftPoints, setDraftPoints] = useState('');
  const [draftTags, setDraftTags] = useState('');

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (activeIndex >= videos.length && videos.length > 0) {
      setActiveIndex(0);
    }
  }, [videos.length, activeIndex]);

  const activeVideo = videos[activeIndex];
  const videoUrl = useAssetUrl(activeVideo?.asset);

  // Reset player state when video switches
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setIsEditingMeta(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, [activeVideo?.id]);

  // Exit edit mode immediately if presentation mode activates
  useEffect(() => {
    if (presentationMode) setIsEditingMeta(false);
  }, [presentationMode]);

  const togglePlay = async () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      try {
        await v.play();
        setIsPlaying(true);
      } catch {
        // Retry muted if browser blocks unmuted playback
        v.muted = true;
        setIsMuted(true);
        await v.play().catch(() => {});
      }
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const handleRestart = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  const handleFullscreenVideo = () => {
    const v = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!v) return;
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {});
    } else if (v.webkitEnterFullscreen) {
      v.webkitEnterFullscreen();
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = videoRef.current;
    if (!v) return;
    const next = Number(e.target.value);
    v.currentTime = next;
    setCurrentTime(next);
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % videos.length);
  };

  const startEditMeta = () => {
    if (!activeVideo) return;
    setDraftHeadline(activeVideo.headline);
    setDraftPoints(activeVideo.planningPoints.join('\n'));
    setDraftTags(activeVideo.productionTags.join(', '));
    setIsEditingMeta(true);
  };

  const saveEditMeta = () => {
    if (!activeVideo) return;
    const cleanedPoints = draftPoints
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const cleanedTags = draftTags
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    onUpdateVideo(activeVideo.id, {
      headline: draftHeadline.trim() || activeVideo.title,
      planningPoints: cleanedPoints,
      productionTags: cleanedTags,
    });
    setIsEditingMeta(false);
  };

  if (videos.length === 0 || !activeVideo) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">
        <Film className="h-12 w-12 text-slate-300" />
        <p className="mt-3 text-base font-bold text-[#0F172A]">등록된 샘플 영상이 없습니다</p>
        <p className="mt-1 text-xs text-slate-500">
          기획안 수정 화면에서 MP4/MOV/WEBM 영상을 업로드할 수 있습니다.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      {/* Main Showcase Split Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: 9:16 Smartphone Mockup Stage */}
        <div className="lg:col-span-5 xl:col-span-5 flex flex-col items-center">
          <div className="relative flex w-full items-center justify-center gap-2 sm:gap-4">
            {/* Prev Arrow */}
            {videos.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] shadow-card transition hover:border-[#C8A97E] hover:bg-[#FBF7F0]"
                aria-label="이전 샘플 영상"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            {/* Realistic Smartphone Bezel Frame (9:16) */}
            <div className="relative w-full max-w-[315px] rounded-[42px] bg-[#0B1120] p-2.5 shadow-premium ring-4 ring-slate-900/15 sm:max-w-[335px]">
              {/* Side Hardware Buttons */}
              <div className="pointer-events-none absolute -left-[3px] top-24 h-9 w-[3px] rounded-l bg-slate-700" />
              <div className="pointer-events-none absolute -left-[3px] top-36 h-12 w-[3px] rounded-l bg-slate-700" />
              <div className="pointer-events-none absolute -right-[3px] top-28 h-14 w-[3px] rounded-r bg-slate-700" />

              {/* Screen Area */}
              <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[32px] bg-black">
                {/* Dynamic Island Notch */}
                <div className="pointer-events-none absolute left-1/2 top-2.5 z-20 flex h-5 w-24 -translate-x-1/2 items-center justify-center rounded-full bg-black/90 ring-1 ring-white/10">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-700 ml-10" />
                </div>

                {/* Top Reel Overlay Badge */}
                <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between bg-gradient-to-b from-black/65 via-black/25 to-transparent px-4 pb-6 pt-9 text-white">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#C8A97E]" />
                    <span className="text-[11px] font-semibold tracking-wide">
                      REELS · SHORTS
                    </span>
                  </div>
                  <span className="rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-bold backdrop-blur-sm">
                    {activeIndex + 1} / {videos.length}
                  </span>
                </div>

                {/* Video Element */}
                {videoUrl ? (
                  <video
                    ref={videoRef}
                    key={videoUrl}
                    src={videoUrl}
                    playsInline
                    preload="metadata"
                    muted={isMuted}
                    onClick={togglePlay}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                    onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                    className="h-full w-full cursor-pointer object-contain bg-black"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-xs text-slate-400">
                    영상을 불러오는 중...
                  </div>
                )}

                {/* Center Play Overlay when Paused */}
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 transition hover:bg-black/30"
                    aria-label="재생"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0F172A]/85 text-[#C8A97E] shadow-xl ring-2 ring-[#C8A97E]/60 backdrop-blur-sm transition hover:scale-105">
                      <Play className="ml-1 h-7 w-7 fill-current" />
                    </div>
                  </button>
                )}

                {/* Bottom Controls Overlay */}
                <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 pb-4 pt-10 text-white">
                  <div className="mb-2">
                    <div className="truncate text-xs font-bold text-white">{clientName}</div>
                    <div className="truncate text-[11px] text-slate-200/90">
                      {activeVideo.headline}
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    step={0.1}
                    value={currentTime}
                    onChange={handleSeek}
                    className="h-1 w-full cursor-pointer accent-[#C8A97E]"
                  />

                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="rounded-full bg-white/15 p-1.5 backdrop-blur-sm hover:bg-white/25"
                        aria-label={isPlaying ? '일시정지' : '재생'}
                      >
                        {isPlaying ? (
                          <Pause className="h-3.5 w-3.5" />
                        ) : (
                          <Play className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleRestart}
                        className="rounded-full bg-white/15 p-1.5 backdrop-blur-sm hover:bg-white/25"
                        title="처음부터 재생"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                      <span className="tabular-nums text-[10px] text-slate-200">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={toggleMute}
                        className="rounded-full bg-white/15 p-1.5 backdrop-blur-sm hover:bg-white/25"
                        aria-label={isMuted ? '음소거 해제' : '음소거'}
                      >
                        {isMuted ? (
                          <VolumeX className="h-3.5 w-3.5" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleFullscreenVideo}
                        className="rounded-full bg-white/15 p-1.5 backdrop-blur-sm hover:bg-white/25"
                        title="전체화면 재생"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Arrow */}
            {videos.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] shadow-card transition hover:border-[#C8A97E] hover:bg-[#FBF7F0]"
                aria-label="다음 샘플 영상"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Video Brief, Planning Points, Production Tags & Inline Edit */}
        <div className="lg:col-span-7 xl:col-span-7 space-y-4">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FBF7F0] border border-[#C8A97E]/40 px-3 py-1 text-[11px] font-bold text-[#8A6D43]">
                  <Sparkles className="h-3 w-3 text-[#C8A97E]" />
                  SAMPLE #{String(activeIndex + 1).padStart(2, '0')} · {activeVideo.fileSizeLabel}
                </div>
                <h2 className="mt-3 text-xl font-bold leading-snug text-[#0F172A] sm:text-2xl">
                  {activeVideo.headline}
                </h2>
                <p className="mt-1 text-xs text-slate-400">원본 파일명: {activeVideo.title}</p>
              </div>

              {!presentationMode && !isEditingMeta && (
                <button
                  type="button"
                  onClick={startEditMeta}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-[#C8A97E] hover:bg-[#FBF7F0] hover:text-[#0F172A]"
                >
                  <Pencil className="h-3.5 w-3.5 text-[#A8895E]" />
                  문구 편집
                </button>
              )}
            </div>

            {isEditingMeta ? (
              <div className="mt-5 space-y-4 rounded-2xl border border-[#C8A97E]/60 bg-[#FBF7F0]/50 p-4">
                <div>
                  <label className="block text-xs font-bold text-[#0F172A]">
                    영상 표시 제목 (헤드라인)
                  </label>
                  <input
                    type="text"
                    value={draftHeadline}
                    onChange={(e) => setDraftHeadline(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F172A]">
                    기획 포인트 (줄바꿈으로 항목 구분)
                  </label>
                  <textarea
                    rows={4}
                    value={draftPoints}
                    onChange={(e) => setDraftPoints(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed focus:border-[#0F172A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0F172A]">
                    제작 방식 태그 (쉼표로 구분)
                  </label>
                  <input
                    type="text"
                    value={draftTags}
                    onChange={(e) => setDraftTags(e.target.value)}
                    placeholder="예: 9:16 숏폼, AI 재연 결합, 초상권 제로"
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0F172A] focus:outline-none"
                  />
                </div>
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingMeta(false)}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    <X className="h-3.5 w-3.5" />
                    취소
                  </button>
                  <button
                    type="button"
                    onClick={saveEditMeta}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B]"
                  >
                    <Check className="h-3.5 w-3.5 text-[#C8A97E]" />
                    저장하기
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* Planning Points */}
                <div className="mt-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#A8895E]">
                    PLANNING POINTS
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-[#0F172A]">핵심 기획 · 연출 포인트</h3>
                  <ul className="mt-3 space-y-2.5">
                    {activeVideo.planningPoints.length > 0 ? (
                      activeVideo.planningPoints.map((pt, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-700"
                        >
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-[10px] font-bold text-[#C8A97E]">
                            {i + 1}
                          </span>
                          <span>{pt}</span>
                        </li>
                      ))
                    ) : (
                      <li className="rounded-2xl bg-slate-50 p-3.5 text-xs text-slate-500">
                        기획 포인트가 입력되지 않았습니다.
                      </li>
                    )}
                  </ul>
                </div>

                {/* Production Tags */}
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                    <Tag className="h-3.5 w-3.5 text-[#A8895E]" />
                    제작 방식 태그
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeVideo.productionTags.map((tag, i) => (
                      <span
                        key={i}
                        className="rounded-xl bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-[#E6D2B5]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Thumbnail / Playlist Switcher Strip */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#0F172A]">
                샘플 영상 리스트 ({videos.length}편)
              </h3>
              <span className="text-xs text-slate-400">터치하여 즉시 전환</span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {videos.map((vid, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`flex items-center gap-3.5 rounded-2xl border p-3 text-left transition ${
                      isSelected
                        ? 'border-[#0F172A] bg-[#0F172A] text-white shadow-sm'
                        : 'border-slate-200 bg-[#F8FAFC] text-[#0F172A] hover:border-[#C8A97E] hover:bg-[#FBF7F0]'
                    }`}
                  >
                    <div
                      className={`flex h-14 w-10 shrink-0 flex-col items-center justify-center rounded-xl text-xs font-bold ${
                        isSelected
                          ? 'bg-[#C8A97E] text-[#0F172A]'
                          : 'bg-[#0F172A] text-[#C8A97E]'
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 fill-current" />
                      <span className="mt-0.5 text-[9px]">9:16</span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div
                        className={`text-[10px] font-bold ${
                          isSelected ? 'text-[#C8A97E]' : 'text-slate-400'
                        }`}
                      >
                        SAMPLE {String(idx + 1).padStart(2, '0')} · {vid.fileSizeLabel}
                      </div>
                      <div className="mt-0.5 truncate text-xs font-bold">{vid.headline}</div>
                      <div
                        className={`truncate text-[11px] ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {vid.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
