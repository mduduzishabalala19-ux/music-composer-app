import express from 'express';
import AILyricsService from '../services/aiLyricsService.js';

const router = express.Router();
const aiLyricsService = new AILyricsService();

// Generate lyrics
router.post('/generate', async (req, res) => {
  try {
    const { prompt, style, language } = req.body;
    
    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    const lyrics = await aiLyricsService.generateLyrics(
      prompt,
      style || 'choral',
      language || 'en'
    );

    res.json({ lyrics });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate lyrics for melody
router.post('/forMelody', async (req, res) => {
  try {
    const { melody, tempoMarks, style } = req.body;
    
    if (!melody || !Array.isArray(melody)) {
      return res.status(400).json({ error: 'Melody array is required' });
    }

    const lyrics = await aiLyricsService.generateLyricsForMelody(
      melody,
      tempoMarks,
      style || 'choral'
    );

    res.json({ lyrics });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate chorus
router.post('/chorus', async (req, res) => {
  try {
    const { theme, numberOfLines } = req.body;
    
    if (!theme) {
      return res.status(400).json({ error: 'Theme is required' });
    }

    const lyrics = await aiLyricsService.generateChorusLyrics(
      theme,
      numberOfLines || 4
    );

    res.json({ lyrics });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generate opera libretto
router.post('/opera', async (req, res) => {
  try {
    const { scene, characters } = req.body;
    
    if (!scene) {
      return res.status(400).json({ error: 'Scene description is required' });
    }

    const libretto = await aiLyricsService.generateOperaLibretto(
      scene,
      characters || []
    );

    res.json({ libretto });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
