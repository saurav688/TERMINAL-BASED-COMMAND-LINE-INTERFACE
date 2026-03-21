import { motion } from 'motion/react';
import { 
  Cpu, HardDrive, Wifi, Clock, CheckCircle, AlertTriangle, 
  Settings, Database, Shield, Zap, Activity, TrendingUp,
  FolderOpen, Play, Pause, RotateCw
} from 'lucide-react';
import { useState } from 'react';
import { MiniTerminal } from './MiniTerminal';
import { LogEntry } from './TerminalOutput';

interface DashboardViewProps {
  cpu: number;
  memory: number;
  network: boolean;
  onQuickAction: (action: string) => void;
  logs?: LogEntry[];
}

export function DashboardView({ cpu, memory, network, onQuickAction, logs = [] }: DashboardViewProps) {
  const [monitorActive, setMonitorActive] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);

  const systemTasks = [
    { name: 'System Scan', status: 'completed', time: '2 hours ago', icon: Shield, color: 'text-green-400' },
    { name: 'Backup', status: 'running', time: 'In progress', icon: Database, color: 'text-blue-400' },
    { name: 'Optimization', status: 'pending', time: 'Scheduled', icon: Zap, color: 'text-yellow-400' },
  ];

  const recentLogs = [
    { type: 'success', message: 'System scan completed successfully', time: '10:45 AM' },
    { type: 'warning', message: 'High memory usage detected', time: '10:32 AM' },
    { type: 'success', message: 'Backup automation enabled', time: '10:15 AM' },
    { type: 'info', message: 'Network configuration updated', time: '10:01 AM' },
  ];

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-gray-950">
      {/* System Health Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* CPU Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg p-6 border border-cyan-900/30 hover:border-cyan-700/50 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-cyan-900/30 rounded-lg">
                <Cpu className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-sm text-gray-400">CPU Usage</h3>
                <p className="text-2xl font-bold text-cyan-400">{cpu}%</p>
              </div>
            </div>
            <TrendingUp className="w-5 h-5 text-cyan-400/50" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Performance</span>
              <span>{cpu < 60 ? 'Good' : cpu < 80 ? 'Moderate' : 'High'}</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className={`h-full ${cpu < 60 ? 'bg-gradient-to-r from-green-500 to-emerald-500' : cpu < 80 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : 'bg-gradient-to-r from-red-500 to-pink-500'}`}
                initial={{ width: 0 }}
                animate={{ width: `${cpu}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        </motion.div>

        {/* Memory Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg p-6 border border-green-900/30 hover:border-green-700/50 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-900/30 rounded-lg">
                <HardDrive className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h3 className="text-sm text-gray-400">Memory</h3>
                <p className="text-2xl font-bold text-green-400">{memory}%</p>
              </div>
            </div>
            <Activity className="w-5 h-5 text-green-400/50" />
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-gray-500">
              <span>8.2 GB / 16 GB</span>
              <span>Available</span>
            </div>
            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                initial={{ width: 0 }}
                animate={{ width: `${memory}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        </motion.div>

        {/* Network Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg p-6 border border-blue-900/30 hover:border-blue-700/50 transition-all"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-900/30 rounded-lg">
                <Wifi className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="text-sm text-gray-400">Network</h3>
                <p className="text-2xl font-bold text-blue-400">{network ? 'Online' : 'Offline'}</p>
              </div>
            </div>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className={`w-3 h-3 rounded-full ${network ? 'bg-green-400' : 'bg-red-400'}`} style={{ boxShadow: `0 0 10px ${network ? '#4ade80' : '#f87171'}` }} />
            </motion.div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-gray-500">
              <span>Speed</span>
              <span>125 Mbps</span>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 text-xs">
                <div className="text-gray-500 mb-1">↓ 45.2 MB/s</div>
                <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-blue-500 to-cyan-500" />
                </div>
              </div>
              <div className="flex-1 text-xs">
                <div className="text-gray-500 mb-1">↑ 12.8 MB/s</div>
                <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                  <div className="h-full w-1/2 bg-gradient-to-r from-purple-500 to-pink-500" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions & Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg p-6 border border-cyan-900/30"
        >
          <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onQuickAction('syscli scan system')}
              className="flex flex-col items-center gap-2 p-4 bg-gray-800/50 hover:bg-gray-800 rounded-lg border border-gray-700 hover:border-cyan-500/50 transition-all group"
            >
              <Shield className="w-8 h-8 text-yellow-400 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-gray-300 group-hover:text-cyan-400 transition-colors">System Scan</span>
            </button>
            <button
              onClick={() => onQuickAction('syscli automate backup')}
              className="flex flex-col items-center gap-2 p-4 bg-gray-800/50 hover:bg-gray-800 rounded-lg border border-gray-700 hover:border-cyan-500/50 transition-all group"
            >
              <Database className="w-8 h-8 text-green-400 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-gray-300 group-hover:text-cyan-400 transition-colors">Backup Now</span>
            </button>
            <button
              onClick={() => onQuickAction('syscli optimize performance')}
              className="flex flex-col items-center gap-2 p-4 bg-gray-800/50 hover:bg-gray-800 rounded-lg border border-gray-700 hover:border-cyan-500/50 transition-all group"
            >
              <Zap className="w-8 h-8 text-purple-400 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-gray-300 group-hover:text-cyan-400 transition-colors">Optimize</span>
            </button>
            <button
              onClick={() => onQuickAction('syscli config list')}
              className="flex flex-col items-center gap-2 p-4 bg-gray-800/50 hover:bg-gray-800 rounded-lg border border-gray-700 hover:border-cyan-500/50 transition-all group"
            >
              <Settings className="w-8 h-8 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-gray-300 group-hover:text-cyan-400 transition-colors">Settings</span>
            </button>
          </div>
        </motion.div>

        {/* System Tasks */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg p-6 border border-cyan-900/30"
        >
          <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            System Tasks
          </h3>
          <div className="space-y-3">
            {systemTasks.map((task, index) => (
              <motion.div
                key={task.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="flex items-center justify-between p-3 bg-gray-800/30 rounded-lg border border-gray-700"
              >
                <div className="flex items-center gap-3">
                  <task.icon className={`w-5 h-5 ${task.color}`} />
                  <div>
                    <p className="text-sm text-gray-300">{task.name}</p>
                    <p className="text-xs text-gray-500">{task.time}</p>
                  </div>
                </div>
                <span className={`text-xs px-2 py-1 rounded ${
                  task.status === 'completed' ? 'bg-green-900/30 text-green-400' :
                  task.status === 'running' ? 'bg-blue-900/30 text-blue-400' :
                  'bg-yellow-900/30 text-yellow-400'
                }`}>
                  {task.status}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Automation Controls & Recent Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Automation Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg p-6 border border-cyan-900/30"
        >
          <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
            <RotateCw className="w-5 h-5" />
            Automation
          </h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-sm text-gray-300">System Monitor</p>
                  <p className="text-xs text-gray-500">Real-time monitoring</p>
                </div>
              </div>
              <button
                onClick={() => setMonitorActive(!monitorActive)}
                className={`relative w-12 h-6 rounded-full transition-all ${monitorActive ? 'bg-cyan-500' : 'bg-gray-700'}`}
              >
                <motion.div
                  className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                  animate={{ x: monitorActive ? 24 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-800/30 rounded-lg border border-gray-700">
              <div className="flex items-center gap-3">
                <Database className="w-5 h-5 text-green-400" />
                <div>
                  <p className="text-sm text-gray-300">Auto Backup</p>
                  <p className="text-xs text-gray-500">Daily at 6:00 AM</p>
                </div>
              </div>
              <button
                onClick={() => setAutoBackup(!autoBackup)}
                className={`relative w-12 h-6 rounded-full transition-all ${autoBackup ? 'bg-green-500' : 'bg-gray-700'}`}
              >
                <motion.div
                  className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full"
                  animate={{ x: autoBackup ? 24 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              </button>
            </div>
            <button
              onClick={() => onQuickAction('syscli files list')}
              className="w-full flex items-center justify-center gap-2 p-3 bg-cyan-900/30 hover:bg-cyan-900/50 rounded-lg border border-cyan-700 hover:border-cyan-500 transition-all group"
            >
              <FolderOpen className="w-5 h-5 text-cyan-400" />
              <span className="text-sm text-cyan-400">Browse Files</span>
            </button>
          </div>
        </motion.div>

        {/* Recent Logs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-gradient-to-br from-gray-900 to-gray-950 rounded-lg p-6 border border-cyan-900/30"
        >
          <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {recentLogs.map((log, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                className="flex items-start gap-3 p-3 bg-gray-800/30 rounded-lg border border-gray-700"
              >
                {log.type === 'success' && <CheckCircle className="w-4 h-4 text-green-400 mt-0.5" />}
                {log.type === 'warning' && <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5" />}
                {log.type === 'info' && <Activity className="w-4 h-4 text-blue-400 mt-0.5" />}
                <div className="flex-1">
                  <p className="text-sm text-gray-300">{log.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{log.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Command Output Terminal - Show if there are recent commands */}
      {logs.length > 3 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <MiniTerminal logs={logs} showClose={false} />
        </motion.div>
      )}
    </div>
  );
}