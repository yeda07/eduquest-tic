import { loadState } from "../utils/storage";
import StatCard from "../components/StatCard";

export default function TeacherDashboard() {
  const state = loadState();
  const { score, badges, unlockedLevels } = state.progress;

  return (
    <div className="dashboard">
      <h1>👩‍🏫 Panel Docente</h1>
      <p>Seguimiento académico del estudiante</p>

      <div className="stats">
        <StatCard title="Puntaje acumulado" value={score} />
        <StatCard title="Módulos aprobados" value={unlockedLevels.length - 1} />
        <StatCard title="Insignias logradas" value={badges.length} />
      </div>

      <h3>📈 Interpretación pedagógica</h3>
      <ul>
        <li>
          {score >= 100
            ? "🟢 Buen desempeño general."
            : "🟠 Desempeño medio, requiere refuerzo."}
        </li>
        <li>
          {badges.length === 0
            ? "🔴 No ha alcanzado logros destacados."
            : "🟢 Presenta logros y motivación."}
        </li>
      </ul>

      <p>
        Este panel permite al docente identificar avances,
        motivación y posibles necesidades de acompañamiento.
      </p>
    </div>
  );
}
