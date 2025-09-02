import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle,
  SheetTrigger 
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { Todo } from "./TodoList";
import { StatusBadge } from "./StatusBadge";
import { format, isAfter, isBefore, addHours } from "date-fns";

interface NotificationDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  todos: Todo[];
}

export const NotificationDrawer = ({ open, onOpenChange, todos = [] }: NotificationDrawerProps) => {
  // Get upcoming todos due in the next 4 hours
  const now = new Date();
  const fourHoursFromNow = addHours(now, 4);
  
  const upcomingTodos = todos.filter(todo => 
    todo.status === "upcoming" && 
    isAfter(todo.dueDate, now) && 
    isBefore(todo.dueDate, fourHoursFromNow)
  );

  // Get completed todos for display
  const completedTodos = todos.filter(todo => todo.status === "completed");

  const allNotifications = [
    ...upcomingTodos.map(todo => ({ ...todo, type: "upcoming" as const })),
    ...completedTodos.slice(0, 3).map(todo => ({ ...todo, type: "completed" as const }))
  ];

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-80 sm:w-96">
        <SheetHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <SheetTitle>All Notifications</SheetTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onOpenChange(false)}
            className="h-6 w-6"
          >
            <X className="h-4 w-4" />
          </Button>
        </SheetHeader>

        <div className="space-y-4">
          {allNotifications.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No notifications</p>
            </div>
          ) : (
            allNotifications.map((notification) => (
              <div key={notification.id} className="space-y-3 p-4 border rounded-lg hover:bg-muted/20 transition-colors">
                <div className="flex items-start justify-between">
                  <h4 className="font-medium text-sm line-clamp-1">
                    {notification.title}
                  </h4>
                  <StatusBadge 
                    status={notification.type === "upcoming" ? "upcoming" : "completed"} 
                  />
                </div>
                
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {notification.description}
                </p>
                
                <div className="text-xs text-muted-foreground">
                  {format(notification.dueDate, "dd/MM/yyyy HH:mm")}
                </div>
              </div>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};