import { createClient } from '@/lib/supabase/server'
import SearchBar from '@/components/dashboard/SearchBar'
import { Clock } from 'lucide-react'
import Link from 'next/link'

const TRENDING_TOPICS = [
  'AI Agents', 'Personal Branding', 'SaaS Pricing', 'Remote Work Culture',
  'Solopreneurship', 'Creator Economy', 'Product-Led Growth', 'Web3 Adoption',
  'Mental Health at Work', 'Sustainable Business',
]

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: recentReports } = await supabase
    .from('reports')
    .select('id, topic, created_at')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })
    .limit(5)

  return (
    <div className="space-y-10">
      {/* Hero search */}
      <div className="text-center pt-8 pb-2">
        <h1 className="text-3xl font-bold text-white mb-2">
          What do you want to research?
        </h1>
        <p className="text-slate-400 mb-8">
          Discover viral content opportunities before you create
        </p>
        <SearchBar />
      </div>

      {/* Trending */}
      <div>
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Trending Topics
        </h2>
        <div className="flex flex-wrap gap-2">
          {TRENDING_TOPICS.map((topic) => (
            <TrendingChip key={topic} topic={topic} />
          ))}
        </div>
      </div>

      {/* Recent */}
      {recentReports && recentReports.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Recent Research
            </h2>
            <Link href="/dashboard/history" className="text-xs text-indigo-400 hover:text-indigo-300">
              View all
            </Link>
          </div>
          <div className="space-y-2">
            {recentReports.map((r) => (
              <Link
                key={r.id}
                href={`/dashboard/report/${r.id}`}
                className="flex items-center justify-between p-3.5 rounded-xl bg-[#111118] border border-white/6 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-lg bg-indigo-600/20 flex items-center justify-center">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                  </div>
                  <span className="text-sm font-medium text-slate-200 group-hover:text-white">
                    {r.topic}
                  </span>
                </div>
                <span className="text-xs text-slate-500">
                  {new Date(r.created_at).toLocaleDateString()}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {recentReports?.length === 0 && (
        <div className="text-center py-12 border border-dashed border-white/10 rounded-2xl">
          <p className="text-slate-500 text-sm">No research yet. Enter a topic above to get started.</p>
        </div>
      )}
    </div>
  )
}

function TrendingChip({ topic }: { topic: string }) {
  return (
    <form action="/dashboard/research" method="GET">
      <input type="hidden" name="topic" value={topic} />
      <button
        type="submit"
        className="text-sm text-slate-300 bg-white/5 border border-white/8 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300 rounded-full px-3.5 py-1.5 transition-all cursor-pointer"
      >
        {topic}
      </button>
    </form>
  )
}
