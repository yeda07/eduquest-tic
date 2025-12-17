import { useState } from "react";

export default function Quiz({ questions, onFinish }) {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const question = questions[current];

  const answer = (index) => {
    const correct = index === question.answer;
    if (correct) setScore(score + 1);

    setFeedback(correct
      ? "✅ Respuesta correcta"
      : `❌ Incorrecta. ${question.feedback}`
    );

    setTimeout(() => {
      setFeedback(null);
      const next = current + 1;
      next < questions.length
        ? setCurrent(next)
        : onFinish(score + (correct ? 1 : 0));
    }, 1200);
  };

  return (
    <div className="card">
      <h3>{question.question}</h3>

      {question.options.map((opt, i) => (
        <button key={i} className="btn" onClick={() => answer(i)}>
          {opt}
        </button>
      ))}

      {feedback && <p>{feedback}</p>}
      <p>Pregunta {current + 1} de {questions.length}</p>
    </div>
  );
}
