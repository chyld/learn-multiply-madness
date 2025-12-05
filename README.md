# 🎯 Multiplication Practice

A simple app to help kids practice multiplication tables. Built with Vite + TypeScript.

## Features

- **Customizable ranges** - Set the number ranges for multiplication practice (e.g., "2-10")
- **Customizable session length** - Choose how many problems to solve (1-100)
- **Instant feedback** - Type the correct answer and immediately advance to the next problem (no delays!)
- **Persistent scoring** - Score is saved in browser storage
  - Points earned = total digits in the problem (e.g., "35 × 120" = 5 points)
  - **Completion bonus** - Finish all problems to earn bonus points equal to the problem count!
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
2. Select how many problems you want to solve (default: 5)
3. Click **Start Practice!**
4. Solve each multiplication problem by typing the answer
5. The app instantly advances when you type the correct answer - no waiting!
6. See your final score at the end!

## Scoring

- Each correct answer earns points equal to the total number of digits in the problem
- Example: Solving "7 × 8" earns 2 points (1 digit + 1 digit)
- Example: Solving "35 × 120" earns 5 points (2 digits + 3 digits)
- **Completion Bonus**: When you finish all problems, you earn bonus points equal to the number of problems (e.g., 10 problems = +10 bonus points!)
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
