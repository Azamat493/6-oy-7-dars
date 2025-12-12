import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "./store/counterSlice";
import "./index.css";

function Counter() {
  const value = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="counter-box">
      <h2 className="counter-number">{value}</h2>

      <div className="btn-group">
        <button className="btn plus" onClick={() => dispatch(increment())}>
          +
        </button>

        <button
          className={`btn minus ${value === 0 ? "disabled" : ""}`}
          onClick={() => dispatch(decrement())}
          disabled={value === 0}
        >
          –
        </button>
      </div>
    </div>
  );
}

export default Counter;
