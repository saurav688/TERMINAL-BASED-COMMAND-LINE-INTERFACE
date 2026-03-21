import { Cpu, HardDrive, Wifi, Activity } from 'lucide-react';
import { motion } from 'motion/react';

interface StatusBarProps {
  cpu: number;
  memory: number;
  network: boolean;
}

export function StatusBar({ cpu, memory, network }: StatusBarProps) {
  return (
    <div className="bg-black border-b border-cyan-900/30 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h1 className="text-2xl font-bold text-cyan-400" style={{ textShadow: '0 0 10px rgba(34, 211, 238, 0.5)' }}>
          SysCLI
        </h1>
        <div className="h-4 w-px bg-cyan-900/50"></div>
        <span className="text-xs text-gray-500">v2.4.1</span>
      </div>
      
      <div className="flex items-center gap-6">
        {/* CPU Status */}
        <motion.div 
          className="flex items-center gap-2"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Cpu className="w-4 h-4 text-cyan-400" />
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">CPU</span>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                  style={{ width: `${cpu}%` }}
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
              <span className="text-xs text-cyan-400 font-mono">{cpu}%</span>
            </div>
          </div>
        </motion.div>

        {/* Memory Status */}
        <motion.div 
          className="flex items-center gap-2"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
        >
          <HardDrive className="w-4 h-4 text-green-400" />
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">MEM</span>
            <div className="flex items-center gap-2">
              <div className="w-16 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                  style={{ width: `${memory}%` }}
                  animate={{ opacity: [0.8, 1, 0.8] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                />
              </div>
              <span className="text-xs text-green-400 font-mono">{memory}%</span>
            </div>
          </div>
        </motion.div>

        {/* Network Status */}
        <div className="flex items-center gap-2">
          <Wifi className={`w-4 h-4 ${network ? 'text-green-400' : 'text-red-400'}`} />
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">NET</span>
            <span className={`text-xs font-mono ${network ? 'text-green-400' : 'text-red-400'}`}>
              {network ? 'ONLINE' : 'OFFLINE'}
            </span>
          </div>
        </div>

        {/* Activity Indicator */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <Activity className="w-4 h-4 text-cyan-400" style={{ filter: 'drop-shadow(0 0 4px rgba(34, 211, 238, 0.6))' }} />
        </motion.div>
      </div>
    </div>
  );
}
