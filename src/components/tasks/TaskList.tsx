import type { Task } from "../../types/task";
import TaskItem from "./TaskItem";

type Props = {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
};

export default function TaskList({ tasks, onEdit, onDelete }: Props) {
  if (tasks.length === 0) {
    return <p>No tasks</p>;
  }

  return (
    <div className="task-grid">
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}
