import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

function ChallengeCard({ id, title, description, videoUrl, onComplete }) {
  const Icon = ({ name, ...props }) => {
    const LucideIcon = Icons?.[name] || Icons.HelpCircle;
    return <LucideIcon {...props} />;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-gray-800"
    >
      <div className="aspect-video bg-black rounded-xl mb-4 overflow-hidden shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
        <video
          src={videoUrl}
          className="w-full h-full object-cover"
          controls
          poster="https://images.pexels.com/photos/13204961/pexels-photo-13204961.jpeg"
        />
      </div>
      
      <h3 className="text-xl font-bold text-white mb-2 font-['Inter']">{title}</h3>
      <p className="text-gray-300 mb-6 leading-relaxed font-['Inter']">{description}</p>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => onComplete(id)}
        className="w-full bg-[#30C85A] hover:bg-[#14572D] text-white font-semibold py-3 px-6 rounded-2xl transition-all duration-300 shadow-[0_4px_16px_rgba(48,200,90,0.3)] hover:shadow-[0_6px_24px_rgba(48,200,90,0.5)] flex items-center justify-center gap-2"
      >
        <Icon name="CheckCircle" className="w-5 h-5" />
        Mark Complete
      </motion.button>
    </motion.div>
  );
}

export default ChallengeCard;