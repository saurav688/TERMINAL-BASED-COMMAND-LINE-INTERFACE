import { Terminal, LayoutDashboard } from 'lucide-react';
import { motion } from 'motion/react';

interface ViewToggleProps {
  view: 'cli' | 'dashboard';
  onViewChange: (view: 'cli' | 'dashboard') => void;
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-2 bg-gray-900 rounded-lg p-1 border border-cyan-900/30">
      <button
        onClick={() => onViewChange('cli')}
        className={`relative flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
          view === 'cli' ? 'text-cyan-400' : 'text-gray-500 hover:text-gray-300'
        }`}
      >
        {view === 'cli' && (
          <motion.div
            layoutId="activeView"
            className="absolute inset-0 bg-cyan-900/30 rounded-md border border-cyan-500/50"
            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
          />
        )}
        <Terminal className="w-4 h-4 relative z-10" />
        <span className="text-sm font-mono relative z-10">CLI Mode</span>
      </button>
      
      <button
        onClick={() => onViewChange('dashboard')}
        className={`relative flex items-center gap-2 px-4 py-2 rounded-md transition-all ${
          view === 'dashboard' ? 'text-cyan-400' : 'text-gray-500 hover:text-gray-300'
        }`}
      >
        {view === 'dashboard' && (
          <motion.div
            layoutId="activeView"
            className="absolute inset-0 bg-cyan-900/30 rounded-md border border-cyan-500/50"
            transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
          />
        )}
        <LayoutDashboard className="w-4 h-4 relative z-10" />
        <span className="text-sm font-mono relative z-10">Dashboard</span>
      </button>
    </div>
  );
}
