const rawFinnhubToken = (process.env.FINNHUB_API_KEY || "").trim()

// Extract a plausible token segment if the env var was accidentally concatenated or contains noise
function sanitizeFinnhubToken(raw: string) {
  // Finnhub keys are alphanumeric; commonly 32-40 chars. Grab the first long run.
  const match = raw.match(/[A-Za-z0-9]{32,48}/)
  return (match ? match[0] : raw).trim()
}

const FINNHUB_TOKEN = sanitizeFinnhubToken(rawFinnhubToken)

if (!FINNHUB_TOKEN) {
  console.warn("[v0] FINNHUB_API_KEY is not set. Finnhub routes will return 500.")
}

type SymbolOptions = {
  exchange?: "NS" | "BO"
}

export function normalizeIndianSymbol(symbol: string, opts: SymbolOptions = {}) {
  const exchange = opts.exchange ?? "NS"
  if (!symbol) return symbol
  const up = symbol.toUpperCase().trim()
  if (up.endsWith(".NS") || up.endsWith(".BO")) return up
  return `${up}.${exchange}`
}

export async function finnhubGet<T>(path: string, params: Record<string, string | number>) {
  if (!FINNHUB_TOKEN) throw new Error("FINNHUB_API_KEY is missing")

  const usp = new URLSearchParams(Object.fromEntries(Object.entries(params).map(([k, v]) => [k, String(v)])))
  // Ensure token is always present in the query
  if (!usp.has("token")) {
    usp.set("token", FINNHUB_TOKEN)
  }

  const url = `https://finnhub.io/api/v1${path}?${usp.toString()}`

  const res = await fetch(url, {
    cache: "no-store",
    headers: {
      // Keep header too (belt and suspenders)
      "X-Finnhub-Token": FINNHUB_TOKEN,
      Accept: "application/json",
    },
  })

  if (!res.ok) {
    const text = await res.text().catch(() => "")
    // Normalize error so callers can decide on fallbacks uniformly
    throw new Error(`Finnhub error ${res.status}: ${text}`)
  }
  return (await res.json()) as T
}
