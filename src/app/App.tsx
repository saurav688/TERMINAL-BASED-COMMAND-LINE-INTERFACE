import { useState, useEffect, useRef } from 'react';
import { StatusBar } from './components/StatusBar';
import { Sidebar } from './components/Sidebar';
import { TerminalOutput, LogEntry } from './components/TerminalOutput';
import { CommandInput } from './components/CommandInput';
import { CommandHints } from './components/CommandHints';
import { ViewToggle } from './components/ViewToggle';
import { DashboardView } from './components/DashboardView';

const API = 'http://localhost:3001';

const initialLogs: LogEntry[] = [
  { id: '1', type: 'info',    text: 'SysCLI v1.0.0 initialized successfully', timestamp: '00:00:00' },
  { id: '2', type: 'success', text: 'System modules loaded',                   timestamp: '00:00:00' },
  { id: '3', type: 'info',    text: 'Ready. Type "help" or "syscli help".',    timestamp: '00:00:00' },
];

const suggestions = [
  'syscli help', 'syscli info', 'syscli status',
  'syscli config set <key> <value>', 'syscli config get <key>', 'syscli config list',
  'syscli scan system', 'syscli scan system --path .',
  'syscli automate backup daily', 'syscli automate backup hourly',
  'syscli automate list', 'syscli automate run', 'syscli automate remove backup',
];

export default function App() {
  const [logs, setLogs]       = useState<LogEntry[]>(initialLogs);
  const [history, setHistory] = useState<string[]>([]);
  const [cpu, setCpu]         = useState(0);
  const [memory, setMemory]   = useState(0);
  const [network]             = useState(true);
  const [view, setView]       = useState<'cli' | 'dashboard'>('cli');
  const terminalRef           = useRef<HTMLDivElement>(null);

  // Poll real metrics every 3s
  useEffect(() => {
    const fetchMetrics = () => {
      fetch(`${API}/api/status`)
        .then(r => r.json())
        .then(d => {
          setCpu(Math.round(d.cpu ?? 0));
          setMemory(Math.round(d.mem?.usedPercent ?? 0));
        })
        .catch(() => {
          // API not running — simulate
          setCpu(prev  => Math.max(10, Math.min(90, prev + (Math.random() - 0.5) * 8)));
          setMemory(prev => Math.max(20, Math.min(90, prev + (Math.random() - 0.5) * 6)));
        });
    };
    fetchMetrics();
    const id = setInterval(fetchMetrics, 3000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (terminalRef.current)
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
  }, [logs]);

  const ts = () => new Date().toLocaleTimeString('en-US', { hour12: false });

  const addLogs = (entries: LogEntry[]) => setLogs(prev => [...prev, ...entries]);

  const handleExecuteCommand = async (command: string) => {
    addLogs([{ id: Date.now().toString(), type: 'command', text: command, timestamp: ts() }]);
    setHistory(prev => [command, ...prev]);

    try {
      const res  = await fetch(`${API}/api/run`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ command }),
      });
      const data = await res.json();
      const lines = ((data.output || '') + (data.error || ''))
        .split('\n')
        .filter((l: string) => l.trim());

      addLogs(lines.map((line: string, i: number) => ({
        id: `${Date.now()}-${i}`,
        type: data.code === 0 ? 'success' : 'error',
        text: line,
        timestamp: ts(),
      })));
    } catch {
      addLogs([{
        id: `${Date.now()}-err`,
        type: 'error',
        text: 'API server not reachable. Start it with: npm run server',
        timestamp: ts(),
      }]);
    }
  };

  return (
    <div className="size-full flex flex-col bg-black font-['JetBrains_Mono',_monospace] overflow-hidden">
      <StatusBar cpu={cpu} memory={memory} network={network} />
      <div className="flex-1 flex overflow-hidden">
        {view === 'cli' && <Sidebar onQuickCommand={handleExecuteCommand} />}
        <div className="flex-1 flex flex-col bg-gray-950">
          <div className="px-6 py-4 border-b border-cyan-900/30 flex items-center justify-between bg-black">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-400" style={{ boxShadow: '0 0 10px #4ade80' }} />
              <span className="text-xs text-gray-400 font-mono">System Active</span>
            </div>
            <ViewToggle view={view} onViewChange={setView} />
            <div className="flex items-center gap-4 text-xs text-gray-500 font-mono">
              <span>CPU: {cpu}%</span>
              <span>•</span>
              <span>MEM: {memory}%</span>
            </div>
          </div>

          {view === 'cli' ? (
            <>
              <div ref={terminalRef} className="flex-1 overflow-hidden">
                <TerminalOutput logs={logs} />
              </div>
              <CommandInput onExecute={handleExecuteCommand} suggestions={suggestions} history={history} />
            </>
          ) : (
            <DashboardView cpu={cpu} memory={memory} network={network} onQuickAction={handleExecuteCommand} logs={logs} />
          )}
        </div>
      </div>
      {view === 'cli' && <CommandHints />}
    </div>
  );
}
