import type { Task } from "../types/task";

export const getAnalytics = (tasks: Task[]) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.status === "Done").length;

  const overdue = tasks.filter(t => {
    return t.status !== "Done" && new Date(t.dueDate) < new Date();
  }).length;

  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const priorityCount: Record<string, number> = {};
  tasks.forEach(t => {
    priorityCount[t.priority] = (priorityCount[t.priority] || 0) + 1;
  });

  let commonPriority = "None";
  let max = 0;

  for (const p in priorityCount) {
    if (priorityCount[p] > max) {
      max = priorityCount[p];
      commonPriority = p;
    }
  }

  return { total, completed, overdue, completionRate, commonPriority };
};
