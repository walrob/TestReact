import { render } from "@testing-library/react";
import { screen } from "@testing-library/dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import phrasesReducer from "../redux/phrasesSlice";
import CardGrid from "./CardGrid";
import userEvent from "@testing-library/user-event";

const mockPhrases = [
  { id: "1", text: "Primera frase" },
  { id: "2", text: "Segunda frase" },
];

describe("CardGrid", () => {
  const store = configureStore({
    reducer: {
      phrases: phrasesReducer,
    },
  });

  const renderComponent = (props = {}) => {
    return render(
      <Provider store={store}>
        <CardGrid phrases={[]} onDelete={() => {}} {...props} />
      </Provider>
    );
  };

  it("should render empty state message when no phrases", () => {
    renderComponent();
    expect(screen.getByText("No hay frases aún.")).toBeInTheDocument();
  });

  it("should render all phrases", () => {
    renderComponent({ phrases: mockPhrases });

    mockPhrases.forEach((phrase) => {
      expect(screen.getByText(phrase.text)).toBeInTheDocument();
    });
  });

  it("should call onDelete when delete button is clicked and confirmed", async () => {
    const onDelete = jest.fn();
    const user = userEvent.setup();

    renderComponent({ phrases: mockPhrases, onDelete });

    const deleteButtons = screen.getAllByRole("button", { name: /eliminar/i });
    await user.click(deleteButtons[0]);

    await user.click(screen.getByRole("button", { name: /confirmar/i }));

    expect(onDelete).toHaveBeenCalledWith(mockPhrases[0].id);
  });

  it("should not call onDelete when deletion is cancelled", async () => {
    const onDelete = jest.fn();
    const user = userEvent.setup();

    renderComponent({ phrases: mockPhrases, onDelete });

    const deleteButtons = screen.getAllByRole("button", { name: /eliminar/i });
    await user.click(deleteButtons[0]);

    await user.click(screen.getByRole("button", { name: /cancelar/i }));

    expect(onDelete).not.toHaveBeenCalled();
  });
});
