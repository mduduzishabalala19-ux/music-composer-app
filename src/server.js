import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';
import compositionRoutes from './routes/compositions.js';
import notationRoutes from './routes/notation.js';
import lyricsRoutes from './routes/lyrics.js';
import orchestraRoutes from './routes/orchestra.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

// Routes
app.use('/api/compositions', compositionRoutes);
app.use('/api/notation', notationRoutes);
app.use('/api/lyrics', lyricsRoutes);
app.use('/api/orchestra', orchestraRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message,
    requestId: uuidv4()
  });
});

app.listen(PORT, () => {
  console.log(`🎵 Music Composer Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});

export default app;
