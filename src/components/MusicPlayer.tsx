import { useState, useRef, useEffect, ChangeEvent } from 'react';
import { TRACKS, Track } from '../types';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2, Disc } from 'lucide-react';
import { motion } from 'motion/react';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Audio play failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleProgressChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = (val / 100) * audioRef.current.duration;
      setProgress(val);
    }
  };

  return (
    <div className="w-full glass neon-border p-4 rounded-2xl flex flex-col gap-4 relative overflow-hidden group">
      {/* Background Decor */}
      <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
        <Music2 className="w-32 h-32" />
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      <div className="flex items-center gap-4">
        {/* Cover Art */}
        <div className="relative w-20 h-20 shrink-0">
          <motion.div
            animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            className="w-full h-full rounded-full border-2 border-[#00f5ff] p-1 glass overflow-hidden flex items-center justify-center shadow-[0_0_15px_rgba(0,245,255,0.3)]"
          >
            <img 
              src={currentTrack.cover} 
              alt={currentTrack.title} 
              className="w-full h-full rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-3 h-3 bg-slate-950 rounded-full border border-[#00f5ff]"></div>
            </div>
          </motion.div>
          {isPlaying && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: [0.8, 1.2, 0.8], opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -inset-2 rounded-full border border-[#00f5ff] opacity-20"
            />
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold truncate neon-text">{currentTrack.title}</h3>
          <p className="text-sm text-slate-400 truncate flex items-center gap-1">
            <Music2 className="w-3 h-3" />
            {currentTrack.artist}
          </p>
          <div className="mt-2 flex items-center gap-3">
            <Volume2 className="w-4 h-4 text-slate-500" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#00f5ff]"
            />
          </div>
        </div>
      </div>

      {/* Progress & Controls */}
      <div className="flex flex-col gap-2">
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleProgressChange}
          className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-pink-500"
        />
        
        <div className="flex justify-between items-center px-1">
          <div className="flex gap-4">
            <button onClick={prevTrack} className="text-slate-400 hover:text-[#00f5ff] transition-colors">
              <SkipBack className="w-5 h-5 fill-current" />
            </button>
            <button 
              onClick={togglePlay} 
              className="w-10 h-10 bg-[#00f5ff] text-slate-950 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-[0_0_15px_rgba(0,245,255,0.4)]"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </button>
            <button onClick={nextTrack} className="text-slate-400 hover:text-[#00f5ff] transition-colors">
              <SkipForward className="w-5 h-5 fill-current" />
            </button>
          </div>
          
          <div className="flex items-center gap-2 px-3 py-1 glass rounded-full border border-slate-800">
            <Disc className={`w-3 h-3 ${isPlaying ? 'animate-spin text-pink-500' : 'text-slate-600'}`} />
            <span className="text-[10px] font-mono uppercase tracking-tighter text-slate-400">Audio Ready</span>
          </div>
        </div>
      </div>
    </div>
  );
}
