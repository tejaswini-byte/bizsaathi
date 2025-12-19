import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Shield,
  Download,
  Trash2,
  Eye,
  Clock,
  User,
  BarChart3,
  Bell,
  Share2,
  FileText,
  ChevronRight,
  AlertTriangle,
  Check,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface AccessLog {
  id: string;
  action: string;
  service: string;
  timestamp: string;
  details: string;
  link?: string;
}

const accessLogs: AccessLog[] = [
  {
    id: "1",
    action: "Data Read",
    service: "Tally Integration",
    timestamp: "2 min ago",
    details: "Sales data synced",
    link: "/integrations",
  },
  {
    id: "2",
    action: "Data Read",
    service: "WhatsApp Business",
    timestamp: "15 min ago",
    details: "Customer messages synced",
    link: "/integrations",
  },
  {
    id: "3",
    action: "Analytics",
    service: "BIZSAATHI AI",
    timestamp: "1 hour ago",
    details: "Generated insights report",
    link: "/insights",
  },
  {
    id: "4",
    action: "Data Read",
    service: "Razorpay",
    timestamp: "3 hours ago",
    details: "Payment data synced",
    link: "/integrations",
  },
];

export default function PrivacyPage() {
  const navigate = useNavigate();
  const [consents, setConsents] = useState({
    analytics: true,
    notifications: true,
    dataSharing: false,
  });
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownloadData = async () => {
    setIsDownloading(true);
    // Simulate download
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsDownloading(false);
    toast.success("Your data export has been initiated. You'll receive a download link via email.");
  };

  const handleDeleteData = () => {
    toast.success("Data deletion request submitted. This process takes up to 30 days.");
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
            <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
              <Shield className="h-5 w-5 text-success" />
            </div>
            <div>
              <h1 className="font-bold text-lg text-foreground">Privacy & Data</h1>
              <p className="text-xs text-muted-foreground">DPDP Act 2025 Compliant</p>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="px-4 py-6 space-y-6">
        {/* Compliance Badge */}
        <section className="bg-success/10 border border-success/30 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
              <Check className="h-5 w-5 text-success" />
            </div>
            <div>
              <h2 className="font-bold text-foreground">DPDP Act 2025 Compliant</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Your data is processed according to India's Digital Personal Data
                Protection Act. You have full control over your data.
              </p>
            </div>
          </div>
        </section>

        {/* Consent Management */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Consent Management</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border">
              <div className="flex items-start gap-3">
                <BarChart3 className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground text-sm">Analytics</h4>
                  <p className="text-xs text-muted-foreground">
                    Help us improve BIZSAATHI with usage data
                  </p>
                </div>
              </div>
              <Switch
                checked={consents.analytics}
                onCheckedChange={(checked) =>
                  setConsents((prev) => ({ ...prev, analytics: checked }))
                }
              />
            </div>

            <Link to="/notifications">
              <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border hover:shadow-md transition-shadow">
                <div className="flex items-start gap-3">
                  <Bell className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h4 className="font-medium text-foreground text-sm">Notifications</h4>
                    <p className="text-xs text-muted-foreground">
                      Manage notification preferences
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </Link>

            <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border">
              <div className="flex items-start gap-3">
                <Share2 className="h-5 w-5 text-primary mt-0.5" />
                <div>
                  <h4 className="font-medium text-foreground text-sm">Data Sharing</h4>
                  <p className="text-xs text-muted-foreground">
                    Share anonymized data for industry insights
                  </p>
                </div>
              </div>
              <Switch
                checked={consents.dataSharing}
                onCheckedChange={(checked) =>
                  setConsents((prev) => ({ ...prev, dataSharing: checked }))
                }
              />
            </div>
          </div>
        </section>

        {/* Data Access Logs */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">Data Access Logs</h2>
            <Link to="/integrations">
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                View All
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="space-y-2">
            {accessLogs.map((log) => (
              <div
                key={log.id}
                onClick={() => log.link && navigate(log.link)}
                className={`flex items-center gap-3 p-3 bg-card rounded-xl border border-border ${
                  log.link ? "cursor-pointer hover:shadow-md transition-shadow" : ""
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">
                    {log.action} - {log.service}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {log.details}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="h-3 w-3" />
                  {log.timestamp}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Data Actions */}
        <section>
          <h2 className="text-lg font-bold text-foreground mb-4">Your Data</h2>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start h-auto py-4"
              onClick={handleDownloadData}
              disabled={isDownloading}
            >
              <Download className="h-5 w-5 mr-3 text-primary" />
              <div className="text-left">
                <p className="font-semibold text-sm">Download My Data</p>
                <p className="text-xs text-muted-foreground">
                  {isDownloading ? "Preparing download..." : "Get a copy of all your data"}
                </p>
              </div>
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start h-auto py-4 border-destructive/30 hover:bg-destructive/5"
                >
                  <Trash2 className="h-5 w-5 mr-3 text-destructive" />
                  <div className="text-left">
                    <p className="font-semibold text-sm text-destructive">Delete My Data</p>
                    <p className="text-xs text-muted-foreground">
                      Permanently remove all your data
                    </p>
                  </div>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="max-w-sm mx-4">
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                    Delete All Data?
                  </AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete all your business data, integrations,
                    and account information. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDeleteData}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Delete Everything
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </section>

        {/* Data Retention Policy */}
        <Link to="/help">
          <section className="bg-muted/50 rounded-xl p-4 border border-border hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-foreground text-sm">
                  Data Retention Policy
                </h3>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                  We retain your data for as long as your account is active. Inactive
                  accounts are automatically deleted after 2 years. You can request
                  immediate deletion at any time.
                </p>
                <Button variant="link" className="h-auto p-0 mt-2 text-xs text-primary">
                  Read Full Privacy Policy
                </Button>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </section>
        </Link>
      </main>
    </div>
  );
}
