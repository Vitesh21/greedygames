import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Todo } from "./TodoList";
import { format, isSameDay, startOfMonth, endOfMonth, eachDayOfInterval } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { StatusBadge } from "./StatusBadge";

interface TodoCalendarProps {
  todos: Todo[];
  onAddTodo: (todo: Omit<Todo, "id">) => void;
  onEditTodo: (id: string, todo: Partial<Todo>) => void;
  onDeleteTodo: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export const TodoCalendar = ({ todos, onAddTodo, onEditTodo, onDeleteTodo, onToggleStatus }: TodoCalendarProps) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

  // Get todos for the selected date
  const todosForSelectedDate = todos.filter(todo => 
    isSameDay(todo.dueDate, selectedDate)
  );

  // Get todos for the current month to show indicators
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  const todosInMonth = monthDays.map(day => ({
    date: day,
    todos: todos.filter(todo => isSameDay(todo.dueDate, day))
  }));

  const handlePreviousMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() - 1);
    setCurrentMonth(newMonth);
  };

  const handleNextMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + 1);
    setCurrentMonth(newMonth);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2 p-6">
          <div className="space-y-4">
            {/* Calendar Header */}
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                {format(currentMonth, "MMMM yyyy")}
              </h2>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handlePreviousMonth}
                  className="h-8 w-8"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={handleNextMonth}
                  className="h-8 w-8"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Calendar Component */}
            <div className="w-full">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                month={currentMonth}
                onMonthChange={setCurrentMonth}
                className="rounded-md border-0 w-full"
                classNames={{
                  months: "flex w-full flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0 flex-1",
                  month: "space-y-4 w-full flex flex-col",
                  table: "w-full border-collapse space-y-1",
                  head_row: "flex",
                  head_cell: "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
                  row: "flex w-full mt-2",
                  cell: "h-9 w-9 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-md [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                  day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100",
                  day_range_end: "day-range-end",
                  day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
                  day_today: "bg-accent text-accent-foreground",
                  day_outside: "day-outside text-muted-foreground opacity-50  aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
                  day_disabled: "text-muted-foreground opacity-50",
                  day_hidden: "invisible",
                }}
                components={{
                  DayContent: ({ date }) => {
                    const dayTodos = todos.filter(todo => isSameDay(todo.dueDate, date));
                    const hasCompleted = dayTodos.some(todo => todo.status === "completed");
                    const hasUpcoming = dayTodos.some(todo => todo.status === "upcoming");
                    
                    return (
                      <div className="relative w-full h-full flex flex-col items-center justify-center min-h-[32px]">
                        <span className="text-sm">{format(date, "d")}</span>
                        {dayTodos.length > 0 && (
                          <div className="flex gap-0.5 mt-0.5">
                            {hasCompleted && (
                              <div className="w-1 h-1 rounded-full bg-success"></div>
                            )}
                            {hasUpcoming && (
                              <div className="w-1 h-1 rounded-full bg-warning"></div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  }
                }}
              />
            </div>
          </div>
        </Card>

        {/* Selected Date Todos */}
        <Card className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">
                {format(selectedDate, "MMM dd, yyyy")}
              </h3>
              <Badge variant="secondary">
                {todosForSelectedDate.length} tasks
              </Badge>
            </div>

            <div className="space-y-3">
              {todosForSelectedDate.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No todos for this date
                </p>
              ) : (
                todosForSelectedDate.map((todo) => (
                  <div key={todo.id} className="p-3 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-sm line-clamp-1">
                        {todo.title}
                      </h4>
                      <StatusBadge status={todo.status} />
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {todo.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">
                        {format(todo.dueDate, "HH:mm")}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onToggleStatus(todo.id)}
                        className="text-xs h-6"
                      >
                        {todo.status === "completed" ? "Mark Incomplete" : "Complete"}
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Monthly Overview */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Monthly Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground">
              {todos.filter(todo => 
                todo.dueDate >= monthStart && todo.dueDate <= monthEnd
              ).length}
            </div>
            <div className="text-sm text-muted-foreground">Total Tasks</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success">
              {todos.filter(todo => 
                todo.dueDate >= monthStart && 
                todo.dueDate <= monthEnd && 
                todo.status === "completed"
              ).length}
            </div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">
              {todos.filter(todo => 
                todo.dueDate >= monthStart && 
                todo.dueDate <= monthEnd && 
                todo.status === "upcoming"
              ).length}
            </div>
            <div className="text-sm text-muted-foreground">Upcoming</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-info">
              {todosInMonth.filter(day => day.todos.length > 0).length}
            </div>
            <div className="text-sm text-muted-foreground">Active Days</div>
          </div>
        </div>
      </Card>
    </div>
  );
};