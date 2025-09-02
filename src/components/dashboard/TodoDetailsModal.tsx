import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon, Clock, Edit, Trash2, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Todo } from "./TodoList";
import { StatusBadge } from "./StatusBadge";

interface TodoDetailsModalProps {
  open: boolean;
  onClose: () => void;
  todo: Todo;
  onEdit: (todo: Omit<Todo, "id">) => void;
  onDelete: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export const TodoDetailsModal = ({ 
  open, 
  onClose, 
  todo, 
  onEdit, 
  onDelete, 
  onToggleStatus 
}: TodoDetailsModalProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description);
  const [dueDate, setDueDate] = useState<Date>(todo.dueDate);
  const [dueTime, setDueTime] = useState(format(todo.dueDate, "HH:mm"));

  useEffect(() => {
    setTitle(todo.title);
    setDescription(todo.description);
    setDueDate(todo.dueDate);
    setDueTime(format(todo.dueDate, "HH:mm"));
    setIsEditing(false);
  }, [todo]);

  const handleSave = () => {
    const [hours, minutes] = dueTime.split(":").map(Number);
    const todoDate = new Date(dueDate);
    todoDate.setHours(hours, minutes, 0, 0);

    onEdit({
      title: title.trim(),
      description: description.trim(),
      dueDate: todoDate,
      status: todo.status,
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    onDelete(todo.id);
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle>Todo Details</DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-6 w-6"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <Label htmlFor="title">Title</Label>
            {isEditing ? (
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-1"
              />
            ) : (
              <div className="mt-1 p-3 bg-muted/30 rounded-md text-sm">
                {todo.title}
              </div>
            )}
          </div>

          {/* Status */}
          <div>
            <Label>Status</Label>
            <div className="mt-1">
              <StatusBadge status={todo.status} />
            </div>
          </div>

          {/* Due Date */}
          <div>
            <Label>Due Date</Label>
            {isEditing ? (
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal mt-1"
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {format(dueDate, "PPP")}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={dueDate}
                    onSelect={(date) => date && setDueDate(date)}
                    initialFocus
                    className="p-3 pointer-events-auto"
                  />
                </PopoverContent>
              </Popover>
            ) : (
              <div className="mt-1 p-3 bg-muted/30 rounded-md text-sm">
                {format(todo.dueDate, "PPP")} at {format(todo.dueDate, "HH:mm")}
              </div>
            )}
          </div>

          {/* Due Time (only show when editing) */}
          {isEditing && (
            <div>
              <Label htmlFor="dueTime">Due Time</Label>
              <div className="relative">
                <Input
                  id="dueTime"
                  type="time"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                  className="mt-1 pl-9"
                />
                <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          )}

          {/* Description */}
          <div>
            <Label htmlFor="description">Description</Label>
            {isEditing ? (
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="mt-1 min-h-[80px]"
              />
            ) : (
              <div className="mt-1 p-3 bg-muted/30 rounded-md text-sm">
                {todo.description}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-between pt-4">
            {isEditing ? (
              <div className="flex gap-2 ml-auto">
                <Button 
                  variant="outline" 
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleSave}
                  className="bg-primary hover:bg-primary/90"
                >
                  Save Changes
                </Button>
              </div>
            ) : (
              <div className="flex justify-between w-full">
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    onClick={() => setIsEditing(true)}
                    className="text-muted-foreground hover:text-primary"
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    onClick={handleDelete}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </Button>
                </div>
                <Button
                  onClick={() => onToggleStatus(todo.id)}
                  variant={todo.status === "completed" ? "outline" : "default"}
                  className={todo.status === "completed" 
                    ? "text-muted-foreground" 
                    : "bg-primary hover:bg-primary/90"
                  }
                >
                  {todo.status === "completed" ? "Mark Incomplete" : "Mark Complete"}
                </Button>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};