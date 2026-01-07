
export type AnimeGenre = 'Shonen' | 'Shojo' | 'Seinen' | 'Isekai' | 'Mecha' | 'Slice of Life' | 'Cyberpunk';

export interface CharacterProfile {
  name: string;
  age: string;
  role: string;
  personality: string;
  powers: string;
  backstory: string;
  imageUrl?: string;
}

export interface ScriptScene {
  setting: string;
  dialogue: Array<{ character: string; text: string }>;
  action: string;
}

export interface GeneratedAsset {
  id: string;
  type: 'image' | 'audio' | 'video' | 'text';
  url?: string;
  content?: string;
  timestamp: number;
}
