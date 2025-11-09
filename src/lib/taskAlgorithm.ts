// === Adaptive Task Scheduler Algorithm ===
// Converted from Python to TypeScript

export interface UserState {
  energy: number;  // 1–5
  mood: number;    // -2..+2
  stress: number;  // -2..+2
}

export interface Weights {
  Wreward: number;
  Wpressure: number;
  Wenergy: number;
  Wurgency: number;
}

export interface TaskData {
  id: string;
  title: string;
  reward: number;       // 0..1 (how satisfying/meaningful it feels)
  pressure: number;     // 0..1 (external urgency or accountability)
  urgency: number;      // 0..1 (time pressure)
  energy_level: number; // 1–5 (energy required)
  mood_fit: number;     // -2..+2 (emotional state it fits)
  estimated_time: number; // minutes
  score: number;
  final_score: number;
  completed: boolean;
  createdAt: Date;
  snooze_count: number;
}

// === 1. Helper: Linear interpolation ===
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

// === 2. Dynamic Weights Calculation ===
export function dynamicWeights(state: UserState): Weights {
  // Normalize values to 0..1
  const e = (state.energy - 1) / 4;
  const m = (state.mood + 2) / 4;
  const s = (state.stress + 2) / 4;

  return {
    Wreward: lerp(0.8, 1.2, m),
    Wpressure: lerp(0.6, 0.9, s),
    Wenergy: lerp(1.4, 0.6, e),
    Wurgency: 1.0
  };
}

// === 3. Task Scoring ===
export function scoreTask(
  task: TaskData,
  weights: Weights,
  user: UserState,
  availableTime: number
): number {
  // Base weighted score
  task.score =
    weights.Wreward * task.reward +
    weights.Wpressure * task.pressure +
    weights.Wurgency * task.urgency;

  // State-based modifiers (alignment)
  const F_energy = 1 - Math.abs(task.energy_level - user.energy) / 5;
  const F_mood = 1 - Math.abs(task.mood_fit - user.mood) / 4;
  const F_time = Math.min(1, availableTime / task.estimated_time);

  // Final composite score
  task.final_score = task.score * F_energy * F_mood * F_time;
  return task.final_score;
}

// === 4. Block Length Calculation ===
export function blockLength(energy: number, mood: number): number {
  const baseLengths = [0, 18, 28, 45, 65, 75]; // index 1–5
  const tweak = mood <= -1 ? -8 : mood >= 1 ? 8 : 0;
  return Math.max(10, baseLengths[energy] + tweak);
}

// === 5. Sort Tasks by Priority ===
export function sortTasksByPriority(
  tasks: TaskData[],
  userState: UserState,
  availableTime: number
): TaskData[] {
  const weights = dynamicWeights(userState);
  
  // Score all tasks
  tasks.forEach(task => {
    if (!task.completed) {
      scoreTask(task, weights, userState, availableTime);
    }
  });

  // Sort by final_score (highest first)
  return [...tasks].sort((a, b) => {
    if (a.completed && !b.completed) return 1;
    if (!a.completed && b.completed) return -1;
    if (a.completed && b.completed) return 0;
    return b.final_score - a.final_score;
  });
}
