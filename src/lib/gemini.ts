import Groq from 'groq-sdk'
import { ResearchReport } from '@/types'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! })

const RESEARCH_PROMPT = (topic: string) => `
You are an expert content research analyst. Analyze the topic "${topic}" and produce a comprehensive viral content research report.

Return ONLY a valid JSON object with this exact structure (no markdown, no explanation, just the JSON):

{
  "topic": "${topic}",
  "executiveSummary": "2-3 sentence summary of the biggest opportunity",
  "trendAnalysis": {
    "overallTrend": "Rising|Stable|Declining|Viral",
    "trendStrength": 85,
    "summary": "detailed trend analysis paragraph",
    "risingKeywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5"],
    "relatedSearches": ["search1", "search2", "search3", "search4"],
    "seasonality": "description of seasonal patterns"
  },
  "audiencePainPoints": [
    "specific pain point 1",
    "specific pain point 2",
    "specific pain point 3",
    "specific pain point 4",
    "specific pain point 5"
  ],
  "frequentlyAskedQuestions": [
    "How do I...?",
    "Why does...?",
    "What is the best way to...?",
    "Can I...?",
    "What happens when...?"
  ],
  "emergingKeywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5", "keyword6"],
  "popularOpinions": [
    "Popular opinion or take 1",
    "Popular opinion or take 2",
    "Popular opinion or take 3",
    "Popular opinion or take 4"
  ],
  "contraryAngles": [
    "Contrarian take 1 that would spark debate",
    "Contrarian take 2",
    "Contrarian take 3"
  ],
  "untappedOpportunities": [
    "Specific gap or underserved angle 1",
    "Specific gap or underserved angle 2",
    "Specific gap or underserved angle 3",
    "Specific gap or underserved angle 4"
  ],
  "competitionOverview": {
    "level": "Medium",
    "summary": "paragraph about competitive landscape",
    "saturatedAngles": ["angle1", "angle2", "angle3"],
    "contentGaps": ["gap1", "gap2", "gap3"]
  },
  "contentAngles": [
    {
      "title": "Compelling headline-style title",
      "score": 95,
      "difficulty": "Medium",
      "competition": "Low",
      "growth": "Rising",
      "audience": "specific target audience",
      "reason": "why this angle will perform well",
      "type": "Top Opportunity"
    },
    {
      "title": "Second angle title",
      "score": 91,
      "difficulty": "Easy",
      "competition": "Low",
      "growth": "Viral",
      "audience": "target audience",
      "reason": "why this performs",
      "type": "Hidden Gem"
    },
    {
      "title": "Third angle title",
      "score": 88,
      "difficulty": "Hard",
      "competition": "Medium",
      "growth": "Rising",
      "audience": "target audience",
      "reason": "why this performs",
      "type": "Most Shareable"
    },
    {
      "title": "Fourth angle title",
      "score": 85,
      "difficulty": "Easy",
      "competition": "Low",
      "growth": "Stable",
      "audience": "target audience",
      "reason": "why this performs",
      "type": "Evergreen"
    },
    {
      "title": "Fifth angle title",
      "score": 82,
      "difficulty": "Medium",
      "competition": "Medium",
      "growth": "Rising",
      "audience": "target audience",
      "reason": "why this performs",
      "type": "Best Educational"
    },
    {
      "title": "Sixth angle title",
      "score": 79,
      "difficulty": "Easy",
      "competition": "Low",
      "growth": "Rising",
      "audience": "target audience",
      "reason": "why this performs",
      "type": "Most Likely to Debate"
    }
  ],
  "topOpportunity": {
    "title": "The single best content angle as a compelling headline",
    "score": 97,
    "difficulty": "Medium",
    "competition": "Low",
    "growth": "Viral",
    "audience": "specific audience",
    "reason": "detailed explanation of why this is the top opportunity with data points",
    "type": "Top Opportunity"
  },
  "riskAssessment": "paragraph about potential risks, downsides, or things to be aware of",
  "actionableNextSteps": [
    "Specific action step 1",
    "Specific action step 2",
    "Specific action step 3",
    "Specific action step 4",
    "Specific action step 5"
  ],
  "viralScoreBreakdown": {
    "trendStrength": 88,
    "audienceInterest": 85,
    "competition": 45,
    "freshness": 90,
    "shareability": 87,
    "educationalValue": 82,
    "overall": 89
  }
}

Make all data specific, insightful, and directly relevant to "${topic}". Be concrete, not generic. Give real angles that nobody is covering. Competition score should be INVERTED (low number = high competition, high number = low competition).
`

export async function generateResearchReport(topic: string): Promise<ResearchReport> {
  const response = await groq.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [{ role: 'user', content: RESEARCH_PROMPT(topic) }],
    temperature: 0.8,
    max_tokens: 4096,
  })

  const text = response.choices[0]?.message?.content ?? ''
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) {
    throw new Error('Failed to parse research report from Groq response')
  }

  return JSON.parse(jsonMatch[0]) as ResearchReport
}
