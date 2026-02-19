import { useEffect, useState } from "react";
import { loadTasks, saveTasks } from "./utils/storage";
import DashboardPage from "./pages/DashboardPage";
import type { Task } from "./types/task";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage once
  useEffect(() => {
    const stored = loadTasks();
    setTasks(stored);
    setLoaded(true);
  }, []);

  // Save only AFTER loading finished
  useEffect(() => {
    if (loaded) {
      saveTasks(tasks);
    }
  }, [tasks, loaded]);

  return <DashboardPage tasks={tasks} setTasks={setTasks} />;
}
