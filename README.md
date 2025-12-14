# Guitar Chord Finder 🎸

A TypeScript React application that generates guitar chord charts from chord names. Enter a chord name (like E, Am, C7, etc.) and see an interactive chord diagram showing finger positions.

## Features

- 🎵 Visual chord diagrams with proper fingering positions
- 📝 Support for major, minor, 7th, and major 7th chords
- 🎨 Clean, modern user interface
- ⚡ Fast chord lookup and rendering
- 📱 Responsive design

## Available Chords

- **Major:** C, D, E, F, G, A, B
- **Minor:** Am, Bm, Cm, Dm, Em, Fm, Gm
- **Seventh:** A7, B7, C7, D7, E7, F7, G7
- **Major 7th:** Amaj7, Cmaj7, Dmaj7, Emaj7, Fmaj7, Gmaj7

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+ (required by Vite)
- npm 9.6.7 or higher

### Installation

```bash
# Install dependencies
npm install
```

### Running the Application

```bash
# Start development server
npm run dev
```

The application will open at `http://localhost:5173`

### Building for Production

```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ChordChart.tsx      # Chord diagram visualization component
│   ├── ChordChart.css      # Chord chart styles
│   ├── ChordInput.tsx      # Input component for chord names
│   └── ChordInput.css      # Input styles
├── data/
│   └── chords.ts           # Chord database with fingering positions
├── types/
│   └── chord.ts            # TypeScript type definitions
├── App.tsx                 # Main application component
├── App.css                 # Main app styles
└── index.css               # Global styles
```

## How It Works

1. Enter a chord name in the input field (e.g., "E", "Am", "C7")
2. Press Enter or click "Show Chord"
3. The application displays an interactive chord diagram showing:
   - String positions (E, A, D, G, B, e)
   - Fret positions
   - Finger placements (numbered 1-4)
   - Open strings (○) and muted strings (✕)

## Technologies Used

- **React 18** - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **CSS3** - Styling and animations

## Chord Diagram Legend

- **Numbers (1-4):** Finger positions on the fretboard
- **○ (Circle):** Open string (play without fretting)
- **✕ (X):** Muted string (don't play)
- **Dots:** Where to place your fingers on the fretboard

## Note on Node.js Version

**Important:** This project requires Node.js version 20.19+ or 22.12+ due to Vite requirements. If you're running an older version (like 18.17.1), you'll need to upgrade Node.js to run the development server.

## Contributing

Feel free to add more chords to the database in `src/data/chords.ts`!

## License

MIT

import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
globalIgnores(['dist']),
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
