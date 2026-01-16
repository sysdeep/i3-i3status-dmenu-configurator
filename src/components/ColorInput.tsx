type Props = {
  value: string;
  onChange: (v: string) => void;
};

export default function ColorInput({ value, onChange }: Props) {
  return <input type='color' className='jscolor' value={value} onChange={(e) => onChange(e.target.value)} />;
}
