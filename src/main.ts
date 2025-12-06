/**
 * Main application entry point
 * Orchestrates game flow using modular components
 */

import './style.css';
import type { GameState, SessionStats } from './types';
import { parseRange, createGameState, checkAnswer, advanceToNext, countDigits } from './game';
import { createTimer } from './timer';
import { getCumulativeScore, addToCumulativeScore, resetCumulativeScore } from './storage';
import {
  renderAppTemplate,
  showSection,
  updateScoreDisplay,
  updateTimerDisplay,
  updateQuizDisplay,
  updateResultsDisplay
} from './ui';

// Application state
let gameState: GameState | null = null;
let sessionPointsEarned = 0;

// Create timer with display callback
const timer = createTimer(updateTimerDisplay);

/**
 * Initialize the app
 */
function init(): void {
  const app = document.querySelector<HTMLDivElement>('#app')!;
  app.innerHTML = renderAppTemplate();
  setupEventListeners();
}

/**
 * Set up all event listeners
 */
function setupEventListeners(): void {
  document.getElementById('start-btn')!.addEventListener('click', startGame);
  document.getElementById('play-again-btn')!.addEventListener('click', resetGame);
  document.getElementById('answer-input')!.addEventListener('input', handleAnswerInput);
  document.getElementById('reset-score-btn')!.addEventListener('click', handleResetScore);
}

/**
 * Start a new game session
 */
function startGame(): void {
  const range1Input = document.getElementById('range1') as HTMLInputElement;
  const range2Input = document.getElementById('range2') as HTMLInputElement;
  const problemCountInput = document.getElementById('problem-count') as HTMLInputElement;

  try {
    const range1 = parseRange(range1Input.value);
    const range2 = parseRange(range2Input.value);
    const problemCount = Math.max(1, Math.min(100, parseInt(problemCountInput.value, 10) || 5));

    gameState = createGameState(range1, range2, problemCount);
    sessionPointsEarned = 0;

    showSection('quiz-section');
    updateQuizDisplay(gameState);
    timer.start();

    const answerInput = document.getElementById('answer-input') as HTMLInputElement;
    answerInput.value = '';
    answerInput.focus();
  } catch {
    alert('Please enter valid ranges (e.g., "2-10")');
  }
}

/**
 * Reset to setup screen
 */
function resetGame(): void {
  gameState = null;
  showSection('setup-section');
}

/**
 * Handle answer input
 */
function handleAnswerInput(event: Event): void {
  if (!gameState) return;

  const input = event.target as HTMLInputElement;
  const userAnswer = parseInt(input.value, 10);

  if (isNaN(userAnswer)) return;

  if (checkAnswer(gameState, userAnswer)) {
    // Calculate and add points
    const points = countDigits(gameState.problems[gameState.currentIndex]);
    sessionPointsEarned += points;
    addToCumulativeScore(points);
    updateScoreDisplay(getCumulativeScore());

    // Advance to next problem
    gameState = advanceToNext(gameState, true);

    if (gameState.isComplete) {
      showResults();
    } else {
      input.value = '';
      updateQuizDisplay(gameState);
    }
  }
}

/**
 * Handle score reset
 */
function handleResetScore(): void {
  resetCumulativeScore();
  updateScoreDisplay(0);
}

/**
 * Show results screen
 */
function showResults(): void {
  if (!gameState) return;

  timer.stop();

  const completionBonus = gameState.problems.length;
  addToCumulativeScore(completionBonus);
  updateScoreDisplay(getCumulativeScore());

  const stats: SessionStats = {
    totalQuestions: gameState.problems.length,
    correctAnswers: gameState.score,
    accuracy: Math.round((gameState.score / gameState.problems.length) * 100),
    elapsedSeconds: timer.getElapsedSeconds(),
    pointsEarned: sessionPointsEarned,
    completionBonus,
    totalSessionPoints: sessionPointsEarned + completionBonus
  };

  showSection('results-section');
  updateResultsDisplay(stats);
}

// Start the app
init();
