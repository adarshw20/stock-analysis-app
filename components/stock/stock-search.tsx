"use client"

import type React from "react"

import { useState } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

interface StockSearchProps {
  compact?: boolean
  large?: boolean
}

export function StockSearch({ compact = false, large = false }: StockSearchProps) {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/stock/${query.toUpperCase()}`)
    }
  }

  if (compact) {
    return (
      <form onSubmit={handleSearch} className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search Stock, Index, MF"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-9 w-64 pl-10 text-sm"
        />
      </form>
    )
  }

  if (large) {
    return (
      <form onSubmit={handleSearch} className="relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search Stock, index, MF"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-14 pl-12 text-base"
        />
      </form>
    )
  }

  // Default variant
  return (
    <form onSubmit={handleSearch} className="flex gap-2">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search stocks (e.g., AAPL, TSLA, GOOGL)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-12 pl-10 text-base"
        />
      </div>
      <Button type="submit" size="lg" className="px-8">
        Search
      </Button>
    </form>
  )
}
