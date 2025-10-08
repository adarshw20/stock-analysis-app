import { NextResponse } from "next/server"
import { finnhubGet } from "@/lib/finnhub"

type SearchHit = {
  description: string
  displaySymbol: string
  symbol: string
  type: string
}

type SearchResponse = {
  count: number
  result: SearchHit[]
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const q = searchParams.get("q") || ""
    if (!q || q.length < 2) {
      return NextResponse.json({ count: 0, result: [] })
    }

    const data = await finnhubGet<SearchResponse>("/search", { q })

    // Prefer Indian listings (.NS, .BO) at the top
    const sorted = [...(data.result || [])].sort((a, b) => {
      const ai = a.symbol.endsWith(".NS") || a.symbol.endsWith(".BO") ? 0 : 1
      const bi = b.symbol.endsWith(".NS") || b.symbol.endsWith(".BO") ? 0 : 1
      return ai - bi
    })

    return NextResponse.json({ ...data, result: sorted })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Search failed" }, { status: 500 })
  }
}
