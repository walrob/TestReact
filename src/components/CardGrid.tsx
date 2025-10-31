import { useState, type FC } from "react";
import PhraseCard from "./PhraseCard";
import type { Phrase } from "./PhraseCard";
import withBorder from "../hoc/withBorder";
import ConfirmModal from "./ui/ConfirmModal";

// Componente envuelto con HOC
const BorderedPhraseCard = withBorder(PhraseCard);

// Props del CardGrid
interface CardGridProps {
  phrases: Phrase[];
  onDelete: (id: string) => void;
}

const CardGrid: FC<CardGridProps> = ({ phrases, onDelete }) => {
  const [phraseToDelete, setPhraseToDelete] = useState<Phrase | null>(null);

  if (!phrases.length)
    return <div className="text-center text-slate-500">No hay frases aún.</div>;

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {phrases.map((phrase) => (
          <BorderedPhraseCard
            key={phrase.id}
            phrase={phrase}
            onDelete={() => setPhraseToDelete(phrase)}
          />
        ))}
      </div>

      <ConfirmModal
        isOpen={phraseToDelete !== null}
        onClose={() => setPhraseToDelete(null)}
        onConfirm={() => {
          if (phraseToDelete) {
            onDelete(phraseToDelete.id);
            setPhraseToDelete(null);
          }
        }}
        title="Eliminar frase"
        message={
          phraseToDelete
            ? `¿Estás seguro de que deseas eliminar la frase "${phraseToDelete.text}"?`
            : ""
        }
        confirmText="Eliminar"
        cancelText="Cancelar"
      />
    </>
  );
};

export default CardGrid;
