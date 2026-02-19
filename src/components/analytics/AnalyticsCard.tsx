type Props = {
  label: string;
  value: string | number;
};

export default function AnalyticsCard({ label, value }: Props) {
  return (
    <div className="card">
      <h3>{value}</h3>
      <p>{label}</p>
    </div>
  );
}
