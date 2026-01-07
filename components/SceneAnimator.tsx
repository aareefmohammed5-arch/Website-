
import React, { useState, useEffect } from 'react';
import { Video, Play, Info, AlertTriangle, Key, Loader2, RefreshCw } from 'lucide-react';
import { startVideoGeneration, pollVideoOperation, fetchVideoData } from '../services/geminiService';

const SceneAnimator: React.FC = () => {
  const [prompt, setPrompt] = useState('A lone samurai standing under a cherry blossom tree as the petals fall in slow motion.');
  const [status, setStatus] = useState<'idle' | 'generating' | 'polling' | 'completed' | 'error'>('idle');
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    checkKey();
  }, []);

  const checkKey = async () => {
    if ((window as any).aistudio?.hasSelectedApiKey) {
      const selected = await (window as any).aistudio.hasSelectedApiKey();
      setHasKey(selected);
    }
  };

  const handleSelectKey = async () => {
    try {
      await (window as any).aistudio.openSelectKey();
      setHasKey(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleAnimate = async () => {
    if (!hasKey) {
      alert("Please select an API key first.");
      return;
    }

    setStatus('generating');
    setErrorMessage(null);
    try {
      let op = await startVideoGeneration(prompt);
      setStatus('polling');
      
      while (!op.done) {
        await new Promise(r => setTimeout(r, 10000));
        op = await pollVideoOperation(op);
      }

      if (op.response?.generatedVideos?.[0]?.video?.uri) {
        const url = await fetchVideoData(op.response.generatedVideos[0].video.uri);
        setVideoUrl(url);
        setStatus('completed');
      } else {
        throw new Error("Video generation failed or returned no data.");
      }
    } catch (err: any) {
      console.error(err);
      setStatus('error');
      if (err.message?.includes("Requested entity was not found")) {
        setHasKey(false);
        setErrorMessage("API Key needs re-selection.");
      } else {
        setErrorMessage(err.message || "An unexpected error occurred.");
      }
    }
  };

  if (!hasKey) {
    return (
      <div className="glass p-12 rounded-3xl text-center space-y-6">
        <div className="w-20 h-20 bg-amber-500/20 text-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
          <Key size={40} />
        </div>
        <h3 className="text-2xl font-bold">Premium AI Key Required</h3>
        <p className="text-slate-400 max-w-md mx-auto">
          Animation generation (Veo) requires a dedicated API key from a paid GCP project. 
          Please select your key to unlock this feature.
        </p>
        <div className="flex flex-col items-center gap-4">
          <button 
            onClick={handleSelectKey}
            className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-2xl transition-all flex items-center gap-2"
          >
            Select API Key
          </button>
          <a 
            href="https://ai.google.dev/gemini-api/docs/billing" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-indigo-400 hover:underline flex items-center gap-1"
          >
            How to set up billing? <Info size={14} />
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-1 space-y-6">
        <div className="glass p-6 rounded-3xl space-y-4">
          <div className="flex items-center gap-2 text-indigo-400 mb-2">
            <Video size={20} />
            <h3 className="font-bold">Scene Director</h3>
          </div>
          <p className="text-sm text-slate-400">Describe a 5-second animated sequence in your anime world.</p>
          <textarea 
            className="w-full bg-white/5 border border-white/10 rounded-xl p-4 h-32 focus:border-indigo-500 outline-none transition-all resize-none"
            placeholder="Describe movement, lighting, and camera angles..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
          />
          <button 
            onClick={handleAnimate}
            disabled={status === 'generating' || status === 'polling'}
            className="w-full anime-gradient py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50"
          >
            {status === 'generating' || status === 'polling' ? (
              <><Loader2 className="animate-spin" size={20} /> Animating...</>
            ) : (
              <><Play size={20} /> Generate Animation</>
            )}
          </button>
        </div>

        <div className="glass p-4 rounded-2xl bg-amber-500/5 border-amber-500/20 text-amber-200/70 text-sm space-y-2">
          <div className="flex items-center gap-2 font-bold text-amber-400">
            <AlertTriangle size={16} />
            Wait Time Warning
          </div>
          <p>Anime rendering takes 1-3 minutes. Please stay on this tab while the artists work!</p>
        </div>
      </div>

      <div className="lg:col-span-2">
        <div className="glass rounded-3xl aspect-video overflow-hidden flex items-center justify-center relative bg-black/40">
          {videoUrl ? (
            <video 
              src={videoUrl} 
              className="w-full h-full object-cover" 
              controls 
              autoPlay 
              loop
            />
          ) : (
            <div className="text-center space-y-4 p-8">
              {status === 'polling' ? (
                <div className="space-y-6">
                  <div className="relative w-24 h-24 mx-auto">
                    <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
                    <div className="absolute inset-0 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                    <Loader2 className="absolute inset-0 m-auto text-indigo-400 animate-pulse" size={32} />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xl font-bold text-indigo-300">Rendering Scene...</p>
                    <p className="text-sm text-slate-500">Checking status every 10 seconds</p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto text-white/20">
                    <Play size={32} />
                  </div>
                  <p className="text-slate-500">Video will appear here after generation.</p>
                </>
              )}
            </div>
          )}

          {status === 'error' && (
            <div className="absolute inset-0 bg-red-900/40 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center space-y-4">
              <AlertTriangle className="text-red-400" size={48} />
              <div>
                <p className="font-bold text-red-200">Encountered an Issue</p>
                <p className="text-sm text-red-200/70 max-w-xs">{errorMessage}</p>
              </div>
              <button 
                onClick={() => setStatus('idle')}
                className="px-6 py-2 bg-white/10 hover:bg-white/20 rounded-xl flex items-center gap-2 transition-all"
              >
                <RefreshCw size={16} /> Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SceneAnimator;
