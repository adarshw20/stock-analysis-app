"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { LogOut, Plus, X } from "lucide-react"
import Link from "next/link"
import { StockSearch } from "@/components/stock/stock-search"
import Image from "next/image"

export default function DashboardPage() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userName, setUserName] = useState("")
  const [watchlist, setWatchlist] = useState<string[]>([])

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn")
    const name = localStorage.getItem("userName") || "User"

    if (!loggedIn) {
      router.push("/login")
    } else {
      setIsLoggedIn(true)
      setUserName(name)

      // Load watchlist from localStorage
      const savedWatchlist = localStorage.getItem("watchlist")
      if (savedWatchlist) {
        setWatchlist(JSON.parse(savedWatchlist))
      }
    }
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userEmail")
    localStorage.removeItem("userName")
    router.push("/")
  }

  const removeFromWatchlist = (symbol: string) => {
    const updated = watchlist.filter((s) => s !== symbol)
    setWatchlist(updated)
    localStorage.setItem("watchlist", JSON.stringify(updated))
  }

  if (!isLoggedIn) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="StockTrend Logo" width={40} height={40} className="h-10 w-auto" />
              <h1 className="text-xl font-bold">StockTrend</h1>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Welcome, {userName}</span>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Dashboard</h2>
          <p className="text-muted-foreground">Track your favorite stocks and get AI-powered insights</p>
        </div>

        <div className="mb-8">
          <StockSearch />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-semibold">My Watchlist</h3>
                <span className="text-sm text-muted-foreground">{watchlist.length}/25 stocks</span>
              </div>

              {watchlist.length === 0 ? (
                <div className="py-12 text-center">
                  <Plus className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">Your watchlist is empty</p>
                  <p className="text-sm text-muted-foreground">Search for stocks and add them to your watchlist</p>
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
                            <p className="font-semibold">{symbol}</p>
                            <p className="text-sm text-muted-foreground">Company Name</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">$185.92</p>
                            <p className="text-sm text-success">+2.34%</p>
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

          <div>
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Quick Stats</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Watchlist Size</p>
                  <p className="text-2xl font-bold">{watchlist.length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Portfolio Value</p>
                  <p className="text-2xl font-bold">$0.00</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Today's Change</p>
                  <p className="text-2xl font-bold text-success">+0.00%</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
