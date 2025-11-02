import phrasesReducer, {
  addPhrase,
  removePhrase,
  type PhrasesState,
} from "./phrasesSlice";

describe("phrases reducer", () => {
  const initialState: PhrasesState = {
    items: [],
  };

  it("should handle initial state", () => {
    expect(phrasesReducer(undefined, { type: "unknown" })).toEqual({
      items: [],
    });
  });

  it("should handle addPhrase", () => {
    const actual = phrasesReducer(initialState, addPhrase("Nueva frase"));
    expect(actual.items).toHaveLength(1);
    expect(actual.items[0].text).toBe("Nueva frase");
    expect(actual.items[0].id).toBeDefined();
  });

  it("should handle removePhrase", () => {
    const stateWithPhrase = phrasesReducer(initialState, addPhrase("Test"));
    const phraseId = stateWithPhrase.items[0].id;

    const actual = phrasesReducer(stateWithPhrase, removePhrase(phraseId));
    expect(actual.items).toHaveLength(0);
  });
});
