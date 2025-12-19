import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Bell,
  Check,
  Trash2,
  AlertTriangle,
  TrendingDown,
  Package,
  IndianRupee,
  Lightbulb,
  Settings,
} from "lucide-react";
import { toast } from "sonner";

interface Notification {
  id: string;
  type: "warning" | "error" | "info" | "success";
  title: string;
  message: string;
  time: string;
  read: boolean;
  actionLink?: string;
  actionLabel?: string;
}

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "error",
    title: "Low Inventory Alert",
    message: "Product A stock is critically low (8 units). Restock immediately.",
    time: "5 min ago",
    read: false,
    actionLink: "/inventory",
    actionLabel: "View Inventory",
  },
  {
    id: "2",
    type: "warning",
    title: "Cash Flow Risk",
    message: "3 invoices worth ₹45,000 are overdue by 15+ days.",
    time: "1 hour ago",
    read: false,
    actionLink: "/invoices",
    actionLabel: "View Invoices",
  },
  {
    id: "3",
    type: "info",
    title: "Sales Anomaly Detected",
    message: "Weekend sales were 40% higher than usual. Great performance!",
    time: "2 hours ago",
    read: false,
    actionLink: "/sales",
    actionLabel: "See Details",
  },
  {
    id: "4",
    type: "success",
    title: "Integration Synced",
    message: "Tally data has been successfully synced.",
    time: "3 hours ago",
    read: true,
  },
  {
    id: "5",
    type: "warning",
    title: "Product C Low Stock",
    message: "Product C has only 5 units left. Consider restocking.",
    time: "5 hours ago",
    read: true,
    actionLink: "/inventory",
    actionLabel: "Restock Now",
  },
  {
    id: "6",
    type: "info",
    title: "Weekly Report Ready",
    message: "Your weekly business summary is ready to view.",
    time: "1 day ago",
    read: true,
    actionLink: "/insights",
    actionLabel: "View Report",
  },
  {
    id: "7",
    type: "success",
    title: "Payment Received",
    message: "₹12,500 received from XYZ Traders.",
    time: "1 day ago",
    read: true,
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(initialNotifications);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("All notifications marked as read");
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    toast.info("Notification deleted");
  };

  const getTypeConfig = (type: Notification["type"]) => {
    switch (type) {
      case "error":
        return {
          icon: <AlertTriangle className="h-5 w-5" />,
          className: "bg-destructive/10 text-destructive",
          borderColor: "border-destructive/30",
        };
      case "warning":
        return {
          icon: <AlertTriangle className="h-5 w-5" />,
          className: "bg-warning/10 text-warning",
          borderColor: "border-warning/30",
        };
      case "info":
        return {
          icon: <Lightbulb className="h-5 w-5" />,
          className: "bg-info/10 text-info",
          borderColor: "border-info/30",
        };
      case "success":
        return {
          icon: <Check className="h-5 w-5" />,
          className: "bg-success/10 text-success",
          borderColor: "border-success/30",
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
              <h1 className="font-bold text-lg text-foreground">Notifications</h1>
              <p className="text-xs text-muted-foreground">{unreadCount} unread</p>
            </div>
            <Link to="/privacy">
              <Button variant="ghost" size="icon-sm">
                <Settings className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Mark All Read */}
      {unreadCount > 0 && (
        <div className="px-4 py-3 border-b border-border">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleMarkAllRead}
            className="w-full justify-center text-primary"
          >
            <Check className="h-4 w-4 mr-1" />
            Mark all as read
          </Button>
        </div>
      )}

      {/* Notifications List */}
      <main className="px-4 py-4 space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-semibold text-foreground mb-1">No notifications</h3>
            <p className="text-sm text-muted-foreground">
              You're all caught up!
            </p>
          </div>
        ) : (
          notifications.map((notification) => {
            const typeConfig = getTypeConfig(notification.type);

            return (
              <div
                key={notification.id}
                className={`bg-card rounded-xl border p-4 transition-all ${
                  !notification.read ? typeConfig.borderColor : "border-border opacity-75"
                }`}
                onClick={() => handleMarkAsRead(notification.id)}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${typeConfig.className}`}>
                    {typeConfig.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-medium text-foreground text-sm">
                          {notification.title}
                          {!notification.read && (
                            <span className="inline-block w-2 h-2 bg-primary rounded-full ml-2" />
                          )}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {notification.time}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(notification.id);
                        }}
                        className="text-muted-foreground hover:text-destructive -mt-1 -mr-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {notification.message}
                    </p>
                    {notification.actionLink && notification.actionLabel && (
                      <Link to={notification.actionLink}>
                        <Button variant="soft" size="sm" className="mt-3">
                          {notification.actionLabel}
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </main>
    </div>
  );
}
