import React from 'react';
import './ChordInput.css';

interface ChordInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
}

const ChordInput: React.FC<ChordInputProps> = ({ value, onChange, onSubmit }) => {
  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="chord-input-container">
      <textarea
        className="chord-input"
        placeholder="Enter chords separated by spaces. Press Enter for new row. Add titles with colon (e.g., Verse 1:)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyPress={handleKeyPress}
        rows={4}
      />
      <button className="chord-button" onClick={onSubmit}>
        Show Chords
      </button>
    </div>
  );
};

export default ChordInput;
