import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Award,
  Sparkles,
  Monitor,
  Smartphone,
  Clock,
  MapPin,
  Clapperboard,
  Layers,
} from 'lucide-react';
import {
  FILMOGRAPHY_CAPABILITIES,
  FILMOGRAPHY_ITEMS,
  type FilmFormat,
  type FilmographyItem,
  type FilmTopic,
} from '../data/filmography';

type FormatFilter = 'all' | FilmFormat;
type TopicFilter = 'all' | FilmTopic;

interface FilmographyViewProps {
  initialFilmId?: string | null;
  onConsumedInitialFilm?: () => void;
}

export const FilmographyView: React.FC<FilmographyViewProps> = ({
  initialFilmId,
  onConsumedInitialFilm,
}) => {
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');
  const [selectedId, setSelectedId] = useState<string | null>(initialFilmId ?? null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const gridRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (initialFilmId) {
      setFormatFilter('all');
      setTopicFilter('all');
      setSelectedId(initialFilmId);
      onConsumedInitialFilm?.();
    }
  }, [initialFilmId, onConsumedInitialFilm]);

  const applyCapabilityFilter = (index: number) => {
    if (index === 0) {
      setFormatFilter('all');
      setTopicFilter('정책·도시 브랜딩');
    } else if (index === 1) {
      setFormatFilter('16:9');
      setTopicFilter('all');
    } else if (index === 2) {
      setFormatFilter('9:16');
      setTopicFilter('all');
    } else {
      setFormatFilter('all');
      setTopicFilter('다큐·스토리텔링');
    }
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filtered = FILMOGRAPHY_ITEMS.filter((item) => {
    const matchFormat = formatFilter === 'all' || item.format === formatFilter;
    const matchTopic = topicFilter === 'all' || item.topic === topicFilter;
    return matchFormat && matchTopic;
  });

  const selectedIndex = selectedId
    ? filtered.findIndex((item) => item.id === selectedId)
    : -1;
  const activeItem: FilmographyItem | null =
    selectedIndex >= 0 ? filtered[selectedIndex] : null;

  useEffect(() => {
    if (!activeItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
      if (e.key === 'ArrowRight' && filtered.length > 1) {
        const next = filtered[(selectedIndex + 1) % filtered.length];
        setSelectedId(next.id);
      }
      if (e.key === 'ArrowLeft' && filtered.length > 1) {
        const prev = filtered[(selectedIndex - 1 + filtered.length) % filtered.length];
        setSelectedId(prev.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeItem, filtered, selectedIndex]);

  const count16x9 = FILMOGRAPHY_ITEMS.filter((i) => i.format === '16:9').length;
  const count9x16 = FILMOGRAPHY_ITEMS.filter((i) => i.format === '9:16').length;

  return (
    <div className="space-y-6 pb-24 lg:pb-12">
      {/* Hero Banner Emphasizing Multi-Topic & Multi-Format Production Capability */}
      <section className="relative overflow-hidden rounded-3xl bg-[#0F172A] px-6 py-7 text-white shadow-premium sm:px-8 sm:py-9">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, #C8A97E 0%, transparent 70%)' }}
        />
        <div className="relative space-y-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C8A97E]/35 bg-[#C8A97E]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#E6D2B5]">
                <Award className="h-3.5 w-3.5 text-[#C8A97E]" />
                SHINSEGAE PICTURES · FILMOGRAPHY
              </div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                어떤 주제든, 어떤 포맷이든
                <span className="text-[#C8A97E]"> 원스톱 제작</span>합니다
              </h1>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                4K 가로형 시네마틱 다큐멘터리와 드론 항공촬영부터 9:16 고전환 SNS 숏폼·흑백
                드라마·지자체 정책 홍보까지 — 전국 20여 개 지자체·공공기관과 검증된 신세계픽쳐스의
                실전 포트폴리오 {FILMOGRAPHY_ITEMS.length}편을 직접 확인해 보세요.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 shrink-0">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 text-center">
                <div className="text-xl font-bold text-[#C8A97E] sm:text-2xl">
                  {FILMOGRAPHY_ITEMS.length}편
                </div>
                <div className="mt-0.5 text-[11px] text-slate-300">대표 필모그래피</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 text-center">
                <div className="text-xl font-bold text-white sm:text-2xl">30+</div>
                <div className="mt-0.5 text-[11px] text-slate-300">공공·지자체 수상</div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-3 text-center">
                <div className="text-xl font-bold text-white sm:text-2xl">ALL</div>
                <div className="mt-0.5 text-[11px] text-slate-300">16:9 · 9:16 · 4K</div>
              </div>
            </div>
          </div>

          {/* 4 Interactive Versatility Pillars */}
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 xl:grid-cols-4">
            {FILMOGRAPHY_CAPABILITIES.map((cap, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => applyCapabilityFilter(idx)}
                className="group rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-left backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-[#C8A97E]/70 hover:bg-white/[0.12] active:scale-[0.98]"
              >
                <span className="inline-block rounded-lg bg-[#C8A97E]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#E6D2B5]">
                  {cap.badge}
                </span>
                <div className="mt-2 text-sm font-bold text-white group-hover:text-[#E6D2B5] transition">
                  {cap.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">{cap.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Format & Topic Filter Bar */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-4 shadow-card sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Format Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 mr-1">
              <Layers className="h-3.5 w-3.5 text-[#A8895E]" />
              포맷
            </span>
            <button
              type="button"
              onClick={() => setFormatFilter('all')}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                formatFilter === 'all'
                  ? 'bg-[#0F172A] text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              전체 포맷 ({FILMOGRAPHY_ITEMS.length})
            </button>
            <button
              type="button"
              onClick={() => setFormatFilter('16:9')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                formatFilter === '16:9'
                  ? 'bg-[#0F172A] text-[#E6D2B5] shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
              16:9 가로형 4K ({count16x9})
            </button>
            <button
              type="button"
              onClick={() => setFormatFilter('9:16')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-bold transition ${
                formatFilter === '9:16'
                  ? 'bg-[#0F172A] text-[#E6D2B5] shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
              9:16 세로형 숏폼 ({count9x16})
            </button>
          </div>

          {/* Topic Filters */}
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', '정책·도시 브랜딩', '관광·로컬 투어', '다큐·스토리텔링'] as TopicFilter[]).map(
              (topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setTopicFilter(topic)}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                    topicFilter === topic
                      ? 'border-[#C8A97E] bg-[#FBF7F0] text-[#7A5E35]'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {topic === 'all' ? '전체 주제' : topic}
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* Filmography Gallery Grid */}
      <section ref={gridRef} className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelectedId(item.id)}
            className="group cursor-pointer overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-card transition duration-200 hover:-translate-y-1 hover:border-[#C8A97E] hover:shadow-premium flex flex-col"
          >
            {/* Poster Thumbnail */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B1120]">
              <img
                src={item.thumbnailUrl}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />

              {/* Top Format & Topic Badges */}
              <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-extrabold backdrop-blur-md ${
                    item.format === '16:9'
                      ? 'bg-[#C8A97E] text-[#0F172A]'
                      : 'bg-[#0F172A]/85 text-[#E6D2B5] ring-1 ring-[#C8A97E]/40'
                  }`}
                >
                  {item.format === '16:9' ? (
                    <Monitor className="h-3 w-3" />
                  ) : (
                    <Smartphone className="h-3 w-3" />
                  )}
                  {item.resolutionBadge}
                </span>

                <span className="inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                  <Clock className="h-3 w-3 text-[#C8A97E]" />
                  {item.duration}
                </span>
              </div>

              {/* Center Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-13 w-13 items-center justify-center rounded-full bg-[#0F172A]/80 p-3.5 text-[#C8A97E] ring-2 ring-[#C8A97E]/60 backdrop-blur-sm transition duration-200 group-hover:scale-110 group-hover:bg-[#C8A97E] group-hover:text-[#0F172A]">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </div>
              </div>

              {/* Bottom Region Tag */}
              <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-200">
                  <MapPin className="h-3 w-3 text-[#C8A97E]" />
                  {item.regionOrClient}
                </span>
                <span className="rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-medium backdrop-blur-sm">
                  {item.topic}
                </span>
              </div>
            </div>

            {/* Card Body */}
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#8A6D43] transition">
                  {item.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {item.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3">
                {item.productionTags.map((tag, i) => (
                  <span
                    key={i}
                    className="rounded-lg bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      {filtered.length === 0 && (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white py-16 text-center">
          <Clapperboard className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-2 text-sm font-bold text-[#0F172A]">
            선택하신 조건에 해당하는 영상이 없습니다.
          </p>
          <button
            type="button"
            onClick={() => {
              setFormatFilter('all');
              setTopicFilter('all');
            }}
            className="mt-3 rounded-xl bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white"
          >
            전체 필모그래피 보기
          </button>
        </div>
      )}

      {/* Adaptive Cinema Modal Player */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setSelectedId(null)}
        >
          <div
            className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0F172A] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#C8A97E] px-2.5 py-0.5 text-[10px] font-extrabold text-[#0F172A]">
                    {activeItem.resolutionBadge}
                  </span>
                  <span className="text-xs font-medium text-[#E6D2B5]">
                    {activeItem.regionOrClient} · {activeItem.topic}
                  </span>
                </div>
                <h2 className="mt-1 truncate text-base font-bold sm:text-lg">
                  {activeItem.title}
                </h2>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {filtered.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedId(
                          filtered[(selectedIndex - 1 + filtered.length) % filtered.length].id
                        )
                      }
                      className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20"
                      aria-label="이전 작품"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedId(filtered[(selectedIndex + 1) % filtered.length].id)
                      }
                      className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20"
                      aria-label="다음 작품"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  className="rounded-xl bg-white/10 p-2 text-white hover:bg-white/20"
                  aria-label="닫기"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Video + Info Body */}
            <div className="overflow-y-auto p-4 sm:p-6">
              <div
                className={
                  activeItem.format === '9:16'
                    ? 'grid grid-cols-1 items-center gap-6 md:grid-cols-12'
                    : 'space-y-5'
                }
              >
                {/* Video Stage */}
                <div
                  className={
                    activeItem.format === '9:16'
                      ? 'md:col-span-5 flex justify-center'
                      : 'w-full'
                  }
                >
                  {activeItem.format === '9:16' ? (
                    <div className="w-full max-w-[300px] overflow-hidden rounded-[30px] bg-black p-2 ring-2 ring-white/15 shadow-2xl">
                      <video
                        ref={videoRef}
                        key={activeItem.videoUrl}
                        src={activeItem.videoUrl}
                        poster={activeItem.thumbnailUrl}
                        controls
                        autoPlay
                        playsInline
                        className="aspect-[9/16] w-full rounded-[22px] bg-black object-contain"
                      />
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-2xl bg-black ring-1 ring-white/15 shadow-2xl">
                      <video
                        ref={videoRef}
                        key={activeItem.videoUrl}
                        src={activeItem.videoUrl}
                        poster={activeItem.thumbnailUrl}
                        controls
                        autoPlay
                        playsInline
                        className="aspect-video w-full bg-black object-contain"
                      />
                    </div>
                  )}
                </div>

                {/* Production Brief */}
                <div
                  className={
                    activeItem.format === '9:16' ? 'md:col-span-7 space-y-4' : 'space-y-3'
                  }
                >
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8A97E]">
                    <Sparkles className="h-3.5 w-3.5" />
                    PRODUCTION NOTE · 러닝타임 {activeItem.duration}
                  </div>
                  <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                    {activeItem.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {activeItem.productionTags.map((tag, i) => (
                      <span
                        key={i}
                        className="rounded-xl border border-[#C8A97E]/30 bg-[#C8A97E]/10 px-3 py-1.5 text-xs font-semibold text-[#E6D2B5]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
