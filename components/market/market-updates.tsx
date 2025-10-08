"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, TrendingUp, TrendingDown, AlertCircle } from "lucide-react"
import Link from "next/link"

interface Update {
  id: string
  title: string
  summary: string
  category: "Market" | "Tech" | "Economy" | "Crypto" | "Earnings"
  sentiment: "bullish" | "bearish" | "neutral"
  source: string
  timestamp: string
  relatedStocks?: string[]
}

const mockUpdates: Update[] = [
  {
    id: "1",
    title: "Federal Reserve Signals Potential Rate Cut in Q2 2025",
    summary:
      "Fed Chair Jerome Powell indicated that inflation has cooled sufficiently to consider rate cuts, boosting market sentiment across major indices.",
    category: "Economy",
    sentiment: "bullish",
    source: "Reuters",
    timestamp: "2 hours ago",
    relatedStocks: ["SPY", "QQQ"],
  },
  {
    id: "2",
    title: "Tech Giants Report Strong Q1 Earnings, AI Investments Pay Off",
    summary:
      "Major technology companies exceeded earnings expectations, driven by robust AI product adoption and cloud computing growth.",
    category: "Tech",
    sentiment: "bullish",
    source: "Bloomberg",
    timestamp: "4 hours ago",
    relatedStocks: ["AAPL", "MSFT", "GOOGL"],
  },
  {
    id: "3",
    title: "Oil Prices Surge 5% on Middle East Supply Concerns",
    summary:
      "Crude oil futures jumped as geopolitical tensions raised concerns about potential supply disruptions from major producing regions.",
    category: "Market",
    sentiment: "neutral",
    source: "CNBC",
    timestamp: "6 hours ago",
    relatedStocks: ["XOM", "CVX"],
  },
  {
    id: "4",
    title: "Bitcoin Breaks $75,000 as Institutional Adoption Accelerates",
    summary:
      "Cryptocurrency markets rallied following announcements of major institutional investments and regulatory clarity in key markets.",
    category: "Crypto",
    sentiment: "bullish",
    source: "CoinDesk",
    timestamp: "8 hours ago",
    relatedStocks: ["COIN", "MSTR"],
  },
  {
    id: "5",
    title: "Manufacturing Data Shows Unexpected Contraction",
    summary:
      "Latest PMI figures came in below expectations, raising concerns about economic slowdown in the manufacturing sector.",
    category: "Economy",
    sentiment: "bearish",
    source: "Financial Times",
    timestamp: "10 hours ago",
    relatedStocks: ["CAT", "DE"],
  },
  {
    id: "6",
    title: "Tesla Announces New Gigafactory in Southeast Asia",
    summary:
      "Electric vehicle maker reveals plans for major production facility, aiming to capture growing Asian market demand.",
    category: "Earnings",
    sentiment: "bullish",
    source: "Wall Street Journal",
    timestamp: "12 hours ago",
    relatedStocks: ["TSLA"],
  },
]

export function MarketUpdates() {
  const getSentimentIcon = (sentiment: Update["sentiment"]) => {
    switch (sentiment) {
      case "bullish":
        return <TrendingUp className="h-4 w-4 text-success" />
      case "bearish":
        return <TrendingDown className="h-4 w-4 text-destructive" />
      default:
        return <AlertCircle className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getCategoryColor = (category: Update["category"]) => {
    switch (category) {
      case "Market":
        return "bg-primary/10 text-primary hover:bg-primary/20"
      case "Tech":
        return "bg-chart-1/10 text-chart-1 hover:bg-chart-1/20"
      case "Economy":
        return "bg-chart-4/10 text-chart-4 hover:bg-chart-4/20"
      case "Crypto":
        return "bg-chart-5/10 text-chart-5 hover:bg-chart-5/20"
      case "Earnings":
        return "bg-success/10 text-success hover:bg-success/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-4">
      {mockUpdates.map((update) => (
        <Card key={update.id} className="p-6 transition-all hover:shadow-md">
          <div className="space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className={getCategoryColor(update.category)}>
                    {update.category}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    {getSentimentIcon(update.sentiment)}
                    <span className="capitalize">{update.sentiment}</span>
                  </div>
                </div>
                <h3 className="text-lg font-semibold leading-tight hover:text-primary transition-colors cursor-pointer">
                  {update.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{update.summary}</p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t">
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="font-medium">{update.source}</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  <span>{update.timestamp}</span>
                </div>
              </div>
              {update.relatedStocks && update.relatedStocks.length > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Related:</span>
                  <div className="flex gap-1">
                    {update.relatedStocks.map((stock) => (
                      <Link key={stock} href={`/stock/${stock}`}>
                        <Badge variant="outline" className="text-xs hover:bg-primary/10 cursor-pointer">
                          {stock}
                        </Badge>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
