import React, { useState, useEffect } from 'react';

const Quiz = ({ question, questionNum, total, handleAnswer, questionAnswered }) => {
  const [timeLeft, setTimeLeft] = useState(15);
  const [isActive, setIsActive] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [showCorrectAnswer, setShowCorrectAnswer] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  React.useEffect(() => {
    setTimeLeft(15);
    setIsActive(true);
    setFeedback(null);
    setShowCorrectAnswer(false);
    setSelectedIndex(null);
  }, [questionNum]);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && isActive) {
      handleAnswer(false);
      setFeedback(false);
      setIsActive(false);
    }
  }, [timeLeft, isActive]);

  const selectAnswer = (answer, index) => {
    if (!isActive) return;
    
    setIsActive(false);
    setSelectedIndex(index);
    
    const isCorrect = answer.correct;
    setFeedback(isCorrect);
    handleAnswer(isCorrect);
    
    if (!isCorrect) {
      setTimeout(() => setShowCorrectAnswer(true), 1000);
    }
  };

  return (
    <div className="quiz-container">
      <div className="progress-bar">
        <div className="progress" style={{ width: `${((questionNum - 1) / total) * 100}%` }} />
      </div>
      
      <div className="question-header">
        <div className="question-info">
          <span>Question {questionNum} of {total}</span>
        </div>
        <div className={`timer ${timeLeft < 5 ? 'danger' : ''}`}>
          ⏰ {timeLeft}s
        </div>
      </div>

      <h2 className="question">{question.question}</h2>
      
      <div className="options">
        {question.options.map((option, index) => {
          const isSelected = selectedIndex === index;
          const isCorrectOption = option.correct;
          let optionClass = '';
          
          if (feedback !== null) {
            if (isCorrectOption) optionClass = 'correct';
            else if (isSelected && feedback === false) optionClass = 'selected-wrong';
          }
          
          return (
            <button
              key={index}
              className={`option ${optionClass}`}
              onClick={() => selectAnswer(option, index)}
              disabled={!isActive}
            >
              <span className="option-text">
                {String.fromCharCode(97 + index)}. {option.text}
              </span>
            </button>
          );
        })}
      </div>

      {feedback !== null && (
        <div className={`feedback ${feedback ? 'correct' : 'wrong'}`}>
          {feedback ? '✅ Correct Answer!' : '❌ Wrong Answer!'}
          {feedback === false && showCorrectAnswer && (
            <div style={{marginTop: '1rem', fontSize: '1rem'}}>
              ✅ <strong>Correct Answer:</strong><br/>
              {question.options.find(opt => opt.correct).text}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Quiz;