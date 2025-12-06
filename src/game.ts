/**
 * Game logic module for multiplication practice
 */

import type { Problem, GameState } from './types';

/**
 * Parse a range string like "2-10" into [min, max]
 */
export function parseRange(input: string): [number, number] {
    const parts = input.trim().split('-');
    if (parts.length !== 2) {
        throw new Error('Invalid range format. Use "X-Y" format.');
    }
    const min = parseInt(parts[0], 10);
    const max = parseInt(parts[1], 10);
    if (isNaN(min) || isNaN(max)) {
        throw new Error('Range values must be numbers.');
    }
    if (min > max) {
        return [max, min]; // Auto-swap if reversed
    }
    return [min, max];
}

/**
 * Get a random integer between min and max (inclusive)
 */
export function randomInRange(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate an array of multiplication problems
 */
export function generateProblems(
    range1: [number, number],
    range2: [number, number],
    count: number
): Problem[] {
    const problems: Problem[] = [];
    for (let i = 0; i < count; i++) {
        const num1 = randomInRange(range1[0], range1[1]);
        const num2 = randomInRange(range2[0], range2[1]);
        problems.push({
            num1,
            num2,
            answer: num1 * num2
        });
    }
    return problems;
}

/**
 * Create initial game state
 */
export function createGameState(
    range1: [number, number],
    range2: [number, number],
    questionCount: number = 5
): GameState {
    return {
        problems: generateProblems(range1, range2, questionCount),
        currentIndex: 0,
        score: 0,
        isComplete: false
    };
}

/**
 * Check if the answer is correct for the current problem
 */
export function checkAnswer(state: GameState, userAnswer: number): boolean {
    const currentProblem = state.problems[state.currentIndex];
    return userAnswer === currentProblem.answer;
}

/**
 * Move to the next problem and update score
 */
export function advanceToNext(state: GameState, wasCorrect: boolean): GameState {
    const newScore = wasCorrect ? state.score + 1 : state.score;
    const newIndex = state.currentIndex + 1;
    const isComplete = newIndex >= state.problems.length;

    return {
        ...state,
        currentIndex: newIndex,
        score: newScore,
        isComplete
    };
}

/**
 * Count total digits in a problem (both numbers)
 * e.g., 35 x 120 = 2 + 3 = 5 digits
 */
export function countDigits(problem: Problem): number {
    const digits1 = String(Math.abs(problem.num1)).length;
    const digits2 = String(Math.abs(problem.num2)).length;
    return digits1 + digits2;
}
