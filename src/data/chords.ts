import type { ChordDatabase, ChordFingering } from '../types/chord';

// Comprehensive chord database with common guitar chords
export const chordDatabase: ChordDatabase = {
  // Major chords
  'C': {
    name: 'C',
    fingers: ['x', 3, 2, 0, 1, 0],
    frets: [-1, 3, 2, 0, 1, 0],
    baseFret: 1,
  },
  'D': {
    name: 'D',
    fingers: ['x', 'x', 0, 2, 3, 2],
    frets: [-1, -1, 0, 2, 3, 2],
    baseFret: 1,
  },
  'E': {
    name: 'E',
    fingers: [0, 2, 2, 1, 0, 0],
    frets: [0, 2, 2, 1, 0, 0],
    baseFret: 1,
  },
  'F': {
    name: 'F',
    fingers: [1, 3, 3, 2, 1, 1],
    frets: [1, 3, 3, 2, 1, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 0, toString: 5 }],
  },
  'F#': {
    name: 'F#',
    fingers: [2, 4, 4, 3, 2, 2],
    frets: [2, 4, 4, 3, 2, 2],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 0, toString: 5 }],
  },
  'G': {
    name: 'G',
    fingers: [3, 2, 0, 0, 0, 3],
    frets: [3, 2, 0, 0, 0, 3],
    baseFret: 1,
  },
  'A': {
    name: 'A',
    fingers: ['x', 0, 2, 2, 2, 0],
    frets: [-1, 0, 2, 2, 2, 0],
    baseFret: 1,
  },
  'B': {
    name: 'B',
    fingers: ['x', 2, 4, 4, 4, 2],
    frets: [-1, 2, 4, 4, 4, 2],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 5 }],
  },
  'G#': {
    name: 'G#',
    fingers: [4, 6, 6, 5, 4, 4],
    frets: [4, 6, 6, 5, 4, 4],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 0, toString: 5 }],
  },

  // Minor chords
  'Am': {
    name: 'Am',
    fingers: ['x', 0, 2, 2, 1, 0],
    frets: [-1, 0, 2, 2, 1, 0],
    baseFret: 1,
  },
  'Bm': {
    name: 'Bm',
    fingers: ['x', 2, 4, 4, 3, 2],
    frets: [-1, 2, 4, 4, 3, 2],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 1, toString: 5 }],
  },
  'Cm': {
    name: 'Cm',
    fingers: ['x', 3, 5, 5, 4, 3],
    frets: [-1, 3, 5, 5, 4, 3],
    baseFret: 3,
    barres: [{ fret: 3, fromString: 1, toString: 5 }],
  },
  'C#m': {
    name: 'C#m',
    fingers: ['x', 4, 6, 6, 5, 4],
    frets: [-1, 4, 6, 6, 5, 4],
    baseFret: 4,
    barres: [{ fret: 4, fromString: 1, toString: 5 }],
  },
  'Dm': {
    name: 'Dm',
    fingers: ['x', 'x', 0, 2, 3, 1],
    frets: [-1, -1, 0, 2, 3, 1],
    baseFret: 1,
  },
  'Em': {
    name: 'Em',
    fingers: [0, 2, 2, 0, 0, 0],
    frets: [0, 2, 2, 0, 0, 0],
    baseFret: 1,
  },
  'Fm': {
    name: 'Fm',
    fingers: [1, 3, 3, 1, 1, 1],
    frets: [1, 3, 3, 1, 1, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 0, toString: 5 }],
  },
  'F#m': {
    name: 'F#m',
    fingers: [2, 4, 4, 2, 2, 2],
    frets: [2, 4, 4, 2, 2, 2],
    baseFret: 2,
    barres: [{ fret: 2, fromString: 0, toString: 5 }],
  },
  'Gm': {
    name: 'Gm',
    fingers: [3, 5, 5, 3, 3, 3],
    frets: [3, 5, 5, 3, 3, 3],
    baseFret: 3,
    barres: [{ fret: 3, fromString: 0, toString: 5 }],
  },

  // Seventh chords
  'A7': {
    name: 'A7',
    fingers: ['x', 0, 2, 0, 2, 0],
    frets: [-1, 0, 2, 0, 2, 0],
    baseFret: 1,
  },
  'B7': {
    name: 'B7',
    fingers: ['x', 2, 1, 2, 0, 2],
    frets: [-1, 2, 1, 2, 0, 2],
    baseFret: 1,
  },
  'C7': {
    name: 'C7',
    fingers: ['x', 3, 2, 3, 1, 0],
    frets: [-1, 3, 2, 3, 1, 0],
    baseFret: 1,
  },
  'D7': {
    name: 'D7',
    fingers: ['x', 'x', 0, 2, 1, 2],
    frets: [-1, -1, 0, 2, 1, 2],
    baseFret: 1,
  },
  'E7': {
    name: 'E7',
    fingers: [0, 2, 0, 1, 0, 0],
    frets: [0, 2, 0, 1, 0, 0],
    baseFret: 1,
  },
  'F7': {
    name: 'F7',
    fingers: [1, 3, 1, 2, 1, 1],
    frets: [1, 3, 1, 2, 1, 1],
    baseFret: 1,
    barres: [{ fret: 1, fromString: 0, toString: 5 }],
  },
  'G7': {
    name: 'G7',
    fingers: [3, 2, 0, 0, 0, 1],
    frets: [3, 2, 0, 0, 0, 1],
    baseFret: 1,
  },

  // Major seventh chords
  'Cmaj7': {
    name: 'Cmaj7',
    fingers: ['x', 3, 2, 0, 0, 0],
    frets: [-1, 3, 2, 0, 0, 0],
    baseFret: 1,
  },
  'Dmaj7': {
    name: 'Dmaj7',
    fingers: ['x', 'x', 0, 2, 2, 2],
    frets: [-1, -1, 0, 2, 2, 2],
    baseFret: 1,
  },
  'Emaj7': {
    name: 'Emaj7',
    fingers: [0, 2, 1, 1, 0, 0],
    frets: [0, 2, 1, 1, 0, 0],
    baseFret: 1,
  },
  'Fmaj7': {
    name: 'Fmaj7',
    fingers: ['x', 'x', 3, 2, 1, 0],
    frets: [-1, -1, 3, 2, 1, 0],
    baseFret: 1,
  },
  'Gmaj7': {
    name: 'Gmaj7',
    fingers: [3, 2, 0, 0, 0, 2],
    frets: [3, 2, 0, 0, 0, 2],
    baseFret: 1,
  },
  'Amaj7': {
    name: 'Amaj7',
    fingers: ['x', 0, 2, 1, 2, 0],
    frets: [-1, 0, 2, 1, 2, 0],
    baseFret: 1,
  },
};

export const getChord = (chordName: string): ChordFingering | null => {
  // Normalize the chord name: first letter uppercase, rest as-is for proper matching
  // e.g., "am" -> "Am", "c7" -> "C7", "emaj7" -> "Emaj7"
  if (!chordName) return null;
  
  const normalized = chordName.charAt(0).toUpperCase() + chordName.slice(1);
  return chordDatabase[normalized] || null;
};
