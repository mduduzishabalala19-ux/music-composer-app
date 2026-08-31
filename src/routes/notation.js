import express from 'express';
import SheetMusicService from '../services/sheetMusicService.js';
import { TonicSolfa } from '../utils/tonalSolfa.js';
import * as musicTheory from '../utils/musicTheory.js';

const router = express.Router();
const sheetMusicService = new SheetMusicService();

// Generate sheet music
router.post('/generate', (req, res) => {
  try {
    const { notes, timeSignature, key, tempo } = req.body;
    
    if (!notes || !Array.isArray(notes)) {
      return res.status(400).json({ error: 'Notes array is required' });
    }

    const sheetMusic = sheetMusicService.generateSheetMusic(
      notes,
      timeSignature,
      key,
      tempo
    );

    res.json(sheetMusic);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Convert to tonic solfa
router.post('/tonicSolfa', (req, res) => {
  try {
    const { notes, key } = req.body;
    
    if (!notes || !Array.isArray(notes)) {
      return res.status(400).json({ error: 'Notes array is required' });
    }

    const solfa = new TonicSolfa(key || 'C');
    const solfaNotation = notes.map(note => ({
      note,
      solfa: solfa.noteToSolfa(note, key)
    }));

    res.json(solfaNotation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Generate scale
router.get('/scale/:rootNote/:scaleType', (req, res) => {
  try {
    const { rootNote, scaleType } = req.params;
    const scale = musicTheory.generateScale(rootNote, scaleType);
    res.json({ rootNote, scaleType, scale });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Generate chord
router.get('/chord/:rootNote/:chordType', (req, res) => {
  try {
    const { rootNote, chordType } = req.params;
    const chord = musicTheory.getChord(rootNote, chordType);
    res.json({ rootNote, chordType, chord });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Export to MusicXML
router.post('/export/musicxml', (req, res) => {
  try {
    const { title, key, timeSignature, notes } = req.body;
    const xml = sheetMusicService.toMusicXML({ title, key, timeSignature, notes });
    res.set('Content-Type', 'application/xml');
    res.send(xml);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Export to ABC notation
router.post('/export/abc', (req, res) => {
  try {
    const { title, key, timeSignature, notes } = req.body;
    const abc = sheetMusicService.toABC({ title, key, timeSignature, notes });
    res.set('Content-Type', 'text/plain');
    res.send(abc);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
