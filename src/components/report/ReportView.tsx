'use client'

import { ResearchReport, ContentAngle } from '@/types'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  TrendingUp, MessageCircle, HelpCircle, Target, BarChart3,
  Lightbulb, AlertTriangle, ArrowRight, Zap, Search, Star,
  ChevronRight, Home
} from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface Props {
  report: ResearchReport
  reportId: string
  topic: string
}

const trendColor: Record<string, string> = {
  Rising: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Viral: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  Stable: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Declining: 'bg-red-500/10 text-red-400 border-red-500/20',
}

const competitionColor: Record<string, string> = {
  Low: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Medium: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  High: 'bg-red-500/10 text-red-400 border-red-500/20',
}

function ScoreRing({ score, size = 'md' }: { score: number; size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 52, md: 72, lg: 96 }
  const dim = sizes[size]
  const r = (dim - 8) / 2
  const circ = 2 * Math.PI * r
  const filled = (score / 100) * circ
  const color = score >= 80 ? '#818cf8' : score >= 60 ? '#f59e0b' : '#f87171'

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: dim, height: dim }}>
      <svg width={dim} height={dim} className="-rotate-90">
        <circle cx={dim / 2} cy={dim / 2} r={r} strokeWidth={5}
          fill="none" stroke="rgba(255,255,255,0.06)" />
        <circle cx={dim / 2} cy={dim / 2} r={r} strokeWidth={5}
          fill="none" stroke={color}
          strokeDasharray={`${filled} ${circ}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 1s ease' }} />
      </svg>
      <span className={`absolute font-bold text-white ${size === 'lg' ? 'text-2xl' : size === 'md' ? 'text-base' : 'text-sm'}`}>
        {score}
      </span>
    </div>
  )
}

function SectionHeader({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="w-7 h-7 rounded-lg bg-indigo-500/10 flex items-center justify-center">
        <Icon className="w-3.5 h-3.5 text-indigo-400" />
      </div>
      <h2 className="font-semibold text-white text-sm">{title}</h2>
    </div>
  )
}

function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[#111118] border border-white/6 rounded-2xl p-5 ${className}`}>
      {children}
    </div>
  )
}

function AngleCard({ angle, highlight }: { angle: ContentAngle; highlight?: boolean }) {
  return (
    <div className={`rounded-xl border p-4 transition-all ${
      highlight
        ? 'bg-indigo-600/10 border-indigo-500/30'
        : 'bg-white/3 border-white/6 hover:border-white/12'
    }`}>
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className={`font-semibold text-sm leading-snug ${highlight ? 'text-white' : 'text-slate-200'}`}>
          {angle.title}
        </h3>
        <ScoreRing score={angle.score} size="sm" />
      </div>
      {angle.type && (
        <span className="inline-block text-xs text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-2 py-0.5 mb-2">
          {angle.type}
        </span>
      )}
      <p className="text-xs text-slate-400 mb-3">{angle.reason}</p>
      <div className="flex flex-wrap gap-1.5">
        <Badge variant="outline" className={`text-xs ${trendColor[angle.growth] ?? ''}`}>
          {angle.growth}
        </Badge>
        <Badge variant="outline" className={`text-xs ${competitionColor[angle.competition] ?? ''}`}>
          {angle.competition} Competition
        </Badge>
        <Badge variant="outline" className="text-xs bg-slate-500/10 text-slate-400 border-slate-500/20">
          {angle.difficulty}
        </Badge>
        <Badge variant="outline" className="text-xs bg-blue-500/10 text-blue-300 border-blue-500/20">
          {angle.audience}
        </Badge>
      </div>
    </div>
  )
}

export default function ReportView({ report, topic }: Props) {
  const router = useRouter()
  const { viralScoreBreakdown: vs } = report

  return (
    <div className="space-y-6 pb-16">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Link href="/dashboard" className="hover:text-slate-300 transition-colors flex items-center gap-1">
          <Home className="w-3 h-3" /> Dashboard
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-slate-300">{topic}</span>
      </div>

      {/* Hero — Top Opportunity */}
      <div className="bg-gradient-to-br from-indigo-600/15 via-purple-600/8 to-transparent border border-indigo-500/20 rounded-2xl p-6">
        <div className="flex items-center gap-2 mb-3">
          <Zap className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">Top Opportunity</span>
        </div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h1 className="text-xl font-bold text-white mb-2 leading-snug">
              {report.topOpportunity.title}
            </h1>
            <p className="text-slate-400 text-sm mb-4">{report.topOpportunity.reason}</p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className={`text-xs ${trendColor[report.topOpportunity.growth] ?? ''}`}>
                {report.topOpportunity.growth}
              </Badge>
              <Badge variant="outline" className={`text-xs ${competitionColor[report.topOpportunity.competition] ?? ''}`}>
                {report.topOpportunity.competition} Competition
              </Badge>
              <Badge variant="outline" className="text-xs bg-slate-500/10 text-slate-400 border-slate-500/20">
                {report.topOpportunity.difficulty}
              </Badge>
            </div>
          </div>
          <div className="shrink-0">
            <ScoreRing score={report.topOpportunity.score} size="lg" />
            <p className="text-center text-xs text-slate-500 mt-1">Viral Score</p>
          </div>
        </div>
      </div>

      {/* Executive Summary */}
      <Card>
        <SectionHeader icon={Search} title="Executive Summary" />
        <p className="text-slate-300 text-sm leading-relaxed">{report.executiveSummary}</p>
      </Card>

      {/* Viral Score Breakdown */}
      <Card>
        <SectionHeader icon={BarChart3} title="Viral Score Breakdown" />
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {[
            { label: 'Trend Strength', value: vs.trendStrength },
            { label: 'Audience Interest', value: vs.audienceInterest },
            { label: 'Low Competition', value: vs.competition },
            { label: 'Freshness', value: vs.freshness },
            { label: 'Shareability', value: vs.shareability },
            { label: 'Educational Value', value: vs.educationalValue },
          ].map(({ label, value }) => (
            <div key={label} className="text-center">
              <ScoreRing score={value} size="sm" />
              <p className="text-xs text-slate-400 mt-1">{label}</p>
            </div>
          ))}
        </div>
        <Separator className="my-4 bg-white/6" />
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-white">Overall Viral Score</span>
          <div className="flex items-center gap-2">
            <ScoreRing score={vs.overall} size="md" />
            <span className="text-slate-400 text-sm">/ 100</span>
          </div>
        </div>
      </Card>

      {/* Trend Analysis */}
      <Card>
        <SectionHeader icon={TrendingUp} title="Trend Analysis" />
        <div className="flex items-center gap-3 mb-4">
          <Badge variant="outline" className={`${trendColor[report.trendAnalysis.overallTrend] ?? ''}`}>
            {report.trendAnalysis.overallTrend}
          </Badge>
          <span className="text-xs text-slate-500">Trend strength: {report.trendAnalysis.trendStrength}/100</span>
        </div>
        <p className="text-slate-300 text-sm leading-relaxed mb-4">{report.trendAnalysis.summary}</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Rising Keywords</p>
            <div className="flex flex-wrap gap-1.5">
              {report.trendAnalysis.risingKeywords.map((kw) => (
                <span key={kw} className="text-xs bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 rounded-full px-2 py-0.5">
                  {kw}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-2">Related Searches</p>
            <div className="flex flex-wrap gap-1.5">
              {report.trendAnalysis.relatedSearches.map((s) => (
                <span key={s} className="text-xs bg-blue-500/10 text-blue-300 border border-blue-500/20 rounded-full px-2 py-0.5">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
        {report.trendAnalysis.seasonality && (
          <p className="text-xs text-slate-500 mt-3 italic">{report.trendAnalysis.seasonality}</p>
        )}
      </Card>

      {/* All Content Angles */}
      <Card>
        <SectionHeader icon={Lightbulb} title="Content Angles" />
        <div className="grid sm:grid-cols-2 gap-3">
          {report.contentAngles.map((angle, i) => (
            <AngleCard key={i} angle={angle} highlight={i === 0} />
          ))}
        </div>
      </Card>

      {/* Audience Pain Points + FAQs */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card>
          <SectionHeader icon={MessageCircle} title="Audience Pain Points" />
          <ul className="space-y-2">
            {report.audiencePainPoints.map((p, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <ArrowRight className="w-3.5 h-3.5 text-indigo-400 mt-0.5 shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <SectionHeader icon={HelpCircle} title="Questions People Ask" />
          <ul className="space-y-2">
            {report.frequentlyAskedQuestions.map((q, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="text-indigo-400 font-bold shrink-0 text-xs mt-0.5">Q</span>
                {q}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Popular Opinions + Contrarian Angles */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card>
          <SectionHeader icon={Star} title="Popular Opinions" />
          <ul className="space-y-2">
            {report.popularOpinions.map((o, i) => (
              <li key={i} className="text-sm text-slate-300 bg-white/3 rounded-lg px-3 py-2">
                "{o}"
              </li>
            ))}
          </ul>
        </Card>

        <Card>
          <SectionHeader icon={Zap} title="Contrarian Angles" />
          <ul className="space-y-2">
            {report.contraryAngles.map((a, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-slate-300 bg-purple-500/5 border border-purple-500/15 rounded-lg px-3 py-2">
                <Zap className="w-3 h-3 text-purple-400 mt-0.5 shrink-0" />
                {a}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Untapped Opportunities */}
      <Card>
        <SectionHeader icon={Target} title="Untapped Opportunities" />
        <div className="grid sm:grid-cols-2 gap-2">
          {report.untappedOpportunities.map((o, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-slate-300 bg-emerald-500/5 border border-emerald-500/15 rounded-xl px-3 py-2.5">
              <Target className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
              {o}
            </div>
          ))}
        </div>
      </Card>

      {/* Emerging Keywords */}
      <Card>
        <SectionHeader icon={TrendingUp} title="Emerging Keywords" />
        <div className="flex flex-wrap gap-2">
          {report.emergingKeywords.map((kw) => (
            <span key={kw} className="text-sm text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1">
              {kw}
            </span>
          ))}
        </div>
      </Card>

      {/* Competition Overview */}
      <Card>
        <SectionHeader icon={BarChart3} title="Competition Overview" />
        <div className="flex items-center gap-3 mb-3">
          <Badge variant="outline" className={`${competitionColor[report.competitionOverview.level] ?? ''}`}>
            {report.competitionOverview.level} Competition
          </Badge>
        </div>
        <p className="text-slate-300 text-sm mb-4">{report.competitionOverview.summary}</p>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">Saturated Angles</p>
            <ul className="space-y-1">
              {report.competitionOverview.saturatedAngles.map((s, i) => (
                <li key={i} className="text-xs text-red-300 flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-red-400 shrink-0" /> {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">Content Gaps</p>
            <ul className="space-y-1">
              {report.competitionOverview.contentGaps.map((g, i) => (
                <li key={i} className="text-xs text-emerald-300 flex items-center gap-1.5">
                  <span className="w-1 h-1 rounded-full bg-emerald-400 shrink-0" /> {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      {/* Risk + Next Steps */}
      <div className="grid sm:grid-cols-2 gap-4">
        <Card>
          <SectionHeader icon={AlertTriangle} title="Risk Assessment" />
          <p className="text-slate-300 text-sm leading-relaxed">{report.riskAssessment}</p>
        </Card>

        <Card>
          <SectionHeader icon={ArrowRight} title="Actionable Next Steps" />
          <ol className="space-y-2">
            {report.actionableNextSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                <span className="w-5 h-5 rounded-full bg-indigo-600/30 text-indigo-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </Card>
      </div>

      {/* CTA */}
      <div className="text-center py-4">
        <button
          onClick={() => router.push('/dashboard')}
          className="inline-flex items-center gap-2 text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
        >
          <Search className="w-4 h-4" />
          Research another topic
        </button>
      </div>
    </div>
  )
}
