import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <h1 className="title">Counter Application</h1>
      <div className="counter-box">
        <h2 className="count">{count}</h2>
        <div className="buttons">
          <button onClick={() => setCount(count + 1)} className="btn increment">
            Increment
          </button>
          <button onClick={() => setCount(count - 1)} className="btn decrement">
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
