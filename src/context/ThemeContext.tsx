import { createContext, useState } from "react";
import type { ReactNode, FC } from "react";

// Tipado del contexto
interface ThemeContextType {
  theme: "light" | "dark";
  toggle: () => void;
}

// Valor por defecto
const defaultContext: ThemeContextType = {
  theme: "light",
  toggle: () => {},
};

// Crear contexto tipado
export const ThemeContext = createContext<ThemeContextType>(defaultContext);

// Props del provider
interface ThemeProviderProps {
  children: ReactNode;
}

// Provider tipado
export const ThemeProvider: FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
};
