import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const res = await axios.get('http://localhost:5000/api/quiz');
      setQuestions(res.data);
    } catch (err) {
      console.error('Error fetching quiz:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleOptionClick = (optionIndex) => {
    setSelectedOption(optionIndex);
  };

  const handleNext = () => {
    // Record user answer
    setUserAnswers([...userAnswers, selectedOption]);

    // Update score
    if (selectedOption === questions[currentQuestion].correct) {
      setScore(score + 1);
    }

    setSelectedOption(null);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  if (loading) {
    return <div className="loading">Loading quiz...</div>;
  }

  if (!questions.length) {
    return <div className="error">No questions available. Please try again.</div>;
  }

  if (showResult) {
    const total = questions.length;
    const percentage = Math.round((score / total) * 100);

    return (
      <div className="quiz-container">
        <h2>Quiz Completed!</h2>
        <div className="progress-summary">
          <p><strong>Score:</strong> {score} / {total} ({percentage}%)</p>
          <p>{percentage >= 80 ? 'Excellent!' : percentage >= 60 ? 'Good job!' : 'Keep learning!'}</p>
        </div>
        <button onClick={() => window.location.reload()}>New Quiz</button>
        <div className="answers-section">
          <h3>All Answers & Progress</h3>
          {questions.map((q, idx) => {
            const isCorrect = userAnswers[idx] === q.correct;
            return (
              <div key={idx} className={`answer-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                <p><strong>Q{idx + 1}:</strong> {q.question}</p>
                <p><em>Your Answer:</em> {userAnswers[idx] !== undefined ? q.options[userAnswers[idx]] : 'Not answered'}</p>
                <p><em>Correct Answer:</em> {q.options[q.correct]}</p>
                <p><em>Explanation:</em> {q.explanation}</p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = questions[currentQuestion];

  return (
    <div className="quiz-container">
      <h2>Question {currentQuestion + 1} / {questions.length}</h2>
      <h3>{q.question}</h3>
      <div className="options">
        {q.options.map((option, i) => (
          <button
            key={i}
            onClick={() => handleOptionClick(i)}
            className={`option-btn ${selectedOption === i ? "selected" : ""}`}
          >
            {option}
          </button>
        ))}
      </div>
      <button className="next-btn" onClick={handleNext} disabled={selectedOption === null}>
        {currentQuestion + 1 === questions.length ? "Finish Quiz" : "Next"}
      </button>
    </div>
  );
};

export default Quiz;