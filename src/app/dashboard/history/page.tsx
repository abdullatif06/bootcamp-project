import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import DeleteReport from '@/components/dashboard/DeleteReport'
import { FileText, ChevronRight } from 'lucide-react'

export default async function HistoryPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: reports } = await supabase
    .from('reports')
    .select('id, topic, created_at, report_data')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-white">Research History</h1>
          <p className="text-slate-400 text-sm mt-0.5">{reports?.length ?? 0} reports</p>
        </div>
        <Link
          href="/dashboard"
          className="text-sm text-indigo-400 hover:text-indigo-300 font-medium"
        >
          New research
        </Link>
      </div>

      {reports && reports.length > 0 ? (
        <div className="space-y-3">
          {reports.map((r) => {
            const overallScore = (r.report_data as { viralScoreBreakdown?: { overall?: number } })
              ?.viralScoreBreakdown?.overall ?? null

            return (
              <div
                key={r.id}
                className="flex items-center justify-between p-4 bg-[#111118] border border-white/6 rounded-2xl hover:border-white/12 transition-all group"
              >
                <Link href={`/dashboard/report/${r.id}`} className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-indigo-600/15 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-indigo-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-slate-200 group-hover:text-white truncate">
                      {r.topic}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {new Date(r.created_at).toLocaleDateString('en-US', {
                        month: 'short', day: 'numeric', year: 'numeric',
                        hour: '2-digit', minute: '2-digit',
                      })}
                    </p>
                  </div>
                </Link>

                <div className="flex items-center gap-3 shrink-0 ml-4">
                  {overallScore !== null && (
                    <div className="text-center">
                      <div className={`text-sm font-bold ${
                        overallScore >= 80 ? 'text-indigo-400' :
                        overallScore >= 60 ? 'text-yellow-400' : 'text-slate-400'
                      }`}>
                        {overallScore}
                      </div>
                      <div className="text-xs text-slate-600">score</div>
                    </div>
                  )}
                  <DeleteReport reportId={r.id} />
                  <Link
                    href={`/dashboard/report/${r.id}`}
                    className="text-slate-500 hover:text-slate-300"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="text-center py-16 border border-dashed border-white/10 rounded-2xl">
          <FileText className="w-8 h-8 text-slate-600 mx-auto mb-3" />
          <p className="text-slate-500 text-sm">No research reports yet.</p>
          <Link href="/dashboard" className="text-indigo-400 hover:text-indigo-300 text-sm font-medium mt-2 inline-block">
            Start your first research
          </Link>
        </div>
      )}
    </div>
  )
}
