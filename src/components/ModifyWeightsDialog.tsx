import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Settings } from "lucide-react";
import { TaskData } from "@/lib/taskAlgorithm";

interface ModifyWeightsDialogProps {
  task: TaskData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: (taskId: string, updates: Partial<TaskData>) => void;
}

export const ModifyWeightsDialog = ({ task, open, onOpenChange, onUpdate }: ModifyWeightsDialogProps) => {
  const [reward, setReward] = useState(task.reward);
  const [pressure, setPressure] = useState(task.pressure);
  const [urgency, setUrgency] = useState(task.urgency);
  const [energyLevel, setEnergyLevel] = useState(task.energy_level);
  const [moodFit, setMoodFit] = useState(task.mood_fit);
  const [estimatedTime, setEstimatedTime] = useState(task.estimated_time);

  useEffect(() => {
    setReward(task.reward);
    setPressure(task.pressure);
    setUrgency(task.urgency);
    setEnergyLevel(task.energy_level);
    setMoodFit(task.mood_fit);
    setEstimatedTime(task.estimated_time);
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    onUpdate(task.id, {
      reward,
      pressure,
      urgency,
      energy_level: energyLevel,
      mood_fit: moodFit,
      estimated_time: estimatedTime,
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Modify Task Weights</DialogTitle>
          <DialogDescription>
            Adjust the parameters to better describe "{task.title}"
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6 py-4">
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
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">
              Save Changes
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};
