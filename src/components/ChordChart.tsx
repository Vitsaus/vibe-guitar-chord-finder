import React from 'react';
import type { ChordFingering } from '../types/chord';
import './ChordChart.css';

interface ChordChartProps {
  chord: ChordFingering;
}

const ChordChart: React.FC<ChordChartProps> = ({ chord }) => {
  const numStrings = 6;
  const numFrets = 5;
  const stringSpacing = 20;
  const fretSpacing = 25;
  const marginLeft = 25;
  const marginRight = 25;
  const marginTop = 25;
  const marginBottom = 25;
  const dotRadius = 6;

  const width = marginLeft + marginRight + (numStrings - 1) * stringSpacing;
  const height = marginTop + marginBottom + numFrets * fretSpacing;

  return (
    <div className="chord-chart-container">
      <h2 className="chord-name">{chord.name}</h2>
      <svg width={width} height={height} className="chord-svg">
        {/* Draw strings (vertical lines) */}
        {Array.from({ length: numStrings }).map((_, i) => (
          <line
            key={`string-${i}`}
            x1={marginLeft + i * stringSpacing}
            y1={marginTop}
            x2={marginLeft + i * stringSpacing}
            y2={marginTop + numFrets * fretSpacing}
            stroke="#333"
            strokeWidth="2"
          />
        ))}

        {/* Draw frets (horizontal lines) */}
        {Array.from({ length: numFrets + 1 }).map((_, i) => (
          <line
            key={`fret-${i}`}
            x1={marginLeft}
            y1={marginTop + i * fretSpacing}
            x2={marginLeft + (numStrings - 1) * stringSpacing}
            y2={marginTop + i * fretSpacing}
            stroke="#333"
            strokeWidth={i === 0 ? '4' : '2'}
          />
        ))}

        {/* Draw base fret indicator - always show, centered in left margin */}
        <text
          x={marginLeft / 2}
          y={marginTop + fretSpacing / 2 + 3}
          fontSize="10"
          fill="#333"
          textAnchor="middle"
        >
          {chord.baseFret}
        </text>

        {/* Draw barre lines first so they appear behind finger dots - always on first fret line */}
        {chord.barres?.map((barre, index) => {
          const y = marginTop + fretSpacing / 2; // Always on first fret
          const x1 = marginLeft + barre.fromString * stringSpacing;
          const x2 = marginLeft + barre.toString * stringSpacing;
          
          return (
            <g key={`barre-${index}`}>
              {/* Barre line */}
              <line
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke="#333"
                strokeWidth="10"
                strokeLinecap="round"
                opacity="0.9"
              />
            </g>
          );
        })}

        {/* Draw finger positions on top of barres */}
        {chord.frets.map((fret, stringIndex) => {
          const x = marginLeft + stringIndex * stringSpacing;

          if (fret === -1) {
            // Muted string (X)
            return (
              <g key={`marker-${stringIndex}`}>
                <line
                  x1={x - 3}
                  y1={marginTop - 13 - 3}
                  x2={x + 3}
                  y2={marginTop - 13 + 3}
                  stroke="#333"
                  strokeWidth="1.5"
                />
                <line
                  x1={x - 3}
                  y1={marginTop - 13 + 3}
                  x2={x + 3}
                  y2={marginTop - 13 - 3}
                  stroke="#333"
                  strokeWidth="1.5"
                />
              </g>
            );
          } else if (fret === 0) {
            // Open string (O)
            return (
              <circle
                key={`marker-${stringIndex}`}
                cx={x}
                cy={marginTop - 13}
                r="4"
                fill="none"
                stroke="#333"
                strokeWidth="1.5"
              />
            );
          } else {
            // Fretted note
            const adjustedFret = fret - chord.baseFret + 1;
            const y = marginTop + adjustedFret * fretSpacing - fretSpacing / 2;
            
            // Check if this finger position is part of a barre
            const isPartOfBarre = chord.barres?.some(
              (barre) => barre.fret === fret && 
                         stringIndex >= barre.fromString && 
                         stringIndex <= barre.toString
            );
            
            // Don't draw individual dots for positions that are part of the barre
            if (isPartOfBarre) {
              return null;
            }
            
            return (
              <g key={`marker-${stringIndex}`}>
                <circle
                  cx={x}
                  cy={y}
                  r={dotRadius}
                  fill="#333"
                />
                {/* Finger number */}
                {chord.fingers[stringIndex] !== 'x' && 
                 chord.fingers[stringIndex] !== 0 && (
                  <text
                    x={x}
                    y={y + 2}
                    fontSize="8"
                    fill="white"
                    textAnchor="middle"
                    fontWeight="bold"
                  >
                    {chord.fingers[stringIndex]}
                  </text>
                )}
              </g>
            );
          }
        })}

        {/* String labels at bottom (E A D G B E) */}
        {['E', 'A', 'D', 'G', 'B', 'e'].map((note, i) => (
          <text
            key={`label-${i}`}
            x={marginLeft + i * stringSpacing}
            y={height - 10}
            fontSize="10"
            fill="#666"
            textAnchor="middle"
          >
            {note}
          </text>
        ))}
      </svg>
    </div>
  );
};

export default ChordChart;
