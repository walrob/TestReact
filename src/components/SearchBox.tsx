import { useEffect, useRef, useState, type FC } from "react";
import { useDebounce } from "use-debounce";
import TextInput from "./ui/TextInput";
import { BrushCleaning } from "lucide-react";
import Button from "./ui/Button";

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
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setInputValue(value ?? "");
  }, [value]);

  useEffect(() => {
    const trimmed = debouncedValue.trim();
    const newValue = trimmed.length >= minLength ? trimmed : null;
    if (newValue === value) return;
    onChange(newValue);
  }, [debouncedValue, minLength, onChange]);

  const cleanSearch = () => {
    setInputValue("");
    inputRef.current?.focus();
  };

  return (
    <div className="flex gap-2">
      <TextInput
        ref={inputRef}
        value={inputValue}
        onChange={setInputValue}
        placeholder="Buscar frases..."
        ariaLabel="Buscar frases"
      />
      <Button
        variant="primary"
        icon={<BrushCleaning className="w-5 h-5" />}
        onClick={cleanSearch}
      />
    </div>
  );
};

export default SearchBox;
