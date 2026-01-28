'use client';

import { useEffect, useState } from 'react';

interface Question {
  id: number;
  pytanie: string;
  opcje: Record<string, string>;
  poprawna_odp: string;
}

export default function Home() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [score, setScore] = useState<number | null>(null);

  useEffect(() => {
    fetch('/testSO.json')
      .then(res => res.json())
      .then(data => setQuestions(data))
      .catch(() => alert('Błąd ładowania pytań'));
  }, []);

  function handleAnswer(qIndex: number, value: string) {
    if (answers[qIndex] !== undefined) return;

    const correct = questions[qIndex].poprawna_odp;
    const isCorrect = value === correct;

    setAnswers(prev => ({ ...prev, [qIndex]: value }));
    setChecked(prev => ({ ...prev, [qIndex]: isCorrect }));
  }

  function finishTest() {
    const totalScore = Object.values(checked).filter(v => v).length;
    setScore(totalScore);
  }

  return (
    <main className="container">
      <h1>Test – Systemy Operacyjne</h1>

      {questions.map((q, i) => (
        <div className="question" key={q.id}>
          <p>{q.id}. {q.pytanie}</p>

          {Object.entries(q.opcje).map(([key, value]) => {
            const isChosen = answers[i] === key;
            const isCorrect = key === q.poprawna_odp;
            const isChecked = answers[i] !== undefined;

            let className = '';
            if (isChecked && isCorrect) className = 'correct';
            if (isChecked && isChosen && !isCorrect) className = 'wrong';

            return (
              <label key={key} className={className}>
                <input
                  type="radio"
                  name={`q${i}`}
                  disabled={isChecked}
                  onChange={() => handleAnswer(i, key)}
                />
                {key}) {value}
              </label>
            );
          })}
        </div>
      ))}

      <button onClick={finishTest}>Zakończ test</button>
      <h2>Wynik: {score ?? 0} / {questions.length}</h2>
    </main>
  );
}
