import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  DollarSign,
  Package,
  ShoppingBag,
  Users,
} from "lucide-react";
import { SalesOverviewChart } from "@/components/dashboard/sales-overview-chart";
import { ChannelMixChart } from "@/components/dashboard/channel-mix-chart";
import { OrdersTrendChart } from "@/components/dashboard/orders-trend-chart";

type TrendDirection = "up" | "down";

const summaryCards = [
  {
    title: "Total Revenue",
    subtitle: "vs. last month",
    value: "$128,940",
    change: "+18.2%",
    trend: "up" as TrendDirection,
    icon: DollarSign,
    highlight: "Highest month ever",
  },
  {
    title: "Orders",
    subtitle: "Completed in May",
    value: "4,286",
    change: "+9.4%",
    trend: "up" as TrendDirection,
    icon: ShoppingBag,
    highlight: "92% fulfillment rate",
  },
  {
    title: "Returning Customers",
    subtitle: "Customer loyalty",
    value: "38%",
    change: "+4.1%",
    trend: "up" as TrendDirection,
    icon: Users,
    highlight: "Steady retention growth",
  },
  {
    title: "Open Tickets",
    subtitle: "Support queue",
    value: "26",
    change: "-12.3%",
    trend: "down" as TrendDirection,
    icon: Package,
    highlight: "SLA met for 96%",
  },
];

const salesData = [
  { month: "Jun", current: 18400, previous: 14100 },
  { month: "Jul", current: 21200, previous: 16800 },
  { month: "Aug", current: 23500, previous: 19350 },
  { month: "Sep", current: 24850, previous: 20500 },
  { month: "Oct", current: 26400, previous: 21750 },
  { month: "Nov", current: 29850, previous: 23800 },
  { month: "Dec", current: 32200, previous: 26100 },
  { month: "Jan", current: 28900, previous: 24480 },
  { month: "Feb", current: 31000, previous: 25840 },
  { month: "Mar", current: 34300, previous: 26700 },
  { month: "Apr", current: 35840, previous: 27560 },
  { month: "May", current: 37220, previous: 28100 },
];

const channelMixData = [
  { channel: "Online Store", revenue: 68400, color: "#3b82f6" },
  { channel: "Wholesale", revenue: 31800, color: "#6366f1" },
  { channel: "Marketplaces", revenue: 18200, color: "#f97316" },
  { channel: "Retail Pop-ups", revenue: 10400, color: "#22c55e" },
];

const ordersTrendData = [
  { day: "Mon", fulfilled: 420, pending: 72 },
  { day: "Tue", fulfilled: 468, pending: 65 },
  { day: "Wed", fulfilled: 502, pending: 54 },
  { day: "Thu", fulfilled: 486, pending: 58 },
  { day: "Fri", fulfilled: 544, pending: 61 },
  { day: "Sat", fulfilled: 378, pending: 86 },
  { day: "Sun", fulfilled: 312, pending: 94 },
];

const recentOrders = [
  {
    id: "#1087",
    customer: "Emma Carter",
    channel: "Online Store",
    total: "$264.00",
    status: "Fulfilled",
    items: 3,
    date: "May 18, 2025",
  },
  {
    id: "#1086",
    customer: "Noah Patel",
    channel: "Wholesale",
    total: "$1,920.00",
    status: "Processing",
    items: 42,
    date: "May 18, 2025",
  },
  {
    id: "#1085",
    customer: "Lily Chen",
    channel: "Online Store",
    total: "$128.50",
    status: "Fulfilled",
    items: 2,
    date: "May 17, 2025",
  },
  {
    id: "#1084",
    customer: "James Robinson",
    channel: "Marketplace",
    total: "$82.00",
    status: "Pending",
    items: 1,
    date: "May 17, 2025",
  },
  {
    id: "#1083",
    customer: "Sofia Martinez",
    channel: "Retail Pop-up",
    total: "$312.40",
    status: "Fulfilled",
    items: 5,
    date: "May 16, 2025",
  },
];

const topProducts = [
  {
    name: "Luxe Linen Shirt",
    category: "Apparel",
    revenue: "$24,890",
    growth: "+12%",
  },
  {
    name: "Heritage Leather Tote",
    category: "Accessories",
    revenue: "$18,420",
    growth: "+8%",
  },
  {
    name: "Everyday Sneaker",
    category: "Footwear",
    revenue: "$16,210",
    growth: "+5%",
  },
  {
    name: "Signature Candle Set",
    category: "Lifestyle",
    revenue: "$11,980",
    growth: "+15%",
  },
];

const fulfillmentHighlights = [
  {
    label: "Orders fulfilled in <24h",
    value: "86%",
    change: "+6%",
  },
  {
    label: "Average order value",
    value: "$182.40",
    change: "+4%",
  },
  {
    label: "Subscription renewals",
    value: "74%",
    change: "+9%",
  },
];

const statusStyles: Record<
  string,
  { background: string; text: string; dot: string }
> = {
  Fulfilled: {
    background: "bg-emerald-100/80",
    text: "text-emerald-700",
    dot: "bg-emerald-500",
  },
  Processing: {
    background: "bg-blue-100/80",
    text: "text-blue-700",
    dot: "bg-blue-500",
  },
  Pending: {
    background: "bg-amber-100/80",
    text: "text-amber-700",
    dot: "bg-amber-500",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-100 pb-12">
      <div className="mx-auto max-w-7xl px-6 pt-10">
        <header className="flex flex-col gap-6 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-wide text-slate-500">
              Store overview
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Commerce HQ Dashboard
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-500 sm:text-base">
              Monitor revenue, inventory velocity, customer retention, and order
              fulfillment in one unified view to keep your growth engine running.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <div className="rounded-full border border-slate-300 bg-white px-4 py-2 shadow-sm">
              Last synced:{" "}
              <span className="font-semibold text-slate-900">
                May 19, 2025 • 09:45 AM
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-white shadow-lg">
              <BarChart3 size={16} />
              Real-time mode
            </div>
          </div>
        </header>

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => {
            const TrendIcon =
              card.trend === "up" ? ArrowUpRight : ArrowDownRight;
            const trendColor =
              card.trend === "up" ? "text-emerald-600" : "text-rose-600";
            const trendBackground =
              card.trend === "up"
                ? "bg-emerald-100/80"
                : "bg-rose-100/80";
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white px-6 py-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {card.subtitle}
                    </p>
                    <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                      {card.value}
                    </h2>
                  </div>
                  <div className="rounded-2xl bg-slate-900/5 p-3">
                    <Icon className="h-6 w-6 text-slate-700" />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${trendBackground} ${trendColor}`}
                  >
                    <TrendIcon className="h-3.5 w-3.5" />
                    {card.change}
                  </span>
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    {card.highlight}
                  </p>
                </div>
              </div>
            );
          })}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                  Sales momentum
                </p>
                <h2 className="mt-1 text-2xl font-semibold text-slate-900">
                  Revenue performance
                </h2>
              </div>
              <div className="rounded-full border border-slate-200 px-4 py-1 text-sm text-slate-600">
                Rolling 12 months
              </div>
            </div>
            <div className="mt-6">
              <SalesOverviewChart data={salesData} />
            </div>
            <div className="mt-6 flex flex-wrap gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
                Current period
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
                Previous period
              </div>
              <div className="ml-auto flex items-center gap-2 rounded-full bg-emerald-100/80 px-3 py-1 text-xs font-medium text-emerald-600">
                <ArrowUpRight className="h-3.5 w-3.5" />
                Conversion rate up 2.4%
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-fuchsia-600">
                    Channel mix
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-slate-900">
                    Revenue by source
                  </h2>
                </div>
                <span className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-medium text-slate-600">
                  Goal: diversify
                </span>
              </div>
              <ChannelMixChart data={channelMixData} className="mt-4" />
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-blue-600/10 p-2 text-blue-600">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
                    Loyalty pulse
                  </p>
                  <h3 className="text-lg font-semibold text-slate-900">
                    VIP cohort expanding
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-600">
                Membership renewals grew by{" "}
                <span className="font-semibold text-slate-900">12%</span> after
                launching the seasonal campaign. High-value customers now
                represent <span className="font-semibold">26%</span> of monthly
                revenue.
              </p>
              <div className="mt-4 grid gap-3 text-sm">
                <div className="flex items-center justify-between rounded-2xl bg-slate-900/5 px-4 py-2">
                  <span className="text-slate-500">Net promoter score</span>
                  <span className="font-semibold text-slate-900">67</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-slate-900/5 px-4 py-2">
                  <span className="text-slate-500">Average subscription tenure</span>
                  <span className="font-semibold text-slate-900">14.6 months</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1.75fr)]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-emerald-600">
                  Fulfillment
                </p>
                <h2 className="mt-1 text-xl font-semibold text-slate-900">
                  Orders this week
                </h2>
              </div>
              <span className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-medium text-slate-600">
                SLA target: 24h
              </span>
            </div>
            <OrdersTrendChart data={ordersTrendData} className="mt-4" />
            <div className="mt-6 grid gap-3">
              {fulfillmentHighlights.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-900/5 px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{item.value}</p>
                    <p className="text-xs text-slate-500">{item.label}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100/70 px-3 py-1 text-xs font-medium text-emerald-600">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {item.change}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  Recent orders
                </p>
                <h2 className="mt-1 text-xl font-semibold text-slate-900">
                  Activity feed
                </h2>
              </div>
              <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-1.5 text-xs font-medium text-slate-600 transition hover:bg-slate-100">
                View all
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50">
                  <tr className="text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                    <th className="px-4 py-3 font-medium">Order</th>
                    <th className="px-4 py-3 font-medium">Customer</th>
                    <th className="px-4 py-3 font-medium">Channel</th>
                    <th className="px-4 py-3 font-medium text-right">Items</th>
                    <th className="px-4 py-3 font-medium text-right">Total</th>
                    <th className="px-4 py-3 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-600">
                  {recentOrders.map((order) => {
                    const styles = statusStyles[order.status] ?? statusStyles.Pending;

                    return (
                      <tr key={order.id} className="bg-white">
                        <td className="px-4 py-3 font-semibold text-slate-900">
                          {order.id}
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex flex-col">
                            <span className="font-medium text-slate-900">
                              {order.customer}
                            </span>
                            <span className="text-xs text-slate-400">
                              {order.date}
                            </span>
                          </div>
                        </td>
                        <td className="px-4 py-3">{order.channel}</td>
                        <td className="px-4 py-3 text-right">{order.items}</td>
                        <td className="px-4 py-3 text-right font-semibold text-slate-900">
                          {order.total}
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span
                            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium ${styles.background} ${styles.text}`}
                          >
                            <span className={`h-2.5 w-2.5 rounded-full ${styles.dot}`} />
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {topProducts.map((product) => (
                <div
                  key={product.name}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-900/5 px-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-slate-900">
                      {product.name}
                    </p>
                    <p className="text-xs uppercase tracking-wide text-slate-500">
                      {product.category}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-900">
                      {product.revenue}
                    </p>
                    <p className="text-xs font-medium text-emerald-600">
                      {product.growth}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
