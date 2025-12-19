import { useState } from "react";
import { IntegrationCard } from "@/components/IntegrationCard";
import { Button } from "@/components/ui/button";
import {
  Settings,
  Plus,
  Calculator,
  MessageSquare,
  FileSpreadsheet,
  CreditCard,
  ShoppingBag,
  Database,
  Search,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

interface Integration {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  connected: boolean;
  lastSync?: string;
  category: "accounting" | "communication" | "payments" | "ecommerce" | "data";
}

const initialIntegrations: Integration[] = [
  {
    id: "tally",
    name: "Tally",
    description: "Accounting & GST",
    icon: <Calculator className="h-6 w-6 text-foreground" />,
    connected: true,
    lastSync: "5 min ago",
    category: "accounting",
  },
  {
    id: "whatsapp",
    name: "WhatsApp Business",
    description: "Customer messaging",
    icon: <MessageSquare className="h-6 w-6 text-foreground" />,
    connected: true,
    lastSync: "2 min ago",
    category: "communication",
  },
  {
    id: "sheets",
    name: "Google Sheets",
    description: "Spreadsheets & data",
    icon: <FileSpreadsheet className="h-6 w-6 text-foreground" />,
    connected: false,
    category: "data",
  },
  {
    id: "razorpay",
    name: "Razorpay",
    description: "Payment gateway",
    icon: <CreditCard className="h-6 w-6 text-foreground" />,
    connected: true,
    lastSync: "10 min ago",
    category: "payments",
  },
  {
    id: "shopify",
    name: "Shopify",
    description: "E-commerce platform",
    icon: <ShoppingBag className="h-6 w-6 text-foreground" />,
    connected: false,
    category: "ecommerce",
  },
  {
    id: "amazon",
    name: "Amazon Seller",
    description: "Marketplace sales",
    icon: <ShoppingBag className="h-6 w-6 text-foreground" />,
    connected: false,
    category: "ecommerce",
  },
  {
    id: "excel",
    name: "Microsoft Excel",
    description: "Import spreadsheets",
    icon: <FileSpreadsheet className="h-6 w-6 text-foreground" />,
    connected: false,
    category: "data",
  },
  {
    id: "zoho",
    name: "Zoho Books",
    description: "Accounting software",
    icon: <Database className="h-6 w-6 text-foreground" />,
    connected: false,
    category: "accounting",
  },
];

const categories = [
  { id: "all", label: "All" },
  { id: "accounting", label: "Accounting" },
  { id: "payments", label: "Payments" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "data", label: "Data" },
];

export default function IntegrationsPage() {
  const [integrations, setIntegrations] = useState(initialIntegrations);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const handleConnect = (id: string) => {
    setIntegrations((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, connected: true, lastSync: "Just now" }
          : i
      )
    );
    toast.success(`${integrations.find((i) => i.id === id)?.name} connected successfully!`);
  };

  const handleDisconnect = (id: string) => {
    setIntegrations((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, connected: false, lastSync: undefined }
          : i
      )
    );
    toast.info(`${integrations.find((i) => i.id === id)?.name} disconnected`);
  };

  const filteredIntegrations = integrations.filter((integration) => {
    const matchesCategory = selectedCategory === "all" || integration.category === selectedCategory;
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      integration.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const connectedCount = integrations.filter((i) => i.connected).length;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="container px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Settings className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">Integrations</h1>
              <p className="text-xs text-muted-foreground">{connectedCount} tools connected</p>
            </div>
          </div>
        </div>
      </header>

      {/* Search & Filter */}
      <div className="px-4 py-4 bg-muted/30 border-b border-border space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search tools..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted-foreground border border-border"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="px-4 py-6 space-y-6">
        {/* Connected Tools */}
        {filteredIntegrations.some((i) => i.connected) && (
          <section>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Connected
            </h2>
            <div className="space-y-3">
              {filteredIntegrations
                .filter((i) => i.connected)
                .map((integration) => (
                  <IntegrationCard
                    key={integration.id}
                    name={integration.name}
                    description={integration.description}
                    icon={integration.icon}
                    connected={integration.connected}
                    lastSync={integration.lastSync}
                    onDisconnect={() => handleDisconnect(integration.id)}
                  />
                ))}
            </div>
          </section>
        )}

        {/* Available Tools */}
        {filteredIntegrations.some((i) => !i.connected) && (
          <section>
            <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Available to Connect
            </h2>
            <div className="space-y-3">
              {filteredIntegrations
                .filter((i) => !i.connected)
                .map((integration) => (
                  <IntegrationCard
                    key={integration.id}
                    name={integration.name}
                    description={integration.description}
                    icon={integration.icon}
                    connected={integration.connected}
                    onConnect={() => handleConnect(integration.id)}
                  />
                ))}
            </div>
          </section>
        )}

        {filteredIntegrations.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-1">No tools found</h3>
            <p className="text-sm text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        )}

        {/* Request Integration */}
        <section className="bg-muted/50 rounded-xl p-4 border border-border">
          <h3 className="font-semibold text-foreground mb-1">
            Don't see your tool?
          </h3>
          <p className="text-sm text-muted-foreground mb-3">
            Let us know what integrations you need
          </p>
          <Button variant="outline" size="sm">
            <Plus className="h-4 w-4 mr-1" />
            Request Integration
          </Button>
        </section>
      </main>
    </div>
  );
}
