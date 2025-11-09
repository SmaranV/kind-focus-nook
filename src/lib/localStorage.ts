import { TaskData } from "./taskAlgorithm";
import { UserState } from "./taskAlgorithm";

const TASKS_KEY = "gentle_task_helper_tasks";
const USER_STATE_KEY = "gentle_task_helper_user_state";

export function loadTasks(): TaskData[] {
  try {
    const stored = localStorage.getItem(TASKS_KEY);
    if (!stored) return [];
    
    const tasks = JSON.parse(stored);
    // Convert date strings back to Date objects
    return tasks.map((task: any) => ({
      ...task,
      createdAt: new Date(task.createdAt)
    }));
  } catch (error) {
    console.error("Error loading tasks from localStorage:", error);
    return [];
  }
}

export function saveTasks(tasks: TaskData[]): void {
  try {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Error saving tasks to localStorage:", error);
  }
}

export function loadUserState(): UserState | null {
  try {
    const stored = localStorage.getItem(USER_STATE_KEY);
    if (!stored) return null;
    return JSON.parse(stored);
  } catch (error) {
    console.error("Error loading user state from localStorage:", error);
    return null;
  }
}

export function saveUserState(state: UserState): void {
  try {
    localStorage.setItem(USER_STATE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Error saving user state to localStorage:", error);
  }
}
