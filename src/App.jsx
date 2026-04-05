import React, { useEffect, useState } from 'react';

function RandomNumberGenerator() {
  const [num, setNum] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [darkMode]);

  const generate = () => {
    setNum(Math.floor(Math.random() * 100) + 1);
  };

  const reset = () => {
    setNum(null);
  };

  return (
    <div className="app-container">
      <div className="generator-card">
        <button
          className="toggle-btn inside"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>

        <h2 className="title">Random Number Generator</h2>
        <p className="subtitle">Generate a random number between 1 and 100</p>

        <div className="number-display">
          {num !== null ? (
            <span className="random-number">{num}</span>
          ) : (
            <p className="placeholder-text">No number generated yet</p>
          )}
        </div>

        <div className="btn-row">
          <button className="btn generate-btn" onClick={generate}>
            Generate
          </button>

          <button className="btn reset-btn" onClick={reset} disabled={num === null}>
            Reset
          </button>
        </div>

        <p className="project-credit">
          Project by{' '}
          <a href="https://github.com/Vixcy300" target="_blank" rel="noreferrer">
            vignesh
          </a>
        </p>
      </div>
    </div>
  );
}

export default RandomNumberGenerator;