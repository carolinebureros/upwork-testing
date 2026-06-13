# Upwork-Test Project Instructions

This is a Node.js/Express server project with TypeScript, ESLint, and Prettier configured.

## Project Overview
- **Type**: Node.js/Express API server
- **Language**: TypeScript
- **Port**: 3000 (default)
- **Tools**: ESLint, Prettier, Git

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Build for production: `npm run build`

## Development Commands
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript
- `npm start` - Run production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Folder Structure
```
upwork-test/
├── src/
│   └── index.ts
├── dist/
├── .eslintrc.json
├── .prettierrc
├── tsconfig.json
└── package.json
```

## Conventions
- Follow ESLint rules defined in `.eslintrc.json`
- Format code with Prettier before committing
- Use TypeScript for all source files
- Keep Express routes in separate files under `src/routes/`
