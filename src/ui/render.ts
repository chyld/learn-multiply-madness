/**
 * HTML template rendering for the app
 */

import { getCumulativeScore } from '../storage';

/**
 * Render the main app HTML template
 */
export function renderAppTemplate(): string {
    return `
    <div class="container">
      <h1>Multiplication Practice</h1>
      
      <div class="score-tracker">
        <span class="score-label">Score:</span>
        <span id="cumulative-score-value" class="score-value">${getCumulativeScore()}</span>
        <button id="reset-score-btn" class="reset-score-button">Reset</button>
      </div>
      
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
        <div class="problem-count-group">
          <label for="problem-count">Number of Problems</label>
          <input type="number" id="problem-count" min="1" max="100" value="5">
        </div>
        <button id="start-btn" class="start-button">Start Practice!</button>
      </div>
      
      <div id="quiz-section" class="section hidden">
        <div class="progress">Question <span id="current-q">1</span> of <span id="total-q">5</span></div>
        <div class="timer">Time: <span id="session-timer">00:00</span></div>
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
          <h2>Session Complete!</h2>
          <table id="stats-table">
            <thead>
              <tr>
                <th>Statistic</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Questions Answered</td>
                <td id="stat-questions">0</td>
              </tr>
              <tr>
                <td>Correct Answers</td>
                <td id="stat-correct">0</td>
              </tr>
              <tr>
                <td>Accuracy</td>
                <td id="stat-accuracy">0%</td>
              </tr>
              <tr>
                <td>Time Elapsed</td>
                <td id="stat-time">00:00</td>
              </tr>
              <tr>
                <td>Points Earned</td>
                <td id="stat-points">0</td>
              </tr>
              <tr>
                <td>Completion Bonus</td>
                <td id="stat-bonus">0</td>
              </tr>
              <tr>
                <td>Total Session Points</td>
                <td id="stat-total-points">0</td>
              </tr>
            </tbody>
          </table>
          <button id="play-again-btn" class="start-button">Play Again</button>
        </div>
      </div>
    </div>
  `;
}
