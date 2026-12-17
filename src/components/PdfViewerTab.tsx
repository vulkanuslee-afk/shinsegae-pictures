import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import {
  FileText,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Columns2,
  AlignJustify,
  RotateCcw,
  Loader2,
  AlertCircle,
} from 'lucide-react';
import type { PdfDocumentItem } from '../types/project';
import { resolveAssetArrayBuffer } from '../storage/db';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfViewerTabProps {
  documents: PdfDocumentItem[];
  initialDocId?: string | null;
  onConsumedInitialDoc?: () => void;
}

type ViewMode = 'slide' | 'scroll';

interface PdfCanvasPageProps {
  pdfDoc: pdfjsLib.PDFDocumentProxy;
  pageNumber: number;
  containerWidth: number;
  zoom: number;
  fullscreen?: boolean;
}

const PdfCanvasPage: React.FC<PdfCanvasPageProps> = ({
  pdfDoc,
  pageNumber,
  containerWidth,
  zoom,
  fullscreen,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [rendering, setRendering] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let renderTask: pdfjsLib.RenderTask | null = null;

    async function renderPage() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      setRendering(true);

      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = Math.max(260, containerWidth);
        const fitScale = targetWidth / baseViewport.width;
        const effectiveScale = fitScale * zoom;
        const viewport = page.getViewport({ scale: effectiveScale });

        const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, viewport.width, viewport.height);

        renderTask = page.render({
          canvasContext: ctx,
          viewport,
        });
        await renderTask.promise;
        if (!cancelled) setRendering(false);
      } catch (err: unknown) {
        const name = err instanceof Error ? err.name : '';
        if (name !== 'RenderingCancelledException' && !cancelled) {
          console.error('PDF page render error:', err);
          setRendering(false);
        }
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // ignore
        }
      }
    };
  }, [pdfDoc, pageNumber, containerWidth, zoom]);

  return (
    <div
      className={`relative mx-auto flex justify-center overflow-hidden rounded-xl bg-white shadow-premium ${
        fullscreen ? 'ring-1 ring-white/15' : 'border border-slate-200/80'
      }`}
    >
      <canvas ref={canvasRef} className="block max-w-none" />
      {rendering && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/75 backdrop-blur-[1px]">
          <Loader2 className="h-6 w-6 animate-spin text-[#0F172A]" />
        </div>
      )}
    </div>
  );
};

export const PdfViewerTab: React.FC<PdfViewerTabProps> = ({
  documents,
  initialDocId,
  onConsumedInitialDoc,
}) => {
  const [selectedDocId, setSelectedDocId] = useState<string>(
    initialDocId && documents.some((d) => d.id === initialDocId)
      ? initialDocId
      : documents[0]?.id ?? ''
  );
  const [pdfDoc, setPdfDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [viewMode, setViewMode] = useState<ViewMode>('slide');
  const [zoom, setZoom] = useState<number>(1);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [containerWidth, setContainerWidth] = useState<number>(780);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const fsRootRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  // Apply requested initialDocId when jumping directly to Proposal or Contract
  useEffect(() => {
    if (initialDocId && documents.some((d) => d.id === initialDocId)) {
      setSelectedDocId(initialDocId);
      setCurrentPage(1);
      onConsumedInitialDoc?.();
    }
  }, [initialDocId, documents, onConsumedInitialDoc]);

  // Sync selectedDocId if documents array changes
  useEffect(() => {
    if (documents.length === 0) {
      setSelectedDocId('');
      return;
    }
    if (!documents.some((d) => d.id === selectedDocId)) {
      setSelectedDocId(documents[0].id);
    }
  }, [documents, selectedDocId]);

  const activeDoc = documents.find((d) => d.id === selectedDocId) ?? documents[0];

  // Observe stage width for crisp fit-to-width rendering
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      const pad = isFullscreen ? 48 : 32;
      const maxW = isFullscreen ? 1120 : 860;
      const w = Math.min(maxW, Math.max(280, el.clientWidth - pad));
      setContainerWidth(w);
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [isFullscreen]);

  // Load selected PDF via pdfjs-dist
  useEffect(() => {
    let active = true;
    let loadedDoc: pdfjsLib.PDFDocumentProxy | null = null;

    async function loadPdf() {
      if (!activeDoc) {
        setPdfDoc(null);
        setNumPages(0);
        return;
      }

      setLoading(true);
      setError(null);
      setCurrentPage(1);
      setZoom(1);

      try {
        const buffer = await resolveAssetArrayBuffer(activeDoc.asset);
        if (!active) return;

        const loadingTask = pdfjsLib.getDocument({
          data: new Uint8Array(buffer),
          cMapUrl: './cmaps/',
          cMapPacked: true,
          standardFontDataUrl: './standard_fonts/',
        });

        loadedDoc = await loadingTask.promise;
        if (!active) {
          loadedDoc.destroy();
          return;
        }

        setPdfDoc(loadedDoc);
        setNumPages(loadedDoc.numPages);
      } catch (err) {
        console.error('Failed to load PDF:', err);
        if (active) {
          setError('PDF 문서를 불러오는 중 오류가 발생했습니다.');
          setPdfDoc(null);
          setNumPages(0);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadPdf();

    return () => {
      active = false;
      if (loadedDoc) {
        loadedDoc.destroy();
      }
    };
  }, [activeDoc]);

  const goPrev = useCallback(() => {
    setCurrentPage((p) => Math.max(1, p - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentPage((p) => Math.min(numPages || 1, p + 1));
  }, [numPages]);

  // Keyboard navigation in slide / fullscreen mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      }
      if (viewMode === 'slide' && numPages > 1) {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') {
          goNext();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          goPrev();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen, viewMode, numPages, goNext, goPrev]);

  // Keep state in sync if user exits native fullscreen via Esc
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!isFullscreen) {
      setIsFullscreen(true);
      setViewMode('slide');
      setZoom(1);
      // Try native Fullscreen API if available (gracefully falls back to full-viewport overlay on iOS)
      requestAnimationFrame(() => {
        const target = fsRootRef.current;
        if (target && target.requestFullscreen) {
          target.requestFullscreen().catch(() => {
            // Overlay mode still active
          });
        }
      });
    } else {
      setIsFullscreen(false);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (viewMode !== 'slide' || zoom > 1.05) return;
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || viewMode !== 'slide' || zoom > 1.05) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx > 50) goPrev();
    else if (dx < -50) goNext();
  };

  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white py-20 text-center">
        <FileText className="h-12 w-12 text-slate-300" />
        <p className="mt-3 text-base font-bold text-[#0F172A]">등록된 제안서 PDF가 없습니다</p>
        <p className="mt-1 text-xs text-slate-500">
          기획안 수정 화면에서 PDF 파일을 드래그 앤 드롭으로 추가할 수 있습니다.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={fsRootRef}
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 flex flex-col bg-[#0B1120] text-white'
          : 'space-y-4 pb-24 lg:pb-10'
      }
    >
      {/* Multi-PDF Document Switcher Chips */}
      <div
        className={
          isFullscreen
            ? 'border-b border-white/10 bg-[#0F172A]/95 px-4 py-3'
            : 'rounded-3xl border border-slate-200/90 bg-white p-4 shadow-card sm:p-5'
        }
      >
        {!isFullscreen && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#A8895E]">
                IN-APP PDF PRESENTATION VIEWER
              </div>
              <h2 className="text-base font-bold text-[#0F172A] sm:text-lg">
                제안서 · 콘티 문서 ({documents.length}건)
              </h2>
            </div>
            {activeDoc && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {activeDoc.fileSizeLabel} · 총 {numPages || '-'}페이지
              </span>
            )}
          </div>
        )}

        {/* Document Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {documents.map((doc, idx) => {
            const active = doc.id === activeDoc?.id;
            return (
              <button
                key={doc.id}
                type="button"
                onClick={() => setSelectedDocId(doc.id)}
                className={`group flex shrink-0 items-center gap-2 rounded-2xl border px-3.5 py-2 text-left transition ${
                  active
                    ? isFullscreen
                      ? 'border-[#C8A97E] bg-[#C8A97E] text-[#0F172A]'
                      : 'border-[#0F172A] bg-[#0F172A] text-white shadow-sm'
                    : isFullscreen
                      ? 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#C8A97E] hover:bg-[#FBF7F0]'
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold ${
                    active
                      ? isFullscreen
                        ? 'bg-[#0F172A] text-[#C8A97E]'
                        : 'bg-[#C8A97E] text-[#0F172A]'
                      : isFullscreen
                        ? 'bg-white/10 text-slate-300'
                        : 'bg-white text-slate-500'
                  }`}
                >
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-tight whitespace-nowrap">
                    {doc.shortLabel || doc.title}
                  </div>
                  {!isFullscreen && (
                    <div
                      className={`max-w-[200px] truncate text-[10px] ${
                        active ? 'text-slate-300' : 'text-slate-400'
                      }`}
                    >
                      {doc.title}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Document Full Display Title & Description */}
        {!isFullscreen && activeDoc && (
          <div className="mt-3 flex flex-col gap-1 rounded-2xl bg-[#F8FAFC] px-4 py-2.5 border border-slate-100 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="shrink-0 rounded-md bg-[#FBF7F0] border border-[#C8A97E]/40 px-2 py-0.5 text-[10px] font-bold text-[#8A6D43]">
                  {activeDoc.category}
                </span>
                <span className="truncate text-xs font-bold text-[#0F172A] sm:text-sm">
                  {activeDoc.title}
                </span>
              </div>
              {activeDoc.description && (
                <p className="mt-1 text-xs text-slate-500">{activeDoc.description}</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Viewer Toolbar */}
      <div
        className={`flex flex-wrap items-center justify-between gap-2 ${
          isFullscreen
            ? 'border-b border-white/10 bg-[#0F172A]/80 px-4 py-2.5'
            : 'rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 shadow-sm'
        }`}
      >
        {/* View Mode Switch */}
        <div
          className={`inline-flex rounded-xl p-1 ${
            isFullscreen ? 'bg-white/10' : 'bg-slate-100'
          }`}
        >
          <button
            type="button"
            onClick={() => setViewMode('slide')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === 'slide'
                ? 'bg-[#0F172A] text-white shadow-sm ring-1 ring-[#C8A97E]/40'
                : isFullscreen
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            <Columns2 className="h-3.5 w-3.5" />
            슬라이드
          </button>
          <button
            type="button"
            onClick={() => setViewMode('scroll')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              viewMode === 'scroll'
                ? 'bg-[#0F172A] text-white shadow-sm ring-1 ring-[#C8A97E]/40'
                : isFullscreen
                  ? 'text-slate-300 hover:text-white'
                  : 'text-slate-600 hover:text-[#0F172A]'
            }`}
          >
            <AlignJustify className="h-3.5 w-3.5" />
            세로 스크롤
          </button>
        </div>

        {/* Page Stepper (in Slide Mode) */}
        {viewMode === 'slide' && numPages > 0 && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentPage <= 1}
              className={`rounded-xl p-2 transition disabled:opacity-35 ${
                isFullscreen
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-slate-100 text-[#0F172A] hover:bg-slate-200'
              }`}
              aria-label="이전 페이지"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="min-w-[74px] text-center text-xs font-bold tabular-nums">
              {currentPage} / {numPages}
            </span>
            <button
              type="button"
              onClick={goNext}
              disabled={currentPage >= numPages}
              className={`rounded-xl p-2 transition disabled:opacity-35 ${
                isFullscreen
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-slate-100 text-[#0F172A] hover:bg-slate-200'
              }`}
              aria-label="다음 페이지"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* Zoom + Fullscreen Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.6, +(z - 0.15).toFixed(2)))}
            className={`rounded-xl p-2 transition ${
              isFullscreen
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-slate-100 text-[#0F172A] hover:bg-slate-200'
            }`}
            title="축소"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(1)}
            className={`min-w-[52px] rounded-xl px-2 py-1.5 text-center text-xs font-semibold tabular-nums transition ${
              isFullscreen
                ? 'bg-white/10 text-slate-200 hover:bg-white/20'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
            title="기본 배율로 초기화"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(2.4, +(z + 0.15).toFixed(2)))}
            className={`rounded-xl p-2 transition ${
              isFullscreen
                ? 'bg-white/10 text-white hover:bg-white/20'
                : 'bg-slate-100 text-[#0F172A] hover:bg-slate-200'
            }`}
            title="확대"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          {zoom !== 1 && (
            <button
              type="button"
              onClick={() => setZoom(1)}
              className={`rounded-xl p-2 transition ${
                isFullscreen
                  ? 'bg-white/10 text-white hover:bg-white/20'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
              title="배율 초기화"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            className="ml-1 inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] px-3 py-2 text-xs font-semibold text-white ring-1 ring-[#C8A97E]/40 transition hover:bg-[#1E293B]"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5 text-[#C8A97E]" />
                <span>닫기</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5 text-[#C8A97E]" />
                <span className="hidden sm:inline">전체화면 발표</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Render Stage */}
      <div
        ref={stageRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative overflow-auto ${
          isFullscreen
            ? 'flex-1 px-4 py-6'
            : 'min-h-[520px] rounded-3xl border border-slate-200/90 bg-slate-200/60 p-4 sm:p-6'
        }`}
      >
        {loading && (
          <div className="flex min-h-[420px] flex-col items-center justify-center gap-3 text-slate-500">
            <Loader2 className="h-8 w-8 animate-spin text-[#C8A97E]" />
            <div className="text-sm font-medium">PDF 문서를 렌더링하고 있습니다...</div>
          </div>
        )}

        {error && !loading && (
          <div className="flex min-h-[360px] flex-col items-center justify-center gap-2 text-center">
            <AlertCircle className="h-9 w-9 text-red-500" />
            <div className="text-sm font-bold text-red-600">{error}</div>
          </div>
        )}

        {!loading && !error && pdfDoc && (
          <>
            {viewMode === 'slide' ? (
              <div className="flex flex-col items-center gap-4">
                <div className="relative flex w-full items-center justify-center">
                  {/* Side Quick Prev/Next Buttons on Desktop */}
                  {numPages > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={goPrev}
                        disabled={currentPage <= 1}
                        className="hidden md:flex absolute left-1 z-10 h-11 w-11 items-center justify-center rounded-full bg-[#0F172A]/85 text-white shadow-lg backdrop-blur transition hover:bg-[#0F172A] disabled:opacity-25"
                        aria-label="이전 슬라이드"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        disabled={currentPage >= numPages}
                        className="hidden md:flex absolute right-1 z-10 h-11 w-11 items-center justify-center rounded-full bg-[#0F172A]/85 text-white shadow-lg backdrop-blur transition hover:bg-[#0F172A] disabled:opacity-25"
                        aria-label="다음 슬라이드"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}

                  <PdfCanvasPage
                    pdfDoc={pdfDoc}
                    pageNumber={currentPage}
                    containerWidth={containerWidth}
                    zoom={zoom}
                    fullscreen={isFullscreen}
                  />
                </div>

                {/* Page Dot/Number Strip */}
                {numPages > 1 && (
                  <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                    {Array.from({ length: numPages }, (_, i) => i + 1).map((pg) => (
                      <button
                        key={pg}
                        type="button"
                        onClick={() => setCurrentPage(pg)}
                        className={`h-8 min-w-[32px] rounded-xl px-2 text-xs font-bold transition ${
                          pg === currentPage
                            ? 'bg-[#0F172A] text-[#C8A97E] shadow-sm ring-1 ring-[#C8A97E]/50'
                            : isFullscreen
                              ? 'bg-white/10 text-slate-300 hover:bg-white/20'
                              : 'bg-white text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {pg}
                      </button>
                    ))}
                  </div>
                )}

                <p
                  className={`text-[11px] ${
                    isFullscreen ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  좌우 스와이프 또는 방향키(← / →)로 슬라이드를 넘길 수 있습니다.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {Array.from({ length: numPages }, (_, i) => i + 1).map((pg) => (
                  <div key={pg} className="space-y-1.5">
                    <div
                      className={`text-center text-[11px] font-semibold ${
                        isFullscreen ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      Page {pg} / {numPages}
                    </div>
                    <PdfCanvasPage
                      pdfDoc={pdfDoc}
                      pageNumber={pg}
                      containerWidth={containerWidth}
                      zoom={zoom}
                      fullscreen={isFullscreen}
                    />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
