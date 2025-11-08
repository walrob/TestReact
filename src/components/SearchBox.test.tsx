import { render, fireEvent, act } from "@testing-library/react";
import SearchBox from "./SearchBox";

describe("SearchBox", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it("should not trigger onChange for empty input", () => {
    const onChange = jest.fn();
    const { getByRole } = render(
      <SearchBox value={null} onChange={onChange} minLength={2} />
    );

    const input = getByRole("textbox", { name: /buscar frases/i });

    // Empty
    fireEvent.change(input, { target: { value: "" } });

    // Whitespace
    fireEvent.change(input, { target: { value: "   " } });

    act(() => jest.runAllTimers());

    expect(onChange).not.toHaveBeenCalled();
  });

  it("should not trigger onChange for input shorter than minLength", () => {
    const onChange = jest.fn();
    const { getByRole } = render(
      <SearchBox value={null} onChange={onChange} minLength={2} />
    );

    const input = getByRole("textbox", { name: /buscar frases/i });

    fireEvent.change(input, { target: { value: "a" } });

    act(() => {
      jest.runAllTimers();
    });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("should debounce valid input changes", () => {
    const onChange = jest.fn();
    const { getByRole } = render(
      <SearchBox
        value={null}
        onChange={onChange}
        minLength={2}
        debounceMs={500}
      />
    );

    const input = getByRole("textbox", { name: /buscar frases/i });

    fireEvent.change(input, { target: { value: "test" } });

    expect(onChange).not.toHaveBeenCalledWith("test");

    // Time debounce
    act(() => {
      jest.advanceTimersByTime(500);
    });

    expect(onChange).toHaveBeenCalledWith("test");
  });

  it("should handle special characters correctly", () => {
    const onChange = jest.fn();
    const { getByRole } = render(
      <SearchBox value={null} onChange={onChange} minLength={2} />
    );

    const input = getByRole("textbox", { name: /buscar frases/i });

    const specialChars = ".*+?^${}()|[]\\";
    fireEvent.change(input, { target: { value: specialChars } });

    act(() => {
      jest.runAllTimers();
    });

    expect(onChange).toHaveBeenCalledWith(specialChars);
  });

  it("should trim input before evaluation", () => {
    const onChange = jest.fn();
    const { getByRole } = render(
      <SearchBox value={null} onChange={onChange} minLength={2} />
    );

    const input = getByRole("textbox", { name: /buscar frases/i });

    fireEvent.change(input, { target: { value: "  test  " } });

    act(() => {
      jest.runAllTimers();
    });

    expect(onChange).toHaveBeenCalledWith("test");
  });

  it("should handle rapid input changes", () => {
    const onChange = jest.fn();
    const { getByRole } = render(
      <SearchBox
        value={null}
        onChange={onChange}
        minLength={2}
        debounceMs={500}
      />
    );

    const input = getByRole("textbox", { name: /buscar frases/i });

    // Rapid changes
    fireEvent.change(input, { target: { value: "t" } });
    fireEvent.change(input, { target: { value: "te" } });
    fireEvent.change(input, { target: { value: "tes" } });
    fireEvent.change(input, { target: { value: "test" } });

    act(() => {
      jest.runAllTimers();
    });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("test");
  });
});
