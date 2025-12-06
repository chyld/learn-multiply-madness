/**
 * Timer module for tracking session duration
 */

export interface Timer {
    start: () => void;
    stop: () => void;
    getElapsedSeconds: () => number;
}

/**
 * Format seconds into MM:SS format
 */
export function formatTime(totalSeconds: number): string {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Create a timer instance with start/stop controls
 */
export function createTimer(onTick: (seconds: number) => void): Timer {
    let startTime: number | null = null;
    let elapsedSeconds = 0;
    let intervalId: number | null = null;

    return {
        start() {
            startTime = Date.now();
            elapsedSeconds = 0;
            onTick(elapsedSeconds);

            intervalId = window.setInterval(() => {
                if (startTime) {
                    elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);
                    onTick(elapsedSeconds);
                }
            }, 1000);
        },

        stop() {
            if (intervalId !== null) {
                clearInterval(intervalId);
                intervalId = null;
            }
        },

        getElapsedSeconds() {
            return elapsedSeconds;
        }
    };
}
