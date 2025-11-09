import { useState, useEffect } from "react";
import { TaskInputDialog } from "@/components/TaskInputDialog";
import { TaskList } from "@/components/TaskList";
import { WelcomeMessage } from "@/components/WelcomeMessage";
import { AppSidebar, MoodState } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Sparkles } from "lucide-react";
import { TaskData, sortTasksByPriority, blockLength } from "@/lib/taskAlgorithm";
import { loadTasks, saveTasks, loadUserState, saveUserState } from "@/lib/localStorage";
import { useToast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";

const Index = () => {
  const { toast } = useToast();
  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [sortedTasks, setSortedTasks] = useState<TaskData[]>([]);
  const [userState, setUserState] = useState<MoodState>({
    energy: 3,
    mood: 0,
    stress: 0,
  });
  const [availableTime, setAvailableTime] = useState(60);

  // Load tasks and user state from localStorage on mount
  useEffect(() => {
    const loadedTasks = loadTasks();
    const loadedState = loadUserState();
    
    if (loadedTasks.length > 0) {
      setTasks(loadedTasks);
    }
    
    if (loadedState) {
      setUserState(loadedState);
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    if (tasks.length > 0 || loadTasks().length > 0) {
      saveTasks(tasks);
    }
  }, [tasks]);

  // Save user state to localStorage whenever it changes
  useEffect(() => {
    saveUserState(userState);
  }, [userState]);

  // Resort tasks whenever tasks or user state changes
  useEffect(() => {
    const sorted = sortTasksByPriority(tasks, userState, availableTime);
    setSortedTasks(sorted);
  }, [tasks, userState, availableTime]);

  const recommendedBlockLength = blockLength(userState.energy, userState.mood);

  const addTask = (taskData: Omit<TaskData, "id" | "score" | "final_score" | "completed" | "createdAt" | "snooze_count">) => {
    const newTask: TaskData = {
      ...taskData,
      id: Math.random().toString(36).substr(2, 9),
      score: 0,
      final_score: 0,
      completed: false,
      createdAt: new Date(),
      snooze_count: 0,
    };
    setTasks([...tasks, newTask]);
    toast({
      title: "Task added ✨",
      description: "You're doing great! One step at a time.",
      duration: 3000,
    });
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
    
    const task = tasks.find(t => t.id === id);
    if (task && !task.completed) {
      toast({
        title: "Great job! 🎉",
        description: "You completed a task!",
        duration: 3000,
      });
    }
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const snoozeTask = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, snooze_count: task.snooze_count + 1, pressure: Math.min(1, task.pressure + 0.1) } : task
    ));
    
    toast({
      title: "Task snoozed",
      description: "I'll remind you about this later.",
      duration: 2000,
    });
  };

  const startTask = (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      toast({
        title: "Let's do this! 💪",
        description: `Starting "${task.title}" - you've got ${task.estimated_time} minutes.`,
        duration: 4000,
      });
    }
  };

  const modifyWeights = (taskId: string, updates: Partial<TaskData>) => {
    setTasks(tasks.map(task =>
      task.id === taskId ? { ...task, ...updates } : task
    ));
    
    toast({
      title: "Task updated",
      description: "Your changes have been saved.",
      duration: 2000,
    });
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-background via-background to-muted/30">
        <AppSidebar mood={userState} onMoodChange={setUserState} />
        
        <div className="flex-1 flex flex-col">
          {/* Mobile Menu Toggle */}
          <div className="md:hidden sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b border-border/50 px-4 py-3">
            <SidebarTrigger className="hover:bg-muted/50" />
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

            {/* Current State Info */}
            {tasks.length > 0 && (
              <Card className="p-4 mb-6 bg-card/80 backdrop-blur-sm border-border/50">
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div>
                    <span className="font-medium text-foreground">Energy:</span> {userState.energy}/5
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Mood:</span> {userState.mood > 0 ? `+${userState.mood}` : userState.mood}
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Stress:</span> {userState.stress > 0 ? `+${userState.stress}` : userState.stress}
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Recommended Focus:</span> {recommendedBlockLength} min
                  </div>
                </div>
              </Card>
            )}

            {/* Task Input */}
            <div className="mb-8 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <TaskInputDialog onAddTask={addTask} />
            </div>

            {/* Task List */}
            {tasks.length > 0 && (
              <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                <TaskList 
                  tasks={sortedTasks} 
                  onToggleTask={toggleTask}
                  onDeleteTask={deleteTask}
                  onSnoozeTask={snoozeTask}
                  onStartTask={startTask}
                  onModifyWeights={modifyWeights}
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
