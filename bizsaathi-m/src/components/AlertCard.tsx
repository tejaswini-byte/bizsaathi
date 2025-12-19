import { AlertTriangle, AlertCircle, Info, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type AlertType = "warning" | "error" | "info";

interface AlertCardProps {
  type: AlertType;
  title: string;
  message: string;
  action?: string;
  onAction?: () => void;
  loading?: boolean;
}

export function AlertCard({
  type,
  title,
  message,
  action,
  onAction,
  loading = false,
}: AlertCardProps) {
  const config = {
    warning: {
      className: "alert-card-warning",
      icon: <AlertTriangle className="h-5 w-5 text-warning" />,
      buttonVariant: "warning" as const,
    },
    error: {
      className: "alert-card-error",
      icon: <AlertCircle className="h-5 w-5 text-destructive" />,
      buttonVariant: "destructive" as const,
    },
    info: {
      className: "alert-card-info",
      icon: <Info className="h-5 w-5 text-info" />,
      buttonVariant: "soft" as const,
    },
  };

  const { className, icon, buttonVariant } = config[type];

  if (loading) {
    return (
      <div className={cn(className, "animate-pulse")}>
        <div className="flex items-start gap-3">
          <div className="h-5 w-5 skeleton-pulse rounded" />
          <div className="flex-1">
            <div className="h-4 w-32 skeleton-pulse rounded mb-2" />
            <div className="h-3 w-48 skeleton-pulse rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(className, "animate-fade-in")}>
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">{icon}</div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-foreground text-sm">{title}</h4>
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{message}</p>
          {action && onAction && (
            <Button
              variant={buttonVariant}
              size="sm"
              onClick={onAction}
              className="mt-2.5 h-8"
            >
              {action}
              <ChevronRight className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
