import React, { useState, useEffect } from 'react';
import Quiz from './components/Quiz';
import Result from './components/Result';
import questions from './data/questions';
import './App.css';

function App() {
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [highScore, setHighScore] = useState(0);
  const [questionAnswered, setQuestionAnswered] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('quizHighScore');
    if (saved) setHighScore(parseInt(saved));
  }, []);

  const handleAnswer = (isCorrect) => {
    if (isCorrect) setScore(score + 1);
    setQuestionAnswered(true);
  };

  const nextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setQuestionAnswered(false);
    } else {
      setShowResult(true);
      if (score > highScore) {
        setHighScore(score);
        localStorage.setItem('quizHighScore', score);
      }
    }
  };

  const restartQuiz = () => {
    setScore(0);
    setCurrentQuestion(0);
    setShowResult(false);
    setQuestionAnswered(false);
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">React Quiz Master 🔥</h1>
        {!showResult ? (
          <>
            <Quiz
              question={questions[currentQuestion]}
              questionNum={currentQuestion + 1}
              total={questions.length}
              handleAnswer={handleAnswer}
              questionAnswered={questionAnswered}
            />
            {questionAnswered && (
              <button className="next-btn" onClick={nextQuestion}>
                {currentQuestion + 1 === questions.length 
                  ? '🎉 Submit Quiz & See Score' 
                  : '➡️ Next Question'
                }
              </button>
            )}
          </>
        ) : (
          <Result 
            score={score} 
            total={questions.length} 
            restart={restartQuiz} 
            highScore={highScore} 
          />
        )}
      </div>
    </div>
  );
}

export default App;