
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center">
      <div className="card shadow-lg border-0 rounded-4 p-4 text-center"
           style={{ width: "420px" }}>

        <div className="card-body">

          <h2 className="card-title text-primary fw-bold mb-4">
            Counter Application
          </h2>

          <div className="bg-light rounded-4 p-4 mb-4">
            <h1 className="display-3 fw-bold text-dark">
              {count}
            </h1>
            <p className="text-secondary mb-0">
              Current Count
            </p>
          </div>

          <div className="d-grid gap-3">

            <button
              className="btn btn-primary btn-lg"
              onClick={() => setCount(count + 1)}
            >
              + Increment
            </button>

            <button
              className="btn btn-danger btn-lg"
              onClick={() => setCount(count - 1)}
            >
              - Decrement
            </button>

            <button
              className="btn btn-success btn-lg"
              onClick={() => setCount(0)}
            >
              Reset
            </button>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Counter;
