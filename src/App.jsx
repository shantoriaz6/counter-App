import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { decrement } from "./Features/Counter/counterSlice";
import {
  increment,
  reset,
  incrementByAmount,
} from "./Features/Counter/counterSlice";
import { useState } from "react";

//step1:create a store
//step2: we have to wrap app component inside main.jsx by using provider as all the components including app either it is parent or child ,can use the store
//step3:create slice of ur features
//step4:register ur slice inside store

function App() {
  const [amount, setAmount] = useState();
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  function handleIncrementClick() {
    dispatch(increment());
  }
  function handleDecrementClick() {
    dispatch(decrement());
  }
  function handleResetClick() {
    dispatch(reset());
  }
  function handleIncrByAmntClick() {
    dispatch(incrementByAmount(Number(amount)));
  }

  return (
    <div className="container">
      <button className="increment" onClick={handleIncrementClick}>+</button>
      <p>count:{count}</p>
      <button className="decrement" onClick={handleDecrementClick}>-</button>
      <br />
      <button className="reset" onClick={handleResetClick}>Reset</button>
      <br />
      <input className="input"
        type="number"
        value={amount}
        placeholder="Enter Amount"
        onChange={(e) => setAmount(e.target.value)}
      />{" "}
      <br />
      <button className="amount" onClick={handleIncrByAmntClick}>IncByAmnt</button>
    </div>
  );
}

export default App;
