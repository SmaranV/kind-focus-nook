import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TaskInputProps {
  onAddTask: (title: string) => void;
}

export const TaskInput = ({ onAddTask }: TaskInputProps) => {
  const [taskTitle, setTaskTitle] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (taskTitle.trim()) {
      onAddTask(taskTitle.trim());
      setTaskTitle("");
      toast({
        title: "Task added ✨",
        description: "You're doing great! One step at a time.",
        duration: 3000,
      });
    }
  };

  return (
    <Card className="p-6 bg-card/80 backdrop-blur-sm border-border/50 shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="task-input" className="block text-sm font-medium text-muted-foreground mb-2">
            What's on your mind?
          </label>
          <Input
            id="task-input"
            type="text"
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Add something you'd like to do..."
            className="text-base bg-background/50 border-border/50 focus:border-primary transition-all"
          />
        </div>
        <Button 
          type="submit" 
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all hover:shadow-md"
          disabled={!taskTitle.trim()}
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Task
        </Button>
      </form>
    </Card>
  );
};
