import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Edit, Trash2, Filter, X, ChevronDown } from "lucide-react";
import { StatusBadge } from "./StatusBadge";
import { AddTodoModal } from "./AddTodoModal";
import { TodoDetailsModal } from "./TodoDetailsModal";
import { format } from "date-fns";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface Todo {
  id: string;
  title: string;
  description: string;
  dueDate: Date;
  status: "completed" | "upcoming";
}

interface TodoListProps {
  todos: Todo[];
  onAddTodo: (todo: Omit<Todo, "id">) => void;
  onEditTodo: (id: string, todo: Partial<Todo>) => void;
  onDeleteTodo: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

type FilterType = 'all' | 'completed' | 'upcoming';

export const TodoList = ({ 
  todos, 
  onAddTodo, 
  onEditTodo, 
  onDeleteTodo, 
  onToggleStatus 
}: TodoListProps) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedTodo, setSelectedTodo] = useState<Todo | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [filter, setFilter] = useState<FilterType>('all');

  const filteredTodos = todos.filter(todo => {
    if (filter === 'all') return true;
    return todo.status === filter;
  });

  const handleTodoClick = (todo: Todo) => {
    setSelectedTodo(todo);
    setIsDetailsModalOpen(true);
  };

  const handleEditTodo = (todoData: Omit<Todo, "id">) => {
    if (selectedTodo) {
      onEditTodo(selectedTodo.id, todoData);
      setIsDetailsModalOpen(false);
      setSelectedTodo(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-foreground">All Todos</h2>
          <p className="text-sm text-muted-foreground mt-1">
            Last Updated: {format(new Date(), "dd/MM/yyyy HH:mm")}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span>Filter</span>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setFilter('all')} className="flex items-center justify-between">
                <span>All Todos</span>
                {filter === 'all' && <span className="h-2 w-2 rounded-full bg-primary ml-2" />}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilter('upcoming')} className="flex items-center justify-between">
                <span>Upcoming</span>
                {filter === 'upcoming' && <span className="h-2 w-2 rounded-full bg-primary ml-2" />}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setFilter('completed')} className="flex items-center justify-between">
                <span>Completed</span>
                {filter === 'completed' && <span className="h-2 w-2 rounded-full bg-primary ml-2" />}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          {filter !== 'all' && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setFilter('all')}
              className="text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4 mr-1" />
              Clear filter
            </Button>
          )}
          <Button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-primary hover:bg-primary/90"
            size="sm"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Todo
          </Button>
        </div>
      </div>

        {/* Todo Table */}
      <Card className="overflow-hidden">
        <div className="bg-muted/30 px-6 py-4 border-b">
          <div className="grid grid-cols-12 gap-4 text-sm font-medium text-muted-foreground">
            <div className="col-span-4">Todo</div>
            <div className="col-span-3">Due Date ↑↓</div>
            <div className="col-span-2">Status ↑↓</div>
            <div className="col-span-3">Actions</div>
          </div>
        </div>
        
        <div className="divide-y">
          {filteredTodos.length === 0 ? (
            <div className="p-6 text-center text-muted-foreground">
              No todos found matching the current filter.
            </div>
          ) : (
            filteredTodos.map((todo) => (
            <div key={todo.id} className="px-6 py-4 hover:bg-muted/20 transition-colors">
              <div className="grid grid-cols-12 gap-4 items-center">
                <div className="col-span-4">
                  <button
                    onClick={() => handleTodoClick(todo)}
                    className="text-left space-y-1 hover:text-primary transition-colors"
                  >
                    <h3 className="font-medium text-foreground">{todo.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {todo.description}
                    </p>
                  </button>
                </div>
                
                <div className="col-span-3">
                  <div className="text-sm">
                    <div className="font-medium">{format(todo.dueDate, "dd/MM/yyyy")}</div>
                    <div className="text-muted-foreground">{format(todo.dueDate, "HH:mm")}</div>
                  </div>
                </div>
                
                <div className="col-span-2">
                  <StatusBadge status={todo.status} />
                </div>
                
                <div className="col-span-3">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleTodoClick(todo)}
                      className="h-8 w-8 text-muted-foreground hover:text-primary"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => onDeleteTodo(todo.id)}
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            ))
          )}
        </div>
      </Card>

      {/* Modals */}
      <AddTodoModal 
        open={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={onAddTodo}
      />
      
      {selectedTodo && (
        <TodoDetailsModal
          open={isDetailsModalOpen}
          onClose={() => {
            setIsDetailsModalOpen(false);
            setSelectedTodo(null);
          }}
          todo={selectedTodo}
          onEdit={handleEditTodo}
          onDelete={onDeleteTodo}
          onToggleStatus={onToggleStatus}
        />
      )}
    </div>
  );
};