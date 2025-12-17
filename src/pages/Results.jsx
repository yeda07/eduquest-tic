import { loadState } from "../utils/storage";
import { Link } from "react-router-dom";

export default function Results() {
  const state = loadState();

  return (
    <div className="dashboard">
      <h1>📊 Resultados de Evaluación</h1>

      <p><b>Puntaje acumulado:</b> {state.progress.score}</p>
      <p><b>Insignias logradas:</b> {state.progress.badges.length}</p>

      <Link className="btn" to="/levels">Continuar aprendizaje</Link>
      <Link className="btn" to="/">Volver al dashboard</Link>
    </div>
  );
}
