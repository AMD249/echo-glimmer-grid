import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ProgramCard({ id, title, description, skillLevel, durationWeeks, onClick }) {
  const levelColor = {
    beginner: 'bg-green-500/20 text-green-400',
    intermediate: 'bg-yellow-500/20 text-yellow-400',
    advanced: 'bg-red-500/20 text-red-400',
  }[skillLevel] || 'bg-gray-500/20 text-gray-400';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-[#1F2937] rounded-2xl p-6 cursor-pointer shadow-[0_8px_32px_0_rgba(0,0,0,0.6)] hover:shadow-[0_12px_40px_0_rgba(48,200,90,0.2)] transition-all duration-300 border border-gray-800 hover:border-[#30C85A]"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-white font-['Inter'] mb-1">{title}</h3>
          <p className="text-gray-400 text-sm font-['Inter'] line-clamp-2">{description}</p>
        </div>
        <div className="ml-4">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${levelColor}`}>
            {skillLevel}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" className="w-4 h-4 text-gray-500" />
          <span className="text-gray-300 text-sm font-['Inter']">{durationWeeks} weeks</span>
        </div>
        <div className="flex items-center space-x-2 text-[#30C85A]">
          <span className="text-sm font-medium font-['Inter']">View Program</span>
          <Icon name="ArrowRight" className="w-4 h-4" />
        </div>
      </div>

      <div className="mt-4 h-1 bg-gradient-to-r from-[#14572D] to-[#30C85A] rounded-full opacity-60" />
    </motion.div>
  );
}