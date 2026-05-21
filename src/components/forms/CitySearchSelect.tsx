import { KortaSelect } from "@/src/components/ui/KortaSelect";
import { russianCities } from "@/src/constants/cities";

export function CitySearchSelect({ value, onChange, includeRussia = true }: { value: string; onChange: (value: string) => void; includeRussia?: boolean }) {
  return <KortaSelect label="Город" value={value} onChange={onChange} options={includeRussia ? russianCities : russianCities.filter((city) => city !== "Россия")} />;
}
