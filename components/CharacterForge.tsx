
import React, { useState } from 'react';
import { Sparkles, User, Palette, Wand2, Download, RotateCcw } from 'lucide-react';
import { generateCharacterArt } from '../services/geminiService';
import { CharacterProfile } from '../types';

const CharacterForge: React.FC = () => {
  const [profile, setProfile] = useState<CharacterProfile>({
    name: 'Yuki Storm',
    age: '17',
    role: 'Swordsman',
    personality: 'Silent, determined, secretly kind',
    powers: 'Ice manipulation and wind speed',
    backstory: 'Last survivor of a frozen mountain clan.'
  });
  const [artStyle, setArtStyle] = useState('Studio Ghibli');
  const [loading, setLoading] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const imageUrl = await generateCharacterArt(profile, artStyle);
      setGeneratedImage(imageUrl);
    } catch (err) {
      console.error(err);
      alert("Failed to generate character. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <div className="glass p-6 rounded-3xl space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <User className="text-indigo-400" size={24} />
          </div>
          <h3 className="text-xl font-bold">Profile Builder</h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Name</label>
            <input 
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-indigo-500 outline-none transition-all"
              value={profile.name}
              onChange={(e) => setProfile({...profile, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-slate-400">Age</label>
            <input 
              className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-indigo-500 outline-none transition-all"
              value={profile.age}
              onChange={(e) => setProfile({...profile, age: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-400">Role/Class</label>
          <input 
            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-indigo-500 outline-none transition-all"
            value={profile.role}
            onChange={(e) => setProfile({...profile, role: e.target.value})}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-400">Personality & Appearance</label>
          <textarea 
            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 h-24 focus:border-indigo-500 outline-none transition-all resize-none"
            value={profile.personality}
            onChange={(e) => setProfile({...profile, personality: e.target.value})}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-400">Art Style</label>
          <select 
            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 focus:border-indigo-500 outline-none transition-all appearance-none"
            value={artStyle}
            onChange={(e) => setArtStyle(e.target.value)}
          >
            <option className="bg-slate-900">Studio Ghibli</option>
            <option className="bg-slate-900">Makoto Shinkai</option>
            <option className="bg-slate-900">Cyberpunk Edge</option>
            <option className="bg-slate-900">Classic 90s Cel</option>
            <option className="bg-slate-900">Modern Shonen</option>
          </select>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={loading}
          className="w-full anime-gradient py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
        >
          {loading ? (
            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <><Sparkles size={20} /> Summon Character</>
          )}
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="glass rounded-3xl aspect-[3/4] overflow-hidden flex items-center justify-center relative group">
          {generatedImage ? (
            <img src={generatedImage} alt="Character" className="w-full h-full object-cover" />
          ) : (
            <div className="text-center p-8 space-y-4">
              <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <Palette className="text-white/20" size={40} />
              </div>
              <p className="text-slate-500 max-w-[200px] mx-auto">
                Fill the profile and summon your character to see them materialize here.
              </p>
            </div>
          )}

          {generatedImage && !loading && (
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <button onClick={handleGenerate} className="p-4 bg-white/10 backdrop-blur rounded-full hover:bg-white/20">
                <RotateCcw size={24} />
              </button>
              <a href={generatedImage} download="anime-character.png" className="p-4 anime-gradient rounded-full">
                <Download size={24} />
              </a>
            </div>
          )}
        </div>
        
        <div className="glass p-4 rounded-2xl flex items-center gap-4 text-sm text-slate-400 italic">
          <Wand2 size={16} />
          <span>Tip: Describe specific clothing colors for more accurate results.</span>
        </div>
      </div>
    </div>
  );
};

export default CharacterForge;
