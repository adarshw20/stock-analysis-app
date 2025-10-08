"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, X, Plus } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function WatchlistPage() {
  const router = useRouter()
  const [watchlist, setWatchlist] = useState<string[]>([])

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn")
    if (!loggedIn) {
      router.push("/login")
      return
    }

    const savedWatchlist = localStorage.getItem("watchlist")
    if (savedWatchlist) {
      setWatchlist(JSON.parse(savedWatchlist))
    }
  }, [router])

  const removeFromWatchlist = (symbol: string) => {
    const updated = watchlist.filter((s) => s !== symbol)
    setWatchlist(updated)
    localStorage.setItem("watchlist", JSON.stringify(updated))
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="StockTrend Logo" width={40} height={40} className="h-10 w-auto" />
              <h1 className="text-xl font-bold">StockTrend</h1>
            </Link>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Watchlist</h2>
              <p className="text-sm text-muted-foreground">{watchlist.length}/25 stocks tracked</p>
            </div>
            <Link href="/dashboard">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Stocks
              </Button>
            </Link>
          </div>

          {watchlist.length === 0 ? (
            <div className="py-16 text-center">
              <Plus className="mx-auto mb-4 h-16 w-16 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">No stocks in watchlist</h3>
              <p className="text-muted-foreground mb-6">Start adding stocks to track their performance</p>
              <Link href="/dashboard">
                <Button>Browse Stocks</Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {watchlist.map((symbol) => (
                <div
                  key={symbol}
                  className="flex items-center justify-between rounded-lg border border-border p-4 hover:bg-muted/30 transition-colors"
                >
                  <Link href={`/stock/${symbol}`} className="flex-1">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-lg">{symbol}</p>
                        <p className="text-sm text-muted-foreground">Company Name Inc.</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-semibold">$185.92</p>
                        <p className="text-sm text-success">+2.34% (+$4.25)</p>
                      </div>
                    </div>
                  </Link>
                  <Button variant="ghost" size="icon" className="ml-4" onClick={() => removeFromWatchlist(symbol)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
