import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, Clock, Settings, PlayCircle } from "lucide-react";
import { TaskData } from "@/lib/taskAlgorithm";
import { cn } from "@/lib/utils";
import { ModifyWeightsDialog } from "./ModifyWeightsDialog";
import { CheckInDialog } from "./CheckInDialog";

interface TaskItemProps {
  task: TaskData;
  onToggle: () => void;
  onDelete: () => void;
  onSnooze: () => void;
  onStart: () => void;
  onModifyWeights: (taskId: string, updates: Partial<TaskData>) => void;
}

export const TaskItem = ({ task, onToggle, onDelete, onSnooze, onStart, onModifyWeights }: TaskItemProps) => {
  const [modifyDialogOpen, setModifyDialogOpen] = useState(false);
  const [checkInDialogOpen, setCheckInDialogOpen] = useState(false);

  const handleSnooze = () => {
    if (task.snooze_count >= 4) {
      setCheckInDialogOpen(true);
    } else {
      onSnooze();
    }
  };

  const handleKeepTask = () => {
    onSnooze();
  };

  return (
    <>
      <Card 
        className={cn(
          "p-4 transition-all duration-300 hover:shadow-md",
          task.completed 
            ? "bg-accent/10 border-accent/30" 
            : "bg-card border-border/50 hover:border-primary/30"
        )}
      >
        <div className="flex items-start gap-3">
          <Checkbox
            checked={task.completed}
            onCheckedChange={onToggle}
            className="mt-1 border-2 data-[state=checked]:bg-accent data-[state=checked]:border-accent"
          />
          <div className="flex-1 min-w-0">
            <span 
              className={cn(
                "block text-base transition-all duration-200 mb-1",
                task.completed 
                  ? "text-muted-foreground line-through" 
                  : "text-foreground"
              )}
            >
              {task.title}
            </span>
            <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {task.estimated_time}m
              </span>
              <span>Score: {task.final_score.toFixed(2)}</span>
              {task.snooze_count > 0 && (
                <span className="text-accent">Snoozed {task.snooze_count}x</span>
              )}
            </div>
          </div>
          
          {!task.completed && (
            <div className="flex gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={onStart}
                className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                title="Start task"
              >
                <PlayCircle className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSnooze}
                className="text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors"
                title="Snooze task"
              >
                <Clock className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setModifyDialogOpen(true)}
                className="text-muted-foreground hover:text-secondary-foreground hover:bg-secondary/10 transition-colors"
                title="Modify weights"
              >
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onDelete}
            className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            title="Delete task"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </Card>

      <ModifyWeightsDialog
        task={task}
        open={modifyDialogOpen}
        onOpenChange={setModifyDialogOpen}
        onUpdate={onModifyWeights}
      />

      <CheckInDialog
        taskTitle={task.title}
        snoozeCount={task.snooze_count}
        open={checkInDialogOpen}
        onOpenChange={setCheckInDialogOpen}
        onKeepTask={handleKeepTask}
        onRemoveTask={onDelete}
      />
    </>
  );
};
