import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function BadgeList({ badges = [] }) {
  if (!badges.length) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#14572D] mb-4">
          <Icon name="Award" className="w-10 h-10 text-white" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">No Achievements Yet</h3>
        <p className="text-gray-400">Start training to unlock your first badge!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
      {badges.map((badge, index) => (
        <motion.div
          key={badge.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1, duration: 0.5 }}
          className="group relative bg-[#1F2937] rounded-2xl p-6 border border-gray-800 hover:border-[#30C85A] transition-all duration-300 hover:shadow-[0_8px_32px_rgba(48,200,90,0.2)]"
        >
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-4">
              <div className="absolute inset-0 bg-[#30C85A] opacity-20 blur-xl rounded-full group-hover:opacity-40 transition-opacity duration-300" />
              <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#14572D] to-[#30C85A] shadow-lg group-hover:scale-110 transition-transform duration-300">
                <Icon name={badge.icon || "Award"} className="w-8 h-8 text-white" />
              </div>
            </div>
            
            <h4 className="text-lg font-semibold text-white mb-2">{badge.name}</h4>
            <p className="text-sm text-gray-400 line-clamp-2">{badge.description}</p>
            
            {badge.earnedAt && (
              <span className="mt-3 text-xs text-gray-500">
                {new Date(badge.earnedAt).toLocaleDateString()}
              </span>
            )}
            
            {badge.rarity && (
              <div className="mt-3 px-3 py-1 rounded-full text-xs font-medium bg-[#14572D] text-[#30C85A] border border-[#14572D]">
                {badge.rarity}
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}