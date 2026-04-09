import React, { useState, useEffect } from "react";
import QuestionCard from "./components/QuestionCard.jsx";
import Timer from "./components/Timer.jsx";
import ResultCard from "./components/ResultCard.jsx";
import "./App.css";

const questionsData = [
  {
    id: 1,
    question: "What is React?",
    options: ["Library", "Framework", "Language", "Tool"],
    answer: "Library",
  },
  {
    id: 2,
    question: "useState is a?",
    options: ["Hook", "API", "Library", "Component"],
    answer: "Hook",
  },
];

function QuizPage() {
  const [time, setTime] = useState(30);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);

  // ⏱️ Timer
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setShowResult(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleAnswer = (qid, option) => {
    setAnswers({ ...answers, [qid]: option });
  };

  const calculateScore = () => {
    let score = 0;
    questionsData.forEach((q) => {
      if (answers[q.id] === q.answer) score += 1;
      else if (answers[q.id]) score -= 0.5;
    });
    return score;
  };

  // ✅ Result UI
  if (showResult) {
    return (
      <div className="app">
        <div className="card">
          <ResultCard
            score={calculateScore()}
            total={questionsData.length}
          />
        </div>
      </div>
    );
  }

  // ✅ Quiz UI
  return (
    <div className="app">
      <div className="card">

        <h1>Quiz App</h1>

        {/* 🔥 3D Stack Design */}
        <div className="stack-container">
          <div className="stack-base"></div>

          <div className="stack-middle">
            <div className="stack-box"></div>
          </div>

          <div className="stack-top"></div>
        </div>

        <div className="timer">
          <Timer time={time} />
        </div>

        {questionsData.map((q) => (
          <QuestionCard
            key={q.id}
            question={q}
            onAnswer={handleAnswer}
          />
        ))}

        <button
          className="submit-btn"
          onClick={() => setShowResult(true)}
        >
          Submit Quiz
        </button>

      </div>
    </div>
  );
}

export default QuizPage;