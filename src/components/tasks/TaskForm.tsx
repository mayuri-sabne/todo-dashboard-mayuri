import { useState, useEffect, useRef } from "react";
import InputField from "../common/InputField";
import SelectField from "../common/SelectField";
import Button from "../common/Button";
import type { Priority, Status, Task } from "../../types/task";

type Props = {
  onSave: (task: Task) => void;
  editingTask: Task | null;
  cancelEdit: () => void;
};

export default function TaskForm({ onSave, editingTask, cancelEdit }: Props) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<Priority>("Low");
  const [status, setStatus] = useState<Status>("Todo");
  const [dueDate, setDueDate] = useState("");

  // reference to form for scrolling
  const formRef = useRef<HTMLFormElement | null>(null);

  // populate OR clear form when editingTask changes
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setPriority(editingTask.priority);
      setStatus(editingTask.status);
      setDueDate(editingTask.dueDate);

      // scroll to form
      setTimeout(() => {
        formRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 50);
    } else {
      // reset when cancel or after save
      setTitle("");
      setPriority("Low");
      setStatus("Todo");
      setDueDate("");
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !dueDate) {
      alert("Please fill all fields");
      return;
    }

    const task: Task = {
      id: editingTask ? editingTask.id : crypto.randomUUID(),
      title,
      priority,
      status,
      dueDate,
      createdAt: editingTask
        ? editingTask.createdAt
        : new Date().toISOString(),
    };

    onSave(task);
  };

  return (
    <form
      ref={formRef}
      className={`task-form ${editingTask ? "editing" : ""}`}
      onSubmit={handleSubmit}
    >
      <InputField label="Title" value={title} onChange={setTitle} />

      <SelectField
        label="Priority"
        value={priority}
        options={["Low", "Medium", "High"]}
        onChange={(v) => setPriority(v as Priority)}
      />

      <SelectField
        label="Status"
        value={status}
        options={["Todo", "In Progress", "Done"]}
        onChange={(v) => setStatus(v as Status)}
      />

      <div className="field">
        <label>Due Date</label>
        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>

      <div className="row">
        <Button text={editingTask ? "Update Task" : "Add Task"} type="submit" />

        {editingTask && (
          <Button
            text="Cancel"
            onClick={() => {
              cancelEdit(); // parent clears editingTask
            }}
          />
        )}
      </div>
    </form>
  );
}
