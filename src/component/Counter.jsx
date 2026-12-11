
import React, { useReducer } from "react";

// 1. Initial State
const initialState = {
  count: 0
};

// 2. Reducer Function
function reducer(state, action) {

  switch (action.type) {

    case "increment":
      return {
        ...state,
        count: state.count + 1
      };

    case "decrement":
      return {
        ...state,
        count: state.count - 1
      };

    case "reset":
      return initialState;

    default:
      return state;
  }
}

function Counter() {

  // 3. useReducer
  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div>
      <h2>useReducer Counter</h2>

      <h3>Count: {state.count}</h3>

      <button onClick={() => dispatch({ type: "increment" })}>
        Increment
      </button>

      <button onClick={() => dispatch({ type: "decrement" })}>
        Decrement
      </button>

      <button onClick={() => dispatch({ type: "reset" })}>
        Reset
      </button>
    </div>
  );
}

export default Counter;
