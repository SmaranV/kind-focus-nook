import { useState } from "react";
import { TaskInput } from "@/components/TaskInput";
import { TaskList } from "@/components/TaskList";
import { WelcomeMessage } from "@/components/WelcomeMessage";
import { AppSidebar, MoodState } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Sparkles, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface Task {
  id: string;
  title: string;
  priority: number;
  completed: boolean;
  createdAt: Date;
}

const Index = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [mood, setMood] = useState<MoodState>({
    energy: 50,
    focus: 50,
    stress: 50,
    motivation: 50,
  });

  const addTask = (title: string) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      priority: 0, // Will be calculated based on algorithm
      completed: false,
      createdAt: new Date(),
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-background via-background to-muted/30">
        <AppSidebar mood={mood} onMoodChange={setMood} />
        
        <div className="flex-1 flex flex-col">
          {/* Mobile Menu Toggle */}
          <div className="md:hidden sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border/50 px-4 py-3">
            <SidebarTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SidebarTrigger>
          </div>

          <div className="container max-w-4xl mx-auto px-4 py-8 md:py-12">
            {/* Header */}
            <div className="text-center mb-8 md:mb-12 animate-fade-in">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 mb-4 animate-gentle-bounce">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-3 tracking-tight">
                Gentle Task Helper
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                A kind companion for when life feels overwhelming
              </p>
            </div>

            {/* Welcome Message */}
            {tasks.length === 0 && <WelcomeMessage />}

            {/* Task Input */}
            <div className="mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <TaskInput onAddTask={addTask} />
            </div>

            {/* Task List */}
            {tasks.length > 0 && (
              <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <TaskList 
                  tasks={tasks} 
                  onToggleTask={toggleTask}
                  onDeleteTask={deleteTask}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Index;
