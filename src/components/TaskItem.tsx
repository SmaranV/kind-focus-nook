import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { Task } from "@/pages/Index";
import { cn } from "@/lib/utils";

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  onDelete: () => void;
}

export const TaskItem = ({ task, onToggle, onDelete }: TaskItemProps) => {
  return (
    <Card 
      className={cn(
        "p-4 transition-all duration-300 hover:shadow-md",
        task.completed 
          ? "bg-accent/10 border-accent/30" 
          : "bg-card border-border/50 hover:border-primary/30"
      )}
    >
      <div className="flex items-center gap-3">
        <Checkbox
          checked={task.completed}
          onCheckedChange={onToggle}
          className="border-2 data-[state=checked]:bg-accent data-[state=checked]:border-accent"
        />
        <span 
          className={cn(
            "flex-1 text-base transition-all duration-200",
            task.completed 
              ? "text-muted-foreground line-through" 
              : "text-foreground"
          )}
        >
          {task.title}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={onDelete}
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </Card>
  );
};
