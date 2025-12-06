# Multiplication Practice

A beautifully designed app to help kids practice multiplication tables. Built with Vite + TypeScript, featuring a modern dark theme with glassmorphism styling.

## Features

- **Customizable ranges** - Set the number ranges for multiplication practice (e.g., "2-10")
- **Customizable session length** - Choose how many problems to solve (1-100)
- **Session timer** - Track how long each practice session takes (auto-starts and stops)
- **Session statistics** - View a detailed stats table at the end of each session
- **Instant feedback** - Type the correct answer and immediately advance to the next problem (no delays)
- **Persistent scoring** - Score is saved in browser storage
  - Points earned = total digits in the problem (e.g., "35 x 120" = 5 points)
  - Completion bonus - Finish all problems to earn bonus points equal to the problem count
  - Reset button to clear your score
- **Modern UI** - Dark gradient background, glassmorphism cards, gradient buttons, and smooth animations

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
5. The app instantly advances when you type the correct answer - no waiting
6. View your session statistics table at the end

## Session Statistics

At the end of each session, you'll see a statistics table showing:

| Statistic | Description |
|-----------|-------------|
| Questions Answered | Total number of problems in the session |
| Correct Answers | Number of correctly answered problems |
| Accuracy | Percentage of correct answers |
| Time Elapsed | How long the session took (MM:SS) |
| Points Earned | Points from correct answers (based on digit count) |
| Completion Bonus | Bonus points for finishing the session |
| Total Session Points | Sum of points earned and completion bonus |

## Scoring

- Each correct answer earns points equal to the total number of digits in the problem
- Example: Solving "7 x 8" earns 2 points (1 digit + 1 digit)
- Example: Solving "35 x 120" earns 5 points (2 digits + 3 digits)
- Completion Bonus: When you finish all problems, you earn bonus points equal to the number of problems (e.g., 10 problems = +10 bonus points)
- Your cumulative score is saved in browser localStorage
- Click the Reset button to start fresh

## Tech Stack

- [Vite](https://vite.dev) - Fast build tool
- TypeScript - Type-safe JavaScript
- [Inter Font](https://fonts.google.com/specimen/Inter) - Modern, readable typography

## Design System

| Element | Style |
|---------|-------|
| Background | Dark gradient (`#0f172a` → `#1e293b`) |
| Cards | Glassmorphism with blur effect |
| Buttons | Indigo-violet gradient with hover animations |
| Accents | Amber for score, emerald for success |
| Typography | Inter font family |

## Project Structure

```
src/
├── main.ts      # App entry point and orchestration
├── types.ts     # Shared TypeScript interfaces
├── game.ts      # Pure game logic (problems, scoring)
├── timer.ts     # Session timer module
├── storage.ts   # LocalStorage score persistence
├── ui/
│   ├── index.ts     # UI module barrel export
│   ├── render.ts    # HTML template rendering
│   ├── sections.ts  # Section visibility management
│   └── display.ts   # DOM update functions
└── style.css    # Modern design system with CSS custom properties
```
