import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  FileText,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
  Phone,
  Filter,
  IndianRupee,
} from "lucide-react";
import { toast } from "sonner";

interface Invoice {
  id: string;
  customer: string;
  phone: string;
  amount: number;
  dueDate: string;
  daysOverdue: number;
  status: "pending" | "overdue" | "paid";
}

const invoices: Invoice[] = [
  { id: "INV-001", customer: "ABC Store", phone: "+91 98765 43210", amount: 15000, dueDate: "Dec 5", daysOverdue: 14, status: "overdue" },
  { id: "INV-002", customer: "XYZ Traders", phone: "+91 87654 32109", amount: 12500, dueDate: "Dec 8", daysOverdue: 11, status: "overdue" },
  { id: "INV-003", customer: "Quick Mart", phone: "+91 76543 21098", amount: 8000, dueDate: "Dec 12", daysOverdue: 7, status: "overdue" },
  { id: "INV-004", customer: "City Shop", phone: "+91 65432 10987", amount: 9500, dueDate: "Dec 18", daysOverdue: 1, status: "overdue" },
  { id: "INV-005", customer: "Metro Goods", phone: "+91 54321 09876", amount: 6200, dueDate: "Dec 22", daysOverdue: 0, status: "pending" },
  { id: "INV-006", customer: "Prime Store", phone: "+91 43210 98765", amount: 11000, dueDate: "Dec 25", daysOverdue: 0, status: "pending" },
  { id: "INV-007", customer: "Star Mart", phone: "+91 32109 87654", amount: 7500, dueDate: "Dec 10", daysOverdue: 0, status: "paid" },
  { id: "INV-008", customer: "Royal Shop", phone: "+91 21098 76543", amount: 18000, dueDate: "Dec 15", daysOverdue: 0, status: "paid" },
];

const filters = ["All", "Overdue", "Pending", "Paid"];

export default function InvoicesPage() {
  const overdueTotal = invoices
    .filter((inv) => inv.status === "overdue")
    .reduce((sum, inv) => sum + inv.amount, 0);
  
  const pendingTotal = invoices
    .filter((inv) => inv.status === "pending")
    .reduce((sum, inv) => sum + inv.amount, 0);

  const handleSendReminder = (customer: string) => {
    toast.success(`Payment reminder sent to ${customer}`);
  };

  const getStatusConfig = (status: Invoice["status"]) => {
    switch (status) {
      case "overdue":
        return {
          icon: <AlertCircle className="h-4 w-4" />,
          className: "bg-destructive/10 text-destructive",
          label: "Overdue",
        };
      case "pending":
        return {
          icon: <Clock className="h-4 w-4" />,
          className: "bg-warning/10 text-warning",
          label: "Pending",
        };
      case "paid":
        return {
          icon: <CheckCircle2 className="h-4 w-4" />,
          className: "bg-success/10 text-success",
          label: "Paid",
        };
    }
  };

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
              <h1 className="font-bold text-lg text-foreground">Invoices</h1>
              <p className="text-xs text-muted-foreground">Manage payments</p>
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-1" />
              Filter
            </Button>
          </div>
        </div>
      </header>

      {/* Summary */}
      <div className="px-4 py-4 bg-muted/30 border-b border-border">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <AlertCircle className="h-4 w-4 text-destructive" />
              <span className="text-xs font-medium text-destructive">Overdue</span>
            </div>
            <p className="text-xl font-bold text-foreground">₹{overdueTotal.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">{invoices.filter(i => i.status === "overdue").length} invoices</p>
          </div>
          <div className="bg-warning/10 border border-warning/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="h-4 w-4 text-warning" />
              <span className="text-xs font-medium text-warning">Pending</span>
            </div>
            <p className="text-xl font-bold text-foreground">₹{pendingTotal.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground">{invoices.filter(i => i.status === "pending").length} invoices</p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="px-4 py-3 flex gap-2 overflow-x-auto no-scrollbar">
        {filters.map((filter) => (
          <button
            key={filter}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
              filter === "All"
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground border border-border"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Invoice List */}
      <main className="px-4 py-4 space-y-3">
        {invoices.map((invoice) => {
          const statusConfig = getStatusConfig(invoice.status);

          return (
            <div
              key={invoice.id}
              className={`bg-card rounded-xl border p-4 ${
                invoice.status === "overdue" ? "border-destructive/30" : "border-border"
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    invoice.status === "overdue" ? "bg-destructive/10" : 
                    invoice.status === "pending" ? "bg-warning/10" : "bg-success/10"
                  }`}>
                    <FileText className={`h-5 w-5 ${
                      invoice.status === "overdue" ? "text-destructive" :
                      invoice.status === "pending" ? "text-warning" : "text-success"
                    }`} />
                  </div>
                  <div>
                    <h4 className="font-medium text-foreground text-sm">{invoice.customer}</h4>
                    <p className="text-xs text-muted-foreground">{invoice.id}</p>
                  </div>
                </div>
                <span className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium ${statusConfig.className}`}>
                  {statusConfig.icon}
                  {statusConfig.label}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-bold text-foreground">₹{invoice.amount.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">
                    Due: {invoice.dueDate}
                    {invoice.daysOverdue > 0 && invoice.status === "overdue" && (
                      <span className="text-destructive ml-1">({invoice.daysOverdue} days late)</span>
                    )}
                  </p>
                </div>
                {invoice.status !== "paid" && (
                  <div className="flex gap-2">
                    <a href={`tel:${invoice.phone}`}>
                      <Button variant="outline" size="icon-sm">
                        <Phone className="h-4 w-4" />
                      </Button>
                    </a>
                    <Button
                      variant="soft"
                      size="sm"
                      onClick={() => handleSendReminder(invoice.customer)}
                    >
                      <Send className="h-4 w-4 mr-1" />
                      Remind
                    </Button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </main>
    </div>
  );
}
