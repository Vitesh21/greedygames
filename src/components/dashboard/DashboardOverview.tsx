import { Card } from "@/components/ui/card";
import { Todo, TodoList } from "./TodoList";

interface DashboardOverviewProps {
  user: { name: string; email: string };
  todos: Todo[];
  onAddTodo: (todo: Omit<Todo, "id">) => void;
  onEditTodo: (id: string, todo: Partial<Todo>) => void;
  onDeleteTodo: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export const DashboardOverview = ({ 
  user, 
  todos, 
  onAddTodo, 
  onEditTodo, 
  onDeleteTodo, 
  onToggleStatus 
}: DashboardOverviewProps) => {
  const allTodos = todos.length;
  const upcomingTodos = todos.filter(todo => todo.status === "upcoming").length;
  const completedTodos = todos.filter(todo => todo.status === "completed").length;

  const stats = [
    {
      title: "All Todos",
      value: allTodos,
      description: "Total tasks created"
    },
    {
      title: "Upcoming",
      value: upcomingTodos,
      description: "Tasks to complete"
    },
    {
      title: "Completed",
      value: completedTodos,
      description: "Tasks finished"
    }
  ];

  const getLastLoginTime = () => {
    // Mock last login time
    const now = new Date();
    const formatted = now.toLocaleDateString('en-GB') + ' ' + 
                     now.toLocaleTimeString('en-GB', { 
                       hour: '2-digit', 
                       minute: '2-digit' 
                     });
    return formatted;
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Hello, {user.name.split(' ')[0]}
          </h1>
          <p className="text-sm text-muted-foreground">
            Last Login time: {getLastLoginTime()}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="text-center">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              {stat.title}
            </h3>
            <div className="text-6xl font-bold text-foreground mb-1">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Todo List */}
      <div>
        <TodoList
          todos={todos}
          onAddTodo={onAddTodo}
          onEditTodo={onEditTodo}
          onDeleteTodo={onDeleteTodo}
          onToggleStatus={onToggleStatus}
        />
      </div>
    </div>
  );
};