import { Link } from "react-router-dom";
import { levels } from "../data/levels";
import { loadState } from "../utils/storage";

export default function Levels() {
  const state = loadState();

  return (
    <div className="dashboard">
      <h1>📚 Módulos</h1>

      {levels.map(level => {
        const unlocked = state.progress.unlockedLevels.includes(level.id);

        return (
          <div key={level.id} className="card">
            <h2>{level.title}</h2>
            <p>{level.description}</p>

            {unlocked
              ? <Link className="btn" to={`/levels/${level.id}`}>Ingresar</Link>
              : <p>🔒 Bloqueado</p>}
          </div>
        );
      })}
    </div>
  );
}
