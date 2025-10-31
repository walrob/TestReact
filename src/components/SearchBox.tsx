import type { FC } from "react";
import TextInput from "./ui/TextInput";

// Tipado de props
interface SearchBoxProps {
  // allow parent to set null to indicate "no filter"
  value: string | null;
  onChange: (value: string | null) => void;
}

const SearchBox: FC<SearchBoxProps> = ({ value, onChange }) => {
  // TextInput only emits string values, so bridge the types here
  const handleChange = (v: string) => onChange(v);

  return (
    <TextInput
      value={value}
      onChange={handleChange}
      placeholder="Buscar frases..."
      ariaLabel="Buscar frases"
    />
  );
};

export default SearchBox;
