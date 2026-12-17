import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Home,
  FileText,
  Film,
  PlusCircle,
  Lock,
  Unlock,
  Presentation,
  Clapperboard,
  FolderKanban,
  Loader2,
  Award,
} from 'lucide-react';
import type { DetailTab, MainRoute, Project, SampleVideoItem } from './types/project';
import { FILMOGRAPHY_ITEMS } from './data/filmography';
import {
  deleteProject,
  loadAllProjects,
  resetSeededProject,
  saveProject,
} from './storage/db';
import { HomeDashboard } from './components/HomeDashboard';
import { ProjectDetail } from './components/ProjectDetail';
import { ProjectEditor } from './components/ProjectEditor';
import { FilmographyView } from './components/FilmographyView';

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [route, setRoute] = useState<MainRoute>('home');
  const [activeProjectId, setActiveProjectId] = useState<string>('rejoice-care-master');
  const [detailTab, setDetailTab] = useState<DetailTab>('summary');
  const [pendingFilmId, setPendingFilmId] = useState<string | null>(null);
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [presentationMode, setPresentationMode] = useState<boolean>(false);
  const [toast, setToast] = useState<string | null>(null);
  const [longPressProgress, setLongPressProgress] = useState<number>(0);

  const longPressTimerRef = useRef<number | null>(null);
  const longPressIntervalRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Initial load from hybrid storage (Seeded + IndexedDB)
  useEffect(() => {
    let mounted = true;
    loadAllProjects().then((loaded) => {
      if (!mounted) return;
      setProjects(loaded);
      if (loaded.length > 0) {
        setActiveProjectId(loaded[0].id);
      }
      setLoading(false);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const activeProject =
    projects.find((p) => p.id === activeProjectId) ?? projects[0] ?? null;

  const editingProject = editingProjectId
    ? projects.find((p) => p.id === editingProjectId) ?? null
    : null;

  // Toggle presentation mode
  const enterPresentationMode = () => {
    setPresentationMode(true);
    if (route === 'editor') {
      setRoute(activeProject ? 'detail' : 'home');
      setEditingProjectId(null);
    }
    showToast('발표 모드(클라이언트 잠금)가 활성화되었습니다.');
  };

  const exitPresentationMode = useCallback(() => {
    setPresentationMode(false);
    showToast('관리자 모드로 전환되었습니다.');
  }, [showToast]);

  // 2-second Long Press on Logo to unlock Presentation Mode
  const cancelLongPress = () => {
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    if (longPressIntervalRef.current) {
      window.clearInterval(longPressIntervalRef.current);
      longPressIntervalRef.current = null;
    }
    setLongPressProgress(0);
  };

  const startLogoLongPress = () => {
    if (!presentationMode) return;
    cancelLongPress();
    const start = Date.now();
    const duration = 2000;

    longPressIntervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - start;
      setLongPressProgress(Math.min(100, Math.round((elapsed / duration) * 100)));
    }, 50);

    longPressTimerRef.current = window.setTimeout(() => {
      cancelLongPress();
      exitPresentationMode();
    }, duration);
  };

  const handleOpenProject = (projectId: string, tab: DetailTab = 'summary') => {
    setActiveProjectId(projectId);
    setDetailTab(tab);
    setRoute('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFilmography = (initialFilmId?: string) => {
    setPendingFilmId(initialFilmId ?? null);
    setRoute('filmography');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartCreate = () => {
    if (presentationMode) return;
    setEditingProjectId(null);
    setRoute('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartEdit = (projectId: string) => {
    if (presentationMode) return;
    setEditingProjectId(projectId);
    setRoute('editor');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveProject = async (saved: Project) => {
    await saveProject(saved);
    const reloaded = await loadAllProjects();
    setProjects(reloaded);
    setActiveProjectId(saved.id);
    setDetailTab('summary');
    setEditingProjectId(null);
    setRoute('detail');
    showToast(`'${saved.clientName}' 기획안이 안전하게 저장되었습니다.`);
  };

  const handleDeleteProject = async (project: Project) => {
    if (presentationMode) return;
    const confirmed = window.confirm(
      `'${project.clientName} — ${project.projectTitle}' 기획안과 업로드된 파일을 삭제하시겠습니까?`
    );
    if (!confirmed) return;

    await deleteProject(project);
    const reloaded = await loadAllProjects();
    setProjects(reloaded);
    if (activeProjectId === project.id) {
      setActiveProjectId(reloaded[0]?.id ?? '');
      setRoute('home');
    }
    showToast('기획안이 삭제되었습니다.');
  };

  const handleResetSeeded = async () => {
    const restored = await resetSeededProject();
    const reloaded = await loadAllProjects();
    setProjects(reloaded);
    setActiveProjectId(restored.id);
    showToast('즐거운간호재가요양센터 기본 기획안이 복원되었습니다.');
  };

  const handleUpdateVideoMeta = async (
    videoId: string,
    patch: Partial<SampleVideoItem>
  ) => {
    if (!activeProject) return;
    const updated: Project = {
      ...activeProject,
      sampleVideos: activeProject.sampleVideos.map((v) =>
        v.id === videoId ? { ...v, ...patch } : v
      ),
      updatedAt: new Date().toISOString(),
    };
    await saveProject(updated);
    setProjects((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    showToast('샘플 영상 기획 문구가 저장되었습니다.');
  };

  const jumpToGlobalTab = (target: 'home' | 'filmography' | 'pdf' | 'video' | 'new') => {
    if (target === 'home') {
      setRoute('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (target === 'filmography') {
      handleOpenFilmography();
      return;
    }
    if (target === 'new') {
      handleStartCreate();
      return;
    }
    if (!activeProject) {
      setRoute('home');
      return;
    }
    setDetailTab(target);
    setRoute('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const BrandLogoBlock = ({ compact = false }: { compact?: boolean }) => (
    <div
      onMouseDown={startLogoLongPress}
      onMouseUp={cancelLongPress}
      onMouseLeave={cancelLongPress}
      onTouchStart={startLogoLongPress}
      onTouchEnd={cancelLongPress}
      onTouchCancel={cancelLongPress}
      onClick={() => {
        if (!presentationMode) setRoute('home');
      }}
      title={
        presentationMode
          ? '2초간 길게 누르면 발표 모드가 해제됩니다'
          : '기획안 홈으로 이동'
      }
      className="relative flex cursor-pointer select-none items-center gap-2.5"
    >
      <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#C8A97E] shadow-sm ring-1 ring-[#C8A97E]/40">
        <Clapperboard className="h-4 w-4" />
        {longPressProgress > 0 && (
          <svg
            className="pointer-events-none absolute -inset-1 h-11 w-11 -rotate-90"
            viewBox="0 0 44 44"
          >
            <circle
              cx="22"
              cy="22"
              r="19"
              fill="none"
              stroke="#C8A97E"
              strokeWidth="3"
              strokeDasharray={119.38}
              strokeDashoffset={119.38 * (1 - longPressProgress / 100)}
            />
          </svg>
        )}
      </div>
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-extrabold tracking-[0.14em] ${
              compact ? 'text-xs sm:text-sm text-[#0F172A]' : 'text-sm text-white'
            }`}
          >
            SHINSEGAE PICTURES
          </span>
        </div>
        <div
          className={`text-[10px] font-medium ${
            compact ? 'text-slate-500' : 'text-slate-400'
          }`}
        >
          {presentationMode && longPressProgress > 0
            ? `잠금 해제 중... ${longPressProgress}%`
            : `기획안 ${projects.length}건 · 필모그래피 ${FILMOGRAPHY_ITEMS.length}편`}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Desktop Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col justify-between border-r border-slate-800/80 bg-[#0F172A] text-white lg:flex">
        <div className="flex flex-col overflow-y-auto p-5">
          {/* Sidebar Brand Logo (2s Long Press Unlock) */}
          <div className="pb-5 border-b border-white/10">
            <BrandLogoBlock />
          </div>

          {/* Primary Navigation */}
          <nav className="mt-5 space-y-1.5">
            <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              PRESENTATION MENU
            </div>
            <button
              type="button"
              onClick={() => jumpToGlobalTab('home')}
              className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${
                route === 'home'
                  ? 'bg-[#C8A97E] text-[#0F172A] shadow-sm'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Home className="h-4 w-4" />
              기획안 홈
            </button>

            <button
              type="button"
              onClick={() => jumpToGlobalTab('filmography')}
              className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${
                route === 'filmography'
                  ? 'bg-[#C8A97E] text-[#0F172A] shadow-sm'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Award className="h-4 w-4" />
                필모그래피
              </span>
              <span className="rounded-full bg-black/20 px-2 py-0.5 text-[11px]">
                {FILMOGRAPHY_ITEMS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => jumpToGlobalTab('pdf')}
              className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${
                route === 'detail' && detailTab === 'pdf'
                  ? 'bg-[#C8A97E] text-[#0F172A] shadow-sm'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <FileText className="h-4 w-4" />
                제안서 PDF
              </span>
              {activeProject && (
                <span className="rounded-full bg-black/20 px-2 py-0.5 text-[11px]">
                  {activeProject.pdfDocuments.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => jumpToGlobalTab('video')}
              className={`flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${
                route === 'detail' && detailTab === 'video'
                  ? 'bg-[#C8A97E] text-[#0F172A] shadow-sm'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="flex items-center gap-3">
                <Film className="h-4 w-4" />
                샘플 영상
              </span>
              {activeProject && (
                <span className="rounded-full bg-black/20 px-2 py-0.5 text-[11px]">
                  {activeProject.sampleVideos.length}
                </span>
              )}
            </button>

            {!presentationMode && (
              <button
                type="button"
                onClick={() => jumpToGlobalTab('new')}
                className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  route === 'editor'
                    ? 'bg-[#C8A97E] text-[#0F172A] shadow-sm'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <PlusCircle className="h-4 w-4" />
                신규 등록
              </button>
            )}
          </nav>

          {/* Registered Proposals Quick Switcher */}
          <div className="mt-7 space-y-2">
            <div className="flex items-center justify-between px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
              <span>CLIENTS ({projects.length})</span>
              <FolderKanban className="h-3.5 w-3.5 text-[#C8A97E]" />
            </div>
            <div className="space-y-1.5">
              {projects.map((p) => {
                const isSelected = route === 'detail' && activeProject?.id === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => handleOpenProject(p.id, 'summary')}
                    className={`w-full rounded-2xl border px-3.5 py-2.5 text-left transition ${
                      isSelected
                        ? 'border-[#C8A97E]/60 bg-white/10 text-white'
                        : 'border-white/5 bg-white/[0.03] text-slate-300 hover:bg-white/[0.07]'
                    }`}
                  >
                    <div className="truncate text-xs font-bold">{p.clientName}</div>
                    <div className="mt-0.5 truncate text-[11px] text-slate-400">
                      {p.projectTitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sidebar Footer: Presentation Mode Switch */}
        <div className="border-t border-white/10 p-4">
          {!presentationMode ? (
            <button
              type="button"
              onClick={enterPresentationMode}
              className="flex w-full items-center justify-between rounded-2xl border border-[#C8A97E]/35 bg-[#C8A97E]/10 px-4 py-3 text-left transition hover:bg-[#C8A97E]/20"
            >
              <div className="flex items-center gap-2.5">
                <Presentation className="h-4 w-4 text-[#C8A97E]" />
                <div>
                  <div className="text-xs font-bold text-[#E6D2B5]">발표 모드 켜기</div>
                  <div className="text-[10px] text-slate-400">관리자 버튼 모두 숨김</div>
                </div>
              </div>
              <Unlock className="h-4 w-4 text-slate-400" />
            </button>
          ) : (
            <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-[11px] text-slate-400">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-[#C8A97E]">클라이언트 발표 모드</span>
                <button
                  type="button"
                  onClick={exitPresentationMode}
                  title="발표 모드 잠금 해제"
                  className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <Lock className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-1 text-[10px] text-slate-500">
                상단 로고 2초 길게 누르기 또는 자물쇠 클릭으로 해제
              </p>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex min-h-screen flex-col lg:pl-72">
        {/* Top Header Bar (Mobile + Desktop Utility) */}
        <header className="sticky top-0 z-20 safe-top border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            {/* Mobile Brand Logo */}
            <div className="lg:hidden">
              <BrandLogoBlock compact />
            </div>

            <div className="hidden lg:flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="font-bold text-[#0F172A]">SHINSEGAE PICTURES</span>
              <span>/</span>
              <span>
                {route === 'home'
                  ? '기획안 포트폴리오 대시보드'
                  : route === 'filmography'
                    ? `필모그래피 쇼케이스 (${FILMOGRAPHY_ITEMS.length}편)`
                    : route === 'editor'
                      ? editingProject
                        ? `${editingProject.clientName} 수정`
                        : '새 기획안 등록'
                      : `${activeProject?.clientName ?? ''} 프레젠테이션`}
              </span>
            </div>

            {/* Right: Presentation Mode Switch / Subtle Lock Icon */}
            <div className="flex items-center gap-2">
              {!presentationMode ? (
                <button
                  type="button"
                  onClick={enterPresentationMode}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-bold text-[#0F172A] transition hover:border-[#C8A97E] hover:bg-[#FBF7F0]"
                >
                  <Presentation className="h-3.5 w-3.5 text-[#A8895E]" />
                  <span>발표 모드</span>
                  <span className="h-4 w-7 rounded-full bg-slate-300 p-0.5 flex items-center">
                    <span className="h-3 w-3 rounded-full bg-white shadow-sm" />
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={exitPresentationMode}
                  title="발표 모드 해제 (관리자 전환)"
                  aria-label="발표 모드 잠금 해제"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/70 bg-slate-50/70 text-slate-400 transition hover:border-[#C8A97E] hover:text-[#0F172A]"
                >
                  <Lock className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </header>

        {/* Page Container */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-5 sm:px-6 sm:pt-6">
          {loading ? (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-3 text-slate-500">
              <Loader2 className="h-8 w-8 animate-spin text-[#C8A97E]" />
              <div className="text-sm font-medium">프레젠테이션 데이터를 준비하고 있습니다...</div>
            </div>
          ) : route === 'filmography' ? (
            <FilmographyView
              initialFilmId={pendingFilmId}
              onConsumedInitialFilm={() => setPendingFilmId(null)}
            />
          ) : route === 'home' ? (
            <HomeDashboard
              projects={projects}
              activeProjectId={activeProjectId}
              presentationMode={presentationMode}
              onOpenProject={handleOpenProject}
              onOpenFilmography={handleOpenFilmography}
              onCreateProject={handleStartCreate}
              onEditProject={handleStartEdit}
              onDeleteProject={handleDeleteProject}
              onResetSeeded={handleResetSeeded}
            />
          ) : route === 'editor' && !presentationMode ? (
            <ProjectEditor
              initialProject={editingProject}
              onSave={handleSaveProject}
              onCancel={() => {
                setEditingProjectId(null);
                setRoute(activeProject ? 'detail' : 'home');
              }}
            />
          ) : activeProject ? (
            <ProjectDetail
              project={activeProject}
              activeTab={detailTab}
              presentationMode={presentationMode}
              onChangeTab={setDetailTab}
              onBackHome={() => setRoute('home')}
              onEditProject={() => handleStartEdit(activeProject.id)}
              onUpdateVideo={handleUpdateVideoMeta}
            />
          ) : (
            <HomeDashboard
              projects={projects}
              activeProjectId={activeProjectId}
              presentationMode={presentationMode}
              onOpenProject={handleOpenProject}
              onOpenFilmography={handleOpenFilmography}
              onCreateProject={handleStartCreate}
              onEditProject={handleStartEdit}
              onDeleteProject={handleDeleteProject}
              onResetSeeded={handleResetSeeded}
            />
          )}
        </main>
      </div>

      {/* Mobile / Tablet Bottom Fixed App Tab Bar */}
      <nav className="fixed inset-x-0 bottom-0 z-30 safe-bottom border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden">
        <div
          className={`mx-auto grid max-w-xl ${
            presentationMode ? 'grid-cols-4' : 'grid-cols-5'
          }`}
        >
          <button
            type="button"
            onClick={() => jumpToGlobalTab('home')}
            className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold transition sm:text-[11px] ${
              route === 'home' ? 'text-[#0F172A]' : 'text-slate-400'
            }`}
          >
            <Home
              className={`h-5 w-5 ${route === 'home' ? 'text-[#C8A97E]' : 'text-slate-400'}`}
            />
            <span>기획안 홈</span>
          </button>

          <button
            type="button"
            onClick={() => jumpToGlobalTab('filmography')}
            className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold transition sm:text-[11px] ${
              route === 'filmography' ? 'text-[#0F172A]' : 'text-slate-400'
            }`}
          >
            <Award
              className={`h-5 w-5 ${
                route === 'filmography' ? 'text-[#C8A97E]' : 'text-slate-400'
              }`}
            />
            <span>필모그래피</span>
          </button>

          <button
            type="button"
            onClick={() => jumpToGlobalTab('pdf')}
            className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold transition sm:text-[11px] ${
              route === 'detail' && detailTab === 'pdf' ? 'text-[#0F172A]' : 'text-slate-400'
            }`}
          >
            <FileText
              className={`h-5 w-5 ${
                route === 'detail' && detailTab === 'pdf'
                  ? 'text-[#C8A97E]'
                  : 'text-slate-400'
              }`}
            />
            <span>제안서 PDF</span>
          </button>

          <button
            type="button"
            onClick={() => jumpToGlobalTab('video')}
            className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold transition sm:text-[11px] ${
              route === 'detail' && detailTab === 'video' ? 'text-[#0F172A]' : 'text-slate-400'
            }`}
          >
            <Film
              className={`h-5 w-5 ${
                route === 'detail' && detailTab === 'video'
                  ? 'text-[#C8A97E]'
                  : 'text-slate-400'
              }`}
            />
            <span>샘플 영상</span>
          </button>

          {!presentationMode && (
            <button
              type="button"
              onClick={() => jumpToGlobalTab('new')}
              className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[10px] font-semibold transition sm:text-[11px] ${
                route === 'editor' ? 'text-[#0F172A]' : 'text-slate-400'
              }`}
            >
              <PlusCircle
                className={`h-5 w-5 ${
                  route === 'editor' ? 'text-[#C8A97E]' : 'text-slate-400'
                }`}
              />
              <span>신규 등록</span>
            </button>
          )}
        </div>
      </nav>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed left-1/2 top-20 z-50 -translate-x-1/2 rounded-full bg-[#0F172A] px-5 py-2.5 text-xs font-semibold text-white shadow-premium ring-1 ring-[#C8A97E]/50">
          {toast}
        </div>
      )}
    </div>
  );
}
