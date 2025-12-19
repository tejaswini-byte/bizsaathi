import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Package,
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  Star,
  BarChart3,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const productPerformance = [
  { name: "Product A", sales: 145000, units: 128, growth: 15, rating: 4.5 },
  { name: "Product B", sales: 98000, units: 95, growth: -5, rating: 4.2 },
  { name: "Product C", sales: 76000, units: 82, growth: 22, rating: 4.8 },
  { name: "Product D", sales: 54000, units: 48, growth: 8, rating: 4.0 },
  { name: "Product E", sales: 42000, units: 65, growth: -12, rating: 3.8 },
];

const categoryData = [
  { name: "Electronics", value: 245000, color: "hsl(var(--primary))" },
  { name: "Accessories", value: 118000, color: "hsl(var(--accent))" },
  { name: "Services", value: 52000, color: "hsl(var(--success))" },
];

const monthlyTrend = [
  { month: "Jul", revenue: 280000 },
  { month: "Aug", revenue: 320000 },
  { month: "Sep", revenue: 295000 },
  { month: "Oct", revenue: 380000 },
  { month: "Nov", revenue: 420000 },
  { month: "Dec", revenue: 415000 },
];

export default function ProductsPage() {
  const totalRevenue = productPerformance.reduce((sum, p) => sum + p.sales, 0);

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
              <h1 className="font-bold text-lg text-foreground">Products</h1>
              <p className="text-xs text-muted-foreground">Performance analytics</p>
            </div>
          </div>
        </div>
      </header>

      {/* Summary */}
      <div className="px-4 py-4 bg-muted/30 border-b border-border">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-card rounded-xl p-4 border border-border">
            <p className="text-xs text-muted-foreground mb-1">Total Revenue</p>
            <p className="text-xl font-bold text-foreground">₹{(totalRevenue / 100000).toFixed(1)}L</p>
            <div className="flex items-center gap-1 text-xs text-success mt-1">
              <TrendingUp className="h-3 w-3" />
              +12% this month
            </div>
          </div>
          <div className="bg-card rounded-xl p-4 border border-border">
            <p className="text-xs text-muted-foreground mb-1">Total Units Sold</p>
            <p className="text-xl font-bold text-foreground">{productPerformance.reduce((s, p) => s + p.units, 0)}</p>
            <div className="flex items-center gap-1 text-xs text-success mt-1">
              <ShoppingCart className="h-3 w-3" />
              +8% this month
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="px-4 py-6 space-y-6">
        {/* Category Distribution */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Sales by Category</h2>
          <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
            <div className="flex items-center">
              <ResponsiveContainer width="50%" height={150}>
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={60}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 space-y-2">
                {categoryData.map((cat, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="text-sm text-foreground">{cat.name}</span>
                    </div>
                    <span className="text-sm font-medium text-foreground">
                      ₹{(cat.value / 1000).toFixed(0)}k
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Monthly Revenue Trend */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Monthly Trend</h2>
          <div className="bg-card rounded-xl border border-border p-4 shadow-sm">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
                  axisLine={{ stroke: "hsl(var(--border))" }}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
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
                  formatter={(value: number) => [`₹${value.toLocaleString()}`, "Revenue"]}
                />
                <Bar dataKey="revenue" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Product List */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Top Products</h2>
          <div className="space-y-3">
            {productPerformance.map((product, index) => (
              <div
                key={index}
                className="bg-card rounded-xl border border-border p-4"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-bold">
                      #{index + 1}
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">{product.name}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <div className="flex items-center gap-0.5">
                          <Star className="h-3 w-3 fill-warning text-warning" />
                          <span className="text-xs text-muted-foreground">{product.rating}</span>
                        </div>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{product.units} units</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">₹{(product.sales / 1000).toFixed(0)}k</p>
                    <div className={`flex items-center gap-1 text-xs ${
                      product.growth >= 0 ? "text-success" : "text-destructive"
                    }`}>
                      {product.growth >= 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : (
                        <TrendingDown className="h-3 w-3" />
                      )}
                      {Math.abs(product.growth)}%
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
