import { motion, AnimatePresence } from 'motion/react';
import { Terminal, X } from 'lucide-react';
import { LogEntry } from './TerminalOutput';

interface MiniTerminalProps {
  logs: LogEntry[];
  onClose?: () => void;
  showClose?: boolean;
}

export function MiniTerminal({ logs, onClose, showClose = true }: MiniTerminalProps) {
  const recentLogs = logs.slice(-5);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg border border-cyan-900/30 overflow-hidden"
    >
      <div className="flex items-center justify-between px-4 py-2 bg-black border-b border-cyan-900/30">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span className="text-sm text-gray-400 font-mono">Command Output</span>
        </div>
        {showClose && onClose && (
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-cyan-400 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
      <div className="p-4 space-y-1 max-h-48 overflow-y-auto font-mono text-xs">
        <AnimatePresence mode="popLayout">
          {recentLogs.map((log, index) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ delay: index * 0.05 }}
              className={`${
                log.type === 'command' ? 'text-cyan-400' :
                log.type === 'success' ? 'text-green-400' :
                log.type === 'error' ? 'text-red-400' :
                log.type === 'warning' ? 'text-yellow-400' :
                'text-blue-400'
              }`}
            >
              {log.type === 'command' && '> '}{log.text}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
