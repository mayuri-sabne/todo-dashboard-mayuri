type Props = {
  status: string;
  priority: string;
  sortBy: string;
  setStatus: (v: string) => void;
  setPriority: (v: string) => void;
  setSortBy: (v: string) => void;
};

export default function FilterBar({
  status,
  priority,
  sortBy,
  setStatus,
  setPriority,
  setSortBy,
}: Props) {
  return (
    <div className="filter-bar">
      <select className="filter-space" value={status} onChange={(e) => setStatus(e.target.value)}>
        <option value="">All Status</option>
        <option>Todo</option>
        <option>In Progress</option>
        <option>Done</option>
      </select>

      <select className="filter-space" value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="">All Priority</option>
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      {/* sort dropdown */}
      <select className="filter-space"  value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
        <option value="">No Sort</option>
        <option value="due">Due Date</option>
        <option value="priority">Priority</option>
      </select>
    </div>
  );
}
