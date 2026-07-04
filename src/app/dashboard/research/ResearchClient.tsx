'use client'

import { useEffect, useState, useRef } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Zap, CheckCircle, Circle } from 'lucide-react'

const RESEARCH_STEPS = [
  { label: 'Analyzing topic trends', duration: 1200 },
  { label: 'Scanning social discussions', duration: 1400 },
  { label: 'Discovering audience questions', duration: 1000 },
  { label: 'Identifying content gaps', duration: 1300 },
  { label: 'Scoring viral opportunities', duration: 1100 },
  { label: 'Building your report', duration: 800 },
]

export default function ResearchClient() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const topic = searchParams.get('topic') ?? ''
  const [currentStep, setCurrentStep] = useState(0)
  const [error, setError] = useState('')
  const hasFired = useRef(false)

  useEffect(() => {
    if (!topic || hasFired.current) return
    hasFired.current = true

    let elapsed = 0
    RESEARCH_STEPS.forEach((step, i) => {
      setTimeout(() => setCurrentStep(i + 1), elapsed)
      elapsed += step.duration
    })

    fetch('/api/research', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ topic }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.error) {
          setError(data.error)
        } else {
          router.push(`/dashboard/report/${data.reportId}`)
        }
      })
      .catch(() => setError('Something went wrong. Please try again.'))
  }, [topic, router])

  useEffect(() => {
    if (!topic) router.push('/dashboard')
  }, [topic, router])

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="w-full max-w-md text-center">
        {error ? (
          <div className="space-y-4">
            <div className="w-14 h-14 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto">
              <span className="text-2xl">⚠️</span>
            </div>
            <h2 className="text-xl font-semibold text-white">Research failed</h2>
            <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
              {error}
            </p>
            <button
              onClick={() => router.push('/dashboard')}
              className="text-sm text-indigo-400 hover:text-indigo-300 underline"
            >
              Back to dashboard
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="relative mx-auto w-16 h-16">
              <div className="absolute inset-0 rounded-2xl bg-indigo-600/20 animate-ping" />
              <div className="relative w-16 h-16 rounded-2xl bg-indigo-600 flex items-center justify-center">
                <Zap className="w-8 h-8 text-white" />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-white mb-1">
                Researching <span className="text-indigo-400">"{topic}"</span>
              </h2>
              <p className="text-slate-500 text-sm">
                Analyzing trends and discovering opportunities...
              </p>
            </div>

            <div className="text-left space-y-3">
              {RESEARCH_STEPS.map((step, i) => {
                const done = currentStep > i
                const active = currentStep === i
                return (
                  <div
                    key={step.label}
                    className={`flex items-center gap-3 transition-all duration-500 ${
                      done ? 'opacity-100' : active ? 'opacity-70' : 'opacity-25'
                    }`}
                  >
                    {done ? (
                      <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0" />
                    ) : (
                      <Circle className={`w-4 h-4 shrink-0 ${active ? 'text-indigo-400 animate-pulse' : 'text-slate-600'}`} />
                    )}
                    <span className={`text-sm ${done ? 'text-slate-300' : active ? 'text-slate-200' : 'text-slate-600'}`}>
                      {step.label}
                    </span>
                    {active && (
                      <div className="flex gap-0.5 ml-auto">
                        {[0, 1, 2].map((d) => (
                          <div
                            key={d}
                            className="w-1 h-1 rounded-full bg-indigo-400 animate-bounce"
                            style={{ animationDelay: `${d * 150}ms` }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
