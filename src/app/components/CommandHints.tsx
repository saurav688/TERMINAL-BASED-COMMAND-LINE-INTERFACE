import { motion } from 'motion/react';
import { Lightbulb } from 'lucide-react';

const hints = [
  { command: 'syscli --help', description: 'Show all available commands' },
  { command: 'syscli config set <key> <value>', description: 'Set configuration value' },
  { command: 'syscli scan --deep', description: 'Perform deep system scan' },
  { command: 'syscli automate <task>', description: 'Automate a specific task' },
];

export function CommandHints() {
  return (
    <div className="border-t border-cyan-900/30 bg-black px-6 py-3">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="w-4 h-4 text-yellow-400" />
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Quick Hints:</span>
        </div>
        <div className="flex-1 flex items-center gap-6 overflow-x-auto scrollbar-thin scrollbar-thumb-cyan-900 scrollbar-track-gray-900">
          {hints.map((hint, index) => (
            <motion.div
              key={hint.command}
              className="flex items-center gap-2 shrink-0"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <code className="text-xs text-cyan-400 font-mono bg-gray-900 px-2 py-1 rounded border border-cyan-900/30">
                {hint.command}
              </code>
              <span className="text-xs text-gray-500">—</span>
              <span className="text-xs text-gray-400">{hint.description}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
