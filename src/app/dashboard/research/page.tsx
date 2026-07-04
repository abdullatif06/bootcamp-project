import { Suspense } from 'react'
import ResearchClient from './ResearchClient'

export default function ResearchPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-10 h-10 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin" />
    </div>}>
      <ResearchClient />
    </Suspense>
  )
}
