import { Wifi, WifiOff, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface SyncStatusProps {
  isOnline: boolean;
  lastUpdated?: string;
  pendingChanges?: number;
  className?: string;
}

export function SyncStatus({
  isOnline,
  lastUpdated,
  pendingChanges = 0,
  className,
}: SyncStatusProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      {isOnline ? (
        <span className="online-badge flex items-center gap-1.5">
          <Wifi className="h-3.5 w-3.5" />
          <span>Online</span>
        </span>
      ) : (
        <span className="offline-badge flex items-center gap-1.5">
          <WifiOff className="h-3.5 w-3.5" />
          <span>Offline</span>
        </span>
      )}
      
      {pendingChanges > 0 && !isOnline && (
        <span className="flex items-center gap-1 text-xs text-warning bg-warning/10 px-2 py-1 rounded-full">
          <RefreshCw className="h-3 w-3" />
          {pendingChanges} pending
        </span>
      )}
      
      {lastUpdated && (
        <span className="text-xs text-muted-foreground">
          Updated {lastUpdated}
        </span>
      )}
    </div>
  );
}
