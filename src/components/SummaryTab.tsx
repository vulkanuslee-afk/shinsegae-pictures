import React from 'react';
import {
  Target,
  MapPin,
  Users,
  ShieldCheck,
  Award,
  Info,
  CalendarClock,
  FileText,
  FileCheck2,
  TrendingUp,
  Ban,
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import type { DetailTab, Project } from '../types/project';

interface SummaryTabProps {
  project: Project;
  onJumpTab: (tab: DetailTab, docId?: string) => void;
}

export const SummaryTab: React.FC<SummaryTabProps> = ({ project, onJumpTab }) => {
  const { summary } = project;
  const proposalDoc = project.pdfDocuments[0];
  const contractDoc = project.pdfDocuments[1];

  return (
    <div className="space-y-6 pb-24 lg:pb-10">
      {/* Pre-Contract Review Notice + Direct 2-PDF Launch Cards */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-card sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
              <Sparkles className="h-3 w-3" />
              {project.status}
            </span>
            <span className="text-slate-500 font-medium">
              계약 확정 전 검토용 최종 제안서 및 계약서 초안입니다.
            </span>
          </div>
          <span className="text-xs text-slate-400">제안일 · {project.proposalDate}</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {proposalDoc && (
            <button
              type="button"
              onClick={() => onJumpTab('pdf', proposalDoc.id)}
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] px-5 py-4 text-left transition hover:border-[#C8A97E] hover:bg-[#FBF7F0]/60"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#C8A97E]">
                  <FileText className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#0F172A] truncate">
                    ① {proposalDoc.shortLabel}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    광역 타겟 · 블로그 48편 · 비용 구조 ({proposalDoc.fileSizeLabel})
                  </div>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-[#E6D2B5] transition group-hover:bg-[#1E293B]">
                열기
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          )}

          {contractDoc && (
            <button
              type="button"
              onClick={() => onJumpTab('pdf', contractDoc.id)}
              className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] px-5 py-4 text-left transition hover:border-[#C8A97E] hover:bg-[#FBF7F0]/60"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0F172A] text-[#C8A97E]">
                  <FileCheck2 className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#0F172A] truncate">
                    ② {contractDoc.shortLabel}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    3개월 파일럿 조건 · 별첨 월간 제공 내역 ({contractDoc.fileSizeLabel})
                  </div>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-[#E6D2B5] transition group-hover:bg-[#1E293B]">
                열기
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          )}
        </div>
      </section>

      {/* 4-KPI Executive Overview */}
      {summary.heroMetrics && summary.heroMetrics.length > 0 && (
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {summary.heroMetrics.map((m, idx) => {
            const toneStyle =
              m.tone === 'rose'
                ? 'border-amber-200/80 bg-[#FBF7F0]'
                : m.tone === 'navy'
                  ? 'border-[#0F172A]/15 bg-[#0F172A] text-white'
                  : 'border-slate-200/90 bg-white';
            const isDark = m.tone === 'navy';
            return (
              <div
                key={idx}
                className={`rounded-2xl border p-4 shadow-card sm:p-5 ${toneStyle}`}
              >
                <div
                  className={`text-[11px] font-semibold ${
                    isDark ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {m.label}
                </div>
                <div
                  className={`mt-1.5 text-xl font-extrabold sm:text-2xl ${
                    isDark
                      ? 'text-[#E6D2B5]'
                      : m.tone === 'rose'
                        ? 'text-[#8A6D43]'
                        : 'text-[#0F172A]'
                  }`}
                >
                  {m.value}
                </div>
                <div
                  className={`mt-1 text-[11px] leading-snug ${
                    isDark ? 'text-slate-400' : 'text-slate-500'
                  }`}
                >
                  {m.note}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* 1. Core Positioning & Differentiators */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A8895E]">
          <Target className="h-4 w-4" />
          01 · CORE POSITIONING
        </div>
        <h2 className="mt-1.5 text-xl font-bold text-[#0F172A]">
          제안 배경 및 핵심 차별화 — &apos;치매 전문 인지재활&apos;
        </h2>
        <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">
          {summary.coreObjective}
        </p>

        {summary.keyStrengths.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-3.5 lg:grid-cols-3">
            {summary.keyStrengths.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4 sm:p-5"
              >
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#0F172A]">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-xs font-bold text-[#C8A97E]">
                    {index + 1}
                  </span>
                  <span>{item.label}</span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 2. Monthly Deliverables & Plan B Scope */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#A8895E]">
              02 · MONTHLY DELIVERABLES (PLAN B)
            </div>
            <h2 className="mt-1 text-xl font-bold text-[#0F172A]">
              월간 제공 내역 · 올 실사 촬영 패키지
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-[#FBF7F0] border border-[#C8A97E]/40 px-3 py-1 text-xs font-semibold text-[#8A6D43]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            계약서 별첨 기준 확정 스펙
          </span>
        </div>

        <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#0F172A] text-white">
                <th className="w-[180px] px-4 py-3.5 text-xs font-semibold">구분</th>
                <th className="w-[210px] px-4 py-3.5 text-xs font-semibold text-[#E6D2B5]">
                  수량 · 빈도
                </th>
                <th className="px-4 py-3.5 text-xs font-semibold text-slate-200">세부 제공 내용</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {summary.monthlyDeliverables.map((row, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'}>
                  <td className="px-4 py-3.5 font-bold text-[#0F172A]">{row.category}</td>
                  <td className="px-4 py-3.5 font-semibold text-[#8A6D43] bg-[#FBF7F0]/40">
                    {row.regularScope}
                  </td>
                  <td className="px-4 py-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {row.pilotScope}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Operating Cadence Strip */}
        {summary.timeline.length > 0 && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {summary.timeline.map((step, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4"
              >
                <span className="inline-flex items-center gap-1 rounded-lg bg-[#0F172A] px-2.5 py-1 text-[11px] font-bold text-[#C8A97E]">
                  <CalendarClock className="h-3 w-3" />
                  {step.step}
                </span>
                <div className="mt-2.5 text-sm font-bold text-[#0F172A]">{step.title}</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{step.detail}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. Target Hubs (4-Hub Multi-Pin) & Ad Simulation */}
      {summary.targetHubs && summary.targetHubs.length > 0 && (
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A8895E]">
            <MapPin className="h-4 w-4" />
            03 · REGIONAL MULTI-PIN TARGETING
          </div>
          <h2 className="mt-1.5 text-xl font-bold text-[#0F172A]">
            차량 15~45분권 핵심 4거점 멀티핀 광고 전략
          </h2>
          <div className="mt-3 flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 font-semibold text-slate-700">
              <Users className="h-3.5 w-3.5 text-[#A8895E]" />
              {summary.targetAudience}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 font-semibold text-slate-700">
              반경 30km 총인구 482만 · 추정 치매환자 6.9만 · 미이용 대기군 1.2만
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2">
            {summary.targetHubs.map((hub) => (
              <div
                key={hub.rank}
                className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-4"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-xs font-bold text-[#C8A97E]">
                    {hub.rank}
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">{hub.region}</div>
                    <div className="mt-1 text-xs text-slate-600">{hub.reason}</div>
                  </div>
                </div>
                <span className="shrink-0 rounded-lg bg-white border border-slate-200 px-2.5 py-1 text-xs font-bold text-[#1E3A8A]">
                  {hub.distance}
                </span>
              </div>
            ))}
          </div>

          {summary.excludedRegions && summary.excludedRegions.length > 0 && (
            <div className="mt-4 rounded-2xl border border-rose-200/80 bg-rose-50/60 px-4 py-3.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-rose-800">
                <Ban className="h-3.5 w-3.5" />
                광고비 누수 차단 — 제외(Exclude)하는 비효율 외곽 5곳
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {summary.excludedRegions.map((reg) => (
                  <span
                    key={reg}
                    className="rounded-full bg-white border border-rose-200 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700"
                  >
                    {reg}
                  </span>
                ))}
              </div>
            </div>
          )}

          {summary.adSimulation && (
            <div className="mt-4 rounded-2xl bg-[#0F172A] p-5 text-white">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <div className="text-[11px] text-slate-400">월 권장 광고비 (메타 직접 결제)</div>
                  <div className="mt-1 text-xl font-extrabold text-white">
                    {summary.adSimulation.budget}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">
                    예상 노출 {summary.adSimulation.impressions} · 클릭 {summary.adSimulation.clicks}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">월 실제 도달 추정</div>
                  <div className="mt-1 text-xl font-extrabold text-[#E6D2B5]">
                    {summary.adSimulation.reach}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-slate-400">월 상담 문의 목표 (전화·카톡·DM)</div>
                  <div className="mt-1 text-xl font-extrabold text-emerald-400">
                    {summary.adSimulation.inquiries}
                  </div>
                </div>
              </div>
              <p className="mt-3 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-slate-400">
                {summary.adSimulation.note}
              </p>
            </div>
          )}
        </section>
      )}

      {/* 4. 3-Month 48-Post Naver Blog Roadmap */}
      {summary.blogRoadmap && summary.blogRoadmap.length > 0 && (
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#A8895E]">
                <TrendingUp className="h-4 w-4" />
                04 · NAVER BLOG SEO ROADMAP
              </div>
              <h2 className="mt-1 text-xl font-bold text-[#0F172A]">
                블로그 3개월 총 48편 &apos;동탄 방문간호&apos; 상위 노출 전략
              </h2>
            </div>
            <span className="rounded-xl bg-[#0F172A] px-3.5 py-1.5 text-xs font-bold text-[#E6D2B5]">
              3개월 누적 총 48편
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {summary.blogRoadmap.map((phase, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-[#0F172A] px-2.5 py-0.5 text-[11px] font-bold text-[#E6D2B5]">
                      {phase.month} · {phase.stage}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{phase.cadence}</span>
                  </div>
                  <div className="mt-3 text-2xl font-extrabold text-[#0F172A]">{phase.count}</div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{phase.focus}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-200/70 pt-3">
                  {phase.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-lg bg-white border border-slate-200 px-2 py-0.5 text-[11px] font-semibold text-[#1E3A8A]"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Transparent Cost Structure & Legal Safety */}
      <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-card sm:p-7">
        <div className="text-xs font-bold uppercase tracking-wider text-[#A8895E]">
          05 · PRICING &amp; COMPLIANCE
        </div>
        <h2 className="mt-1 text-xl font-bold text-[#0F172A]">
          투명한 비용 구조 및 장기요양법 안전 기준
        </h2>

        {summary.costBreakdown && (
          <div className="mt-5 overflow-hidden rounded-2xl border-2 border-[#0F172A]">
            <div className="divide-y divide-slate-200 bg-white">
              <div className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-sm font-bold text-[#C8A97E]">
                    A
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      콘텐츠 제작·운영 대행비 (3개월 파일럿 특별가)
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      릴스 4편 + 카드뉴스 4편 · 블로그 3개월 총 48편 · 광고 세팅·리포트 · 출장비 포함
                    </div>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-xl font-extrabold text-[#0F172A]">
                    {summary.costBreakdown.agencyFee}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {summary.costBreakdown.agencyVatNote}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-sm font-bold text-white">
                    B
                  </span>
                  <div>
                    <div className="text-sm font-bold text-[#0F172A]">
                      메타(인스타그램) 광고 실비 (마진 0%)
                    </div>
                    <div className="mt-0.5 text-xs text-slate-500">
                      센터 명의 결제수단으로 메타에 직접 결제 · 집행 내역 투명 확인
                    </div>
                  </div>
                </div>
                <div className="text-left sm:text-right">
                  <div className="text-xl font-extrabold text-[#1E3A8A]">
                    {summary.costBreakdown.adSpend}
                  </div>
                  <div className="text-[11px] text-slate-500">협의 후 15만 원 이상 조정 가능</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1 bg-[#F8FAFC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between border-t border-slate-200">
              <div className="text-xs font-semibold text-slate-600">
                계약 대행료: {summary.costBreakdown.monthlyWithVat} ·{' '}
                <span className="font-bold text-[#0F172A]">{summary.costBreakdown.total3Months}</span>
              </div>
              <div className="text-base font-extrabold text-[#0F172A]">
                {summary.costBreakdown.combinedMonthly}
              </div>
            </div>
          </div>
        )}

        <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#C8A97E]/50 bg-[#FBF7F0] px-4 py-3 text-xs font-medium text-[#7A5E35]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A8895E]" />
          <div>{summary.adSpendNotice}</div>
        </div>

        <div className="mt-4 rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-4 sm:p-5 text-emerald-950 space-y-2.5">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div className="text-xs leading-relaxed sm:text-sm">
              <span className="font-bold">노인장기요양보험법 · 의료법 · 초상권 안전 원칙: </span>
              {summary.complianceNote}
            </div>
          </div>
          {summary.legalStandardNotice && (
            <div className="rounded-xl bg-white/90 border border-emerald-200 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
              표준 고지 문구: &ldquo;{summary.legalStandardNotice}&rdquo;
            </div>
          )}
        </div>
      </section>

      {/* Partner Profile Footer */}
      <section className="rounded-3xl bg-[#0F172A] p-6 text-white shadow-card sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-[#C8A97E]">
              <Award className="h-4 w-4" />
              SHINSEGAE PICTURES · 파트너 소개
            </div>
            <h3 className="text-lg font-bold">신세계픽쳐스 (대표 이현민)</h3>
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              대기업 마케팅 실무 총 8년(롯데월드 6년 · 이랜드 2년) · 전국 지자체·공공기관 영상 공모전
              30회 이상 수상 · 기획·촬영·편집·SEO·광고 운영 대표 직접 원스톱 1인 디렉팅
            </p>
          </div>
          <div className="shrink-0 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-xs text-slate-200 space-y-1">
            <div>사업자등록번호: 815-35-01664</div>
            <div>연락처: 010-9996-7797 · vulkanus@naver.com</div>
            <div className="text-[#C8A97E]">경기도 동탄대로 3길 34 · 전자세금계산서 발행</div>
          </div>
        </div>
      </section>
    </div>
  );
};
