import { useState, useEffect, useRef } from 'react';
import { StatusBar } from './components/StatusBar';
import { Sidebar } from './components/Sidebar';
import { TerminalOutput, LogEntry } from './components/TerminalOutput';
import { CommandInput } from './components/CommandInput';
import { CommandHints } from './components/CommandHints';
import { ViewToggle } from './components/ViewToggle';
import { DashboardView } from './components/DashboardView';

const initialLogs: LogEntry[] = [
  { id: '1', type: 'info', text: 'SysCLI v2.4.1 initialized successfully', timestamp: '10:23:15' },
  { id: '2', type: 'success', text: 'System modules loaded', timestamp: '10:23:15' },
  { id: '3', type: 'info', text: 'Ready to accept commands. Type "help" for assistance.', timestamp: '10:23:16' },
];

const suggestions = [
  'syscli config set network auto',
  'syscli config list',
  'syscli config reset',
  'syscli scan system',
  'syscli scan --deep',
  'syscli scan network',
  'syscli automate backup',
  'syscli automate cleanup',
  'syscli automate update',
  'syscli install package',
  'syscli update system',
  'syscli monitor start',
  'syscli monitor stop',
  'syscli optimize performance',
  'syscli files list',
  'syscli help',
  'syscli version',
  'syscli status',
];

const commandResponses: Record<string, { type: 'success' | 'error' | 'warning' | 'info', messages: string[] }> = {
  'syscli config set network auto': {
    type: 'success',
    messages: [
      'Configuration updated successfully',
      'Network mode set to: auto',
      'Changes will take effect immediately',
    ]
  },
  'syscli scan system': {
    type: 'info',
    messages: [
      'Starting system scan...',
      'Scanning file system... OK',
      'Checking system integrity... OK',
      'Analyzing processes... OK',
      'Scan completed: No issues found',
    ]
  },
  'syscli automate backup': {
    type: 'success',
    messages: [
      'Initializing backup automation...',
      'Creating backup schedule...',
      'Backup task added to queue',
      'Automation configured successfully',
    ]
  },
  'syscli config list': {
    type: 'info',
    messages: [
      'Current Configuration:',
      '  network: auto',
      '  theme: dark',
      '  log_level: verbose',
      '  auto_update: enabled',
    ]
  },
  'syscli optimize performance': {
    type: 'success',
    messages: [
      'Running performance optimization...',
      'Clearing cache... OK',
      'Optimizing memory... OK',
      'System performance improved by 23%',
    ]
  },
  'syscli files list': {
    type: 'info',
    messages: [
      'Listing system files:',
      '  /etc/syscli/config.json',
      '  /var/log/syscli.log',
      '  /usr/bin/syscli',
      'Total: 3 files',
    ]
  },
  'syscli monitor start': {
    type: 'success',
    messages: [
      'Starting system monitor...',
      'Monitoring CPU, Memory, Network',
      'Monitor active',
    ]
  },
  'help': {
    type: 'info',
    messages: [
      'Available commands:',
      '  config    - Manage configuration',
      '  scan      - Scan system or network',
      '  automate  - Automate tasks',
      '  install   - Install packages',
      '  monitor   - System monitoring',
      '  optimize  - Performance optimization',
      'Use "syscli <command> --help" for more info',
    ]
  },
};

export default function App() {
  const [logs, setLogs] = useState<LogEntry[]>(initialLogs);
  const [history, setHistory] = useState<string[]>([]);
  const [cpu, setCpu] = useState(45);
  const [memory, setMemory] = useState(62);
  const [network] = useState(true);
  const [view, setView] = useState<'cli' | 'dashboard'>('cli');
  const terminalRef = useRef<HTMLDivElement>(null);

  // Simulate CPU and Memory fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      setCpu(prev => Math.max(20, Math.min(90, prev + (Math.random() - 0.5) * 10)));
      setMemory(prev => Math.max(30, Math.min(85, prev + (Math.random() - 0.5) * 8)));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // Auto-scroll to bottom when new logs are added
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [logs]);

  const getCurrentTime = () => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const handleExecuteCommand = (command: string) => {
    const timestamp = getCurrentTime();
    
    // Add command to logs
    const commandLog: LogEntry = {
      id: Date.now().toString(),
      type: 'command',
      text: command,
      timestamp,
    };
    
    setLogs(prev => [...prev, commandLog]);
    setHistory(prev => [command, ...prev]);

    // Simulate command execution
    setTimeout(() => {
      const response = commandResponses[command] || commandResponses[command.toLowerCase()];
      
      if (response) {
        const responseLogs: LogEntry[] = response.messages.map((msg, index) => ({
          id: `${Date.now()}-${index}`,
          type: response.type,
          text: msg,
          timestamp: getCurrentTime(),
        }));
        setLogs(prev => [...prev, ...responseLogs]);
      } else {
        // Unknown command
        const errorLog: LogEntry = {
          id: `${Date.now()}-error`,
          type: 'error',
          text: `Command not recognized: ${command}. Type "help" for available commands.`,
          timestamp: getCurrentTime(),
        };
        setLogs(prev => [...prev, errorLog]);
      }
    }, 100);
  };

  const handleQuickCommand = (command: string) => {
    handleExecuteCommand(command);
  };

  return (
    <div className="size-full flex flex-col bg-black font-['JetBrains_Mono',_monospace] overflow-hidden">
      {/* Status Bar */}
      <StatusBar cpu={cpu} memory={memory} network={network} />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Only show in CLI mode */}
        {view === 'cli' && <Sidebar onQuickCommand={handleQuickCommand} />}

        {/* Content Area */}
        <div className="flex-1 flex flex-col bg-gray-950">
          {/* View Toggle */}
          <div className="px-6 py-4 border-b border-cyan-900/30 flex items-center justify-between bg-black">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-400" style={{ boxShadow: '0 0 10px #4ade80' }} />
              <span className="text-xs text-gray-400 font-mono">System Active</span>
            </div>
            <ViewToggle view={view} onViewChange={setView} />
            <div className="flex items-center gap-4 text-xs text-gray-500 font-mono">
              <span>Uptime: 24h 15m</span>
              <span>•</span>
              <span>Tasks: 3 Active</span>
            </div>
          </div>

          {/* CLI View */}
          {view === 'cli' ? (
            <>
              {/* Terminal Output */}
              <div ref={terminalRef} className="flex-1 overflow-hidden">
                <TerminalOutput logs={logs} />
              </div>

              {/* Command Input */}
              <CommandInput 
                onExecute={handleExecuteCommand}
                suggestions={suggestions}
                history={history}
              />
            </>
          ) : (
            /* Dashboard View */
            <DashboardView 
              cpu={cpu}
              memory={memory}
              network={network}
              onQuickAction={handleExecuteCommand}
              logs={logs}
            />
          )}
        </div>
      </div>

      {/* Command Hints - Only show in CLI mode */}
      {view === 'cli' && <CommandHints />}
    </div>
  );
}