/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 'void-01',
    title: 'SUBTERRANEAN_PULSAR',
    artist: 'VOID_UNIT_01',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/glitch1/400/400?blur=2'
  },
  {
    id: 'void-02',
    title: 'NEURAL_HORIZON',
    artist: 'VOID_UNIT_02',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/glitch2/400/400?blur=1'
  },
  {
    id: 'void-03',
    title: 'GLITCH_STATIC',
    artist: 'VOID_UNIT_03',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/glitch3/400/400?grayscale'
  }
];

export default function MusicPlayer() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = TRACKS[currentIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    };

    const handleEnded = () => skip(1);

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const toggle = () => setIsPlaying(!isPlaying);

  const skip = (dir: number) => {
    setCurrentIndex(prev => (prev + dir + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  return (
    <div className="w-full max-w-sm p-4 bg-void-black glitch-border relative overflow-hidden group">
      <audio ref={audioRef} src={track.url} />
      
      <div className="flex gap-4 items-center">
        {/* Album Art */}
        <div className="relative w-20 h-20 flex-shrink-0 glitch-border overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={track.id}
              src={track.cover}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </AnimatePresence>
          {isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-neon-cyan/20">
              <div className="w-1 h-8 bg-neon-cyan animate-pulse mx-0.5" style={{ animationDelay: '0s' }} />
              <div className="w-1 h-4 bg-neon-cyan animate-pulse mx-0.5" style={{ animationDelay: '0.2s' }} />
              <div className="w-1 h-10 bg-neon-cyan animate-pulse mx-0.5" style={{ animationDelay: '0.4s' }} />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-neon-cyan font-bold truncate text-sm tracking-widest glitch-text" data-text={track.title}>
            {track.title}
          </h3>
          <p className="text-[10px] text-white/50 uppercase tracking-tighter">{track.artist}</p>
          
          <div className="mt-2 h-1 bg-white/10 w-full relative">
            <motion.div 
              className="h-full bg-neon-magenta shadow-[0_0_5px_#ff00ff]"
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'linear' }}
            />
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => skip(-1)} className="text-white/40 hover:text-neon-cyan transition-colors">
            <SkipBack size={18} />
          </button>
          <button 
            onClick={toggle}
            className="w-10 h-10 flex items-center justify-center bg-white/5 border border-white/10 hover:border-neon-cyan transition-all"
          >
            {isPlaying ? <Pause size={20} className="text-neon-magenta" /> : <Play size={20} className="text-neon-cyan ml-1" />}
          </button>
          <button onClick={() => skip(1)} className="text-white/40 hover:text-neon-cyan transition-colors">
            <SkipForward size={18} />
          </button>
        </div>
        
        <div className="flex items-center gap-2 opacity-30 text-[9px] uppercase tracking-widest">
          <Volume2 size={12} />
          <span>FREQ_SYNC: ACTIVE</span>
        </div>
      </div>

      <div className="absolute top-0 right-0 p-1">
        <Music size={12} className="text-neon-magenta/20" />
      </div>
    </div>
  );
}
