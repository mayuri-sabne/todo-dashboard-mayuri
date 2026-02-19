import type { Task } from "../types/task";

const KEY = "tasks";

export const loadTasks = (): Task[] => {
  try {
    const data = localStorage.getItem(KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch {
    return [];
  }
};

export const saveTasks = (tasks: Task[]) => {
  localStorage.setItem(KEY, JSON.stringify(tasks));
};
