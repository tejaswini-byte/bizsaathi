import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  Filter,
  IndianRupee,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const dailySalesData = [
  { date: "Dec 1", sales: 12500, orders: 15 },
  { date: "Dec 2", sales: 18200, orders: 22 },
  { date: "Dec 3", sales: 15800, orders: 18 },
  { date: "Dec 4", sales: 22100, orders: 28 },
  { date: "Dec 5", sales: 19500, orders: 24 },
  { date: "Dec 6", sales: 28000, orders: 35 },
  { date: "Dec 7", sales: 35200, orders: 42 },
  { date: "Dec 8", sales: 18500, orders: 21 },
  { date: "Dec 9", sales: 21000, orders: 26 },
  { date: "Dec 10", sales: 24500, orders: 31 },
  { date: "Dec 11", sales: 27800, orders: 34 },
  { date: "Dec 12", sales: 31200, orders: 38 },
  { date: "Dec 13", sales: 29500, orders: 36 },
  { date: "Dec 14", sales: 33000, orders: 41 },
];

const recentTransactions = [
  { id: "TXN001", customer: "ABC Store", amount: 12500, time: "10:30 AM", status: "completed" },
  { id: "TXN002", customer: "XYZ Traders", amount: 8200, time: "11:15 AM", status: "completed" },
  { id: "TXN003", customer: "Quick Mart", amount: 5600, time: "12:00 PM", status: "pending" },
  { id: "TXN004", customer: "City Shop", amount: 15800, time: "2:30 PM", status: "completed" },
  { id: "TXN005", customer: "Metro Goods", amount: 9400, time: "3:45 PM", status: "completed" },
  { id: "TXN006", customer: "Prime Store", amount: 7200, time: "4:20 PM", status: "pending" },
];

export default function SalesPage() {
  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container px-4 py-4">
          <div className="flex items-center gap-3">
            <Link to="/dashboard">
              <Button variant="ghost" size="icon-sm">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex-1">
              <h1 className="font-bold text-lg text-foreground">Sales Overview</h1>
              <p className="text-xs text-muted-foreground">Detailed sales analytics</p>
            </div>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
          </div>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="px-4 py-4 bg-muted/30 border-b border-border">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xs text-muted-foreground">Today</p>
            <p className="text-lg font-bold text-foreground">₹18,500</p>
            <div className="flex items-center gap-1 text-xs text-success">
              <TrendingUp className="h-3 w-3" />
              +12%
            </div>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xs text-muted-foreground">This Week</p>
            <p className="text-lg font-bold text-foreground">₹1.49L</p>
            <div className="flex items-center gap-1 text-xs text-success">
              <TrendingUp className="h-3 w-3" />
              +8%
            </div>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xs text-muted-foreground">This Month</p>
            <p className="text-lg font-bold text-foreground">₹4.2L</p>
            <div className="flex items-center gap-1 text-xs text-destructive">
              <TrendingDown className="h-3 w-3" />
              -3%
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="px-4 py-6 space-y-6">
        {/* Sales Trend Chart */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Sales Trend</h2>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <Calendar className="h-4 w-4 mr-1" />
              Last 14 days
            </Button>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={dailySalesData}>
                <defs>
                  <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                  tickFormatter={(value) => `₹${value / 1000}k`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, "Sales"]}
                />
                <Area
                  type="monotone"
                  dataKey="sales"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  fill="url(#salesGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Recent Transactions */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Recent Transactions</h2>
            <Button variant="ghost" size="sm" className="text-muted-foreground">
              <Filter className="h-4 w-4 mr-1" />
              Filter
            </Button>
          </div>
          <div className="space-y-2">
            {recentTransactions.map((txn) => (
              <div
                key={txn.id}
                className="flex items-center justify-between p-4 bg-card rounded-xl border border-border"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <IndianRupee className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">{txn.customer}</p>
                    <p className="text-xs text-muted-foreground">
                      {txn.id} • {txn.time}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">₹{txn.amount.toLocaleString()}</p>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      txn.status === "completed"
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {txn.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
