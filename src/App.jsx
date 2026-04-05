import { useState } from 'react';

function App() {
  const [number, setNumber] = useState(null);

  const generateRandomNumber = () => {
    const nextNumber = Math.floor(Math.random() * 100) + 1;
    setNumber(nextNumber);
  };

  return (
    <main className="app-shell">
      <section className="card">
        <p className="eyebrow">Project 2</p>
        <h1>Random Number Generator</h1>
        <p className="description">
          Click the button to generate a new random number between 1 and 100.
        </p>

        <div className="number-box" aria-live="polite">
          {number === null ? (
            <span className="placeholder">No number generated yet</span>
          ) : (
            <span className="number">{number}</span>
          )}
        </div>

        <button className="generate-button" onClick={generateRandomNumber}>
          Generate Random Number
        </button>

        <p className="project-credit">
          Project by{' '}
          <a
            href="https://github.com/Vixcy300"
            target="_blank"
            rel="noreferrer"
          >
            vignesh
          </a>
        </p>
      </section>
    </main>
  );
}

export default App;