# Vibe coding project - Guitar Chord Finder

A TypeScript React application that generates guitar chord charts from chord names. Enter chord names and see SVG chord diagrams showing finger positions.

## Features

- **Multiple Chord Support**: Enter multiple chords separated by spaces on each line
- **Section Titles**: Add titles ending with `:` (e.g., "Verse 1:", "Chorus:")
- **PNG Export**: Export all chord charts as a single image

## How to Use

### Basic Usage

Enter chords separated by spaces:

```
E Am D G
```

### With Line Breaks

Press Enter to start a new row:

```
E Am
D G
```

### With Section Titles

Add titles ending with `:` to organize your song:

```
Intro:
G D Em C

Verse 1:
G D
Em C

Chorus:
C D G Em
C D G
```

## Available Chords

- **Major**: C, D, E, F, F#, G, G#, A, B
- **Minor**: Am, Bm, Cm, C#m, Dm, Em, Fm, F#m, Gm
- **Seventh**: A7, B7, C7, D7, E7, F7, G7
- **Major 7th**: Amaj7, Cmaj7, Dmaj7, Emaj7, Fmaj7, Gmaj7

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```
