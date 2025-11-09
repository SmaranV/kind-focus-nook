import { Card } from "@/components/ui/card";
import { TaskItem } from "@/components/TaskItem";
import { TaskData } from "@/lib/taskAlgorithm";
import { CheckCircle2 } from "lucide-react";

interface TaskListProps {
  tasks: TaskData[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onSnoozeTask: (id: string) => void;
  onStartTask: (id: string) => void;
  onModifyWeights: (taskId: string, updates: Partial<TaskData>) => void;
}

export const TaskList = ({ tasks, onToggleTask, onDeleteTask, onSnoozeTask, onStartTask, onModifyWeights }: TaskListProps) => {
  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  return (
    <div className="space-y-6">
      {/* Active Tasks */}
      {activeTasks.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-2">
            <h2 className="text-lg font-semibold text-foreground">
              Your Tasks
            </h2>
            <span className="text-sm text-muted-foreground">
              ({activeTasks.length})
            </span>
          </div>
          <div className="space-y-2">
            {activeTasks.map((task, index) => (
              <div 
                key={task.id}
                className="animate-slide-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <TaskItem
                  task={task}
                  onToggle={() => onToggleTask(task.id)}
                  onDelete={() => onDeleteTask(task.id)}
                  onSnooze={() => onSnoozeTask(task.id)}
                  onStart={() => onStartTask(task.id)}
                  onModifyWeights={onModifyWeights}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 px-2">
            <CheckCircle2 className="w-5 h-5 text-accent" />
            <h2 className="text-lg font-semibold text-foreground">
              Completed
            </h2>
            <span className="text-sm text-muted-foreground">
              ({completedTasks.length})
            </span>
          </div>
          <Card className="p-4 bg-accent/5 border-accent/20">
            <p className="text-sm text-muted-foreground text-center mb-3">
              Look at you go! 🎉 You're amazing!
            </p>
            <div className="space-y-2">
              {completedTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={() => onToggleTask(task.id)}
                onDelete={() => onDeleteTask(task.id)}
                onSnooze={() => onSnoozeTask(task.id)}
                onStart={() => onStartTask(task.id)}
                onModifyWeights={onModifyWeights}
              />
              ))}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};
