import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Music2, Gamepad2, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-[#00f5ff]/30">
      {/* Navigation / Header */}
      <header className="h-16 glass border-b border-slate-800 flex items-center justify-between px-6 z-10 sticky top-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#00f5ff] to-pink-500 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(0,245,255,0.3)]">
            <LayoutDashboard className="w-6 h-6 text-slate-950" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tighter neon-text">NEON<span className="text-pink-500 neon-text-pink">BEATS</span></h1>
            <p className="text-[10px] uppercase tracking-[0.3em] text-slate-500 font-mono -mt-1">Retro Gaming Console</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-400">
          <a href="#" className="flex items-center gap-2 text-[#00f5ff] neon-text">
            <Gamepad2 className="w-4 h-4" />
            Arcade
          </a>
          <a href="#" className="flex items-center gap-2 hover:text-slate-200 transition-colors">
            <Music2 className="w-4 h-4" />
            Library
          </a>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e] animate-pulse"></div>
          <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">System Active</span>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Stats / Info (Hidden on small) */}
        <aside className="hidden lg:flex lg:col-span-3 flex-col gap-6">
          <div className="glass neon-border p-6 rounded-2xl">
            <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[#00f5ff] mb-4">Game Stats</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-end border-b border-slate-800 pb-2">
                <span className="text-xs text-slate-500 uppercase">Version</span>
                <span className="font-mono text-sm">v2.4.0</span>
              </div>
              <div className="flex justify-between items-end border-b border-slate-800 pb-2">
                <span className="text-xs text-slate-500 uppercase">Input</span>
                <span className="font-mono text-sm">Keyboard</span>
              </div>
              <div className="flex justify-between items-end border-b border-slate-800 pb-2">
                <span className="text-xs text-slate-500 uppercase">Engine</span>
                <span className="font-mono text-sm">Canvas API</span>
              </div>
            </div>
          </div>

          <div className="glass neon-border-pink p-6 rounded-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:rotate-12 transition-transform">
              <Gamepad2 className="w-16 h-16" />
            </div>
            <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-pink-500 mb-2">Instructions</h2>
            <ul className="text-xs text-slate-400 space-y-2 leading-relaxed">
              <li>• Use Arrow keys to navigate the snake</li>
              <li>• Collect <span className="text-pink-500">Pink Orbs</span> to grow</li>
              <li>• Avoid hitting the walls or your own tail</li>
              <li>• Each orb increases speed slightly</li>
            </ul>
          </div>
        </aside>

        {/* Center Game Window */}
        <section className="lg:col-span-6 flex flex-col items-center">
          <SnakeGame />
        </section>

        {/* Right Music Player */}
        <aside className="lg:col-span-3 flex flex-col gap-6 w-full">
          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-mono uppercase tracking-[0.2em] text-[#00f5ff] px-2">Now Playing</h2>
            <MusicPlayer />
          </div>

          <div className="glass border border-slate-800 p-4 rounded-2xl">
            <h2 className="text-[10px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-3">Recent Sessions</h2>
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-3 p-2 hover:bg-slate-900/50 rounded-lg transition-colors cursor-pointer group">
                  <div className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center group-hover:bg-slate-700">
                    <Music2 className="w-4 h-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs font-medium">Session #{i * 123}</p>
                    <p className="text-[10px] text-slate-500">Score: {i * 450} • 2m ago</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </main>

      {/* Footer Branding */}
      <footer className="py-6 border-t border-slate-800 text-center opacity-30 select-none">
        <p className="text-[10px] uppercase tracking-[0.5em] font-mono">
          Powered by AI • Built for Speed • Visualized in Neon
        </p>
      </footer>

      {/* Background Glows */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[#00f5ff]/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>
    </div>
  );
}
