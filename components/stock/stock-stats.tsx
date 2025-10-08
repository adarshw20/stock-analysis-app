"use client"

import { Card } from "@/components/ui/card"

interface StockStatsProps {
  symbol: string
}

export function StockStats({ symbol }: StockStatsProps) {
  const stats = [
    { label: "Open", value: "$182.50" },
    { label: "High", value: "$187.25" },
    { label: "Low", value: "$181.90" },
    { label: "Volume", value: "52.3M" },
    { label: "Market Cap", value: "$2.89T" },
    { label: "P/E Ratio", value: "29.45" },
    { label: "52W High", value: "$199.62" },
    { label: "52W Low", value: "$164.08" },
  ]

  return (
    <Card className="p-5 border-border/50">
      <h3 className="mb-5 text-lg font-bold">Key Statistics</h3>
      <div className="space-y-3.5">
        {stats.map((stat) => (
          <div key={stat.label} className="flex items-center justify-between py-0.5">
            <span className="text-sm text-muted-foreground">{stat.label}</span>
            <span className="text-sm font-semibold">{stat.value}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}
