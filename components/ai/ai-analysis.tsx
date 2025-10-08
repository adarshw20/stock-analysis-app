"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, TrendingUp, AlertTriangle } from "lucide-react"
import { useState } from "react"

interface AIAnalysisProps {
  symbol: string
}

export function AIAnalysis({ symbol }: AIAnalysisProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<any>(null)

  const handleAnalyze = async () => {
    setIsAnalyzing(true)
    // Simulate API call
    setTimeout(() => {
      setAnalysis({
        summary:
          "Based on technical analysis and recent market trends, the stock shows strong bullish momentum with positive sentiment from recent earnings.",
        forecast: [
          { day: "Day 1", prediction: "+1.2%" },
          { day: "Day 2", prediction: "+0.8%" },
          { day: "Day 3", prediction: "+1.5%" },
          { day: "Day 4", prediction: "+0.5%" },
          { day: "Day 5", prediction: "+1.1%" },
          { day: "Day 6", prediction: "+0.9%" },
          { day: "Day 7", prediction: "+1.3%" },
        ],
        risk: "Medium",
        sentiment: "Bullish",
      })
      setIsAnalyzing(false)
    }, 2000)
  }

  return (
    <Card className="p-5 border-border/50">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <h3 className="text-lg font-bold">AI Analysis</h3>
        </div>
        <Button onClick={handleAnalyze} disabled={isAnalyzing} size="sm" className="rounded-full">
          {isAnalyzing ? "Analyzing..." : "Analyze"}
        </Button>
      </div>

      {!analysis && !isAnalyzing && (
        <div className="py-10 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <Sparkles className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="text-sm text-muted-foreground">Get AI-powered insights and 7-day forecast</p>
        </div>
      )}

      {isAnalyzing && (
        <div className="py-10 text-center">
          <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-3 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Analyzing market data...</p>
        </div>
      )}

      {analysis && !isAnalyzing && (
        <div className="space-y-5">
          {/* Summary */}
          <div className="rounded-lg bg-muted/30 p-4">
            <h4 className="mb-2 text-sm font-semibold">Summary</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{analysis.summary}</p>
          </div>

          {/* Sentiment & Risk */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-2 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-success" />
                <span className="text-xs font-medium text-muted-foreground">Sentiment</span>
              </div>
              <p className="text-lg font-bold text-success">{analysis.sentiment}</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-4">
              <div className="mb-2 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <span className="text-xs font-medium text-muted-foreground">Risk Level</span>
              </div>
              <p className="text-lg font-bold text-yellow-500">{analysis.risk}</p>
            </div>
          </div>

          {/* 7-Day Forecast */}
          <div>
            <h4 className="mb-3 text-sm font-semibold">7-Day Forecast</h4>
            <div className="space-y-2">
              {analysis.forecast.map((day: any, index: number) => (
                <div key={index} className="flex items-center justify-between rounded-lg bg-muted/30 px-4 py-2.5">
                  <span className="text-sm font-medium">{day.day}</span>
                  <span className="text-sm font-bold text-success">{day.prediction}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            * AI predictions are for informational purposes only and should not be considered financial advice.
          </p>
        </div>
      )}
    </Card>
  )
}
