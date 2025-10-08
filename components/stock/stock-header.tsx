"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp, Plus, Check } from "lucide-react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

interface StockHeaderProps {
  symbol: string
}

export function StockHeader({ symbol }: StockHeaderProps) {
  const [isInWatchlist, setIsInWatchlist] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn")
    setIsLoggedIn(!!loggedIn)

    if (loggedIn) {
      const watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]")
      setIsInWatchlist(watchlist.includes(symbol))
    }
  }, [symbol])

  const toggleWatchlist = () => {
    if (!isLoggedIn) {
      router.push("/login")
      return
    }

    const watchlist = JSON.parse(localStorage.getItem("watchlist") || "[]")

    if (isInWatchlist) {
      const updated = watchlist.filter((s: string) => s !== symbol)
      localStorage.setItem("watchlist", JSON.stringify(updated))
      setIsInWatchlist(false)
    } else {
      if (watchlist.length >= 25) {
        alert("Watchlist is full (max 25 stocks)")
        return
      }
      watchlist.push(symbol)
      localStorage.setItem("watchlist", JSON.stringify(watchlist))
      setIsInWatchlist(true)
    }
  }

  return (
    <Card className="p-5 border-border/50">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold mb-0.5">{symbol}</h2>
          <p className="text-sm text-muted-foreground">Company Name Inc.</p>
        </div>
        <Button
          variant={isInWatchlist ? "default" : "outline"}
          size="sm"
          onClick={toggleWatchlist}
          className="rounded-full"
          title={isInWatchlist ? "Remove from watchlist" : "Add to watchlist"}
        >
          {isInWatchlist ? (
            <>
              <Check className="h-4 w-4 mr-1.5" />
              Added
            </>
          ) : (
            <>
              <Plus className="h-4 w-4 mr-1.5" />
              Add
            </>
          )}
        </Button>
      </div>

      <div className="flex items-end gap-3">
        <div>
          <p className="text-3xl font-bold">$185.92</p>
          <div className="mt-1.5 flex items-center gap-2">
            <span className="text-base font-semibold text-success">+4.25</span>
            <span className="text-base font-semibold text-success">(+2.34%)</span>
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-success/10">
              <TrendingUp className="h-3.5 w-3.5 text-success" />
            </div>
          </div>
        </div>
      </div>
      <p className="text-xs text-muted-foreground mt-3">As of {new Date().toLocaleTimeString()}</p>
    </Card>
  )
}
