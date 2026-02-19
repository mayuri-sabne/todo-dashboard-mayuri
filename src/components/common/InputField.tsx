type Props = {
  label: string;
  value: string;
  onChange: (v: string) => void;
};

export default function InputField({ label, value, onChange }: Props) {
  return (
    <div className="field">
      <label>{label}</label>
      <input
        value={value}
        placeholder="Add Task"
        onChange={(e) => onChange(e.target.value)}
        required
      />
    </div>
  );
}
