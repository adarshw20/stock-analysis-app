"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Bar,
} from "recharts"

interface StockChartProps {
  symbol: string
}

const timeframes = ["1D", "1W", "1M", "3M", "1Y", "MAX"]

const generateMockData = () => {
  const data = []
  let basePrice = 180
  for (let i = 0; i < 30; i++) {
    const open = basePrice + (Math.random() - 0.5) * 5
    const close = open + (Math.random() - 0.5) * 8
    const high = Math.max(open, close) + Math.random() * 3
    const low = Math.min(open, close) - Math.random() * 3

    data.push({
      date: `Day ${i + 1}`,
      price: close,
      open,
      high,
      low,
      close,
      candleColor: close >= open ? "#10b981" : "#ef4444",
    })
    basePrice = close
  }
  return data
}

const Candlestick = (props: any) => {
  const { x, y, width, height, low, high, open, close } = props
  const isGreen = close >= open
  const color = isGreen ? "#10b981" : "#ef4444"
  const wickX = x + width / 2
  const bodyY = Math.min(open, close)
  const bodyHeight = Math.abs(close - open)

  return (
    <g>
      {/* Wick (high-low line) */}
      <line x1={wickX} y1={high} x2={wickX} y2={low} stroke={color} strokeWidth={1} />
      {/* Body (open-close rectangle) */}
      <rect x={x} y={bodyY} width={width} height={bodyHeight || 1} fill={color} />
    </g>
  )
}

export function StockChart({ symbol }: StockChartProps) {
  const [timeframe, setTimeframe] = useState("1M")
  const [chartType, setChartType] = useState<"line" | "candlestick">("line")
  const data = generateMockData()

  return (
    <Card className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-xl font-semibold">Price Chart</h3>
        <div className="flex gap-2">
          <Button variant={chartType === "line" ? "default" : "outline"} size="sm" onClick={() => setChartType("line")}>
            Line
          </Button>
          <Button
            variant={chartType === "candlestick" ? "default" : "outline"}
            size="sm"
            onClick={() => setChartType("candlestick")}
          >
            Candlestick
          </Button>
        </div>
      </div>

      <div className="mb-6 h-80">
        {chartType === "line" ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="date"
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                stroke="hsl(var(--border))"
              />
              <YAxis
                domain={["auto", "auto"]}
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                stroke="hsl(var(--border))"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                  color: "hsl(var(--foreground))",
                }}
                formatter={(value: any) => [`$${value.toFixed(2)}`, "Price"]}
              />
              <Line
                type="monotone"
                dataKey="price"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={false}
                animationDuration={300}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="date"
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                stroke="hsl(var(--border))"
              />
              <YAxis
                domain={["auto", "auto"]}
                tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                stroke="hsl(var(--border))"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                  color: "hsl(var(--foreground))",
                }}
                formatter={(value: any, name: string) => {
                  if (typeof value === "number") {
                    return [`$${value.toFixed(2)}`, name.charAt(0).toUpperCase() + name.slice(1)]
                  }
                  return [value, name]
                }}
              />
              <Bar dataKey="high" shape={<Candlestick />} animationDuration={300} />
            </ComposedChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="flex gap-2">
        {timeframes.map((tf) => (
          <Button
            key={tf}
            variant={timeframe === tf ? "default" : "outline"}
            size="sm"
            onClick={() => setTimeframe(tf)}
          >
            {tf}
          </Button>
        ))}
      </div>
    </Card>
  )
}
