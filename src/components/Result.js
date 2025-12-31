import React from 'react';

const Result = ({ score, total, restart, highScore }) => {
  const percentage = ((score / total) * 100).toFixed(1);

  return (
    <div className="result-container">
      <div className={`score-circle ${score === total ? 'perfect' : score >= total * 0.7 ? 'good' : 'average'}`}>
        <span>{score}</span>
        <small>/{total}</small>
      </div>
      
      <h2 className="result-title">
        {score === total ? '🎉 Perfect Score!' : 
         score >= total * 0.7 ? '👏 Great Job!' : 
         score >= total * 0.4 ? '📚 Good Effort!' : '💪 Keep Practicing!'}
      </h2>
      
      <p className="result-score">{percentage}% - {score}/{total} correct</p>
      
      {score >= highScore && (
        <div className="high-score">
          🏆 New High Score: {score}!
        </div>
      )}
      
      <button className="restart-btn" onClick={restart}>
        Play Again 🎮
      </button>
    </div>
  );
};

export default Result;