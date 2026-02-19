import type { Task } from "../../types/task";
import Button from "../common/Button";

type Props = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
};

export default function TaskItem({ task, onEdit, onDelete }: Props) {
  return (
    <div className="task-item">
      {/* HEADER */}
      <div className="task-header">
        <h4>{task.title}</h4>

        <span className={`priority-badge ${task.priority.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      {/* BODY */}
      <div className="task-body">
        <div className="task-meta">
          <span className="status">{task.status}</span>
          <span className="due">Due: {task.dueDate}</span>
        </div>

        <div className="created">
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </div>
      </div>

      {/* FOOTER */}
      <div className="task-footer">
        <Button text="Edit" onClick={() => onEdit(task)} />
        <Button text="Delete" onClick={() => onDelete(task.id)} />
      </div>
    </div>
  );
}
