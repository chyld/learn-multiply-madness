/**
 * Represents a single multiplication problem
 */
export interface Problem {
    num1: number;
    num2: number;
    answer: number;
}

/**
 * Represents the current state of a game session
 */
export interface GameState {
    problems: Problem[];
    currentIndex: number;
    score: number;
    isComplete: boolean;
}

/**
 * Session statistics for results display
 */
export interface SessionStats {
    totalQuestions: number;
    correctAnswers: number;
    accuracy: number;
    elapsedSeconds: number;
    pointsEarned: number;
    completionBonus: number;
    totalSessionPoints: number;
}
