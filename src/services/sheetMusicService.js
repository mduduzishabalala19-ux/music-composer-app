// Sheet Music Generation Service using VexFlow
import { StaveNote, Beam, Voice, Formatter, Renderer } from 'vexflow';

export class SheetMusicService {
  constructor() {
    this.VF = require('vexflow').Flow;
  }

  // Generate sheet music from notes
  generateSheetMusic(notes, timeSignature = '4/4', key = 'C', tempo = 120) {
    return {
      notes,
      timeSignature,
      key,
      tempo,
      measures: this.groupNotesIntoMeasures(notes, timeSignature)
    };
  }

  groupNotesIntoMeasures(notes, timeSignature = '4/4') {
    const [beats, noteValue] = timeSignature.split('/').map(Number);
    const beatsPerMeasure = beats;
    const measures = [];
    let currentMeasure = [];
    let currentBeatCount = 0;

    for (const note of notes) {
      const duration = note.duration || 1;
      
      if (currentBeatCount + duration > beatsPerMeasure) {
        measures.push(currentMeasure);
        currentMeasure = [note];
        currentBeatCount = duration;
      } else {
        currentMeasure.push(note);
        currentBeatCount += duration;
      }
    }

    if (currentMeasure.length > 0) {
      measures.push(currentMeasure);
    }

    return measures;
  }

  // Convert to MusicXML format
  toMusicXML(composition) {
    const xmlHeader = '<?xml version="1.0" encoding="UTF-8"?>';
    const scorePartwise = '<score-partwise version="3.0">';
    
    let xml = xmlHeader + '\n' + scorePartwise;
    
    // Add work title
    if (composition.title) {
      xml += `<work><work-title>${composition.title}</work-title></work>`;
    }
    
    // Add parts
    // This is a simplified version - full implementation would be more complex
    xml += '</score-partwise>';
    
    return xml;
  }

  // Export to ABC notation
  toABC(composition) {
    let abc = 'X:1\n';
    abc += `T:${composition.title || 'Untitled'}\n`;
    abc += `M:${composition.timeSignature || '4/4'}\n`;
    abc += `L:1/8\n`;
    abc += `K:${composition.key || 'C'}\n`;
    
    // Convert notes to ABC format
    if (composition.notes) {
      abc += composition.notes.map(note => this.noteToABC(note)).join('');
    }
    
    return abc;
  }

  noteToABC(note) {
    // Simplified ABC conversion
    const abcMap = {
      'C': 'C', 'D': 'D', 'E': 'E', 'F': 'F', 'G': 'G', 'A': 'A', 'B': 'B'
    };
    const duration = note.duration || 1;
    return (abcMap[note.name] || 'C') + (duration !== 1 ? duration : '');
  }
}

export default SheetMusicService;
