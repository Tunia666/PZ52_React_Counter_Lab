import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount((prev) => Math.min(10, prev + 1));
  };

  const increaseTwo = () => {
    setCount((prev) => Math.min(10, prev + 2));
  };

  const decrease = () => {
    setCount((prev) => Math.max(0, prev - 1));
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <section className="panel" style={{ maxWidth: 600 }}>
      <h2>Счётчик</h2>
      <div className="counter" aria-live="polite">
        {count}
      </div>
      <div className="toolbar">
        <button onClick={decrease} disabled={count === 0}>
          −1
        </button>
        <button onClick={increase} disabled={count === 10}>
          +1
        </button>
        <button onClick={increaseTwo} disabled={count === 10}>
          +2
        </button>
        <button className="secondary" onClick={reset} disabled={count === 0}>
          Сброс
        </button>
      </div>
      {count === 10 && <p className="status">Достигнут максимум</p>}
      <p className="status">Допустимый диапазон: 0–10</p>
    </section>
  );
}
