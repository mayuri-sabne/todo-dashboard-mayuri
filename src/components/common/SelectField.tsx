type Props = {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
};

export default function SelectField({ label, value, options, onChange }: Props) {
  return (
    <div className="field">
      <label>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(o => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
