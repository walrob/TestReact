// src/redux/store.ts
import { configureStore } from "@reduxjs/toolkit";
import phrasesReducer from "./phrasesSlice";

const store = configureStore({
  reducer: {
    phrases: phrasesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
