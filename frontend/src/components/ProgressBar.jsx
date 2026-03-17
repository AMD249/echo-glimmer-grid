import React from 'react';
import { motion } from 'framer-motion';

export default function ProgressBar({ value, max, label }) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className="w-full font-['Inter']">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-white">{label}</span>
        <span className="text-sm font-semibold text-[#30C85A]">
          {value}/{max}
        </span>
      </div>
      <div className="relative h-3 bg-[#1F2937] rounded-2xl overflow-hidden shadow-[0_4px_12px_rgba(0,0,0,0.4)]">
        <motion.div
          className="absolute top-0 left-0 h-full bg-[#30C85A] rounded-2xl shadow-[0_0_8px_#30C85A]"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
        <motion.div
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#14572D] to-[#30C85A] rounded-2xl opacity-60"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        />
      </div>
    </div>
  );
}