import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Plus } from "lucide-react";
import { TaskData } from "@/lib/taskAlgorithm";

interface TaskInputDialogProps {
  onAddTask: (task: Omit<TaskData, "id" | "score" | "final_score" | "completed" | "createdAt" | "snooze_count">) => void;
}

export const TaskInputDialog = ({ onAddTask }: TaskInputDialogProps) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [reward, setReward] = useState(0.5);
  const [pressure, setPressure] = useState(0.5);
  const [urgency, setUrgency] = useState(0.5);
  const [energyLevel, setEnergyLevel] = useState(3);
  const [moodFit, setMoodFit] = useState(0);
  const [estimatedTime, setEstimatedTime] = useState(30);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (title.trim()) {
      onAddTask({
        title: title.trim(),
        reward,
        pressure,
        urgency,
        energy_level: energyLevel,
        mood_fit: moodFit,
        estimated_time: estimatedTime,
      });
      
      // Reset form
      setTitle("");
      setReward(0.5);
      setPressure(0.5);
      setUrgency(0.5);
      setEnergyLevel(3);
      setMoodFit(0);
      setEstimatedTime(30);
      setOpen(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all hover:shadow-md">
          <Plus className="w-4 h-4 mr-2" />
          Add Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Task</DialogTitle>
          <DialogDescription>
            Describe your task and how it feels to help prioritize it better.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="title">Task Name</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to be done?"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="estimated-time">
              Estimated Time: {estimatedTime} minutes
            </Label>
            <Slider
              id="estimated-time"
              min={5}
              max={180}
              step={5}
              value={[estimatedTime]}
              onValueChange={([val]) => setEstimatedTime(val)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="reward">
              Reward (How satisfying?): {Math.round(reward * 100)}%
            </Label>
            <Slider
              id="reward"
              min={0}
              max={1}
              step={0.1}
              value={[reward]}
              onValueChange={([val]) => setReward(val)}
            />
            <p className="text-xs text-muted-foreground">
              How meaningful or satisfying will completing this feel?
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="pressure">
              Pressure (External urgency): {Math.round(pressure * 100)}%
            </Label>
            <Slider
              id="pressure"
              min={0}
              max={1}
              step={0.1}
              value={[pressure]}
              onValueChange={([val]) => setPressure(val)}
            />
            <p className="text-xs text-muted-foreground">
              How much external accountability or pressure exists?
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="urgency">
              Urgency (Time pressure): {Math.round(urgency * 100)}%
            </Label>
            <Slider
              id="urgency"
              min={0}
              max={1}
              step={0.1}
              value={[urgency]}
              onValueChange={([val]) => setUrgency(val)}
            />
            <p className="text-xs text-muted-foreground">
              How time-sensitive is this task?
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="energy-level">
              Energy Required: {energyLevel}/5
            </Label>
            <Slider
              id="energy-level"
              min={1}
              max={5}
              step={1}
              value={[energyLevel]}
              onValueChange={([val]) => setEnergyLevel(val)}
            />
            <p className="text-xs text-muted-foreground">
              How much energy does this task require?
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="mood-fit">
              Mood Fit: {moodFit > 0 ? `+${moodFit}` : moodFit}
            </Label>
            <Slider
              id="mood-fit"
              min={-2}
              max={2}
              step={1}
              value={[moodFit]}
              onValueChange={([val]) => setMoodFit(val)}
            />
            <p className="text-xs text-muted-foreground">
              What emotional state does this task fit? (-2: low mood, +2: high mood)
            </p>
          </div>

          <DialogFooter>
            <Button type="submit" disabled={!title.trim()}>
              Add Task
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
