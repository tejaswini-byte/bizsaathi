import { Check, X, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IntegrationCardProps {
  name: string;
  icon: React.ReactNode;
  description: string;
  connected: boolean;
  lastSync?: string;
  onConnect?: () => void;
  onDisconnect?: () => void;
  loading?: boolean;
}

export function IntegrationCard({
  name,
  icon,
  description,
  connected,
  lastSync,
  onConnect,
  onDisconnect,
  loading = false,
}: IntegrationCardProps) {
  if (loading) {
    return (
      <div className="integration-card animate-pulse">
        <div className="h-12 w-12 skeleton-pulse rounded-lg" />
        <div className="flex-1">
          <div className="h-5 w-24 skeleton-pulse rounded mb-2" />
          <div className="h-3 w-32 skeleton-pulse rounded" />
        </div>
        <div className="h-9 w-20 skeleton-pulse rounded-lg" />
      </div>
    );
  }

  return (
    <div className="integration-card animate-fade-in">
      <div className="p-3 rounded-xl bg-muted flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-foreground truncate">{name}</h4>
        <p className="text-xs text-muted-foreground truncate">{description}</p>
        {connected && lastSync && (
          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
            <RefreshCw className="h-3 w-3" />
            Last sync: {lastSync}
          </p>
        )}
      </div>
      <div className="flex items-center gap-2">
        {connected ? (
          <>
            <span className="flex items-center gap-1.5 text-xs font-medium text-success bg-success/10 px-2.5 py-1.5 rounded-full">
              <Check className="h-3.5 w-3.5" />
              Connected
            </span>
            {onDisconnect && (
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={onDisconnect}
                className="text-muted-foreground hover:text-destructive"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </>
        ) : (
          <Button variant="soft" size="sm" onClick={onConnect}>
            Connect
          </Button>
        )}
      </div>
    </div>
  );
}
