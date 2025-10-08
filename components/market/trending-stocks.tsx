"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, TrendingDown, Plus, Check } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

const trendingStocks = [
  { symbol: "AAPL", name: "Apple Inc.", price: "185.92", change: "+2.34%", changeValue: "+4.25", isPositive: true },
  { symbol: "TSLA", name: "Tesla Inc.", price: "248.50", change: "+5.67%", changeValue: "+13.35", isPositive: true },
  { symbol: "NVDA", name: "NVIDIA Corp.", price: "495.22", change: "+3.21%", changeValue: "+15.42", isPositive: true },
  {
    symbol: "MSFT",
    name: "Microsoft Corp.",
    price: "378.91",
    change: "+1.45%",
    changeValue: "+5.42",
    isPositive: true,
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc.",
    price: "140.93",
    change: "-0.82%",
    changeValue: "-1.16",
    isPositive: false,
  },
  {
    symbol: "AMZN",
    name: "Amazon.com Inc.",
    price: "155.33",
    change: "+1.89%",
    changeValue: "+2.88",
    isPositive: true,
  },
]

export function TrendingStocks() {
  const [watchlist, setWatchlist] = useState<string[]>([])
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn")
    setIsLoggedIn(!!loggedIn)

    if (loggedIn) {
      const saved = JSON.parse(localStorage.getItem("watchlist") || "[]")
      setWatchlist(saved)
    }
  }, [])

  const toggleWatchlist = (symbol: string) => {
    if (!isLoggedIn) {
      router.push("/login")
      return
    }

    const isInWatchlist = watchlist.includes(symbol)

    if (isInWatchlist) {
      const updated = watchlist.filter((s) => s !== symbol)
      setWatchlist(updated)
      localStorage.setItem("watchlist", JSON.stringify(updated))
    } else {
      if (watchlist.length >= 25) {
        alert("Watchlist is full (max 25 stocks)")
        return
      }
      const updated = [...watchlist, symbol]
      setWatchlist(updated)
      localStorage.setItem("watchlist", JSON.stringify(updated))
    }
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {trendingStocks.map((stock) => (
        <Card key={stock.symbol} className="p-4 hover:shadow-md transition-all border-border/50">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <Link
                href={`/stock/${stock.symbol}`}
                className="text-base font-bold hover:text-primary transition-colors"
              >
                {stock.symbol}
              </Link>
              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{stock.name}</p>
            </div>
            <Button
              size="icon"
              variant={watchlist.includes(stock.symbol) ? "default" : "ghost"}
              className="h-7 w-7 rounded-full shrink-0"
              onClick={() => toggleWatchlist(stock.symbol)}
            >
              {watchlist.includes(stock.symbol) ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
            </Button>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xl font-bold">${stock.price}</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className={`text-xs font-semibold ${stock.isPositive ? "text-success" : "text-destructive"}`}>
                  {stock.change}
                </span>
                <span className={`text-xs ${stock.isPositive ? "text-success" : "text-destructive"}`}>
                  ({stock.changeValue})
                </span>
              </div>
            </div>
            {stock.isPositive ? (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-success/10">
                <TrendingUp className="h-4 w-4 text-success" />
              </div>
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-destructive/10">
                <TrendingDown className="h-4 w-4 text-destructive" />
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  )
}
