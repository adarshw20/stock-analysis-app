import { NextResponse } from "next/server"
import { finnhubGet, normalizeIndianSymbol } from "@/lib/finnhub"

type CandleResponse = {
  c: number[] // close
  h: number[]
  l: number[]
  o: number[]
  s: "ok" | "no_data"
  t: number[] // timestamps (sec)
  v: number[] // volume
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const raw = searchParams.get("symbol") || ""
    const ex = (searchParams.get("exchange") as "NS" | "BO" | null) ?? "NS"
    const resolution = searchParams.get("resolution") || "D"
    const from = searchParams.get("from")
    const to = searchParams.get("to")

    if (!from || !to) {
      return NextResponse.json({ error: "from and to (UNIX seconds) are required" }, { status: 400 })
    }

    const symbol = normalizeIndianSymbol(raw, { exchange: ex || "NS" })
    const data = await finnhubGet<CandleResponse>("/stock/candle", {
      symbol,
      resolution,
      from,
      to,
    })

    return NextResponse.json({ symbol, ...data }, { headers: { "Cache-Control": "no-store" } })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Candle fetch failed" }, { status: 500 })
  }
}
