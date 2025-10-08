import { NextResponse } from "next/server"
import { finnhubGet, normalizeIndianSymbol } from "@/lib/finnhub"

type Quote = {
  c: number // current price
  d: number // change
  dp: number // percent change
  h: number
  l: number
  o: number
  pc: number // previous close
  t: number // timestamp (sec)
}

async function yahooFallback(symbolWithExchange: string): Promise<Quote | null> {
  try {
    // Expecting NSE/BO suffix for Yahoo: .NS / .BO
    const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${encodeURIComponent(symbolWithExchange)}`
    const res = await fetch(url, {
      headers: {
        // Some endpoints require a UA
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36",
        Accept: "application/json",
      },
      cache: "no-store",
    })
    if (!res.ok) return null
    const json = (await res.json()) as any
    const r = json?.quoteResponse?.result?.[0]
    if (!r) return null

    const price = Number(r.regularMarketPrice ?? r.postMarketPrice ?? r.preMarketPrice ?? 0)
    const prevClose = Number(r.regularMarketPreviousClose ?? 0)
    const change = price && prevClose ? price - prevClose : 0
    const pct = price && prevClose ? (change / prevClose) * 100 : 0
    const high = Number(r.regularMarketDayHigh ?? r.fiftyTwoWeekHigh ?? price)
    const low = Number(r.regularMarketDayLow ?? r.fiftyTwoWeekLow ?? price)
    const open = Number(r.regularMarketOpen ?? price)
    const ts = Number(r.regularMarketTime ?? Date.now() / 1000)

    return {
      c: price,
      d: change,
      dp: pct,
      h: high,
      l: low,
      o: open,
      pc: prevClose,
      t: ts,
    }
  } catch {
    return null
  }
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const raw = searchParams.get("symbol") || ""
  const ex = (searchParams.get("exchange") as "NS" | "BO" | null) ?? "NS"
  const symbol = normalizeIndianSymbol(raw, { exchange: ex || "NS" })

  try {
    const data = await finnhubGet<Quote>("/quote", { symbol })
    return NextResponse.json({ symbol, source: "finnhub", ...data }, { headers: { "Cache-Control": "no-store" } })
  } catch (err: any) {
    const msg = String(err?.message || "")
    // Try Yahoo regardless of error type; especially helpful for 401/403 plan limits on NSE/BO
    const y = await yahooFallback(symbol)
    if (y) {
      return NextResponse.json(
        {
          symbol,
          source: "yahoo-fallback",
          note: "Finnhub was unavailable or access denied for this symbol. Served via Yahoo to keep the UI responsive.",
          ...y,
        },
        { headers: { "Cache-Control": "no-store" } },
      )
    }
    return NextResponse.json(
      {
        error: "Quote fetch failed",
        detail: msg,
        hint: "Verify FINNHUB_API_KEY and your plan’s exchange access. If you need NSE/BSE real-time on Finnhub, upgrade the plan.",
      },
      { status: 500 },
    )
  }
}
