# AngularApp1 (Assignment 1) — User Profile Dashboard

This project is a simple Angular + TypeScript app that shows a user dashboard using **three components**:

- **UserCard**: basic user info (name, age, email, role, picture)
- **UserStatus**: online/offline status with a toggle
- **UserBio**: bio section that can be edited

The components share user data using a small **service** (RxJS `BehaviorSubject`).

## What this demonstrates (Ch. 1–3)
- Angular CLI project structure
- Standalone components and templates
- Component interaction using a shared service
- Encapsulated styles (each component has its own SCSS file)
- TypeScript interface for user data

## How to run
1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
ng serve --open
```

Then visit `http://localhost:4200` if it doesn't open automatically.

## Project layout (important folders)
- `src/app/components/` — the 3 components
- `src/app/services/` — shared services
- `src/app/models/` — TypeScript interfaces

## Git / GitHub notes
Typical workflow:

```bash
git add .
git commit -m "Finish dashboard components"
git push
```

