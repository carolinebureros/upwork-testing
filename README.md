# Upwork-Test

A Node.js/Express API server project built with TypeScript.

## Features

- ⚡ Express.js server
- 📘 TypeScript for type safety
- 🎯 ESLint for code quality
- 🎨 Prettier for code formatting
- 🔧 Development and production modes

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

## Development

Start the development server:
```bash
npm run dev
```

The server will run on `http://localhost:3000`

## Available Scripts

- `npm run dev` - Start development server with ts-node
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Project Structure

```
upwork-test/
├── src/
│   └── index.ts              # Main application entry point
├── dist/                     # Compiled JavaScript (generated)
├── .github/
│   └── copilot-instructions.md
├── .eslintrc.json            # ESLint configuration
├── .prettierrc                # Prettier configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Project dependencies
├── .gitignore                # Git ignore rules
└── README.md                 # This file
```

## API Endpoints

- `GET /` - Welcome message
- `GET /api/health` - Health check endpoint

## Configuration

### Environment Variables

- `PORT` - Server port (default: 3000)

Create a `.env` file in the project root to override defaults:
```
PORT=3001
```

### Code Style

The project uses ESLint and Prettier to maintain code consistency. Run the following commands:

```bash
npm run lint    # Check for code issues
npm run format  # Automatically format code
```

## License

MIT


```This is a testing