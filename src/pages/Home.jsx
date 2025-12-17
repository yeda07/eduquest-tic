import { Link } from "react-router-dom";
import { loadState } from "../utils/storage";
import ProgressBar from "../components/ProgressBar";
import Badge from "../components/Badge";

export default function Home() {
  const state = loadState();

  return (
    <div className="dashboard">
      <h1>📊 Dashboard del Estudiante</h1>

      <div className="card">
        <p><b>Nombre:</b> {state.user.name}</p>
        <p><b>Grado:</b> {state.user.grade}</p>
        <ProgressBar value={state.progress.score} max={500} />
      </div>

      <div className="card">
        <h3>🏆 Insignias</h3>
        {state.progress.badges.length === 0
          ? <p>Sin insignias aún</p>
          : state.progress.badges.map((b, i) => (
              <Badge key={i} text={b} />
            ))}
      </div>

      <Link className="btn" to="/levels">Ir a los módulos</Link>
    </div>
  );
}
