# 🎯 Multiplication Practice

A simple app to help kids practice multiplication tables. Built with Vite + TypeScript.

## Features

- **Customizable ranges** - Set the number ranges for multiplication practice (e.g., "2-10")
- **Real-time answer checking** - No submit button needed! Just type the correct answer
- **5-question quizzes** - Quick practice sessions
- **Persistent scoring** - Score is saved in browser storage
  - Points earned = total digits in the problem (e.g., "35 × 120" = 5 points)
  - Reset button to clear your score

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Then open http://localhost:5173 in your browser.

## How to Play

1. Enter your desired number ranges in both input fields (default: 2-10)
2. Click **Start Practice!**
3. Solve each multiplication problem by typing the answer
4. The app automatically advances when you type the correct answer
5. See your final score at the end!

## Scoring

- Each correct answer earns points equal to the total number of digits in the problem
- Example: Solving "7 × 8" earns 2 points (1 digit + 1 digit)
- Example: Solving "35 × 120" earns 5 points (2 digits + 3 digits)
- Your cumulative score is saved in browser localStorage
- Click the Reset button to start fresh

## Tech Stack

- [Vite](https://vite.dev) - Fast build tool
- TypeScript - Type-safe JavaScript

## Project Structure

```
src/
├── main.ts      # App UI and event handling
├── game.ts      # Game logic and state management
└── style.css    # Minimal styles (hidden class only)
```
