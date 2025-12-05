import './style.css'
import { parseRange, createGameState, checkAnswer, advanceToNext } from './game'
import type { GameState } from './game'

let gameState: GameState | null = null;

function renderApp() {
  const app = document.querySelector<HTMLDivElement>('#app')!;

  app.innerHTML = `
    <div class="container">
      <h1>🎯 Multiplication Practice</h1>
      
      <div id="setup-section" class="section">
        <p class="instructions">Enter the number ranges you want to practice:</p>
        <div class="range-inputs">
          <div class="range-group">
            <label for="range1">First Number Range</label>
            <input type="text" id="range1" placeholder="2-10" value="2-10">
          </div>
          <span class="times-symbol">×</span>
          <div class="range-group">
            <label for="range2">Second Number Range</label>
            <input type="text" id="range2" placeholder="2-10" value="2-10">
          </div>
        </div>
        <button id="start-btn" class="start-button">Start Practice! 🚀</button>
      </div>
      
      <div id="quiz-section" class="section hidden">
        <div class="progress">Question <span id="current-q">1</span> of <span id="total-q">5</span></div>
        <div class="problem-card">
          <span id="num1" class="number">?</span>
          <span class="operator">×</span>
          <span id="num2" class="number">?</span>
          <span class="equals">=</span>
          <input type="number" id="answer-input" class="answer-input" placeholder="?" autofocus>
        </div>
        <div id="feedback" class="feedback"></div>
      </div>
      
      <div id="results-section" class="section hidden">
        <div class="results-card">
          <h2>🎉 Great Job!</h2>
          <p class="score">You got <span id="final-score">0</span> out of <span id="final-total">5</span> correct!</p>
          <div id="score-emoji" class="score-emoji"></div>
          <button id="play-again-btn" class="start-button">Play Again 🔄</button>
        </div>
      </div>
    </div>
  `;

  setupEventListeners();
}

function setupEventListeners() {
  const startBtn = document.getElementById('start-btn')!;
  const playAgainBtn = document.getElementById('play-again-btn')!;
  const answerInput = document.getElementById('answer-input') as HTMLInputElement;

  startBtn.addEventListener('click', startGame);
  playAgainBtn.addEventListener('click', resetGame);
  answerInput.addEventListener('input', handleAnswerInput);
}

function startGame() {
  const range1Input = document.getElementById('range1') as HTMLInputElement;
  const range2Input = document.getElementById('range2') as HTMLInputElement;

  try {
    const range1 = parseRange(range1Input.value);
    const range2 = parseRange(range2Input.value);

    gameState = createGameState(range1, range2, 5);

    showSection('quiz-section');
    updateQuizDisplay();

    const answerInput = document.getElementById('answer-input') as HTMLInputElement;
    answerInput.value = '';
    answerInput.focus();
  } catch (error) {
    alert('Please enter valid ranges (e.g., "2-10")');
  }
}

function resetGame() {
  gameState = null;
  showSection('setup-section');
}

function showSection(sectionId: string) {
  const sections = ['setup-section', 'quiz-section', 'results-section'];
  sections.forEach(id => {
    const section = document.getElementById(id)!;
    section.classList.toggle('hidden', id !== sectionId);
  });
}

function updateQuizDisplay() {
  if (!gameState) return;

  const problem = gameState.problems[gameState.currentIndex];

  document.getElementById('current-q')!.textContent = String(gameState.currentIndex + 1);
  document.getElementById('total-q')!.textContent = String(gameState.problems.length);
  document.getElementById('num1')!.textContent = String(problem.num1);
  document.getElementById('num2')!.textContent = String(problem.num2);

  const feedback = document.getElementById('feedback')!;
  feedback.textContent = '';
  feedback.className = 'feedback';
}

function handleAnswerInput(event: Event) {
  if (!gameState) return;

  const input = event.target as HTMLInputElement;
  const userAnswer = parseInt(input.value, 10);

  if (isNaN(userAnswer)) return;

  if (checkAnswer(gameState, userAnswer)) {
    // Correct answer!
    const feedback = document.getElementById('feedback')!;
    feedback.textContent = '✅ Correct!';
    feedback.className = 'feedback correct';

    const problemCard = document.querySelector('.problem-card')!;
    problemCard.classList.add('correct-flash');

    input.disabled = true;

    // Advance after a short delay
    setTimeout(() => {
      gameState = advanceToNext(gameState!, true);
      problemCard.classList.remove('correct-flash');

      if (gameState.isComplete) {
        showResults();
      } else {
        input.disabled = false;
        input.value = '';
        input.focus();
        updateQuizDisplay();
      }
    }, 500);
  }
}

function showResults() {
  if (!gameState) return;

  showSection('results-section');

  document.getElementById('final-score')!.textContent = String(gameState.score);
  document.getElementById('final-total')!.textContent = String(gameState.problems.length);

  const emoji = document.getElementById('score-emoji')!;
  const percentage = gameState.score / gameState.problems.length;

  if (percentage === 1) {
    emoji.textContent = '🌟🏆🌟';
  } else if (percentage >= 0.8) {
    emoji.textContent = '⭐⭐⭐';
  } else if (percentage >= 0.6) {
    emoji.textContent = '👍👍';
  } else {
    emoji.textContent = '💪 Keep practicing!';
  }
}

// Initialize the app
renderApp();
