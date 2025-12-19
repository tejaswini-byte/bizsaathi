import { NavLink, useLocation } from "react-router-dom";
import { Home, BarChart2, Settings, Lightbulb, HelpCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/dashboard", icon: Home, label: "Home" },
  { path: "/insights", icon: Lightbulb, label: "Insights" },
  { path: "/integrations", icon: Settings, label: "Tools" },
  { path: "/help", icon: HelpCircle, label: "Help" },
];

export function BottomNavigation() {
  const location = useLocation();
  
  // Hide on certain pages
  const hiddenPaths = ["/", "/auth", "/onboarding"];
  if (hiddenPaths.some(path => location.pathname === path || location.pathname.startsWith("/onboarding"))) {
    return null;
  }

  return (
    <nav className="bottom-nav safe-bottom">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        const Icon = item.icon;
        
        return (
          <NavLink
            key={item.path}
            to={item.path}
            className={cn("bottom-nav-item", isActive && "active")}
          >
            <Icon className="h-5 w-5" />
            <span className="text-[10px] font-medium">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
