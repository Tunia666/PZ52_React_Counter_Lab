import Counter from "./components/Counter.jsx";
export default function App() {
  return (
    <main className="shell">
      <p className="eyebrow">useState</p>
      <h1>Counter Lab</h1>
      <p className="lead">Управляйте числом от 0 до 10.</p>
      <Counter />
    </main>
  );
}