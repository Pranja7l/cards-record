import { Input } from "@/components/ui/input";

export default function RoundInput({
  value,
  onChange,
  placeholder,
}: {
  value: number;
  onChange: (val: number) => void;
  placeholder: string;
}) {
  return (
    <Input
      type="number"
      min={0}
      max={10}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      placeholder={placeholder}
      className="w-16 text-center"
    />
  );
}
