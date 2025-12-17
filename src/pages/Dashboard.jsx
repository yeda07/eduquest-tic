import { loadState } from "../utils/storage";
import ProgressBar from "../components/ProgressBar";
import Badge from "../components/Badge";
import StatCard from "../components/StatCard";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const state = loadState();
  const { score, badges, unlockedLevels } = state.progress;

  return (
    <div className="dashboard">
      <h1>📊 Panel del Estudiante</h1>

      <div className="stats">
        <StatCard title="Puntaje" value={score} />
        <StatCard title="Niveles desbloqueados" value={unlockedLevels.length} />
        <StatCard title="Insignias" value={badges.length} />
      </div>

      <ProgressBar progress={(unlockedLevels.length / 5) * 100} />

      <h3>🎖️ Logros</h3>
      <div className="badges">
        {badges.map((b, i) => <Badge key={i} text={b} />)}
      </div>

      <Link className="btn" to="/levels">Ir a módulos</Link>
    </div>
  );
}
