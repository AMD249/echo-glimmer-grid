import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function StatsWidget({ streakDays = 7, sessionsCompleted = 42, achievements = 8, totalTimeSeconds = 86400 }) {
  const hours = Math.floor(totalTimeSeconds / 3600);
  const minutes = Math.floor((totalTimeSeconds % 3600) / 60);

  const stats = [
    {
      icon: 'Flame',
      label: 'Day Streak',
      value: streakDays,
      unit: 'days',
      color: 'text-[#30C85A]',
      bg: 'bg-[#30C85A]/10'
    },
    {
      icon: 'Target',
      label: 'Sessions',
      value: sessionsCompleted,
      unit: 'completed',
      color: 'text-white',
      bg: 'bg-white/10'
    },
    {
      icon: 'Trophy',
      label: 'Achievements',
      value: achievements,
      unit: 'unlocked',
      color: 'text-[#30C85A]',
      bg: 'bg-[#30C85A]/10'
    },
    {
      icon: 'Clock',
      label: 'Total Time',
      value: `${hours}h ${minutes}m`,
      unit: 'trained',
      color: 'text-white',
      bg: 'bg-white/10'
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="relative group"
          >
            <div className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] border border-white/10 hover:border-[#30C85A]/30 transition-all duration-300">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${stat.bg} mb-4`}>
                <Icon name={stat.icon} className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-bold text-white font-['Inter']">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 font-['Inter']">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-500 font-['Inter']">
                  {stat.unit}
                </div>
              </div>
            </div>
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#30C85A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default StatsWidget;