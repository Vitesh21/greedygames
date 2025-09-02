import { useState } from "react";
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
import { CalendarIcon, Clock } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Todo } from "./TodoList";
import { X } from "lucide-react";

interface AddTodoModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (todo: Omit<Todo, "id">) => void;
}

export const AddTodoModal = ({ open, onClose, onAdd }: AddTodoModalProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState<Date>();
  const [dueTime, setDueTime] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate(undefined);
    setDueTime("");
    setErrors({});
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!dueDate) {
      newErrors.dueDate = "Due date is required";
    }

    if (!dueTime) {
      newErrors.dueTime = "Due time is required";
    }

    // Validate future date/time
    if (dueDate && dueTime) {
      const [hours, minutes] = dueTime.split(":").map(Number);
      const selectedDateTime = new Date(dueDate);
      selectedDateTime.setHours(hours, minutes, 0, 0);

      if (selectedDateTime <= new Date()) {
        newErrors.dateTime = "Todo must be scheduled for a future date and time";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const [hours, minutes] = dueTime!.split(":").map(Number);
    const todoDate = new Date(dueDate!);
    todoDate.setHours(hours, minutes, 0, 0);

    onAdd({
      title: title.trim(),
      description: description.trim(),
      dueDate: todoDate,
      status: "upcoming",
    });

    resetForm();
    onClose();
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <DialogTitle>Add Todo</DialogTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClose}
            className="h-6 w-6"
          >
            <X className="h-4 w-4" />
          </Button>
        </DialogHeader>

        <div className="space-y-4">
          {/* Title */}
          <div>
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              placeholder="Enter Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={cn("mt-1", errors.title && "border-destructive")}
            />
            {errors.title && (
              <p className="text-sm text-destructive mt-1">{errors.title}</p>
            )}
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Enter Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={cn("mt-1 min-h-[80px]", errors.description && "border-destructive")}
            />
            {errors.description && (
              <p className="text-sm text-destructive mt-1">{errors.description}</p>
            )}
          </div>

          {/* Due Date */}
          <div>
            <Label>Due Date *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal mt-1",
                    !dueDate && "text-muted-foreground",
                    errors.dueDate && "border-destructive"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {dueDate ? format(dueDate, "PPP") : "Choose Due Date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={dueDate}
                  onSelect={setDueDate}
                  disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            {errors.dueDate && (
              <p className="text-sm text-destructive mt-1">{errors.dueDate}</p>
            )}
          </div>

          {/* Due Time */}
          <div>
            <Label htmlFor="dueTime">Due Time *</Label>
            <div className="relative">
              <Input
                id="dueTime"
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className={cn("mt-1 pl-9", errors.dueTime && "border-destructive")}
              />
              <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
            {errors.dueTime && (
              <p className="text-sm text-destructive mt-1">{errors.dueTime}</p>
            )}
          </div>

          {/* Date/Time validation error */}
          {errors.dateTime && (
            <p className="text-sm text-destructive">{errors.dateTime}</p>
          )}

          {/* Actions */}
          <div className="flex justify-end pt-4">
            <Button 
              onClick={handleSubmit}
              className="bg-primary hover:bg-primary/90"
            >
              <span className="mr-2">+</span>
              Create Todo
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};