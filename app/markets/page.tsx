"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Target,
  BarChart3,
  FileText,
  Download,
  Newspaper,
  Activity,
  Building2,
  DollarSign,
  Globe,
  ChevronRight,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function MarketsPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4">
          <div className="flex h-14 items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="StockTrend Logo" width={32} height={32} className="h-8 w-auto" />
              <span className="text-lg font-bold">StockTrend</span>
            </Link>
            <Link href="/login">
              <Button size="sm">Login / Sign up</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold">Markets</h1>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {/* Markets Today */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <BarChart3 className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">Markets Today</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/top-gainers"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Top Gainers</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/top-losers"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Top Losers</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/whats-happening"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">What's Happening</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>

          {/* Analyst Estimates */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Target className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">Analyst Estimates</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/forecaster-estimates"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Detailed Forecaster Estimates</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/most-bullish"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Most Bullish</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/highest-upside"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Highest upside</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>

          {/* Tools */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Activity className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">Tools</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/events-calendar"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Events Calendar</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/buy-sell-zone"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Buy Sell Zone</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/best-performers"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Best Performers</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/data-downloader"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Data Downloader</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>

          {/* Market News */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Newspaper className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">Market News</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/trending-news"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Track trending news</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/trending-news"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Trending news</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/my-newsfeed"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">My Newsfeed</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>

          {/* Results Dashboard */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">Results Dashboard</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/rapid-results"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Rapid Results</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/recent-results"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Recent Results</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/q2-results"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">1 Q2 FY26 Results declared</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>

          {/* IPO Dashboard */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Building2 className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">IPO Dashboard</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/ipo-recently-listed"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Recently listed</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/ipo-upcoming"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Upcoming</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/ipo-2025"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">IPOs in 2025</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>

          {/* Discover */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">Discover</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/search-filings"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Search all filings</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/fda-warnings"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">1 FDA warnings today</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/resignations"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">13 major resignations today</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>

          {/* Indices & Sector Dashboard */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <BarChart3 className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">Indices & Sector Dashboard</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/sector-breadth"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Sector Breadth</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/indices"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Indices</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link href="/markets/sector" className="flex items-center justify-between rounded-md p-2 hover:bg-accent">
                <span className="text-sm">Sector</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>

          {/* FII DII Daily Activity */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Activity className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">FII DII Daily Activity</h2>
            </div>
            <div className="space-y-3">
              <div className="rounded-md bg-destructive/10 p-3">
                <p className="text-xs text-muted-foreground">FII</p>
                <p className="text-lg font-semibold text-destructive">₹-1583.37 Cr</p>
                <div className="mt-2 h-1 w-full rounded-full bg-destructive/20">
                  <div className="h-1 w-3/4 rounded-full bg-destructive" />
                </div>
              </div>
              <div className="rounded-md bg-success/10 p-3">
                <p className="text-xs text-muted-foreground">DII</p>
                <p className="text-lg font-semibold text-success">₹489.76 Cr</p>
                <div className="mt-2 h-1 w-full rounded-full bg-success/20">
                  <div className="h-1 w-1/2 rounded-full bg-success" />
                </div>
              </div>
            </div>
          </Card>

          {/* US Markets */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Globe className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">US Markets</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/us-markets-today"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">US Markets Today</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/us-superstars"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">US Superstars</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/us-events"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">US Events Calendar</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>

          {/* CEO Salary Dashboard */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">CEO Salary Dashboard</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/ceo-pharma"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Highest Paid CEOs in Pharma</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>

          {/* Data Downloader */}
          <Card className="p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Download className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-primary">Data Downloader</h2>
            </div>
            <div className="space-y-2">
              <Link
                href="/markets/excel-connect"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Excel Connect</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/stock-data"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">Stock Data Downloader</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
              <Link
                href="/markets/fno-data"
                className="flex items-center justify-between rounded-md p-2 hover:bg-accent"
              >
                <span className="text-sm">F&O Data Downloader</span>
                <ChevronRight className="h-4 w-4 text-muted-foreground" />
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
