export const config = {
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: 'gpt-4-turbo',
  },
  notation: {
    formats: ['musicxml', 'vexflow', 'abc', 'lilypond'],
    tempi: {
      largo: 40,
      adagio: 76,
      andante: 96,
      moderato: 120,
      allegro: 156,
      vivace: 176,
      presto: 200,
    },
  },
  instruments: {
    choir: ['soprano', 'alto', 'tenor', 'bass'],
    orchestra: [
      'violin1',
      'violin2',
      'viola',
      'cello',
      'bass',
      'flute',
      'oboe',
      'clarinet',
      'bassoon',
      'horn',
      'trumpet',
      'trombone',
      'timpani',
    ],
    opera: ['soprano', 'mezzo-soprano', 'tenor', 'baritone', 'bass'],
  },
  scales: {
    major: [0, 2, 4, 5, 7, 9, 11],
    minor: [0, 2, 3, 5, 7, 8, 10],
    pentatonic: [0, 2, 4, 7, 9],
  },
};
