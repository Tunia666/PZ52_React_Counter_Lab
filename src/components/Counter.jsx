import { useState } from "react";
export default function Counter() {
  const [count, setCount] = useState(0);
  // TODO 1: реализуйте увеличение до 10
  const increase = () => setCount((previous) => Math.min(10, previous + 1));
  const irono = () => setCount((previous) => Math.min(10, previous + 2));
  // TODO 2: реализуйте уменьшение не ниже 0
  const decrease = () => setCount((previous)=> Math.max(0, previous -1));
  
  // TODO 3: реализуйте сброс
  const reset = () => setCount(0);
  return (
    <section className="panel" style={{ maxWidth: 600 }}>
      <h2>Счётчик</h2>
      <div className="counter" aria-live="polite">
        {count}
      </div>
      <div className="toolbar">
        {/* TODO 4: добавьте disabled при границах */}
        <button onClick={decrease} disabled={count === 0}>−1</button>
        <button onClick={increase} disabled={count === 10}>+1</button>
        <button onClick={irono} disabled={count === 10}>+2</button>
        <button className="secondary" onClick={reset}>
          Сброс
        </button>
      </div>
      {/* TODO 5: покажите сообщение при достижении 10 */}
      <p className="status">{count === 10 ? "А всеее, уже низя" : "Допустимый диапазон: 0–10"}</p>
    </section>
  );
}
