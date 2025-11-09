import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Heart } from "lucide-react";

interface CheckInDialogProps {
  taskTitle: string;
  snoozeCount: number;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onKeepTask: () => void;
  onRemoveTask: () => void;
}

export const CheckInDialog = ({ 
  taskTitle, 
  snoozeCount, 
  open, 
  onOpenChange, 
  onKeepTask, 
  onRemoveTask 
}: CheckInDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-accent/20 mx-auto mb-4">
            <Heart className="w-6 h-6 text-accent" />
          </div>
          <DialogTitle className="text-center">Checking in on you...</DialogTitle>
          <DialogDescription className="text-center">
            You've snoozed "{taskTitle}" {snoozeCount} times now. 
            <br /><br />
            It's okay if this task isn't working for you right now. Would you like to keep it or let it go?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            onClick={() => {
              onRemoveTask();
              onOpenChange(false);
            }}
            className="w-full sm:w-auto"
          >
            Remove Task
          </Button>
          <Button
            onClick={() => {
              onKeepTask();
              onOpenChange(false);
            }}
            className="w-full sm:w-auto"
          >
            Keep Task
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
