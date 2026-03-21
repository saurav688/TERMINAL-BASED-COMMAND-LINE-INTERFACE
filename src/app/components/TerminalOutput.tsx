import { motion } from 'motion/react';
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';

export interface LogEntry {
  id: string;
  type: 'command' | 'success' | 'error' | 'warning' | 'info';
  text: string;
  timestamp: string;
}

interface TerminalOutputProps {
  logs: LogEntry[];
}

export function TerminalOutput({ logs }: TerminalOutputProps) {
  const getLogStyle = (type: string) => {
    switch (type) {
      case 'command':
        return 'text-cyan-400';
      case 'success':
        return 'text-green-400';
      case 'error':
        return 'text-red-400';
      case 'warning':
        return 'text-yellow-400';
      case 'info':
        return 'text-blue-400';
      default:
        return 'text-gray-300';
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-4 h-4" />;
      case 'error':
        return <XCircle className="w-4 h-4" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4" />;
      case 'info':
        return <Info className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-2 font-mono text-sm">
      {logs.map((log, index) => (
        <motion.div
          key={log.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.02 }}
          className="flex items-start gap-3"
        >
          <span className="text-xs text-gray-600 select-none min-w-[60px]">{log.timestamp}</span>
          
          {log.type === 'command' ? (
            <span className="text-cyan-400 select-none">{'>'}</span>
          ) : (
            <span className={getLogStyle(log.type)}>{getIcon(log.type)}</span>
          )}
          
          <span 
            className={`${getLogStyle(log.type)} flex-1`}
            style={log.type !== 'command' ? { textShadow: '0 0 8px currentColor' } : {}}
          >
            {log.text}
          </span>
        </motion.div>
      ))}
    </div>
  );
}
