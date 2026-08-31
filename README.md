# 🎵 Music Composer App

A comprehensive web application for composing, arranging, and publishing music with support for sheet music notation, tonic solfa, AI-generated lyrics, and full orchestral arrangements.

## Features

### 📝 Sheet Music Notation
- Full support for standard musical notation
- Multiple export formats (MusicXML, ABC, Lilypond)
- Interactive notation editor
- Real-time playback and preview

### 🎼 Tonic Solfa System
- Traditional tonic solfa notation (Do, Re, Mi, Fa, Sol, La, Ti)
- Bidirectional conversion between standard notation and solfa
- Perfect for music education and choral preparation

### 🤖 AI-Powered Lyrics
- Automatic lyric generation using OpenAI GPT
- Context-aware lyrics matching melody contours
- Support for multiple languages and styles
- Choral, opera, and contemporary music styles

### 🎼 Orchestral Arrangements
- Automatic arrangement for different ensemble sizes
- Support for solo, chamber, full orchestra, and opera configurations
- Instrument-specific ranges and considerations
- Transposition and harmonic analysis

### 🎹 Music Theory Tools
- Scale generation (major, minor, pentatonic, modal)
- Chord construction and analysis
- Harmonic progression suggestions
- Interval analysis

### 🎤 Choral & Opera Support
- Specific voice part management (SATB for choral, multiple roles for opera)
- Lyric syllable matching to notes
- Dynamic range handling for different voice types

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key

### Setup

1. Clone the repository
```bash
git clone https://github.com/yourusername/music-composer-app.git
cd music-composer-app
```

2. Install dependencies
```bash
npm install
```

3. Configure environment variables
```bash
cp .env.example .env
# Edit .env and add your OpenAI API key
```

4. Start the development server
```bash
npm run dev
```

The server will run on `http://localhost:5000`

## API Endpoints

### Compositions
- `POST /api/compositions` - Create new composition
- `GET /api/compositions` - List all compositions
- `GET /api/compositions/:id` - Get specific composition
- `PUT /api/compositions/:id` - Update composition
- `DELETE /api/compositions/:id` - Delete composition

### Notation
- `POST /api/notation/generate` - Generate sheet music
- `POST /api/notation/tonicSolfa` - Convert to tonic solfa
- `GET /api/notation/scale/:rootNote/:scaleType` - Generate scale
- `GET /api/notation/chord/:rootNote/:chordType` - Generate chord
- `POST /api/notation/export/musicxml` - Export to MusicXML
- `POST /api/notation/export/abc` - Export to ABC notation

### Lyrics
- `POST /api/lyrics/generate` - Generate lyrics
- `POST /api/lyrics/forMelody` - Generate lyrics for melody
- `POST /api/lyrics/chorus` - Generate chorus
- `POST /api/lyrics/opera` - Generate opera libretto

### Orchestra
- `POST /api/orchestra/arrange` - Create orchestral arrangement
- `GET /api/orchestra/instrument/:name` - Get instrument info
- `POST /api/orchestra/transpose` - Transpose arrangement

## Usage Examples

### Create a Composition
```bash
curl -X POST http://localhost:5000/api/compositions \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My Symphony",
    "key": "C",
    "timeSignature": "4/4",
    "tempo": 120,
    "instruments": ["violin", "cello", "flute"]
  }'
```

### Generate Lyrics
```bash
curl -X POST http://localhost:5000/api/lyrics/generate \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Write a beautiful chorus about love and hope",
    "style": "choral",
    "language": "en"
  }'
```

### Create Orchestra Arrangement
```bash
curl -X POST http://localhost:5000/api/orchestra/arrange \
  -H "Content-Type: application/json" \
  -d '{
    "melody": [{"name": "C4"}, {"name": "D4"}, {"name": "E4"}],
    "arrangement": "full"
  }'
```

## Architecture

```
src/
├── server.js              # Express server
├── config/
│   └── config.js          # Configuration settings
├── services/
│   ├── sheetMusicService.js    # Sheet music generation
│   ├── aiLyricsService.js      # AI lyrics generation
│   └── orchestraService.js     # Orchestra arrangements
├── utils/
│   ├── musicTheory.js          # Music theory utilities
│   └── tonalSolfa.js           # Tonic solfa system
└── routes/
    ├── compositions.js    # Composition endpoints
    ├── notation.js        # Notation endpoints
    ├── lyrics.js          # Lyrics endpoints
    └── orchestra.js       # Orchestra endpoints
```

## Technologies

- **Backend**: Node.js + Express.js
- **Music Notation**: VexFlow, music21
- **AI/ML**: OpenAI GPT-4
- **Audio**: Tone.js
- **Export Formats**: MusicXML, ABC Notation, Lilypond
- **Music Theory**: Custom implementations + music-theory.js

## Future Enhancements

- [ ] Web UI with interactive score editor
- [ ] Real-time audio playback
- [ ] Collaborative composition
- [ ] MIDI input/output support
- [ ] Machine learning-based composition suggestions
- [ ] Database integration for persistent storage
- [ ] User authentication and profiles
- [ ] Community sharing features
- [ ] PDF export with professional formatting
- [ ] Performance metrics and optimization

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Contact

For questions or suggestions, please open an issue on GitHub.

## Acknowledgments

- VexFlow for music notation rendering
- OpenAI for language model capabilities
- Tone.js for web audio synthesis
- Music21 for music analysis tools
