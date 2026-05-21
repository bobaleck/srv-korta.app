import { KortaInput } from "./KortaInput";

export function KortaDatePicker({ value, onChange, label = "Дата" }: { value: string; onChange: (value: string) => void; label?: string }) {
  return <KortaInput label={label} value={value} onChangeText={onChange} placeholder="YYYY-MM-DD" keyboardType="numbers-and-punctuation" />;
}
