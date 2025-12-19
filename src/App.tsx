import { useReducer } from "react";
import { Controls } from "./components/Controls";
import { Counter } from "./components/Counter";
import { counterReducer, initialState } from "./reducer/counterReducer";
import "./App.css";

function App() {
  const [state, dispatch] = useReducer(counterReducer, initialState);
  return (
    <div>
      <Counter count={state.count} />
      <Controls enabled={state.enabled} dispatch={dispatch} />
    </div>
  );
}

export default App;
