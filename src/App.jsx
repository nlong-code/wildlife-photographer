/*
 * Student: Norma Long
 * Assignment: Wildlife Photographer Game
 * Date: November 24, 2026
 * Purpose: A React game demonstrating state, arrays, randomization, and useEffect.
 */
import { useEffect, useRef, useState } from 'react';
import './App.css';
import CameraButton from './components/CameraButton';
// Animal image filenames are stored as local paths in the array below.
const lionImage = `${import.meta.env.BASE_URL}images/lion.png`;
const elephantImage = `${import.meta.env.BASE_URL}images/elephant.png`;
const wolfImage = `${import.meta.env.BASE_URL}images/wolf.png`;

// Array of animal objects. Each image is a local transparent PNG asset.
const animals = [
  { name: 'Lion', image: lionImage, fact: 'The king of the savanna' },
  { name: 'Elephant', image: elephantImage, fact: 'The gentle giant' },
  { name: 'Wolf', image: wolfImage, fact: 'A clever forest traveler' },
];

function chooseRandomAnimal(previousName) {
  // Avoid repeating the same animal in two consecutive rounds when possible.
  const choices = animals.filter((animal) => animal.name !== previousName);
  return choices[Math.floor(Math.random() * choices.length)];
}

export default function App() {
  // currentAnimal: animal selected for this round.
  const [currentAnimal, setCurrentAnimal] = useState(() => animals[Math.floor(Math.random() * animals.length)]);
  // score: number of successful photos taken.
  const [score, setScore] = useState(0);
  // rounds: number of complete left-to-right animal crossings.
  const [rounds, setRounds] = useState(0);
  // position: animal's horizontal position as a percentage of the scene.
  const [position, setPosition] = useState(-20);
  // positionRef: latest position for the interval without restarting the effect.
  const positionRef = useRef(-20);
  // photoTaken: prevents earning more than one point for the same animal.
  const [photoTaken, setPhotoTaken] = useState(false);
  // message: feedback shown to the player after game actions.
  const [message, setMessage] = useState('Get ready! Watch for wildlife and take a picture.');
  // gameRunning: controls whether the movement interval is active.
  const [gameRunning, setGameRunning] = useState(true);

  // useEffect moves the animal across the scene and starts the next round at the finish.
  useEffect(() => {
    if (!gameRunning) return undefined;
    const movementTimer = window.setInterval(() => {
      const nextPosition = positionRef.current + 0.65;
      if (nextPosition >= 105) {
        // The animal completed its full left-to-right crossing: count the round.
        positionRef.current = -20;
        setPosition(-20);
        setRounds((completed) => completed + 1);
        setCurrentAnimal((previousAnimal) => chooseRandomAnimal(previousAnimal.name));
        setPhotoTaken(false);
        setMessage('A new animal is entering the scene!');
      } else {
        positionRef.current = nextPosition;
        setPosition(nextPosition);
      }
    }, 50);
    return () => window.clearInterval(movementTimer);
  }, [gameRunning]);

  // Plays the included MP3 shutter sound after a camera-button click.
  function playCameraSound() {
    // Play the included MP3 shutter effect after the user presses the camera button.
    const shutterAudio = new Audio(
  `${import.meta.env.BASE_URL}sounds/camera-shutter.mp3`
);
    shutterAudio.volume = 0.65;
    shutterAudio.play().catch(() => {
      setMessage('Photo captured! (Your browser blocked the shutter sound.)');
    });
  }

  // Awards one point for the current animal and prevents duplicate photos.
  function takePicture() {
    if (photoTaken) {
      setMessage('You already photographed this animal. Wait for the next one!');
      return;
    }
    setPhotoTaken(true);
    setScore((currentScore) => currentScore + 1);
    setMessage(`Great shot! You photographed the ${currentAnimal.name.toLowerCase()}.`);
    playCameraSound();
  }

  // Pauses or resumes the animal's movement.
  function toggleGame() {
    setGameRunning((running) => !running);
    setMessage(gameRunning ? 'Game paused. Press Resume when you are ready.' : 'Back in action! Get your camera ready.');
  }

  // Resets the score, rounds, animal position, and selected animal.
  function restartGame() {
    setScore(0);
    setRounds(0);
    positionRef.current = -20;
    setPosition(-20);
    setPhotoTaken(false);
    setCurrentAnimal(animals[Math.floor(Math.random() * animals.length)]);
    setGameRunning(true);
    setMessage('Fresh start! Your wildlife adventure begins now.');
  }

  return (
    <main className="app-shell">
      <header className="top-header">
        <div className="brand-mark" aria-hidden="true">📷</div>
        <div>
          <p className="eyebrow">FIELD NOTES • WILDLIFE ADVENTURE</p>
          <h1>Wildlife Photographer</h1>
          <p className="subtitle">Be patient. Stay curious. Capture the moment.</p>
        </div>
      </header>

      <section className="scoreboard" aria-label="Game statistics">
        <div className="stat"><span className="stat-icon">🏆</span><div><span className="stat-label">YOUR SCORE</span><strong>{score}</strong></div></div>
        <div className="stat"><span className="stat-icon">🌿</span><div><span className="stat-label">ROUNDS COMPLETED</span><strong>{rounds}</strong></div></div>
        <div className="stat animal-stat"><span className="stat-icon">🐾</span><div><span className="stat-label">CURRENT VISITOR</span><strong>{currentAnimal.name}</strong></div></div>
      </section>

      <section className="game-card">
        <div className="scene-heading">
          <div><span className="live-dot" /> LIVE FIELD VIEW</div>
          <span className="scene-location">AFRICAN WILDLIFE RESERVE</span>
        </div>
        <div className="wildlife-scene">
          <div className="sun" />
          <div className="scene-label">KEEP YOUR EYES OPEN</div>
          <div className="animal-track">
            <img
              key={currentAnimal.name}
              className={`animal-image ${photoTaken ? 'photo-flash' : ''}`}
              src={currentAnimal.image}
              alt={`${currentAnimal.name} walking across the wildlife scene`}
              style={{ left: `${position}%` }}
            />
          </div>
          <div className="scene-bottom"><span>← START</span><span>THE WILDLIFE TRAIL</span><span>FINISH →</span></div>
        </div>
        <div className="game-controls">
          <div className="animal-info"><span className="animal-name">{currentAnimal.name}</span><span className="animal-fact">{currentAnimal.fact}</span></div>
          <CameraButton onClick={takePicture} disabled={photoTaken || !gameRunning} />
        </div>
        <p className="game-message" role="status">{message}</p>
      </section>

      <div className="utility-controls">
        <button className="secondary-button" onClick={toggleGame}>{gameRunning ? 'Ⅱ Pause Game' : '▶ Resume Game'}</button>
        <button className="secondary-button reset-button" onClick={restartGame}>↻ Start Over</button>
      </div>
      <footer>WILDLIFE PHOTOGRAPHER <span>•</span> Observe respectfully. Photograph responsibly.</footer>
    </main>
  );
}
