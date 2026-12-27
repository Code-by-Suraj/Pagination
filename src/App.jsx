import Pagination from "./components/Pagination/Pagination";
import "./App.css";

export default function App() {
  return (
    <>
      <header className="app-header">
        <h1>Student Pagination</h1>
        <p>Client-side pagination over a student list</p>
      </header>
      <main className="page">
        <Pagination />
      </main>
    </>
  );
}
