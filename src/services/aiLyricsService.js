// AI Lyrics Generation Service using OpenAI
import { Configuration, OpenAIApi } from 'openai';
import { config } from '../config/config.js';

export class AILyricsService {
  constructor() {
    const configuration = new Configuration({
      apiKey: config.openai.apiKey,
    });
    this.openai = new OpenAIApi(configuration);
  }

  async generateLyrics(prompt, style = 'choral', language = 'en') {
    try {
      const systemPrompt = `You are an expert lyricist specializing in ${style} music composition. 
      Generate lyrics in ${language} language that are suitable for ${style} singing.`;
      
      const response = await this.openai.createChatCompletion({
        model: config.openai.model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('Error generating lyrics:', error);
      throw error;
    }
  }

  async generateLyricsForMelody(melody, tempoMarks, style = 'choral') {
    try {
      const melodyDescription = melody.map((note, i) => 
        `${i}: ${note.name} (${tempoMarks[i] || 'quarter'})`
      ).join(', ');

      const prompt = `Generate lyrics that fit this melodic structure:
      ${melodyDescription}
      
      The lyrics should:
      - Match the phrasing and rhythm
      - Be suitable for ${style} performance
      - Have emotional depth and meaning`;

      return await this.generateLyrics(prompt, style);
    } catch (error) {
      console.error('Error generating lyrics for melody:', error);
      throw error;
    }
  }

  async generateChorusLyrics(theme, numberOfLines = 4) {
    try {
      const prompt = `Generate a chorus with ${numberOfLines} lines about: ${theme}
      The chorus should be:
      - Memorable and singable
      - Have a consistent rhyme scheme
      - Suitable for choral performance`;

      return await this.generateLyrics(prompt, 'choral');
    } catch (error) {
      console.error('Error generating chorus lyrics:', error);
      throw error;
    }
  }

  async generateOperaLibretto(scene, characters = []) {
    try {
      const charList = characters.join(', ');
      const prompt = `Generate an opera libretto scene:
      Scene: ${scene}
      Characters: ${charList}
      
      Include:
      - Character dialogue
      - Stage directions
      - Musical cues
      - Emotional progression`;

      return await this.generateLyrics(prompt, 'opera');
    } catch (error) {
      console.error('Error generating opera libretto:', error);
      throw error;
    }
  }

  async matchLyricsToPhrase(lyrics, duration, tempo) {
    try {
      const prompt = `Match these lyrics to musical phrasing:
      Lyrics: ${lyrics}
      Duration: ${duration} beats
      Tempo: ${tempo} BPM
      
      Provide syllable stress patterns and suggested breathing points.`;

      return await this.generateLyrics(prompt);
    } catch (error) {
      console.error('Error matching lyrics to phrase:', error);
      throw error;
    }
  }
}

export default AILyricsService;
