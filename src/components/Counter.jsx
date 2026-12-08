import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  // TODO 1: реализуйте увеличение до 10
  const increase = () => {
    setCount((prev) => Math.min(prev + 1, 10));
  };

  // Дополнительное задание: кнопка «+2» без превышения верхней границы
  const increaseByTwo = () => {
    setCount((prev) => Math.min(prev + 2, 10));
  };

  // TODO 2: реализуйте уменьшение не ниже 0
  const decrease = () => {
    setCount((prev) => Math.max(prev - 1, 0));
  };

  // TODO 3: реализуйте сброс
  const reset = () => {
    setCount(0);
  };

  return (
    <section className="panel" style={{ maxWidth: 600 }}>
      <h2>Счётчик</h2>
      <div className="counter" aria-live="polite">
        {count}
      </div>

      {/* TODO 5: покажите сообщение при достижении 10 */}
      {count === 10 && (
        <p className="status" style={{ fontWeight: "bold" }}>
          Достигнут максимум
        </p>
      )}

      <div className="toolbar">
        {/* TODO 4: добавьте disabled при границах */}
        <button onClick={decrease} disabled={count === 0}>
          -1
        </button>
        <button onClick={increase} disabled={count === 10}>
          +1
        </button>
        <button onClick={increaseByTwo} disabled={count >= 9}>
          +2
        </button>
        <button className="secondary" onClick={reset}>
          Сброс
        </button>
      </div>

      <p className="status">Допустимый диапазон: 0–10</p>
    </section>
  );
}
