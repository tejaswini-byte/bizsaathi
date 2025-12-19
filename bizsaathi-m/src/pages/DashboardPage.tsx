import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { KPICard } from "@/components/KPICard";
import { AlertCard } from "@/components/AlertCard";
import { LanguageToggle } from "@/components/LanguageToggle";
import { SyncStatus } from "@/components/SyncStatus";
import { Button } from "@/components/ui/button";
import {
  BarChart3,
  IndianRupee,
  Package,
  Clock,
  TrendingUp,
  ChevronRight,
  Calendar,
  Bell,
  User,
  Shield,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const salesData = [
  { day: "Mon", sales: 12000 },
  { day: "Tue", sales: 19000 },
  { day: "Wed", sales: 15000 },
  { day: "Thu", sales: 22000 },
  { day: "Fri", sales: 28000 },
  { day: "Sat", sales: 35000 },
  { day: "Sun", sales: 18000 },
];

const productData = [
  { name: "Product A", value: 45000 },
  { name: "Product B", value: 32000 },
  { name: "Product C", value: 28000 },
  { name: "Product D", value: 18000 },
];

const alerts = [
  {
    type: "warning" as const,
    title: "Low Inventory Alert",
    message: "Product A stock is below 10 units. Consider restocking soon.",
    action: "View Inventory",
    link: "/inventory",
  },
  {
    type: "error" as const,
    title: "Cash Flow Risk",
    message: "3 invoices worth ₹45,000 are overdue by 15+ days.",
    action: "View Invoices",
    link: "/invoices",
  },
  {
    type: "info" as const,
    title: "Sales Anomaly Detected",
    message: "Weekend sales were 40% higher than usual. Great job!",
    action: "See Details",
    link: "/sales",
  },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const [dateRange, setDateRange] = useState("This Week");
  const [isOnline, setIsOnline] = useState(true);
  const [language, setLanguage] = useState("en");

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground">
        <div className="container px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div>
                <h1 className="font-bold text-lg">Sharma Electronics</h1>
                <p className="text-xs opacity-80">Good morning! 👋</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/notifications">
                <Button variant="ghost" size="icon-sm" className="text-primary-foreground hover:bg-primary-foreground/10 relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                    3
                  </span>
                </Button>
              </Link>
              <Link to="/privacy">
                <Button variant="ghost" size="icon-sm" className="text-primary-foreground hover:bg-primary-foreground/10">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <SyncStatus isOnline={isOnline} lastUpdated="2 min ago" />
            <LanguageToggle currentLanguage={language} onLanguageChange={setLanguage} />
          </div>
        </div>
      </header>

      {/* Date Range Selector */}
      <div className="px-4 py-3 bg-muted/50 border-b border-border">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {["Today", "This Week", "This Month", "Custom"].map((range) => (
            <button
              key={range}
              onClick={() => setDateRange(range)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                dateRange === range
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground border border-border"
              }`}
            >
              {range === "Custom" && <Calendar className="h-3.5 w-3.5" />}
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="px-4 py-6 space-y-6">
        {/* KPI Cards */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Key Metrics</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/sales">
              <KPICard
                title="Today's Sales"
                value="₹18,500"
                change={12}
                icon={<IndianRupee className="h-5 w-5" />}
                variant="success"
              />
            </Link>
            <Link to="/sales">
              <KPICard
                title="Monthly Revenue"
                value="₹4.2L"
                change={8}
                icon={<TrendingUp className="h-5 w-5" />}
              />
            </Link>
            <Link to="/invoices">
              <KPICard
                title="Pending Payments"
                value="₹45,000"
                change={-5}
                icon={<Clock className="h-5 w-5" />}
                variant="warning"
              />
            </Link>
            <Link to="/inventory">
              <KPICard
                title="Inventory Status"
                value="156 items"
                icon={<Package className="h-5 w-5" />}
              />
            </Link>
          </div>
        </section>

        {/* Sales Chart */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Sales Trend</h2>
            <Link to="/sales">
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                View All
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <Link to="/sales">
            <div className="bg-card rounded-xl border border-border p-4 shadow-sm hover:shadow-md transition-shadow">
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis 
                    dataKey="day" 
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis 
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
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
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                    dot={{ fill: "hsl(var(--primary))", strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: "hsl(var(--primary))" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Link>
        </section>

        {/* Product Performance */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Top Products</h2>
            <Link to="/products">
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                View All
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <Link to="/products">
            <div className="bg-card rounded-xl border border-border p-4 shadow-sm hover:shadow-md transition-shadow">
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={productData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" horizontal={false} />
                  <XAxis 
                    type="number"
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                    tickFormatter={(value) => `₹${value / 1000}k`}
                  />
                  <YAxis 
                    type="category"
                    dataKey="name"
                    tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                    width={80}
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
                  <Bar 
                    dataKey="value" 
                    fill="hsl(var(--accent))" 
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Link>
        </section>

        {/* Alerts Section */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Alerts</h2>
            <Link to="/notifications">
              <span className="bg-destructive/10 text-destructive text-xs font-medium px-2 py-1 rounded-full cursor-pointer hover:bg-destructive/20">
                {alerts.length} new
              </span>
            </Link>
          </div>
          <div className="space-y-3">
            {alerts.map((alert, index) => (
              <AlertCard
                key={index}
                type={alert.type}
                title={alert.title}
                message={alert.message}
                action={alert.action}
                onAction={() => navigate(alert.link)}
              />
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link to="/insights">
              <Button variant="soft" className="w-full justify-start h-auto py-4 px-4">
                <div className="text-left">
                  <BarChart3 className="h-5 w-5 mb-2" />
                  <p className="font-semibold text-sm">AI Insights</p>
                  <p className="text-xs text-muted-foreground">Ask your business</p>
                </div>
              </Button>
            </Link>
            <Link to="/integrations">
              <Button variant="soft" className="w-full justify-start h-auto py-4 px-4">
                <div className="text-left">
                  <Package className="h-5 w-5 mb-2" />
                  <p className="font-semibold text-sm">Add Tools</p>
                  <p className="text-xs text-muted-foreground">Connect more apps</p>
                </div>
              </Button>
            </Link>
            <Link to="/privacy">
              <Button variant="soft" className="w-full justify-start h-auto py-4 px-4">
                <div className="text-left">
                  <Shield className="h-5 w-5 mb-2" />
                  <p className="font-semibold text-sm">Privacy</p>
                  <p className="text-xs text-muted-foreground">Manage your data</p>
                </div>
              </Button>
            </Link>
            <Link to="/help">
              <Button variant="soft" className="w-full justify-start h-auto py-4 px-4">
                <div className="text-left">
                  <Bell className="h-5 w-5 mb-2" />
                  <p className="font-semibold text-sm">Help</p>
                  <p className="text-xs text-muted-foreground">Get support</p>
                </div>
              </Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
