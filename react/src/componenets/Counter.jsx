import React, { useState } from "react";
import "./Counter.css";

function Counter() {
  const [count, setCount] = useState(0);  

  return (
    <div className="counter">
      
      <div className="count-circle">{count}</div>

      <div className="buttons">
        <button className="increase" onClick={() => setCount(count + 1)}>
          + Increase
        </button>

        <button className="decrease" onClick={() => setCount(count - 1)}>
          - Decrease
        </button>

        <button className="reset" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>

    </div>
  );
}

export default Counter;