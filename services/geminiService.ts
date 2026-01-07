
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { AnimeGenre, CharacterProfile } from "../types";

export const createAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

// Text Generation: Character Profiles & Scripts
export async function generateAnimeConcept(genre: AnimeGenre) {
  const ai = createAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Create a unique anime series concept for the genre: ${genre}. Include a title, high-level plot, and 3 main character archetypes.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          plot: { type: Type.STRING },
          characters: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                role: { type: Type.STRING },
                description: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });
  return JSON.parse(response.text);
}

// Image Generation: Characters
export async function generateCharacterArt(profile: CharacterProfile, artStyle: string) {
  const ai = createAI();
  const prompt = `Full body anime character portrait, ${artStyle} style. Character: ${profile.name}, a ${profile.role}. Personality: ${profile.personality}. Appearance details: ${profile.powers}. High quality, vibrant colors, detailed lineart, masterpiece.`;
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: {
      imageConfig: { aspectRatio: "3:4" }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return null;
}

// TTS: Character Voice
export async function generateVoice(text: string, voiceName: 'Kore' | 'Puck' | 'Charon' | 'Fenrir' | 'Zephyr' = 'Kore') {
  const ai = createAI();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: `Say this with an anime character's emotion: ${text}` }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return base64Audio;
}

// Video Generation: Scene (Veo)
export async function startVideoGeneration(prompt: string) {
  const ai = createAI();
  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: `Cinematic anime scene: ${prompt}. High quality animation, fluid movement, beautiful lighting.`,
    config: {
      numberOfVideos: 1,
      resolution: '720p',
      aspectRatio: '16:9'
    }
  });
  return operation;
}

export async function pollVideoOperation(operationId: any) {
  const ai = createAI();
  const operation = await ai.operations.getVideosOperation({ operation: operationId });
  return operation;
}

export async function fetchVideoData(uri: string) {
  const response = await fetch(`${uri}&key=${process.env.API_KEY}`);
  const blob = await response.blob();
  return URL.createObjectURL(blob);
}

// Audio Decoding Utility
export async function decodeAudio(base64: string): Promise<AudioBuffer> {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
  const dataInt16 = new Int16Array(bytes.buffer);
  const buffer = ctx.createBuffer(1, dataInt16.length, 24000);
  const channelData = buffer.getChannelData(0);
  for (let i = 0; i < dataInt16.length; i++) {
    channelData[i] = dataInt16[i] / 32768.0;
  }
  return buffer;
}
