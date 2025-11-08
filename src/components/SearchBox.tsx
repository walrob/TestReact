import { useEffect, useState, type FC } from "react";
import { useDebounce } from "use-debounce";
import TextInput from "./ui/TextInput";

// Tipado de props
interface SearchBoxProps {
  value: string | null;
  onChange: (value: string | null) => void;
  minLength?: number;
  debounceMs?: number;
}

const SearchBox: FC<SearchBoxProps> = ({
  value,
  onChange,
  minLength = 2,
  debounceMs = 500,
}) => {
  const [inputValue, setInputValue] = useState<string>(value ?? "");
  const [debouncedValue] = useDebounce(inputValue, debounceMs);

  useEffect(() => {
    setInputValue(value ?? "");
  }, [value]);

  useEffect(() => {
    const trimmed = debouncedValue.trim();
    const newValue = trimmed.length >= minLength ? trimmed : null;
    if (newValue === value) return;
    onChange(newValue);
  }, [debouncedValue, minLength, onChange]);

  return (
    <TextInput
      value={inputValue}
      onChange={setInputValue}
      placeholder="Buscar frases..."
      ariaLabel="Buscar frases"
    />
  );
};

export default SearchBox;
