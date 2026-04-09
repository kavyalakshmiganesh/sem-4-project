import React from "react";

const QuestionCard = ({ question, onAnswer }) => {
  return (
    <div className="question-box">
      <h3 className="question-text">{question.question}</h3>

      <div className="options">
        {question.options.map((opt, index) => (
          <button
            key={index}
            className="option-btn"
            onClick={() => onAnswer(question.id, opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;


