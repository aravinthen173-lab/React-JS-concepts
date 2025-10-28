import React, { useReducer } from 'react';

// Step 1: Define the initial state of the counter
const initialState = { count: 0 };

// Step 2: Create the reducer function
// This function takes the current state and an action as arguments,
// and returns a new state based on the action type.
function reducer(state, action) {
  switch (action.type) { // {Link: According to freeCodeCamp, conditional statements are used to check action types and perform specified operations that return new state values https://www.freecodecamp.org/news/react-usereducer-hook/}
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    case 'RESET':
      return initialState; // {Link: As per Medium, the 'reset' action reverts the counter to 0 https://medium.com/zestgeek/mastering-reacts-usereducer-hook-a-comprehensive-guide-with-examples-e48c2f306566}
    default:
      throw new Error(`Unknown action type: ${action.type}`);
  }
}

// Step 3: Create the Counter component
function Counter() {
  // useReducer returns the current state and a dispatch function
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>Count: {state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>Increment</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>Decrement</button>
      <button onClick={() => dispatch({ type: 'RESET' })}>Reset</button>
    </div>
  );
}

export default Counter;