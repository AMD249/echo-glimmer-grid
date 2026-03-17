import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AssessmentForm({ skills = [], onSubmit }) {
  const [ratings, setRatings] = useState(() => 
    skills.reduce((acc, skill) => ({ ...acc, [skill.id]: 5 }), {})
  );
  const [notes, setNotes] = useState(() => 
    skills.reduce((acc, skill) => ({ ...acc, [skill.id]: '' }), {})
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRatingChange = (skillId, value) => {
    setRatings(prev => ({ ...prev, [skillId]: value }));
  };

  const handleNoteChange = (skillId, value) => {
    setNotes(prev => ({ ...prev, [skillId]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const assessmentData = skills.map(skill => ({
      skillId: skill.id,
      skillName: skill.name,
      rating: ratings[skill.id],
      note: notes[skill.id]
    }));

    try {
      await onSubmit(assessmentData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const getRatingColor = (rating) => {
    if (rating >= 8) return 'bg-[#30C85A]';
    if (rating >= 6) return 'bg-yellow-400';
    if (rating >= 4) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-2xl mx-auto p-6 md:p-8"
    >
      <div className="mb-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="text-3xl md:text-4xl font-bold text-white mb-2"
        >
          Skill Assessment
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-gray-300 text-lg"
        >
          Rate your current ability in each skill area
        </motion.p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-gray-700"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-1">
                  {skill.name}
                </h3>
                <p className="text-gray-400 text-sm">
                  {skill.description}
                </p>
              </div>
              <div className="ml-4 flex items-center space-x-2">
                <span className="text-2xl font-bold text-white">
                  {ratings[skill.id]}
                </span>
                <span className="text-gray-400">/10</span>
              </div>
            </div>

            <div className="mb-4">
              <div className="relative">
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={ratings[skill.id]}
                  onChange={(e) => handleRatingChange(skill.id, parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
                  style={{
                    background: `linear-gradient(to right, ${getRatingColor(ratings[skill.id])} 0%, ${getRatingColor(ratings[skill.id])} ${(ratings[skill.id] - 1) * 11.11}%, #374151 ${(ratings[skill.id] - 1) * 11.11}%, #374151 100%)`
                  }}
                />
                <div className="flex justify-between mt-2 text-xs text-gray-400">
                  <span>Beginner</span>
                  <span>Intermediate</span>
                  <span>Advanced</span>
                  <span>Elite</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Additional Notes
              </label>
              <textarea
                value={notes[skill.id]}
                onChange={(e) => handleNoteChange(skill.id, e.target.value)}
                placeholder="Add any observations or goals for this skill..."
                className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#30C85A] focus:border-transparent resize-none"
                rows="3"
              />
            </div>
          </motion.div>
        ))}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: skills.length * 0.1, duration: 0.8 }}
          className="pt-6"
        >
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#30C85A] hover:bg-[#14572D] text-white font-bold py-4 px-8 rounded-2xl shadow-[0_4px_16px_rgba(48,200,90,0.3)] hover:shadow-[0_6px_20px_rgba(48,200,90,0.4)] transform hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
          >
            {isSubmitting ? (
              <>
                <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                <span>Submitting...</span>
              </>
            ) : (
              <>
                <Icon name="CheckCircle" className="w-5 h-5" />
                <span>Complete Assessment</span>
              </>
            )}
          </button>
        </motion.div>
      </form>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          background: #30C85A;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 0 2px #1F2937, 0 0 0 4px #30C85A;
          transition: all 0.2s ease;
        }
        
        .slider::-webkit-slider-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 0 0 2px #1F2937, 0 0 0 6px #30C85A;
        }
        
        .slider::-moz-range-thumb {
          width: 24px;
          height: 24px;
          background: #30C85A;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 0 0 2px #1F2937, 0 0 0 4px #30C85A;
          border: none;
          transition: all 0.2s ease;
        }
        
        .slider::-moz-range-thumb:hover {
          transform: scale(1.1);
          box-shadow: 0 0 0 2px #1F2937, 0 0 0 6px #30C85A;
        }
      `}</style>
    </motion.div>
  );
}