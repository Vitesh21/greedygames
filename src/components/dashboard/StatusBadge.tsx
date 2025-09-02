import { cn } from "@/lib/utils";

interface StatusBadgeProps {
  status: "completed" | "upcoming";
  className?: string;
}

export const StatusBadge = ({ status, className }: StatusBadgeProps) => {
  const variants = {
    completed: "bg-success/10 text-success border-success/20",
    upcoming: "bg-warning/10 text-warning border-warning/20",
  };

  const labels = {
    completed: "Completed",
    upcoming: "Upcoming",
  };

  return (
    <span className={cn(
      "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border",
      variants[status],
      className
    )}>
      {labels[status]}
    </span>
  );
};