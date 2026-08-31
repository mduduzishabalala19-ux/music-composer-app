// Music theory utility functions

const noteValues = {
  'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11
};

const notesToSolfa = {
  0: 'Do', 1: 'Di', 2: 'Re', 3: 'Ri', 4: 'Mi',
  5: 'Fa', 6: 'Fi', 7: 'Sol', 8: 'Si', 9: 'La',
  10: 'Li', 11: 'Ti'
};

export function noteToMIDI(note) {
  const match = note.match(/([A-G])([#b]?)(\d)/);
  if (!match) throw new Error(`Invalid note: ${note}`);
  
  const [, noteName, accidental, octave] = match;
  let value = noteValues[noteName];
  
  if (accidental === '#') value += 1;
  if (accidental === 'b') value -= 1;
  
  return (parseInt(octave) + 1) * 12 + value;
}

export function midiToNote(midi) {
  const octave = Math.floor(midi / 12) - 1;
  const noteIndex = midi % 12;
  const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  return notes[noteIndex] + octave;
}

export function noteToSolfa(note) {
  const midi = noteToMIDI(note);
  const noteClass = midi % 12;
  return notesToSolfa[noteClass];
}

export function generateScale(rootNote, scaleType = 'major') {
  const scales = {
    major: [0, 2, 4, 5, 7, 9, 11],
    minor: [0, 2, 3, 5, 7, 8, 10],
    pentatonic: [0, 2, 4, 7, 9],
    dorian: [0, 2, 3, 5, 7, 9, 10],
    phrygian: [0, 1, 3, 5, 7, 8, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11],
    mixolydian: [0, 2, 4, 5, 7, 9, 10],
  };
  
  const rootMidi = noteToMIDI(rootNote);
  const scale = scales[scaleType] || scales.major;
  
  return scale.map(interval => midiToNote(rootMidi + interval));
}

export function harmonize(melody, harmonyType = 'thirds') {
  const intervals = {
    thirds: 4,
    fourths: 5,
    fifths: 7,
    sixths: 9,
  };
  
  const interval = intervals[harmonyType] || intervals.thirds;
  return melody.map(note => {
    const midi = noteToMIDI(note);
    return midiToNote(midi + interval);
  });
}

export function getChord(rootNote, chordType = 'major') {
  const chords = {
    major: [0, 4, 7],
    minor: [0, 3, 7],
    diminished: [0, 3, 6],
    augmented: [0, 4, 8],
    maj7: [0, 4, 7, 11],
    min7: [0, 3, 7, 10],
    dom7: [0, 4, 7, 10],
  };
  
  const rootMidi = noteToMIDI(rootNote);
  const intervals = chords[chordType] || chords.major;
  
  return intervals.map(interval => midiToNote(rootMidi + interval));
}

export function transposeNote(note, semitones) {
  const midi = noteToMIDI(note);
  return midiToNote(midi + semitones);
}

export function getIntervalName(note1, note2) {
  const midi1 = noteToMIDI(note1);
  const midi2 = noteToMIDI(note2);
  const semitones = Math.abs(midi2 - midi1) % 12;
  
  const intervals = {
    0: 'unison',
    1: 'minor second',
    2: 'major second',
    3: 'minor third',
    4: 'major third',
    5: 'perfect fourth',
    6: 'tritone',
    7: 'perfect fifth',
    8: 'minor sixth',
    9: 'major sixth',
    10: 'minor seventh',
    11: 'major seventh',
  };
  
  return intervals[semitones] || 'unknown';
}
