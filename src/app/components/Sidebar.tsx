import { Settings, Database, Shield, Zap, FolderOpen, Terminal, Monitor } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  onQuickCommand: (command: string) => void;
}

const quickCommands = [
  { icon: Settings,   label: 'Config',  command: 'syscli config list',           color: 'text-cyan-400'   },
  { icon: Database,   label: 'Backup',  command: 'syscli automate backup daily', color: 'text-green-400'  },
  { icon: Shield,     label: 'Scan',    command: 'syscli scan system',           color: 'text-yellow-400' },
  { icon: Zap,        label: 'Status',  command: 'syscli status',                color: 'text-purple-400' },
  { icon: FolderOpen, label: 'Info',    command: 'syscli info',                  color: 'text-blue-400'   },
  { icon: Monitor,    label: 'Tasks',   command: 'syscli automate list',         color: 'text-pink-400'   },
];

const savedScripts = [
  { name: 'daily-backup',   command: 'syscli automate backup daily',  time: '06:00' },
  { name: 'system-check',   command: 'syscli scan system',            time: '12:00' },
  { name: 'config-list',    command: 'syscli config list',            time: '18:00' },
];

export function Sidebar({ onQuickCommand }: SidebarProps) {
  return (
    <div className="w-64 bg-gray-950 border-r border-cyan-900/30 flex flex-col">
      {/* Quick Commands */}
      <div className="p-4 border-b border-cyan-900/30">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Quick Commands</h3>
        <div className="space-y-1">
          {quickCommands.map((cmd, index) => (
            <motion.button
              key={cmd.label}
              onClick={() => onQuickCommand(cmd.command)}
              className="w-full flex items-center gap-3 px-3 py-2 rounded bg-gray-900/50 hover:bg-gray-800 border border-gray-800 hover:border-cyan-900/50 transition-all group"
              whileHover={{ x: 4 }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <cmd.icon className={`w-4 h-4 ${cmd.color}`} />
              <span className="text-sm text-gray-300 font-mono group-hover:text-cyan-400 transition-colors">{cmd.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Saved Scripts */}
      <div className="p-4 flex-1 overflow-y-auto">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Saved Scripts</h3>
        <div className="space-y-2">
          {savedScripts.map((script, index) => (
            <motion.div
              key={script.name}
              onClick={() => onQuickCommand(script.command)}
              className="px-3 py-2 rounded bg-gray-900/30 border border-gray-800 hover:border-cyan-900/50 transition-all cursor-pointer group"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Terminal className="w-3 h-3 text-cyan-400" />
                <span className="text-xs text-gray-300 font-mono group-hover:text-cyan-400 transition-colors">{script.name}</span>
              </div>
              <span className="text-xs text-gray-500">Scheduled: {script.time}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* OS Support */}
      <div className="p-4 border-t border-cyan-900/30">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">OS Support</h3>
        <div className="flex justify-between items-center">
          <div className="flex flex-col items-center gap-1 group cursor-pointer">
            <div className="w-8 h-8 rounded bg-gray-900 border border-gray-800 flex items-center justify-center group-hover:border-cyan-500 transition-all">
              <svg className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3 3h18v18H3V3zm16 16V5H5v14h14z"/>
              </svg>
            </div>
            <span className="text-xs text-gray-500 font-mono">Linux</span>
          </div>
          <div className="flex flex-col items-center gap-1 group cursor-pointer">
            <div className="w-8 h-8 rounded bg-gray-900 border border-gray-800 flex items-center justify-center group-hover:border-cyan-500 transition-all">
              <svg className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M0 0h11.377v11.372H0zM12.623 0H24v11.372H12.623zM0 12.623h11.377V24H0zM12.623 12.623H24V24H12.623z"/>
              </svg>
            </div>
            <span className="text-xs text-gray-500 font-mono">Win</span>
          </div>
          <div className="flex flex-col items-center gap-1 group cursor-pointer">
            <div className="w-8 h-8 rounded bg-gray-900 border border-gray-800 flex items-center justify-center group-hover:border-cyan-500 transition-all">
              <svg className="w-4 h-4 text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/>
              </svg>
            </div>
            <span className="text-xs text-gray-500 font-mono">macOS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
