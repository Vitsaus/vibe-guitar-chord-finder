export interface ChordFingering {
  name: string;
  fingers: (number | 'x')[];  // 0 = open, x = muted, 1-4 = finger position (fret)
  frets: number[];             // The fret number for each string (0 = open, -1 = muted)
  baseFret: number;            // Starting fret for the diagram
  barres?: Array<{             // Optional barre chords
    fret: number;              // Which fret the barre is on
    fromString: number;        // Starting string (0-5, where 0 is low E)
    toString: number;          // Ending string (0-5)
  }>;
}

export interface ChordDatabase {
  [key: string]: ChordFingering;
}
