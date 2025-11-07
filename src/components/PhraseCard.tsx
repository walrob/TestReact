// import { useContext } from "react";
import type { FC } from "react";
import { Trash } from "lucide-react";
import Button from "./ui/Button";

// Tipado de la frase
export interface Phrase {
  id: string;
  text: string;
  createdAt: number;
}

// Props del componente
interface PhraseCardProps {
  phrase: Phrase;
  onDelete: (id: string) => void;
}

const PhraseCard: FC<PhraseCardProps> = ({ phrase, onDelete }) => {
  // Así se usaría el Context por ejemplo
  // const { theme } = useContext(ThemeContext);
  // theme === "dark" ? "text-white" : "text-slate-800"

  return (
    <div className="px-8 py-4 bg-white rounded-lg shadow-md h-full">
      <div className="flex items-center justify-between">
        <span className="text-sm font-light text-gray-600">
          {new Date(phrase.createdAt).toLocaleString("es-AR", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
            timeZone: "America/Argentina/Buenos_Aires",
          })}
        </span>
      </div>

      <div className="mt-2">
        <p
          className="mt-2 text-gray-600 line-clamp-3 break-words"
          style={{
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
          title={phrase.text}
        >
          {phrase.text}
        </p>
      </div>

      <div className="flex items-center justify-between mt-4">
        <Button
          onClick={() => onDelete(phrase.id)}
          variant="danger"
          icon={<Trash className="w-3 h-3" />}
        >
          Eliminar
        </Button>
      </div>
    </div>
  );
};

export default PhraseCard;
