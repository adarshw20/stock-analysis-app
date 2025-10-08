"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

const indices = [
  { name: "S&P 500", value: "4,783.45", change: "+0.85%", isPositive: true },
  { name: "Dow Jones", value: "37,545.33", change: "+0.52%", isPositive: true },
  { name: "NASDAQ", value: "15,074.57", change: "+1.23%", isPositive: true },
  { name: "Russell 2000", value: "2,027.07", change: "-0.34%", isPositive: false },
]

export function MarketOverview() {
  return (
    <div>
      <h3 className="mb-4 text-lg font-bold">Market Today</h3>
      <div className="grid gap-3 grid-cols-2 lg:grid-cols-4">
        {indices.map((index) => (
          <Card key={index.name} className="p-4 border-border/50">
            <div className="flex items-start justify-between mb-2">
              <p className="text-xs text-muted-foreground font-medium">{index.name}</p>
              {index.isPositive ? (
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success/10">
                  <TrendingUp className="h-3 w-3 text-success" />
                </div>
              ) : (
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-destructive/10">
                  <TrendingDown className="h-3 w-3 text-destructive" />
                </div>
              )}
            </div>
            <p className="text-lg font-bold mb-1">{index.value}</p>
            <span className={`text-xs font-semibold ${index.isPositive ? "text-success" : "text-destructive"}`}>
              {index.change}
            </span>
          </Card>
        ))}
      </div>
    </div>
  )
}
