import { cn } from "@/lib/utils";
import { Calendar, LayoutDashboard, ListTodo, Menu, Users, Settings, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  collapsed: boolean;
  onToggle: () => void;
  isSuperuser?: boolean;
}

const userNavigation = [
  { id: "dashboard", name: "Dashboard", icon: LayoutDashboard },
  { id: "calendar", name: "Calendar", icon: Calendar },
  { id: "todos", name: "To do list", icon: ListTodo },
];

const adminNavigation = [
  { id: "users", name: "User Management", icon: Users },
  { id: "settings", name: "Admin Settings", icon: Settings },
];

export const Sidebar = ({ activeTab, onTabChange, collapsed, onToggle, isSuperuser = false }: SidebarProps) => {
  return (
    <div className={cn(
      "bg-card border-r transition-all duration-300 flex flex-col",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* Header with toggle */}
      <div className="p-4 border-b flex items-center justify-between">
        {!collapsed && (
          <span className="font-semibold text-foreground">GREEDYGAME<sup>®</sup></span>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="h-8 w-8 hover:bg-muted"
        >
          <Menu className="h-4 w-4" />
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {userNavigation.map((item) => (
          <Button
            key={item.id}
            variant="ghost"
            onClick={() => onTabChange(item.id)}
            className={cn(
              "w-full justify-start h-10 text-left",
              collapsed ? "px-2" : "px-3",
              activeTab === item.id
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "hover:bg-muted text-muted-foreground hover:text-foreground"
            )}
          >
            <item.icon className={cn("h-4 w-4", !collapsed && "mr-3")} />
            {!collapsed && <span>{item.name}</span>}
          </Button>
        ))}

        {isSuperuser && (
          <>
            <div className={cn("border-t my-2", collapsed ? "mx-2" : "mx-3")} />
            <div className={cn("text-xs font-medium text-muted-foreground px-3 py-1", collapsed && "hidden")}>
              ADMIN
            </div>
            {adminNavigation.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => onTabChange(item.id)}
                className={cn(
                  "w-full justify-start h-10 text-left",
                  collapsed ? "px-2" : "px-3",
                  activeTab === item.id
                    ? "bg-destructive/10 text-destructive hover:bg-destructive/20"
                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className={cn("h-4 w-4", !collapsed && "mr-3")} />
                {!collapsed && <span>{item.name}</span>}
              </Button>
            ))}
          </>
        )}
      </nav>
    </div>
  );
};