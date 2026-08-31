// Orchestra Management Service
import { config } from '../config/config.js';

export class OrchestraService {
  constructor() {
    this.instrumentGroups = {
      strings: ['violin1', 'violin2', 'viola', 'cello', 'bass'],
      woodwinds: ['flute', 'oboe', 'clarinet', 'bassoon'],
      brass: ['horn', 'trumpet', 'trombone', 'tuba'],
      percussion: ['timpani', 'snare', 'bass drum', 'cymbals', 'xylophone'],
    };
  }

  // Create orchestra arrangement
  createArrangement(melody, arrangement = 'full') {
    const arrangements = {
      solo: this.soloArrangement(melody),
      chamber: this.chamberArrangement(melody),
      full: this.fullOrchestraArrangement(melody),
      operatic: this.operaticArrangement(melody),
    };

    return arrangements[arrangement] || arrangements.full;
  }

  soloArrangement(melody) {
    return {
      instruments: ['violin'],
      parts: {
        violin: melody
      }
    };
  }

  chamberArrangement(melody) {
    const harmony = this.harmonize(melody);
    return {
      instruments: ['violin', 'viola', 'cello'],
      parts: {
        violin: melody,
        viola: harmony[0],
        cello: harmony[1]
      }
    };
  }

  fullOrchestraArrangement(melody) {
    const harmonies = this.harmonize(melody, 3);
    const bass = this.createBassLine(melody);

    return {
      instruments: config.instruments.orchestra,
      parts: {
        strings: {
          violin1: melody,
          violin2: harmonies[0],
          viola: harmonies[1],
          cello: harmonies[2],
          bass: bass
        },
        woodwinds: {
          flute: melody,
          oboe: harmonies[0],
          clarinet: harmonies[1],
          bassoon: bass
        },
        brass: {
          horn: harmonies[0],
          trumpet: melody,
          trombone: harmonies[1]
        },
        percussion: {
          timpani: this.createPercussionPattern(melody.length, 'timpani')
        }
      }
    };
  }

  operaticArrangement(melody) {
    return {
      instruments: [...config.instruments.opera, ...config.instruments.orchestra],
      vocal: config.instruments.opera,
      orchestral: this.fullOrchestraArrangement(melody)
    };
  }

  harmonize(melody, parts = 2) {
    // Create harmonies at different intervals
    const intervals = [4, 7]; // thirds and fifths
    return intervals.slice(0, parts).map(interval => 
      melody.map(note => ({
        ...note,
        interval: interval
      }))
    );
  }

  createBassLine(melody) {
    // Create a bass line that follows the harmony
    return melody.map((note, i) => ({
      ...note,
      octave: (note.octave || 4) - 2,
      duration: i % 4 === 0 ? note.duration * 2 : note.duration
    }));
  }

  createPercussionPattern(length, instrument) {
    const patterns = {
      timpani: (len) => Array(len).fill(null).map((_, i) => i % 4 === 0 ? 'hit' : 'rest'),
      snare: (len) => Array(len).fill(null).map((_, i) => i % 2 === 1 ? 'hit' : 'rest'),
    };

    return (patterns[instrument] || patterns.timpani)(length);
  }

  // Transpose entire arrangement
  transpose(arrangement, semitones) {
    const transposed = { ...arrangement };
    Object.keys(arrangement.parts).forEach(section => {
      if (typeof arrangement.parts[section] === 'object') {
        Object.keys(arrangement.parts[section]).forEach(instrument => {
          transposed.parts[section][instrument] = arrangement.parts[section][instrument].map(note => ({
            ...note,
            semitones: (note.semitones || 0) + semitones
          }));
        });
      }
    });
    return transposed;
  }

  // Get instrumentation details
  getInstrumentInfo(instrumentName) {
    const instruments = {
      violin: { range: ['G3', 'E7'], clef: 'treble' },
      viola: { range: ['C3', 'G6'], clef: 'alto' },
      cello: { range: ['C2', 'D6'], clef: 'bass' },
      bass: { range: ['E1', 'G4'], clef: 'bass' },
      flute: { range: ['C4', 'C7'], clef: 'treble' },
      clarinet: { range: ['E3', 'G6'], clef: 'treble' },
      trumpet: { range: ['E3', 'G6'], clef: 'treble' },
      horn: { range: ['B1', 'F6'], clef: 'treble' },
      trombone: { range: ['E2', 'G5'], clef: 'bass' },
      timpani: { range: ['D2', 'A3'], clef: 'bass' },
    };

    return instruments[instrumentName.toLowerCase()] || null;
  }
}

export default OrchestraService;
