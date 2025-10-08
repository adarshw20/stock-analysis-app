"use client"

import { StockSearch } from "@/components/stock/stock-search"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  BarChart3,
  LineChart,
  Users,
  FileText,
  Layers,
  Smartphone,
  ArrowRight,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Target,
} from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import useSWR from "swr"

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn")
    setIsLoggedIn(!!loggedIn)
  }, [])

  const fetcher = (url: string) => fetch(url).then((r) => r.json())
  const { data: infyQuote } = useSWR("/api/finnhub/quote?symbol=INFY&exchange=NS", fetcher, { refreshInterval: 5000 })

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background py-16 md:py-24 lg:py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent" />
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-block rounded-full bg-accent px-4 py-1.5 text-sm text-muted-foreground">
              Suitable for all skill levels 👍
            </div>
            <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
              Stock Markets Today: Stay Ahead with StockTrend
            </h1>
            <p className="mb-10 text-pretty text-lg text-muted-foreground md:text-xl">
              A stock market platform with a score for every stock.
            </p>
            <div className="mx-auto mb-6 max-w-2xl">
              <StockSearch large />
            </div>
            <Button size="lg" className="px-8">
              Sign up for free
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Stock Card - Infosys Example */}
      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <Card className="overflow-hidden border-border bg-card">
            <div className="border-b border-border bg-muted/30 px-4 py-2 md:px-6 md:py-3">
              <p className="text-xs text-muted-foreground">
                NSE: INFY | BSE: 500209 | INDUSTRY: IT CONSULTING & SOFTWARE | SECTOR: SOFTWARE & SERVICE
              </p>
            </div>
            <div className="p-4 md:p-6">
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <h2 className="mb-2 text-2xl font-bold md:text-3xl">Infosys Ltd.</h2>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      <div className="h-2 w-2 rounded-full bg-green-500" />
                      <div className="h-2 w-2 rounded-full bg-yellow-500" />
                      <div className="h-2 w-2 rounded-full bg-red-500" />
                    </div>
                    <span className="text-sm text-yellow-600">Expensive Performer</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm">
                    Watchlist
                  </Button>
                  <Button variant="outline" size="sm">
                    Portfolio
                  </Button>
                  <Button variant="outline" size="sm">
                    Alert
                  </Button>
                  <Button variant="outline" size="sm">
                    Share
                  </Button>
                  <Button variant="outline" size="sm">
                    My Notes
                  </Button>
                </div>
              </div>

              <div className="mb-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div>
                  {(() => {
                    const last = typeof infyQuote?.c === "number" ? infyQuote.c : null
                    const prev = typeof infyQuote?.pc === "number" ? infyQuote.pc : null
                    const change = last != null && prev != null ? last - prev : null
                    const pct = change != null && prev ? (change / prev) * 100 : null
                    return (
                      <>
                        <div className="mb-1 flex items-baseline gap-2">
                          <span className="text-3xl font-bold">{last != null ? last.toFixed(2) : "—"}</span>
                          <span
                            className={`text-sm ${change != null && change < 0 ? "text-red-500" : "text-green-600"}`}
                          >
                            {change != null && pct != null ? `${change.toFixed(2)} (${pct.toFixed(2)}%)` : "loading..."}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {infyQuote?.t
                            ? "Live • " + new Date(infyQuote.t * 1000).toLocaleString()
                            : "Live • fetching..."}
                        </p>
                      </>
                    )
                  })()}
                  <p className="mt-2 text-xs text-muted-foreground">6.2M Volume NSE+BSE</p>
                  <p className="text-xs text-muted-foreground">NSE data via Finnhub</p>
                </div>
                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Durability Score</p>
                    <p className="text-lg font-bold">65/100</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Valuation Score</p>
                    <p className="text-lg font-bold">55/100</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div>
                    <p className="text-xs text-muted-foreground">Momentum Score</p>
                    <p className="text-lg font-bold">15/100</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Analyst Price Target</p>
                    <p className="text-lg font-bold">1,715</p>
                  </div>
                </div>

                <div className="space-y-1">
                  <Badge variant="outline" className="text-xs">
                    High Financial Strength
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Medium Valuation
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    Technically Neutral
                  </Badge>
                  <Badge variant="outline" className="text-xs text-green-500">
                    15% Price target upside
                  </Badge>
                </div>
              </div>

              <div className="rounded-lg border border-yellow-500/20 bg-yellow-500/10 p-4">
                <p className="text-sm text-yellow-600">
                  <strong>Alert:</strong> Infosys falls 8.5% in the past month, underperforming the Nifty 50 index by
                  13.5%
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">AI-Powered Stock Analysis</h2>
            <p className="text-muted-foreground">
              Analyze strengths, weaknesses, opportunities and threats with AI-driven insights
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-green-500/20 bg-green-500/5 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-500/20">
                  <CheckCircle2 className="h-5 w-5 text-green-500" />
                </div>
                <h3 className="text-xl font-bold">Strengths (7)</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Effectively using its capital to generate profit - ROCE improving in recent quarters. Strong cash flow
                generation and consistent dividend payments.
              </p>
            </Card>

            <Card className="border-red-500/20 bg-red-500/5 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/20">
                  <XCircle className="h-5 w-5 text-red-500" />
                </div>
                <h3 className="text-xl font-bold">Weaknesses (1)</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Negative Breakdown Second Support (LTP &lt; S2). Stock price showing weakness below key technical
                support levels.
              </p>
            </Card>

            <Card className="border-blue-500/20 bg-blue-500/5 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/20">
                  <Target className="h-5 w-5 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold">Opportunities (1)</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Brokers upgraded recommendation or target price in the past three months. Positive analyst sentiment
                indicates growth potential.
              </p>
            </Card>

            <Card className="border-yellow-500/20 bg-yellow-500/5 p-6">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-500/20">
                  <AlertCircle className="h-5 w-5 text-yellow-500" />
                </div>
                <h3 className="text-xl font-bold">Threats (0)</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                No immediate threats identified for this stock. Market conditions remain favorable for the sector.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">Top Stocks Dashboard</h2>
            <p className="text-muted-foreground">
              Consolidated insights on financials, technicals & analyst views to help you evaluate stocks
            </p>
          </div>

          <Card className="p-6 md:p-8">
            <div className="mb-6 text-center">
              <h3 className="mb-2 text-xl font-bold">Evaluate stocks with</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col items-center rounded-lg border border-border bg-muted/30 p-6 text-center">
                <BarChart3 className="mb-3 h-8 w-8 text-primary" />
                <h4 className="font-semibold">Price, Volume</h4>
              </div>
              <div className="flex flex-col items-center rounded-lg border border-border bg-muted/30 p-6 text-center">
                <LineChart className="mb-3 h-8 w-8 text-primary" />
                <h4 className="font-semibold">Technical Indicators</h4>
              </div>
              <div className="flex flex-col items-center rounded-lg border border-border bg-muted/30 p-6 text-center">
                <Layers className="mb-3 h-8 w-8 text-primary" />
                <h4 className="font-semibold">Financials</h4>
              </div>
              <div className="flex flex-col items-center rounded-lg border border-border bg-muted/30 p-6 text-center">
                <FileText className="mb-3 h-8 w-8 text-primary" />
                <h4 className="font-semibold">Stock Recommendations</h4>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">
              Stay informed on stocks, with Analyst Recommendations
            </h2>
            <p className="text-muted-foreground">
              Recommendations are based on market expert's stock rating and price targets
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-bold">Analyst Recommendations</h3>
                <TrendingUp className="h-6 w-6 text-green-500" />
              </div>
              <p className="mb-4 text-sm text-muted-foreground">
                See if a stock is bullish or bearish based on what analysts are saying and doing
              </p>
              <Button variant="outline" className="w-full bg-transparent">
                View Recommendations <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Card>

            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xl font-bold">Analyst Ratings</h3>
                <BarChart3 className="h-6 w-6 text-blue-500" />
              </div>
              <p className="mb-4 text-sm text-muted-foreground">
                Track analyst upgrades, downgrades, and price target changes in real-time
              </p>
              <Button variant="outline" className="w-full bg-transparent">
                View Ratings <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Card>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 text-center">
            <h2 className="mb-3 text-3xl font-bold md:text-4xl">
              Be the first to know with StockTrend's analytics and insights
            </h2>
          </div>
          <div className="mx-auto grid max-w-4xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <p className="mb-2 text-4xl font-bold text-primary">8M+</p>
              <p className="text-sm text-muted-foreground">Users</p>
            </div>
            <div className="text-center">
              <p className="mb-2 text-4xl font-bold text-primary">300K+</p>
              <p className="text-sm text-muted-foreground">Screeners</p>
            </div>
            <div className="text-center">
              <p className="mb-2 text-4xl font-bold text-primary">100K+</p>
              <p className="text-sm text-muted-foreground">Reports</p>
            </div>
            <div className="text-center">
              <p className="mb-2 text-4xl font-bold text-primary">1000+</p>
              <p className="text-sm text-muted-foreground">Parameters</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-8 md:py-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Create and Share Multiple Watchlists</h2>
              <p className="mb-6 text-muted-foreground">
                Track your favorite stocks with customizable watchlists. Monitor performance, set alerts, and share with
                friends.
              </p>
              <Card className="p-6">
                <h3 className="mb-4 font-bold">Stocks in Watchlist</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">&lt;-5%</span>
                    <Badge variant="destructive">10</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">-1 to -5%</span>
                    <Badge variant="outline">14</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">1 to 5%</span>
                    <Badge variant="outline">23</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">&gt;5%</span>
                    <Badge className="bg-green-500">18</Badge>
                  </div>
                </div>
              </Card>
              <Button className="mt-6 w-full">View Watchlist Dashboard</Button>
            </div>

            <div>
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">Track public portfolios</h2>
              <p className="mb-6 text-muted-foreground">
                Follow India's biggest superstar investors and learn from their investment strategies
              </p>
              <Card className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <Users className="h-8 w-8 text-primary" />
                  <div>
                    <h3 className="font-bold">Superstar Investors</h3>
                    <p className="text-xs text-muted-foreground">Track their moves</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Track India's biggest superstar investors
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Set alerts on superstars
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    Analyze their public portfolios
                  </li>
                </ul>
              </Card>
              <Button className="mt-6 w-full">Explore Superstar Investors</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted/30 py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-center text-3xl font-bold md:text-4xl">Latest in Market</h2>
            <Card className="p-6 md:p-8">
              <h3 className="mb-4 text-xl font-bold">Five Interesting Stocks Today - October 4, 2025</h3>
              <p className="mb-4 text-sm text-muted-foreground">
                <strong>1. Bharat Electronics (BEL):</strong> This aerospace & defence company rose 2.4% over the past
                week after the Indian Army reportedly issued a Rs 30,000 crore tender for the Quick Reaction
                Surface-to-Air Missile (QRSAM) project on September 29, appointing BEL as the lead integrator. The
                project...
              </p>
              <Button variant="outline">
                Read News <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Card>

            <div className="mt-8 rounded-lg border border-border bg-card p-6 md:p-8">
              <h3 className="mb-4 text-center text-xl font-bold">
                We track the stock market buzz with our weekly Analytics newsletter
              </h3>
              <p className="mb-6 text-center text-sm text-muted-foreground">Sign up to get it in your inbox</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 rounded-lg border border-input bg-background px-4 py-2 text-sm"
                />
                <Button>Join Us</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h2 className="mb-4 text-3xl font-bold md:text-4xl">StockTrend at your fingertips</h2>
              <p className="mb-6 text-muted-foreground">
                Access powerful stock analysis tools on the go. Track markets, analyze stocks, and manage your portfolio
                from anywhere.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Smartphone className="h-5 w-5 text-primary" />
                  <span className="text-sm">Real-time market updates</span>
                </div>
                <div className="flex items-center gap-3">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  <span className="text-sm">Advanced charting tools</span>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-sm">Follow superstar investors</span>
                </div>
              </div>
              <Button size="lg" className="mt-6">
                Get the app
              </Button>
            </div>
            <div className="flex justify-center">
              <div className="relative h-96 w-64 rounded-3xl border-4 border-border bg-muted/30 p-4">
                <div className="flex h-full flex-col">
                  <div className="mb-4 text-center text-xs text-muted-foreground">StockTrend Mobile</div>
                  <div className="flex-1 space-y-3">
                    <div className="h-12 rounded-lg bg-primary/20" />
                    <div className="h-32 rounded-lg bg-muted" />
                    <div className="h-20 rounded-lg bg-muted" />
                    <div className="h-20 rounded-lg bg-muted" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <h3 className="mb-4 font-bold">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/privacy">Privacy</Link>
                </li>
                <li>
                  <Link href="/terms">Terms of Use</Link>
                </li>
                <li>
                  <Link href="/disclaimer">Disclaimer</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-bold">Products</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/screeners">Screeners</Link>
                </li>
                <li>
                  <Link href="/reports">Reports</Link>
                </li>
                <li>
                  <Link href="/alerts">Alerts</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-bold">Markets</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/markets">Markets Today</Link>
                </li>
                <li>
                  <Link href="/indices">Indices</Link>
                </li>
                <li>
                  <Link href="/sectors">Sectors</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="mb-4 font-bold">Quick Links</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/contact">Contact Us</Link>
                </li>
                <li>
                  <Link href="/blog">Blogs</Link>
                </li>
                <li>
                  <Link href="/faq">FAQs</Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>Copyright © 2025 StockTrend Powered by Edulyt India. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
