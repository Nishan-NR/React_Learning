import { useState } from "react";

function Counter() {
  const [counter, setCounter] = useState(0);

  const DecreptionCount = () => {
    setCounter(counter - 1);
  };

  const IncrementCount = () => {
    setCounter(counter + 1);
  };

  return (
    <>
      <h2>count : {counter}</h2>
      <button onClick={IncrementCount}>+</button>
      <button onClick={DecreptionCount}>-</button>
    </>
  );
}

export default Counter;
