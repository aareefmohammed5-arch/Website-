
import React, { useState } from 'react';
import { BookOpen, MessageSquare, Music, Play, CheckCircle2, Wand2 } from 'lucide-react';
import { generateAnimeConcept, generateVoice, decodeAudio } from '../services/geminiService';
import { AnimeGenre } from '../types';

const GENRES: AnimeGenre[] = ['Shonen', 'Shojo', 'Seinen', 'Isekai', 'Mecha', 'Slice of Life', 'Cyberpunk'];

const StoryArchitect: React.FC = () => {
  const [selectedGenre, setSelectedGenre] = useState<AnimeGenre>('Cyberpunk');
  const [loading, setLoading] = useState(false);
  const [concept, setConcept] = useState<any>(null);
  const [voiceLoading, setVoiceLoading] = useState(false);

  const handleGenerateConcept = async () => {
    setLoading(true);
    try {
      const result = await generateAnimeConcept(selectedGenre);
      setConcept(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const playVoiceSample = async (text: string, voice: any) => {
    setVoiceLoading(true);
    try {
      const base64 = await generateVoice(text, voice);
      if (base64) {
        const buffer = await decodeAudio(base64);
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setVoiceLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="glass p-8 rounded-3xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <BookOpen className="text-pink-400" />
              Anime Concept Lab
            </h3>
            <p className="text-slate-400">Choose a genre to generate a full series bible.</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            {GENRES.map(g => (
              <button
                key={g}
                onClick={() => setSelectedGenre(g)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  selectedGenre === g ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/20' : 'bg-white/5 text-slate-400 hover:bg-white/10'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {!concept && !loading && (
          <div className="py-12 text-center border-2 border-dashed border-white/5 rounded-2xl">
            <button 
              onClick={handleGenerateConcept}
              className="px-8 py-4 bg-white/5 hover:bg-white/10 rounded-2xl font-bold flex items-center gap-3 mx-auto transition-all"
            >
              <Wand2 size={20} className="text-pink-400" />
              Initialize Concept
            </button>
          </div>
        )}

        {loading && (
          <div className="py-12 space-y-4">
            <div className="w-full h-4 bg-white/5 rounded-full overflow-hidden">
              <div className="h-full anime-gradient w-1/2 animate-[shimmer_2s_infinite]" />
            </div>
            <p className="text-center text-slate-500 animate-pulse">Consulting the Oracle of Anime...</p>
          </div>
        )}

        {concept && !loading && (
          <div className="grid md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="space-y-6">
              <div className="p-6 bg-white/5 rounded-2xl space-y-3">
                <span className="text-xs font-bold text-pink-400 uppercase tracking-widest">Title</span>
                <h4 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-indigo-300">
                  {concept.title}
                </h4>
                <p className="text-slate-300 leading-relaxed italic">{concept.plot}</p>
              </div>

              <div className="space-y-4">
                <h5 className="font-bold flex items-center gap-2">
                  <CheckCircle2 size={18} className="text-green-400" />
                  Series Highlights
                </h5>
                <ul className="space-y-3">
                  {['Intense character development', 'Breathtaking visual style', 'Philosophical themes'].map(t => (
                    <li key={t} className="flex items-center gap-3 text-slate-400 text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <h5 className="font-bold flex items-center gap-2 mb-4">
                <MessageSquare size={18} className="text-indigo-400" />
                Character Cast
              </h5>
              <div className="space-y-3">
                {concept.characters.map((char: any, i: number) => (
                  <div key={i} className="glass p-4 rounded-xl group hover:bg-white/[0.08] transition-all">
                    <div className="flex items-start justify-between">
                      <div>
                        <h6 className="font-bold text-indigo-300">{char.name}</h6>
                        <span className="text-xs text-slate-500">{char.role}</span>
                        <p className="text-sm text-slate-400 mt-2">{char.description}</p>
                      </div>
                      <button 
                        onClick={() => playVoiceSample(`Hello, I am ${char.name}. I am a ${char.role}.`, i % 2 === 0 ? 'Kore' : 'Zephyr')}
                        disabled={voiceLoading}
                        className="p-3 bg-white/5 rounded-xl hover:bg-pink-500/20 hover:text-pink-400 transition-all"
                        title="Generate Voice Sample"
                      >
                        <Music size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StoryArchitect;
