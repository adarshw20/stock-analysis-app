import type React from "react"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CandlestickChart, Layers, Filter, LineChart, ChevronRight, CircleDollarSign } from "lucide-react"

const LinkItem = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link
    href={href}
    className="group flex items-center justify-between rounded-md border border-transparent p-2 hover:border-border"
  >
    <span className="text-sm">{children}</span>
    <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
  </Link>
)

export default function FNOPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 py-6 md:py-10">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold md:text-3xl">Futures & Options</h1>
          <Button asChild size="sm">
            <Link href="/fno/screeners">Open F&O Screeners</Link>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Column 1 */}
          <Card className="p-5">
            <div className="mb-2 flex items-center gap-3">
              <CandlestickChart className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">F&O Home</h2>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">Explore F&O overview, basics, and quick links.</p>
            <div className="space-y-2">
              <LinkItem href="/fno/overview">Overview</LinkItem>
              <LinkItem href="/fno/indices">F&O Indices</LinkItem>
              <LinkItem href="/fno/rollover">Rollover Analytics</LinkItem>
              <LinkItem href="/fno/max-pain">Max Pain</LinkItem>
            </div>
          </Card>

          {/* Column 2 */}
          <Card className="p-5">
            <div className="mb-2 flex items-center gap-3">
              <Layers className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Option Strategies</h2>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">Equity, index, neutral and directional strategies.</p>
            <div className="space-y-2">
              <LinkItem href="/fno/strategies/bull-call-spread">Bull Call Spread</LinkItem>
              <LinkItem href="/fno/strategies/bear-put-spread">Bear Put Spread</LinkItem>
              <LinkItem href="/fno/strategies/iron-condor">Iron Condor</LinkItem>
              <LinkItem href="/fno/strategies/straddle">Straddle/Strangle</LinkItem>
            </div>
          </Card>

          {/* Column 3 */}
          <Card className="p-5">
            <div className="mb-2 flex items-center gap-3">
              <CircleDollarSign className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">F&O for Specific Needs</h2>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">Choose objective-based F&O tools.</p>
            <div className="space-y-2">
              <LinkItem href="/fno/income">Generate Income</LinkItem>
              <LinkItem href="/fno/hedge">Hedge Portfolio</LinkItem>
              <LinkItem href="/fno/volatility">Trade Volatility</LinkItem>
              <LinkItem href="/fno/speculation">Speculative Trades</LinkItem>
            </div>
          </Card>

          {/* Full width builder */}
          <Card className="p-5 lg:col-span-3">
            <div className="mb-2 flex items-center gap-3">
              <Filter className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Build your own F&O filters</h2>
            </div>
            <p className="mb-4 text-sm text-muted-foreground">
              Deep dive: create and save custom filters across strikes, OI, volume, IV, Greeks and price action.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href="/fno/filters">Open Filter Builder</Link>
              </Button>
              <Button asChild variant="ghost" size="sm">
                <Link href="/screeners" className="inline-flex items-center gap-1">
                  <LineChart className="h-4 w-4" /> View Screeners
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </main>
  )
}
