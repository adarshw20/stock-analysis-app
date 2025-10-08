import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BellRing, Mail, Star, Tag, LineChart, ChevronRight, Clock, Settings } from "lucide-react"

export default function AlertsPage() {
  return (
    <main className="min-h-screen bg-background">
      <section className="container mx-auto px-4 py-6 md:py-10">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold md:text-3xl">Alerts</h1>
          <Button asChild size="sm">
            <Link href="/alerts/create">Create Alert</Link>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left quick-links column */}
          <aside className="lg:col-span-4">
            <Card className="p-4 md:p-6">
              <p className="mb-4 text-sm text-muted-foreground">
                Set live portfolio/watchlist alerts and view recent alerts
              </p>
              <nav className="space-y-3">
                <Link
                  href="/alerts/portfolio-watchlist"
                  className="group flex items-center justify-between rounded-md border border-transparent p-2 hover:border-border"
                >
                  <span className="text-sm">Set live portfolio/watchlist alerts</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                </Link>

                <Link
                  href="/alerts/recent"
                  className="group flex items-center justify-between rounded-md border border-transparent p-2 hover:border-border"
                >
                  <span className="text-sm">Recent portfolio/watchlist alerts</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                </Link>

                <Link
                  href="/alerts/volume-delivery"
                  className="group flex items-center justify-between rounded-md border border-transparent p-2 hover:border-border"
                >
                  <span className="text-sm">Volume and Delivery</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                </Link>

                <Link
                  href="/alerts/moving-averages"
                  className="group flex items-center justify-between rounded-md border border-transparent p-2 hover:border-border"
                >
                  <span className="text-sm">Moving Averages</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                </Link>

                <Link
                  href="/alerts/price"
                  className="group flex items-center justify-between rounded-md border border-transparent p-2 hover:border-border"
                >
                  <span className="text-sm">Price Alerts</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                </Link>

                <Link
                  href="/alerts/corporate-actions"
                  className="group flex items-center justify-between rounded-md border border-transparent p-2 hover:border-border"
                >
                  <span className="text-sm">Corporate Actions</span>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
                </Link>
              </nav>
            </Card>
          </aside>

          {/* Right grid of alert types */}
          <div className="lg:col-span-8">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-5">
                <div className="mb-3 flex items-center gap-3">
                  <LineChart className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Price/PE/PEG Alert</h2>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  Manage and view recently triggered price-based alerts.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="outline">
                    <Link href="/alerts/price/manage">Manage Alert</Link>
                  </Button>
                  <Button asChild size="sm" variant="ghost">
                    <Link href="/alerts/price/recent" className="inline-flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      Recently Triggered
                    </Link>
                  </Button>
                </div>
              </Card>

              <Card className="p-5">
                <div className="mb-3 flex items-center gap-3">
                  <Tag className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Daily Deals Alert</h2>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">Configure and get notified for daily deals.</p>
                <Button asChild size="sm" variant="outline">
                  <Link href="/alerts/daily-deals/configure">Configure Alert</Link>
                </Button>
              </Card>

              <Card className="p-5">
                <div className="mb-3 flex items-center gap-3">
                  <BellRing className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Stock Alert</h2>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">View and configure stock-specific alerts.</p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="ghost">
                    <Link href="/alerts/stock/my">My Alerts</Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link href="/alerts/stock/configure">Configure Alerts</Link>
                  </Button>
                </div>
              </Card>

              <Card className="p-5">
                <div className="mb-3 flex items-center gap-3">
                  <Star className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Superstar Alert</h2>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">Configure superstar-investor alerts.</p>
                <Button asChild size="sm" variant="outline">
                  <Link href="/alerts/superstar/configure">Configure Alert</Link>
                </Button>
              </Card>

              <Card className="p-5 md:col-span-2">
                <div className="mb-3 flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Email Alert</h2>
                </div>
                <p className="mb-4 text-sm text-muted-foreground">
                  View and configure email alerts. Choose frequency and categories to stay informed.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="outline">
                    <Link href="/alerts/email/configure">Configure Alert</Link>
                  </Button>
                  <Button asChild size="sm" variant="ghost">
                    <Link href="/alerts/settings" className="inline-flex items-center gap-1">
                      <Settings className="h-4 w-4" /> Settings
                    </Link>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
