// Tonic Solfa Notation System

export class TonicSolfa {
  constructor(tonicNote = 'C') {
    this.tonicNote = tonicNote;
    this.solfa = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Ti', 'Do'];
    this.abbreviations = ['d', 'r', 'm', 'f', 's', 'l', 't', 'd'];
  }

  // Convert note to solfa syllable
  noteToSolfa(note, key = this.tonicNote) {
    const noteValues = {
      'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11
    };
    
    const keyValues = {
      'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11
    };
    
    const noteMidi = noteValues[note.charAt(0)] || 0;
    const keyMidi = keyValues[key.charAt(0)] || 0;
    const interval = (noteMidi - keyMidi + 12) % 12;
    
    const scaleSteps = [0, 2, 4, 5, 7, 9, 11];
    const index = scaleSteps.indexOf(interval);
    
    return this.solfa[index] || 'Do';
  }

  // Generate solfa notation for a melody
  melodyToSolfa(melody, key = this.tonicNote) {
    return melody.map(note => this.noteToSolfa(note, key));
  }

  // Generate staff notation with solfa
  generateStaffWithSolfa(notes, timeValues, lyrics = []) {
    return notes.map((note, index) => ({
      note,
      solfa: this.noteToSolfa(note),
      timeValue: timeValues[index],
      lyrics: lyrics[index] || ''
    }));
  }

  // Validate solfa sequence
  validateSolfa(solfas) {
    const validSolfa = new Set(this.solfa);
    return solfas.every(s => validSolfa.has(s));
  }
}
