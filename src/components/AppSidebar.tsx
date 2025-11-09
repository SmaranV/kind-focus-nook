import { Heart, Sparkles, Brain, Zap, Smile } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";

export interface MoodState {
  energy: number;
  focus: number;
  stress: number;
  motivation: number;
}

interface AppSidebarProps {
  mood: MoodState;
  onMoodChange: (mood: MoodState) => void;
}

export function AppSidebar({ mood, onMoodChange }: AppSidebarProps) {
  const updateMood = (key: keyof MoodState, value: number) => {
    onMoodChange({ ...mood, [key]: value });
  };

  const moodSettings = [
    {
      key: "energy" as keyof MoodState,
      label: "Energy Level",
      icon: Zap,
      description: "How energized do you feel?",
      color: "text-amber-500"
    },
    {
      key: "focus" as keyof MoodState,
      label: "Focus",
      icon: Brain,
      description: "How well can you concentrate?",
      color: "text-purple-500"
    },
    {
      key: "stress" as keyof MoodState,
      label: "Stress Level",
      icon: Heart,
      description: "How stressed are you feeling?",
      color: "text-rose-500"
    },
    {
      key: "motivation" as keyof MoodState,
      label: "Motivation",
      icon: Smile,
      description: "How motivated do you feel?",
      color: "text-emerald-500"
    }
  ];

  return (
    <Sidebar className="border-r border-border/50 bg-muted/30 backdrop-blur-sm">
      <SidebarHeader className="border-b border-border/50 pb-4">
        <div className="flex items-center gap-2 px-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="font-semibold text-foreground">How are you feeling?</h2>
            <p className="text-xs text-muted-foreground">Adjust to match your mood</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs text-muted-foreground px-4 py-2">
            Current Mood
          </SidebarGroupLabel>
          <SidebarGroupContent className="px-4 space-y-6">
            {moodSettings.map(({ key, label, icon: Icon, description, color }) => (
              <div key={key} className="space-y-2 animate-fade-in">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${color}`} />
                  <Label htmlFor={key} className="text-sm font-medium text-foreground">
                    {label}
                  </Label>
                </div>
                <p className="text-xs text-muted-foreground">{description}</p>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-8">Low</span>
                  <Slider
                    id={key}
                    min={0}
                    max={100}
                    step={1}
                    value={[mood[key]]}
                    onValueChange={([value]) => updateMood(key, value)}
                    className="flex-1"
                  />
                  <span className="text-xs text-muted-foreground w-8">High</span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-medium text-primary">{mood[key]}%</span>
                </div>
              </div>
            ))}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
