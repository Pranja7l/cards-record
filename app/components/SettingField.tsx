import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

interface SettingFieldProps {
  label: string;
  value: number;
  onChange: (v: string) => void;
}

export default function SettingField({
  label,
  value,
  onChange,
}: SettingFieldProps) {
  return (
    <div className="flex flex-col">
      <Label>{label}</Label>
      <Input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
