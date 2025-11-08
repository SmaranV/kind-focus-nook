import { Heart } from "lucide-react";
import { Card } from "@/components/ui/card";

export const WelcomeMessage = () => {
  return (
    <Card className="p-8 mb-8 bg-gradient-to-br from-card to-primary/5 border-primary/20 shadow-lg">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
          <Heart className="w-6 h-6 text-primary" />
        </div>
        <div className="flex-1 space-y-3">
          <h2 className="text-2xl font-semibold text-foreground">
            Welcome, friend 💜
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Feeling overwhelmed is okay. This space is here to help you gently organize your thoughts, 
            one task at a time. There's no rush, no pressure—just a kind way to help you move forward 
            at your own pace.
          </p>
          <p className="text-sm text-muted-foreground/80 italic">
            Start by adding what's on your mind below. We'll figure it out together.
          </p>
        </div>
      </div>
    </Card>
  );
};
