import { useSelector, useDispatch } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { RootState, AppDispatch } from "./store";

// Hook tipado para usar useSelector
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// Hook tipado para usar useDispatch
export const useAppDispatch = () => useDispatch<AppDispatch>();
