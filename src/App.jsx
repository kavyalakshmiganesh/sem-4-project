import React, { useState } from "react";
import QuizPage from "./QuizPage";
import ResultPage from "./ResultPage";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [score, setScore] = useState(0);

  // 🔐 LOGIN PAGE
  if (!isLoggedIn) {
    return (
      <div className="app">
  <div className="card">
    <h1>Login</h1>

    <div className="form">

      {/* Name (single line) */}
      <input
        type="text"
        placeholder="Enter Name"
        className="input"
      />

      {/* Password (two lines) */}
      <textarea
        placeholder="Enter Password"
        className="input "
        rows="2"
      ></textarea>

      <button
        className="submit-btn"
        onClick={() => setIsLoggedIn(true)}
      >
        Login
      </button>

    </div>
  </div>
</div>
    );
  }

  // 🏁 RESULT PAGE
  if (isFinished) {
    return <ResultPage score={score} />;
  }

  // 📺 QUIZ PAGE
  return (
    <QuizPage
      setIsFinished={setIsFinished}
      setScore={setScore}
    />
  );
}

export default App;