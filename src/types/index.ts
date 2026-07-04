export interface ContentAngle {
  title: string
  score: number
  difficulty: 'Easy' | 'Medium' | 'Hard'
  competition: 'Low' | 'Medium' | 'High'
  growth: 'Declining' | 'Stable' | 'Rising' | 'Viral'
  audience: string
  reason: string
  type?: string
}

export interface ResearchReport {
  topic: string
  executiveSummary: string
  trendAnalysis: {
    overallTrend: 'Rising' | 'Stable' | 'Declining' | 'Viral'
    trendStrength: number
    summary: string
    risingKeywords: string[]
    relatedSearches: string[]
    seasonality: string
  }
  audiencePainPoints: string[]
  frequentlyAskedQuestions: string[]
  emergingKeywords: string[]
  popularOpinions: string[]
  contraryAngles: string[]
  untappedOpportunities: string[]
  competitionOverview: {
    level: 'Low' | 'Medium' | 'High'
    summary: string
    saturatedAngles: string[]
    contentGaps: string[]
  }
  contentAngles: ContentAngle[]
  topOpportunity: ContentAngle
  riskAssessment: string
  actionableNextSteps: string[]
  viralScoreBreakdown: {
    trendStrength: number
    audienceInterest: number
    competition: number
    freshness: number
    shareability: number
    educationalValue: number
    overall: number
  }
}

export interface SavedReport {
  id: string
  user_id: string
  topic: string
  report_data: ResearchReport
  created_at: string
}

export interface Profile {
  id: string
  email: string
  credits: number
  created_at: string
}
