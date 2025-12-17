import { useParams, useNavigate } from "react-router-dom";
import { levels } from "../data/levels";
import Quiz from "../components/Quiz";
import { loadState, saveState } from "../utils/storage";
import { calculateScore } from "../utils/scoring";

export default function Level() {
  const { id } = useParams();
  const navigate = useNavigate();
  const level = levels.find(l => l.id === Number(id));

  if (!level) {
    return <p>Nivel no encontrado</p>;
  }

  const finishLevel = (score) => {
    const passed = score >= level.passScore;
    const state = loadState();

    const points = calculateScore(score, level.questions.length);

    const newState = {
      ...state,
      progress: {
        score: state.progress.score + points,
        badges: passed
          ? [...state.progress.badges, `Logro: ${level.title}`]
          : state.progress.badges,
        unlockedLevels: passed
          ? [...new Set([...state.progress.unlockedLevels, level.id + 1])]
          : state.progress.unlockedLevels
      }
    };

    saveState(newState);
    navigate("/results");
  };

  return (
    <div className="dashboard">
      <h1>{level.title}</h1>
      <p>{level.description}</p>

      {/* 📘 CONTENIDO DEL MÓDULO */}
      {level.content && (
        <div className="card">
          <h3>📘 Contenido del módulo</h3>
          <ul>
            {level.content.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      )}

      {/* 🧪 QUIZ */}
      <Quiz questions={level.questions} onFinish={finishLevel} />
    </div>
  );
}
