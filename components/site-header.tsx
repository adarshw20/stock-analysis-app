"use client"

import Link from "next/link"
import Image from "next/image"
import { useEffect, useState } from "react"
import { ThemeToggle } from "@/components/theme-toggle"
import { StockSearch } from "@/components/stock/stock-search"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { User } from "lucide-react"

export function SiteHeader() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn")
    setIsLoggedIn(!!loggedIn)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="StockTrend Logo" width={40} height={40} className="h-10 w-auto" />
              <span className="text-lg font-bold">StockTrend</span>
            </Link>
            <nav className="hidden items-center gap-1 lg:flex">
              <Link href="/markets">
                <Button variant="ghost" size="sm" className="text-sm">
                  Markets
                </Button>
              </Link>
              <Link href="/alerts">
                <Button variant="ghost" size="sm" className="text-sm">
                  Alerts
                </Button>
              </Link>
              <Link href="/fno">
                <Button variant="ghost" size="sm" className="text-sm">
                  F&O
                </Button>
              </Link>
              <Link href="/mf">
                <Button variant="ghost" size="sm" className="text-sm">
                  MF
                </Button>
              </Link>
              <Link href="/reports">
                <Button variant="ghost" size="sm" className="text-sm">
                  Reports
                </Button>
              </Link>
              <Link href="/screeners">
                <Button variant="ghost" size="sm" className="text-sm">
                  Screeners
                </Button>
              </Link>
              <Button variant="ghost" size="sm" className="text-sm text-yellow-500">
                Subscribe
              </Button>
              <Link href="/superstars">
                <Button variant="ghost" size="sm" className="text-sm">
                  Superstars
                </Button>
              </Link>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <StockSearch compact />
            </div>
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-2">
                    <User className="h-4 w-4" />
                    <span className="hidden sm:inline">Profile</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard">Dashboard</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/watchlist">Watchlist</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/portfolio">Portfolio</Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <div className="px-2 py-1">
                    <ThemeToggle />
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => {
                      localStorage.removeItem("isLoggedIn")
                      window.location.reload()
                    }}
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="gap-2">
                      <User className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <div className="px-2 py-1">
                      <ThemeToggle />
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
                <Link href="/login">
                  <Button size="sm">Login / Sign up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
