export type State = {
  count: number;
  enabled: boolean;
  history: number[];
};

export type Action =
  | { type: "increment" }
  | { type: "decrement" }
  | { type: "toggle" }
  | { type: "undo" };
