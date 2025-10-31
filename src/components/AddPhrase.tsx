import { useState } from "react";
import type { FormEvent } from "react";
import { useDispatch } from "react-redux";
import { addPhrase } from "../redux/phrasesSlice";
import type { AppDispatch } from "../redux/store";
import TextInput from "./ui/TextInput";
import { Plus } from "lucide-react";
import Button from "./ui/Button";

interface AddPhraseProps {
  onAdd?: () => void;
}

export default function AddPhrase({ onAdd }: AddPhraseProps) {
  const [text, setText] = useState<string>("");

  // Tipamos correctamente el dispatch
  const dispatch = useDispatch<AppDispatch>();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch(addPhrase(trimmed));
    setText("");
    // notify parent that a phrase was added so it can clear the search
    onAdd?.();
  };

  return (
    <form onSubmit={submit} className="flex gap-2 w-full">
      <TextInput
        value={text}
        onChange={setText}
        placeholder="Agregar una frase..."
        ariaLabel="Agregar frase"
      />
      <Button
        type="submit"
        variant="primary"
        icon={<Plus className="w-5 h-5" />}
      >
        Agregar
      </Button>
    </form>
  );
}
