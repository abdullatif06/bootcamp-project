import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { generateResearchReport } from '@/lib/gemini'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check credits
    const { data: profile } = await supabase
      .from('profiles')
      .select('credits')
      .eq('id', user.id)
      .single()

    if (!profile || profile.credits <= 0) {
      return NextResponse.json({ error: 'No credits remaining' }, { status: 402 })
    }

    const { topic } = await request.json()
    if (!topic || typeof topic !== 'string' || topic.trim().length < 2) {
      return NextResponse.json({ error: 'Invalid topic' }, { status: 400 })
    }

    const report = await generateResearchReport(topic.trim())

    // Save report to database
    const { data: savedReport, error: saveError } = await supabase
      .from('reports')
      .insert({ user_id: user.id, topic: topic.trim(), report_data: report })
      .select('id')
      .single()

    if (saveError) {
      return NextResponse.json({ error: 'Failed to save report' }, { status: 500 })
    }

    // Deduct 1 credit
    await supabase
      .from('profiles')
      .update({ credits: profile.credits - 1 })
      .eq('id', user.id)

    return NextResponse.json({ reportId: savedReport.id, report })
  } catch (err) {
    console.error('Research API error:', err)
    return NextResponse.json({ error: 'Research failed. Please try again.' }, { status: 500 })
  }
}
