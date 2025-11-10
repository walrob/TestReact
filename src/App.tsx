import {
  useState,
  useMemo,
  useCallback,
  useEffect,
  useDeferredValue,
} from "react";
import { removePhrase } from "./redux/phrasesSlice";
import AddPhrase from "./components/AddPhrase";
import SearchBox from "./components/SearchBox";
import CardGrid from "./components/CardGrid";
import { ThemeProvider } from "./context/ThemeContext";
import type { RootState } from "./redux/store";
import { useAppSelector, useAppDispatch } from "./redux/hooks";
import { ErrorBoundary } from "react-error-boundary";

export default function App() {
  const [query, setQuery] = useState<string | null>(null);
  const phrases = useAppSelector((state: RootState) => state.phrases.items);
  const dispatch = useAppDispatch();

  const deferredQuery = useDeferredValue(query);

  const searchRegex = useMemo(() => {
    const term = deferredQuery?.trim();
    if (!term) return null;
    return new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  }, [deferredQuery]);

  const filtered = useMemo(() => {
    if (!searchRegex) return phrases;
    return phrases.filter((p) => searchRegex.test(p.text));
  }, [phrases, searchRegex]);

  const handleDelete = useCallback(
    (id: string) => {
      dispatch(removePhrase(id));
    },
    [dispatch]
  );

  useEffect(() => {
    setQuery(null);
  }, [phrases.length]);

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 text-slate-800">
        {/* Header */}
        <header className="py-10 text-center border-b border-slate-200 bg-white/70 backdrop-blur-md shadow-sm">
          <h1 className="text-2xl mb-2 text-slate-800">
            Test Cards para SOOFT
          </h1>
          <p className="text-slate-500 text-base">Agrega frases y búscalas.</p>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          <div className="flex-1 max-w-5xl w-full mx-auto px-6 py-10 flex flex-col">
            {/* Top Actions */}
            <section className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
              <AddPhrase onAdd={() => setQuery(null)} />
              <SearchBox value={query} onChange={setQuery} />
            </section>

            {/* Cards Section */}
            <ErrorBoundary
              fallback={
                <div className="flex flex-col items-center justify-center h-full text-slate-400">
                  <p className="text-lg font-medium text-red-600">
                    Ocurrió un error al cargar.
                  </p>
                  <p className="text-sm mt-1">
                    Por favor, recargá la página o intentá nuevamente.
                  </p>
                </div>
              }
            >
              <section className="flex-1">
                {filtered.length > 0 ? (
                  <CardGrid phrases={filtered} onDelete={handleDelete} />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400">
                    <p className="text-lg font-medium">
                      No se encontraron frases
                    </p>
                    <p className="text-sm mt-1">
                      Agrega una nueva o cambia tu búsqueda.
                    </p>
                  </div>
                )}
              </section>
            </ErrorBoundary>
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-auto py-4 border-t border-slate-200 bg-white/60 backdrop-blur text-center text-sm text-slate-500">
          <p>
            © {new Date().getFullYear()} -{" "}
            <span className="font-semibold text-slate-700">Walter Robledo</span>
          </p>
        </footer>
      </div>
    </ThemeProvider>
  );
}
