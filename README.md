# 🎯 Multiplication Practice

A fun, interactive app to help kids practice multiplication tables. Built with Vite + TypeScript.

## Features

- **Customizable ranges** - Set the number ranges for multiplication practice (e.g., "2-10")
- **Real-time answer checking** - No submit button needed! Just type the correct answer
- **Instant feedback** - Green flash animation when you get it right
- **5-question quizzes** - Quick practice sessions
- **Score tracking** - See how many you got correct with emoji feedback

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

## Tech Stack

- [Vite](https://vite.dev) - Fast build tool
- TypeScript - Type-safe JavaScript
- Vanilla CSS - Custom styling with animations

## Project Structure

```
src/
├── main.ts      # App UI and event handling
├── game.ts      # Game logic and state management
└── style.css    # Kid-friendly styling
```
