import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <h2>EduQuest TIC</h2>
      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/dashboard">Estudiante</Link>
        <Link to="/teacher">Docente</Link>
      </nav>
    </header>
  );
}
