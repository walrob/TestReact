import { createSlice, nanoid } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

// Tipo de una frase
export interface Phrase {
  id: string;
  text: string;
  createdAt: number;
}

// Estado del slice
export interface PhrasesState {
  items: Phrase[];
}

// Estado inicial
const initialState: PhrasesState = {
  items: [],
};

export const phrasesSlice = createSlice({
  name: "phrases",
  initialState,
  reducers: {
    addPhrase: {
      // Reducer tipado correctamente
      reducer(state: PhrasesState, action: PayloadAction<Phrase>) {
        state.items.unshift(action.payload);
      },
      prepare(text: string) {
        return {
          payload: {
            id: nanoid(),
            text,
            createdAt: Date.now(),
          } as Phrase,
        };
      },
    },
    removePhrase(state: PhrasesState, action: PayloadAction<string>) {
      state.items = state.items.filter((p) => p.id !== action.payload);
    },
  },
});

export const { addPhrase, removePhrase } = phrasesSlice.actions;
export default phrasesSlice.reducer;
