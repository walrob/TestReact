import type { FC, ChangeEvent, Ref } from "react";

export interface TextInputProps {
  // value may be null when the parent wants to clear the filter
  ref?: Ref<HTMLInputElement> | undefined;
  value: string | null;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  ariaLabel?: string;
  className?: string;
}

const TextInput: FC<TextInputProps> = ({
  ref,
  value,
  onChange,
  placeholder = "",
  type = "text",
  ariaLabel,
  className = "",
}) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <input
      ref={ref}
      type={type}
      // coerce null -> empty string so React input doesn't complain
      value={value ?? ""}
      onChange={handleChange}
      placeholder={placeholder}
      aria-label={ariaLabel}
      className={`flex-1 px-3 py-2 rounded border border-slate-300 focus:border-indigo-500 focus:ring focus:ring-indigo-200/40 outline-none transition ${className}`}
    />
  );
};

export default TextInput;
