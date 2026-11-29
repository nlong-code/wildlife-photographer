
/*
 * Student: Norma Long
 * Assignment: Wildlife Photographer Game
 * Date: November 24, 2026
 * Purpose: A React game demonstrating state, arrays, randomization, and useEffect.
 */

import { useEffect, useRef, useState } from 'react';
import './App.css';
import CameraButton from './components/CameraButton';

// Animal image filenames are stored as local paths.
const lionImage = `${import.meta.env.BASE_URL}images/lion.png`;
const elephantImage = `${import.meta.env.BASE_URL}images/elephant.png`;
const wolfImage = `${import.meta.env.BASE_URL}images/wolf.png`;

// Array of animal objects.
const animals = [
  { name: 'Lion', image: lionImage, fact: 'The king of the savanna' },
  { name: 'Elephant', image: elephantImage, fact: 'The gentle giant' },
  { name: 'Wolf', image: wolfImage, fact: 'A clever forest traveler' },
];

// Randomly shuffles the animals.
// Prevents the first animal in a new rotation from matching the last animal.
function shuffleAnimals(previousName = null) {
  const shuffled = [...animals];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  if (previousName && shuffled[0].name === previousName) {
    [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
  }

  return shuffled;
}

export default function App() {
  // Select the first animal randomly.
  const [currentAnimal, setCurrentAnimal] = useState(
    () => animals[Math.floor(Math.random() * animals.length)]
  );

  // Keep track of the remaining animals in the rotation.
  const [animalQueue, setAnimalQueue] = useState(() => {
    const shuffled = shuffleAnimals();
    return shuffled.slice(1);
  });

  // Game score.
  const [score, setScore] = useState(0);

  // Number of completed animal crossings.
  const [rounds, setRounds] = useState(0);

  // Animal's horizontal position.
  const [position, setPosition] = useState(-20);

  // Keeps track of the latest position.
  const positionRef = useRef(-20);

  // Prevents multiple pictures of the same animal.
  const [photoTaken, setPhotoTaken] = useState(false);

  // Messages displayed to the player.
  const [message, setMessage] = useState(
    'Get ready! Watch for wildlife and take a picture.'
  );

  // Controls whether the game is running.
  const [gameRunning, setGameRunning] = useState(true);

  // Move the animal across the wildlife scene.
  useEffect(() => {
    if (!gameRunning) return undefined;

    const movementTimer = window.setInterval(() => {
      const nextPosition = positionRef.current + 0.65;

      if (nextPosition >= 105) {
        // Reset the animal position.
        positionRef.current = -20;
        setPosition(-20);

        // Count the completed round.
        setRounds((completed) => completed + 1);

        // Select the next animal without repeating in the rotation.
        setAnimalQueue((queue) => {
          let nextQueue = queue;

          if (nextQueue.length === 0) {
            nextQueue = shuffleAnimals(currentAnimal.name);
          }

          setCurrentAnimal(nextQueue[0]);

          return nextQueue.slice(1);
        });

        // Allow a new photograph.
        setPhotoTaken(false);

        setMessage('A new animal is entering the scene!');
      } else {
        positionRef.current = nextPosition;
        setPosition(nextPosition);
      }
    }, 50);

    return () => window.clearInterval(movementTimer);
  }, [gameRunning, currentAnimal]);

  // Play the camera shutter sound.
  function playCameraSound() {
    const shutterAudio = new Audio(
      `${import.meta.env.BASE_URL}sounds/camera-shutter.mp3`
    );

    shutterAudio.volume = 0.65;

    shutterAudio.play().catch(() => {
      setMessage(
        'Photo captured! (Your browser blocked the shutter sound.)'
      );
    });
  }

  // Take a photograph and award one point.
  function takePicture() {
    if (photoTaken) {
      setMessage(
        'You already photographed this animal. Wait for the next one!'
      );
      return;
    }

    setPhotoTaken(true);
    setScore((currentScore) => currentScore + 1);

    setMessage(
      `Great shot! You photographed the ${currentAnimal.name.toLowerCase()}.`
    );

    playCameraSound();
  }

  // Pause or resume the game.
  function toggleGame() {
    setGameRunning((running) => !running);

    setMessage(
      gameRunning
        ? 'Game paused. Press Resume when you are ready.'
        : 'Back in action! Get your camera ready.'
    );
  }

  // Reset the entire game and start a new animal rotation.
  function restartGame() {
    setScore(0);
    setRounds(0);

    positionRef.current = -20;
    setPosition(-20);

    setPhotoTaken(false);

    const shuffled = shuffleAnimals();

    setCurrentAnimal(shuffled[0]);
    setAnimalQueue(shuffled.slice(1));

    setGameRunning(true);

    setMessage(
      'Fresh start! Your wildlife adventure begins now.'
    );
  }

  return (
    <main className="app-shell">

      <header className="top-header">
        <div className="brand-mark" aria-hidden="true">
          📷
        </div>

        <div>
          <p className="eyebrow">
            FIELD NOTES • WILDLIFE ADVENTURE
          </p>

          <h1>Wildlife Photographer</h1>

          <p className="subtitle">
            Be patient. Stay curious. Capture the moment.
          </p>
        </div>
      </header>

      <section className="scoreboard" aria-label="Game statistics">

        <div className="stat">
          <span className="stat-icon">🏆</span>
          <div>
            <span className="stat-label">YOUR SCORE</span>
            <strong>{score}</strong>
          </div>
        </div>

        <div className="stat">
          <span className="stat-icon">🌿</span>
          <div>
            <span className="stat-label">ROUNDS COMPLETED</span>
            <strong>{rounds}</strong>
          </div>
        </div>

        <div className="stat animal-stat">
          <span className="stat-icon">🐾</span>
          <div>
            <span className="stat-label">CURRENT VISITOR</span>
            <strong>{currentAnimal.name}</strong>
          </div>
        </div>

      </section>

      <section className="game-card">

        <div className="scene-heading">
          <div>
            <span className="live-dot" />
            LIVE FIELD VIEW
          </div>

          <span className="scene-location">
            AFRICAN WILDLIFE RESERVE
          </span>
        </div>

        <div className="wildlife-scene">

          <div className="sun" />

          <div className="scene-label">
            KEEP YOUR EYES OPEN
          </div>

          <div className="animal-track">
            <img
              key={currentAnimal.name}
              className={`animal-image ${
                photoTaken ? 'photo-flash' : ''
              }`}
              src={currentAnimal.image}
              alt={`${currentAnimal.name} walking across the wildlife scene`}
              style={{ left: `${position}%` }}
            />
          </div>

          <div className="scene-bottom">
            <span>← START</span>
            <span>THE WILDLIFE TRAIL</span>
            <span>FINISH →</span>
          </div>

        </div>

        <div className="game-controls">

          <div className="animal-info">
            <span className="animal-name">
              {currentAnimal.name}
            </span>

            <span className="animal-fact">
              {currentAnimal.fact}
            </span>
          </div>

          <CameraButton
            onClick={takePicture}
            disabled={photoTaken || !gameRunning}
          />

        </div>

        <p className="game-message" role="status">
          {message}
        </p>

      </section>

      <div className="utility-controls">

        <button
          className="secondary-button"
          onClick={toggleGame}
        >
          {gameRunning ? 'Ⅱ Pause Game' : '▶ Resume Game'}
        </button>

        <button
          className="secondary-button reset-button"
          onClick={restartGame}
        >
          ↻ Start Over
        </button>

      </div>

      <footer>
        WILDLIFE PHOTOGRAPHER
        <span> • </span>
        Observe respectfully. Photograph responsibly.
      </footer>

    </main>
  );
}