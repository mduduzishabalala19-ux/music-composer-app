import express from 'express';
import OrchestraService from '../services/orchestraService.js';

const router = express.Router();
const orchestraService = new OrchestraService();

// Create orchestral arrangement
router.post('/arrange', (req, res) => {
  try {
    const { melody, arrangement } = req.body;
    
    if (!melody || !Array.isArray(melody)) {
      return res.status(400).json({ error: 'Melody array is required' });
    }

    const orchestrated = orchestraService.createArrangement(
      melody,
      arrangement || 'full'
    );

    res.json(orchestrated);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get instrument information
router.get('/instrument/:name', (req, res) => {
  try {
    const info = orchestraService.getInstrumentInfo(req.params.name);
    if (!info) {
      return res.status(404).json({ error: 'Instrument not found' });
    }
    res.json(info);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Transpose arrangement
router.post('/transpose', (req, res) => {
  try {
    const { arrangement, semitones } = req.body;
    
    if (!arrangement || semitones === undefined) {
      return res.status(400).json({ error: 'Arrangement and semitones are required' });
    }

    const transposed = orchestraService.transpose(arrangement, semitones);
    res.json(transposed);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
