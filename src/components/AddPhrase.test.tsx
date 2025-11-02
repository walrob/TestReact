import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import phrasesReducer from "../redux/phrasesSlice";
import AddPhrase from "./AddPhrase";

describe("AddPhrase", () => {
  const store = configureStore({
    reducer: {
      phrases: phrasesReducer,
    },
  });

  const renderComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <AddPhrase {...props} />
      </Provider>
    );
  };

  it("should render input and button", () => {
    renderComponent();

    expect(
      screen.getByPlaceholderText("Agregar una frase...")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /agregar/i })
    ).toBeInTheDocument();
  });

  it("should add phrase when form is submitted", () => {
    const onAdd = jest.fn();
    renderComponent({ onAdd });

    const input = screen.getByPlaceholderText("Agregar una frase...");
    const form = input.closest("form")!;

    fireEvent.change(input, { target: { value: "Nueva frase de prueba" } });
    fireEvent.submit(form);

    expect(input).toHaveValue("");
    expect(onAdd).toHaveBeenCalled();
  });

  it("should not add empty phrases", () => {
    const onAdd = jest.fn();
    renderComponent({ onAdd });

    const input = screen.getByPlaceholderText("Agregar una frase...");
    const form = input.closest("form")!;

    fireEvent.change(input, { target: { value: "   " } });
    fireEvent.submit(form);

    expect(onAdd).not.toHaveBeenCalled();
  });
});
