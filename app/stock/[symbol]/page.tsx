import { StockHeader } from "@/components/stock/stock-header"
import { StockChart } from "@/components/stock/stock-chart"
import { StockStats } from "@/components/stock/stock-stats"
import { AIAnalysis } from "@/components/ai/ai-analysis"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function StockDetailPage({ params }: { params: { symbol: string } }) {
  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="StockTrend Logo" width={32} height={32} className="h-8 w-auto" />
              <h1 className="text-lg font-bold">StockTrend</h1>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid gap-4 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4">
            <StockHeader symbol={params.symbol} />
            <StockChart symbol={params.symbol} />
            <AIAnalysis symbol={params.symbol} />
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <StockStats symbol={params.symbol} />
          </div>
        </div>
      </div>
    </div>
  )
}
