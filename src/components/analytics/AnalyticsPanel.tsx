import type { Task } from "../../types/task";
import { getAnalytics } from "../../utils/analytics";
import AnalyticsCard from "./AnalyticsCard";

type Props = {
  tasks: Task[];
};

export default function AnalyticsPanel({ tasks }: Props) {
  const data = getAnalytics(tasks);

  return (
    <div className="analytics">
      <AnalyticsCard label="Total Tasks" value={data.total} />
      <AnalyticsCard label="Completed" value={data.completed} />
      <AnalyticsCard label="Overdue" value={data.overdue} />
      <AnalyticsCard label="Completion %" value={data.completionRate + "%"} />
      <AnalyticsCard label="Common Priority" value={data.commonPriority} />
    </div>
  );
}
