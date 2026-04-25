/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Cpu, Database, Activity } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-neon-magenta selection:text-white">
      {/* Background Decor */}
      <div className="absolute top-10 left-10 opacity-20 pointer-events-none">
        <div className="flex items-center gap-2 text-[10px] font-mono mb-4 text-neon-cyan">
          <Terminal size={14} />
          <span>SYSTEM_LOG: 0x88AF_B2</span>
        </div>
        <div className="flex flex-col gap-1">
          {[...Array(5)].map((_, i) => (
            <motion.div 
              key={i}
              className="h-0.5 bg-neon-cyan"
              animate={{ width: [20, 100, 40], opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 2 + i, repeat: Infinity }}
              style={{ width: i * 20 + 40 }}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-10 right-10 opacity-20 pointer-events-none text-right">
        <div className="flex items-center justify-end gap-2 text-[10px] font-mono mb-2 text-neon-magenta">
          <span>NEURAL_DATA_STREAM</span>
          <Database size={14} />
        </div>
        <div className="grid grid-cols-4 gap-1">
          {[...Array(16)].map((_, i) => (
            <motion.div 
              key={i}
              className="w-2 h-2 border border-neon-magenta/50"
              animate={{ opacity: [0.1, 1, 0.1] }}
              transition={{ duration: 1, delay: i * 0.1, repeat: Infinity }}
            />
          ))}
        </div>
      </div>

      {/* Main Container */}
      <main className="z-10 flex flex-col gap-6 items-center w-full max-w-4xl">
        {/* Header Segment */}
        <header className="w-full flex justify-between items-end border-b border-white/10 pb-4">
          <div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-none italic glitch-text" data-text="VOID_RUNNER">
              VOID_RUNNER
            </h1>
            <p className="text-[10px] md:text-sm tracking-[0.3em] uppercase opacity-40 mt-2 font-mono">
              Tactical Worm Simulator // Audio Frequency Sync
            </p>
          </div>
          <div className="text-right flex flex-col items-end">
            <div className="flex items-center gap-2 text-white/40 mb-1">
              <Activity size={14} className="text-neon-cyan" />
              <span className="text-[9px] uppercase tracking-widest font-mono">Real-time Score</span>
            </div>
            <div className="text-4xl font-mono font-bold text-neon-magenta drop-shadow-[0_0_10px_rgba(255,0,255,0.5)]">
              {score.toString().padStart(6, '0')}
            </div>
          </div>
        </header>

        {/* Content Segment */}
        <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start w-full">
          {/* Left panel: Info & Player */}
          <section className="flex flex-col gap-6 w-full lg:w-80 order-2 lg:order-1">
            <div className="p-4 bg-white/5 border border-white/10 relative overflow-hidden backdrop-blur-md">
              <h4 className="text-[10px] font-bold text-neon-cyan mb-2 uppercase tracking-widest flex items-center gap-2">
                <Cpu size={12} />
                Hardware Stats
              </h4>
              <div className="space-y-3 font-mono text-[10px]">
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="opacity-50">LATENCY</span>
                  <span className="text-neon-magenta">14.2ms</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="opacity-50">CORE_TEMP</span>
                  <span className="text-neon-cyan">42°C</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-1">
                  <span className="opacity-50">UPTIME</span>
                  <span className="">00:42:18:04</span>
                </div>
              </div>
            </div>

            <MusicPlayer />

            <div className="hidden lg:block text-[9px] opacity-20 uppercase tracking-[0.5em] leading-relaxed select-none">
              Unauthorized access to void frequencies strictly prohibited. 
              Neural interface required for full immersion.
              // END_OF_TRANSMISSION //
            </div>
          </section>

          {/* Center: Game */}
          <section className="relative group order-1 lg:order-2">
            <SnakeGame onScoreUpdate={setScore} />
            
            {/* Corner Markers */}
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-neon-cyan" />
            <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-neon-cyan" />
            <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-neon-cyan" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-neon-cyan" />
          </section>
        </div>
      </main>

      {/* Global Glitch Overlays */}
      <div className="fixed inset-0 pointer-events-none z-50 mix-blend-overlay opacity-10">
        <div className="absolute inset-0 bg-[#00ffff] animate-pulse" style={{ animationDuration: '0.1s' }} />
      </div>
      <div className="fixed inset-0 pointer-events-none z-40 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
    </div>
  );
}

