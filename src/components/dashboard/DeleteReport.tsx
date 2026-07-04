'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Trash2 } from 'lucide-react'

export default function DeleteReport({ reportId }: { reportId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!confirm('Delete this report?')) return
    setLoading(true)
    const supabase = createClient()
    await supabase.from('reports').delete().eq('id', reportId)
    router.refresh()
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="text-slate-600 hover:text-red-400 transition-colors p-1 rounded"
      title="Delete report"
    >
      <Trash2 className="w-3.5 h-3.5" />
    </button>
  )
}
