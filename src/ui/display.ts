/**
 * DOM update functions for displaying game state
 */

import type { GameState, SessionStats } from '../types';
import { formatTime } from '../timer';

/**
 * Update the cumulative score display
 */
export function updateScoreDisplay(score: number): void {
    const scoreElement = document.getElementById('cumulative-score-value');
    if (scoreElement) {
        scoreElement.textContent = String(score);
    }
}

/**
 * Update the timer display
 */
export function updateTimerDisplay(seconds: number): void {
    const timerElement = document.getElementById('session-timer');
    if (timerElement) {
        timerElement.textContent = formatTime(seconds);
    }
}

/**
 * Update the quiz display with current problem
 */
export function updateQuizDisplay(state: GameState): void {
    const problem = state.problems[state.currentIndex];

    const currentQ = document.getElementById('current-q');
    const totalQ = document.getElementById('total-q');
    const num1El = document.getElementById('num1');
    const num2El = document.getElementById('num2');
    const feedback = document.getElementById('feedback');

    if (currentQ) currentQ.textContent = String(state.currentIndex + 1);
    if (totalQ) totalQ.textContent = String(state.problems.length);
    if (num1El) num1El.textContent = String(problem.num1);
    if (num2El) num2El.textContent = String(problem.num2);
    if (feedback) {
        feedback.textContent = '';
        feedback.className = 'feedback';
    }
}

/**
 * Update the results display with session statistics
 */
export function updateResultsDisplay(stats: SessionStats): void {
    const setElementText = (id: string, value: string) => {
        const el = document.getElementById(id);
        if (el) el.textContent = value;
    };

    setElementText('stat-questions', String(stats.totalQuestions));
    setElementText('stat-correct', String(stats.correctAnswers));
    setElementText('stat-accuracy', `${stats.accuracy}%`);
    setElementText('stat-time', formatTime(stats.elapsedSeconds));
    setElementText('stat-points', String(stats.pointsEarned));
    setElementText('stat-bonus', String(stats.completionBonus));
    setElementText('stat-total-points', String(stats.totalSessionPoints));
}
