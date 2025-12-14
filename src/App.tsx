import { useState, useRef } from 'react'
import './App.css'
import ChordInput from './components/ChordInput'
import ChordChart from './components/ChordChart'
import { getChord } from './data/chords'
import type { ChordFingering } from './types/chord'
import html2canvas from 'html2canvas'

function App() {
  const [inputValue, setInputValue] = useState('')
  const [chordRows, setChordRows] = useState<{ title?: string; chords: ChordFingering[] }[]>([])
  const [errorMessage, setErrorMessage] = useState('')
  const chordsContainerRef = useRef<HTMLDivElement>(null)

  const handleChordSearch = () => {
    if (!inputValue.trim()) {
      setErrorMessage('Please enter chord names separated by spaces')
      setChordRows([])
      return
    }

    // Split by \n first to get rows, then split each row by spaces
    const rows = inputValue.split(/\r?\n/)
    const allFoundChords: { title?: string; chords: ChordFingering[] }[] = []
    const notFoundChords: string[] = []
    let currentTitle: string | undefined = undefined

    rows.forEach(row => {
      const trimmedRow = row.trim()
      
      // Skip empty lines
      if (trimmedRow.length === 0) {
        return
      }
      
      // Check if this is a title row (contains :)
      if (trimmedRow.includes(':')) {
        currentTitle = trimmedRow.replace(':', '').trim()
        return
      }
      
      const chordNames = trimmedRow.split(/\s+/).filter(name => name.length > 0)
      const rowChords: ChordFingering[] = []
      
      chordNames.forEach(name => {
        const chord = getChord(name)
        if (chord) {
          rowChords.push(chord)
        } else {
          notFoundChords.push(name)
        }
      })
      
      if (rowChords.length > 0) {
        allFoundChords.push({ 
          title: currentTitle,
          chords: rowChords 
        })
        currentTitle = undefined // Reset title after using it
      }
    })

    if (allFoundChords.length > 0) {
      setChordRows(allFoundChords)
      if (notFoundChords.length > 0) {
        setErrorMessage(`Chords not found: ${notFoundChords.join(', ')}`)
      } else {
        setErrorMessage('')
      }
    } else {
      setChordRows([])
      setErrorMessage(`No valid chords found. Try: C, D, E, F, G, A, B, Am, Em, etc.`)
    }
  }

  const handleExportImage = async () => {
    if (!chordsContainerRef.current) return

    try {
      const canvas = await html2canvas(chordsContainerRef.current, {
        backgroundColor: '#f8f9fa',
        scale: 2, // Higher quality
      })
      
      // Convert canvas to blob and download
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = 'chord-charts.png'
          link.href = url
          link.click()
          URL.revokeObjectURL(url)
        }
      })
    } catch (error) {
      console.error('Error exporting image:', error)
      setErrorMessage('Failed to export image')
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎸 Guitar Chord Finder</h1>
      </header>

      <main className="app-main">
        <aside className="sidebar">
          <div className="sidebar-content">
            <p className="subtitle">Enter chord names separated by spaces. Press Enter for new row. Add section titles ending with :</p>
            
            <ChordInput
              value={inputValue}
              onChange={setInputValue}
              onSubmit={handleChordSearch}
            />

            {chordRows.length > 0 && (
              <button className="export-button" onClick={handleExportImage}>
                Export as PNG
              </button>
            )}
          </div>
        </aside>

        <div className="content">
          {errorMessage && (
            <div className="error-message">{errorMessage}</div>
          )}

          {chordRows.length > 0 && (
            <div className="chords-container" ref={chordsContainerRef}>
            {chordRows.map((row, rowIndex) => (
              <div key={`row-${rowIndex}`} className="chord-section">
                {row.title && <h3 className="section-title">{row.title}</h3>}
                <div className="chords-row">
                  {row.chords.map((chord, chordIndex) => (
                    <ChordChart key={`${chord.name}-${rowIndex}-${chordIndex}`} chord={chord} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

          {chordRows.length === 0 && !errorMessage && (
            <div className="instructions">
              <h3>Available chords:</h3>
              <div className="chord-list">
                <div>
                  <strong>Major:</strong> C, D, E, F, G, A, B
                </div>
                <div>
                  <strong>Minor:</strong> Am, Bm, Cm, Dm, Em, Fm, Gm
                </div>
                <div>
                  <strong>Seventh:</strong> A7, B7, C7, D7, E7, F7, G7
                </div>
                <div>
                  <strong>Major 7th:</strong> Amaj7, Cmaj7, Dmaj7, Emaj7, Fmaj7, Gmaj7
                </div>
              </div>
              <p className="hint">💡 You can enter multiple chords separated by spaces, press Enter to start a new row!</p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
