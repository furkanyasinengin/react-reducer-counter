import type { Action, State } from "./types";

export const initialState: State = {
  count: 0,
  enabled: true,
  history: [],
};

export function counterReducer(state: State, action: Action): State {
  switch (action.type) {
    case "increment":
      if (!state.enabled) return state;
      return {
        ...state,
        history: [...state.history, state.count],
        count: state.count + 1,
      };
    case "decrement":
      if (!state.enabled) return state;
      return {
        ...state,
        history: [...state.history, state.count],
        count: state.count - 1,
      };
    case "toggle":
      return { ...state, enabled: !state.enabled };
    case "undo":
      if (state.history.length === 0) return state;
      return {
        ...state,
        history: state.history.slice(0, -1),
        count: state.history[state.history.length - 1],
      };
    default:
      return state;
  }
}
