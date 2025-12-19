import type { Action } from "../reducer/types";

type Props = {
  enabled: boolean;
  dispatch: React.Dispatch<Action>;
};

export function Controls({ enabled, dispatch }: Props) {
  return (
    <>
      <button onClick={() => dispatch({ type: "increment" })}>+</button>
      <button onClick={() => dispatch({ type: "decrement" })}>-</button>
      <button onClick={() => dispatch({ type: "undo" })}>Undo</button>
      <button onClick={() => dispatch({ type: "toggle" })}>
        {enabled ? "Disable" : "Enable"}
      </button>
    </>
  );
}
