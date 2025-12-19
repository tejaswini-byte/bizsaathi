import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ArrowLeft,
  Package,
  Search,
  Filter,
  Plus,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  stock: number;
  minStock: number;
  price: number;
  category: string;
  trend: number;
}

const inventoryItems: InventoryItem[] = [
  { id: "1", name: "Product A - Premium", sku: "SKU001", stock: 8, minStock: 10, price: 1250, category: "Electronics", trend: -15 },
  { id: "2", name: "Product B - Standard", sku: "SKU002", stock: 45, minStock: 20, price: 850, category: "Electronics", trend: 12 },
  { id: "3", name: "Product C - Basic", sku: "SKU003", stock: 5, minStock: 15, price: 450, category: "Accessories", trend: -25 },
  { id: "4", name: "Product D - Deluxe", sku: "SKU004", stock: 32, minStock: 10, price: 2100, category: "Electronics", trend: 8 },
  { id: "5", name: "Product E - Economy", sku: "SKU005", stock: 12, minStock: 25, price: 320, category: "Accessories", trend: -5 },
  { id: "6", name: "Product F - Pro", sku: "SKU006", stock: 67, minStock: 30, price: 1800, category: "Electronics", trend: 22 },
  { id: "7", name: "Product G - Mini", sku: "SKU007", stock: 3, minStock: 10, price: 550, category: "Accessories", trend: -30 },
  { id: "8", name: "Product H - Max", sku: "SKU008", stock: 28, minStock: 15, price: 950, category: "Electronics", trend: 5 },
];

const categories = ["All", "Electronics", "Accessories"];

export default function InventoryPage() {
  const lowStockItems = inventoryItems.filter((item) => item.stock < item.minStock);
  const totalValue = inventoryItems.reduce((sum, item) => sum + item.stock * item.price, 0);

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
              <h1 className="font-bold text-lg text-foreground">Inventory</h1>
              <p className="text-xs text-muted-foreground">{inventoryItems.length} products</p>
            </div>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-1" />
              Add
            </Button>
          </div>
        </div>
      </header>

      {/* Summary */}
      <div className="px-4 py-4 bg-muted/30 border-b border-border">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xs text-muted-foreground">Total Items</p>
            <p className="text-lg font-bold text-foreground">{inventoryItems.reduce((s, i) => s + i.stock, 0)}</p>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xs text-muted-foreground">Low Stock</p>
            <p className="text-lg font-bold text-destructive">{lowStockItems.length}</p>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xs text-muted-foreground">Total Value</p>
            <p className="text-lg font-bold text-foreground">₹{(totalValue / 100000).toFixed(1)}L</p>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="px-4 py-3 space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search products..." className="pl-10 h-11" />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                cat === "All"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <div className="px-4 py-3">
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <h3 className="font-semibold text-foreground">Low Stock Alert</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              {lowStockItems.length} items need restocking soon
            </p>
          </div>
        </div>
      )}

      {/* Inventory List */}
      <main className="px-4 py-4 space-y-3">
        {inventoryItems.map((item) => {
          const stockPercentage = (item.stock / item.minStock) * 100;
          const isLowStock = item.stock < item.minStock;

          return (
            <div
              key={item.id}
              className={`bg-card rounded-xl border p-4 ${
                isLowStock ? "border-destructive/30" : "border-border"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    isLowStock ? "bg-destructive/10" : "bg-primary/10"
                  }`}>
                    <Package className={`h-5 w-5 ${isLowStock ? "text-destructive" : "text-primary"}`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm">{item.name}</h4>
                    <p className="text-xs text-muted-foreground">{item.sku} • {item.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">₹{item.price.toLocaleString()}</p>
                  <div className={`flex items-center gap-1 text-xs ${
                    item.trend >= 0 ? "text-success" : "text-destructive"
                  }`}>
                    {item.trend >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                    {Math.abs(item.trend)}%
                  </div>
                </div>
              </div>
              
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Stock Level</span>
                  <span className={`font-medium ${isLowStock ? "text-destructive" : "text-foreground"}`}>
                    {item.stock} / {item.minStock} min
                  </span>
                </div>
                <Progress
                  value={Math.min(stockPercentage, 100)}
                  className={`h-2 ${isLowStock ? "[&>div]:bg-destructive" : ""}`}
                />
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
