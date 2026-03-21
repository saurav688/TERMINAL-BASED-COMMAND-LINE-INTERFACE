import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

interface CommandInputProps {
  onExecute: (command: string) => void;
  suggestions: string[];
  history: string[];
}

export function CommandInput({ onExecute, suggestions, history }: CommandInputProps) {
  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [cursorVisible, setCursorVisible] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const filteredSuggestions = suggestions.filter(s => 
    s.toLowerCase().includes(input.toLowerCase()) && input.length > 0
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && input.trim()) {
      onExecute(input);
      setInput('');
      setHistoryIndex(-1);
      setShowSuggestions(false);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[history.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Tab' && filteredSuggestions.length > 0) {
      e.preventDefault();
      setInput(filteredSuggestions[0]);
      setShowSuggestions(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    setShowSuggestions(e.target.value.length > 0);
  };

  return (
    <div className="relative border-t border-cyan-900/30 bg-gray-950">
      {/* Autocomplete Suggestions */}
      {showSuggestions && filteredSuggestions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-full left-0 right-0 bg-gray-900 border border-cyan-900/50 rounded-t-lg overflow-hidden"
          style={{ boxShadow: '0 -4px 20px rgba(34, 211, 238, 0.1)' }}
        >
          <div className="px-4 py-2 bg-gray-950 border-b border-cyan-900/30">
            <span className="text-xs text-gray-500 font-mono">Suggestions (Press Tab to autocomplete)</span>
          </div>
          <div className="max-h-48 overflow-y-auto">
            {filteredSuggestions.slice(0, 5).map((suggestion, index) => (
              <motion.div
                key={suggestion}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => {
                  setInput(suggestion);
                  setShowSuggestions(false);
                  inputRef.current?.focus();
                }}
                className="px-4 py-2 hover:bg-cyan-900/20 cursor-pointer border-b border-gray-800 last:border-b-0 group"
              >
                <span className="text-sm font-mono text-gray-300 group-hover:text-cyan-400 transition-colors">
                  {suggestion}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Command Input */}
      <div className="flex items-center gap-3 px-6 py-4">
        <span className="text-cyan-400 font-mono select-none" style={{ textShadow: '0 0 10px rgba(34, 211, 238, 0.5)' }}>
          {'>'}
        </span>
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onFocus={() => setShowSuggestions(input.length > 0)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            className="w-full bg-transparent text-gray-300 font-mono text-sm outline-none caret-transparent"
            placeholder="Type a command..."
            autoComplete="off"
            spellCheck="false"
          />
          <motion.span
            className="absolute left-0 top-0 pointer-events-none"
            style={{
              left: `${input.length * 8.4}px`,
              color: '#22d3ee',
              textShadow: '0 0 8px rgba(34, 211, 238, 0.8)',
            }}
            animate={{ opacity: cursorVisible ? 1 : 0 }}
          >
            ▊
          </motion.span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-600 font-mono">↑↓ History</span>
          <span className="text-xs text-gray-600 font-mono">Tab Autocomplete</span>
        </div>
      </div>
    </div>
  );
}
