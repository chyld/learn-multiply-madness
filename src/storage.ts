/**
 * Storage module for persisting cumulative score
 */

const SCORE_STORAGE_KEY = 'mtables_cumulative_score';

/**
 * Get cumulative score from localStorage
 */
export function getCumulativeScore(): number {
    const stored = localStorage.getItem(SCORE_STORAGE_KEY);
    return stored ? parseInt(stored, 10) : 0;
}

/**
 * Save cumulative score to localStorage
 */
export function saveCumulativeScore(score: number): void {
    localStorage.setItem(SCORE_STORAGE_KEY, String(score));
}

/**
 * Add points to cumulative score and return new total
 */
export function addToCumulativeScore(points: number): number {
    const newScore = getCumulativeScore() + points;
    saveCumulativeScore(newScore);
    return newScore;
}

/**
 * Reset cumulative score to zero
 */
export function resetCumulativeScore(): void {
    saveCumulativeScore(0);
}
