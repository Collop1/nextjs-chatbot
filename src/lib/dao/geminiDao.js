import axios from 'axios';

export default class GeminiDao {
  #getTonePrompt(tone) {
    const tones = {
      professional: "Respond in a professional and formal manner.",
      friendly: "Respond in a friendly and casual tone.",
      humorous: "Respond with humor and wit.",
      concise: "Respond briefly and directly.",
      default: ""
    };
    return tones[tone] || tones.default;
  }
  async callGeminiAPI(prompt, tone = 'default') {
    const GEMINI_API_URL = process.env.GEMINI_API_URL;
    const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

    console.log('Received tone:', tone); // Debug log
    console.log('Prompt before tone:', prompt); // Debug log
    const toneInstruction = this.#getTonePrompt(tone);
    console.log('Tone instruction:', toneInstruction); // Debug log
    const tonedPrompt = toneInstruction
      ? `${toneInstruction}\n\n${prompt}`
      : prompt;

    const response = await axios.post(
      GEMINI_API_URL,
      { contents: [{ parts: [{ text: tonedPrompt }] }] },
      {
        headers: {
          'Content-Type': 'application/json',
          'X-goog-api-key': GEMINI_API_KEY
        }
      }
    );

    const candidates = response.data.candidates;
    return candidates[0]?.content?.parts[0]?.text || 'No response from Gemini.';
  }
}