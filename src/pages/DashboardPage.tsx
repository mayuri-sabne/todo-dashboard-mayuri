import { useState } from "react";
import TaskForm from "../components/tasks/TaskForm";
import TaskList from "../components/tasks/TaskList";
import FilterBar from "../components/filters/FilterBar";
import AnalyticsPanel from "../components/analytics/AnalyticsPanel";
import type { Task } from "../types/task";

type Props = {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};

export default function DashboardPage({ tasks, setTasks }: Props) {
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [statusFilter, setStatusFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [sortBy, setSortBy] = useState("");

  const handleSave = (task: Task) => {
    setTasks((prev) => {
      const exists = prev.find((t) => t.id === task.id);
      if (exists) {
        return prev.map((t) => (t.id === task.id ? task : t));
      }
      return [...prev, task];
    });
    setEditingTask(null);
  };

  const handleDelete = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const filtered = tasks.filter((t) => {
    return (
      (!statusFilter || t.status === statusFilter) &&
      (!priorityFilter || t.priority === priorityFilter)
    );
  });

  let displayed = [...filtered];

  if (sortBy === "due") {
    displayed.sort(
      (a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
    );
  }

  if (sortBy === "priority") {
    const order = { High: 1, Medium: 2, Low: 3 };
    displayed.sort((a, b) => order[a.priority] - order[b.priority]);
  }

 return (
  <div className="container">
<h1 className="dashboard-title">My Todo Dashboard</h1>

    <div className="dashboard-layout">
      
      {/* LEFT SIDE */}
      <div className="left-panel">
        <TaskForm
          onSave={handleSave}
          editingTask={editingTask}
          cancelEdit={() => setEditingTask(null)}
        />

        <FilterBar
          status={statusFilter}
          priority={priorityFilter}
          sortBy={sortBy}
          setStatus={setStatusFilter}
          setPriority={setPriorityFilter}
          setSortBy={setSortBy}
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="right-panel">
        <AnalyticsPanel tasks={tasks} />

        <TaskList
          tasks={displayed}
          onEdit={(t) => setEditingTask(t)}
          onDelete={handleDelete}
        />
      </div>

    </div>
  </div>
);

}
