import express from 'express';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// In-memory storage (replace with database)
const compositions = new Map();

// Create new composition
router.post('/', (req, res) => {
  try {
    const { title, description, key, timeSignature, tempo, instruments } = req.body;
    
    const composition = {
      id: uuidv4(),
      title: title || 'Untitled Composition',
      description,
      key: key || 'C',
      timeSignature: timeSignature || '4/4',
      tempo: tempo || 120,
      instruments: instruments || [],
      measures: [],
      lyrics: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    compositions.set(composition.id, composition);
    res.status(201).json(composition);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Get all compositions
router.get('/', (req, res) => {
  const compositionList = Array.from(compositions.values());
  res.json(compositionList);
});

// Get specific composition
router.get('/:id', (req, res) => {
  const composition = compositions.get(req.params.id);
  if (!composition) {
    return res.status(404).json({ error: 'Composition not found' });
  }
  res.json(composition);
});

// Update composition
router.put('/:id', (req, res) => {
  const composition = compositions.get(req.params.id);
  if (!composition) {
    return res.status(404).json({ error: 'Composition not found' });
  }

  const updated = { ...composition, ...req.body, updatedAt: new Date() };
  compositions.set(req.params.id, updated);
  res.json(updated);
});

// Delete composition
router.delete('/:id', (req, res) => {
  if (!compositions.has(req.params.id)) {
    return res.status(404).json({ error: 'Composition not found' });
  }
  compositions.delete(req.params.id);
  res.json({ message: 'Composition deleted' });
});

export default router;
