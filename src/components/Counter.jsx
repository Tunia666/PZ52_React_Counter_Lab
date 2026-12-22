import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);
  const increase = () => setCount((value) => Math.min(10, value + 1));
  const decrease = () => setCount((value) => Math.max(0, value - 1));
  const reset = () => setCount(0);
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
        <button className="secondary" onClick={reset}>
          Сброс
        </button>
      </div>
      {count === 10 ? (
        <p className="status">Достигнут максимум: 10</p>
      ) : (
        <p className="status">Допустимый диапазон: 0–10</p>
      )}
    </section>
  );
}
