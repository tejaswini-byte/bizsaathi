import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface KPICardProps {
  title: string;
  value: string;
  change?: number;
  changeLabel?: string;
  icon?: React.ReactNode;
  variant?: "default" | "success" | "warning" | "info";
  loading?: boolean;
}

export function KPICard({
  title,
  value,
  change,
  changeLabel = "vs last period",
  icon,
  variant = "default",
  loading = false,
}: KPICardProps) {
  const variantStyles = {
    default: "border-border",
    success: "border-success/30 bg-success/5",
    warning: "border-warning/30 bg-warning/5",
    info: "border-info/30 bg-info/5",
  };

  const getTrendIcon = () => {
    if (change === undefined) return null;
    if (change > 0) return <TrendingUp className="h-4 w-4 text-success" />;
    if (change < 0) return <TrendingDown className="h-4 w-4 text-destructive" />;
    return <Minus className="h-4 w-4 text-muted-foreground" />;
  };

  const getTrendColor = () => {
    if (change === undefined) return "text-muted-foreground";
    if (change > 0) return "text-success";
    if (change < 0) return "text-destructive";
    return "text-muted-foreground";
  };

  if (loading) {
    return (
      <div className={cn("kpi-card animate-pulse", variantStyles[variant])}>
        <div className="flex items-start justify-between mb-3">
          <div className="h-4 w-24 skeleton-pulse rounded" />
          <div className="h-10 w-10 skeleton-pulse rounded-lg" />
        </div>
        <div className="h-8 w-20 skeleton-pulse rounded mb-2" />
        <div className="h-3 w-16 skeleton-pulse rounded" />
      </div>
    );
  }

  return (
    <div className={cn("kpi-card animate-fade-in", variantStyles[variant])}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        {icon && (
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-foreground mb-1">{value}</p>
      {change !== undefined && (
        <div className="flex items-center gap-1.5">
          {getTrendIcon()}
          <span className={cn("text-sm font-medium", getTrendColor())}>
            {change > 0 ? "+" : ""}{change}%
          </span>
          <span className="text-xs text-muted-foreground">{changeLabel}</span>
        </div>
      )}
    </div>
  );
}
