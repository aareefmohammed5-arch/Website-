
import React, { useState } from 'react';
import { Layers, Sparkles, Book, Film, Star, Github } from 'lucide-react';
import CharacterForge from './components/CharacterForge';
import StoryArchitect from './components/StoryArchitect';
import SceneAnimator from './components/SceneAnimator';

type View = 'forge' | 'story' | 'animate';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<View>('forge');

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <nav className="sticky top-0 z-50 glass border-b border-white/5 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 anime-gradient rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/20">
              <Star className="text-white fill-current" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Sakura Studio <span className="text-pink-400">AI</span></h1>
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest leading-none">The Future of Anime Creation</p>
            </div>
          </div>

          <div className="hidden md:flex items-center bg-white/5 p-1 rounded-2xl gap-1">
            <button 
              onClick={() => setActiveView('forge')}
              className={`px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${activeView === 'forge' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              <Sparkles size={16} /> Forge
            </button>
            <button 
              onClick={() => setActiveView('story')}
              className={`px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${activeView === 'story' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              <Book size={16} /> Architect
            </button>
            <button 
              onClick={() => setActiveView('animate')}
              className={`px-6 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${activeView === 'animate' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              <Film size={16} /> Animate
            </button>
          </div>

          <div className="flex items-center gap-4">
            <a href="#" className="p-2 text-slate-400 hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <div className="h-8 w-[1px] bg-white/10" />
            <button className="hidden sm:block text-xs font-bold text-slate-400 hover:text-white transition-colors">
              LOG IN
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto w-full p-6 md:p-12 space-y-12">
        {/* Hero Section (only on landing/forge) */}
        {activeView === 'forge' && (
          <header className="text-center space-y-6 max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-500/10 text-pink-400 text-xs font-bold tracking-widest uppercase border border-pink-500/20">
              <Star size={12} className="animate-pulse" /> AI-Powered Studio
            </div>
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">
              Create Your Own <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-indigo-400 to-cyan-400">Anime Legacy</span>
            </h2>
            <p className="text-slate-400 text-lg">
              The world's first AI production suite for anime enthusiasts. Generate character art, complex scripts, and cinematic animations with Gemini.
            </p>
          </header>
        )}

        <div className="animate-in fade-in duration-700">
          {activeView === 'forge' && <CharacterForge />}
          {activeView === 'story' && <StoryArchitect />}
          {activeView === 'animate' && <SceneAnimator />}
        </div>
      </main>

      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 glass px-6 py-3 rounded-3xl flex gap-8 items-center border border-white/10 shadow-2xl z-50">
        <button onClick={() => setActiveView('forge')} className={`flex flex-col items-center gap-1 ${activeView === 'forge' ? 'text-pink-400' : 'text-slate-500'}`}>
          <Sparkles size={20} />
          <span className="text-[10px] font-bold uppercase">Forge</span>
        </button>
        <button onClick={() => setActiveView('story')} className={`flex flex-col items-center gap-1 ${activeView === 'story' ? 'text-pink-400' : 'text-slate-500'}`}>
          <Book size={20} />
          <span className="text-[10px] font-bold uppercase">Story</span>
        </button>
        <button onClick={() => setActiveView('animate')} className={`flex flex-col items-center gap-1 ${activeView === 'animate' ? 'text-pink-400' : 'text-slate-500'}`}>
          <Film size={20} />
          <span className="text-[10px] font-bold uppercase">Animate</span>
        </button>
      </div>

      {/* Footer */}
      <footer className="glass border-t border-white/5 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© 2024 Sakura Studio AI. Powered by Google Gemini.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Production Logs</a>
            <a href="#" className="hover:text-white transition-colors">AI Ethics</a>
            <a href="#" className="hover:text-white transition-colors">API Keys</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
