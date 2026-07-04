'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Zap, LogOut, History } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface Props {
  email: string
  credits: number
}

export default function DashboardNav({ email, credits }: Props) {
  const router = useRouter()

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <nav className="border-b border-white/8 bg-[#0a0a0f]/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-white text-sm">ContentPulse</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link href="/dashboard/history">
            <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white hover:bg-white/5 h-8 gap-1.5">
              <History className="w-3.5 h-3.5" />
              History
            </Button>
          </Link>

          <div className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1">
            <Zap className="w-3 h-3 text-indigo-400" />
            <span className="text-xs font-medium text-indigo-300">{credits} credits</span>
          </div>

          <div className="text-xs text-slate-500 hidden sm:block max-w-[120px] truncate">
            {email}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleSignOut}
            className="text-slate-400 hover:text-white hover:bg-white/5 h-8 w-8 p-0"
          >
            <LogOut className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </nav>
  )
}
