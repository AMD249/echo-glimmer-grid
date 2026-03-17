import React from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function SkillCard({ id, name, category, videoUrl, description, difficulty, isBookmarked, onBookmark, onClick }) {
  const difficultyColors = {
    beginner: 'bg-green-600/20 text-[#30C85A]',
    intermediate: 'bg-yellow-600/20 text-yellow-400',
    advanced: 'bg-red-600/20 text-red-400',
  };

  const difficultyLabels = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
  };

  return (
    <div
      onClick={onClick}
      className="group relative bg-[#1F2937] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:shadow-[0_12px_40px_rgba(20,87,45,0.3)] transition-all duration-300 cursor-pointer transform hover:scale-[1.02]"
    >
      <div className="relative w-full h-48 bg-gradient-to-br from-[#14572D]/20 to-[#30C85A]/10">
        <img
          src="https://images.pexels.com/photos/36213460/pexels-photo-36213460.jpeg"
          alt={name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/800x600/1F2937/30C85A?text=Skill';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onBookmark(id);
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 transition-all duration-200"
        >
          <Icon
            name={isBookmarked ? 'Bookmark' : 'Bookmark'}
            className={`w-5 h-5 ${isBookmarked ? 'fill-[#30C85A] text-[#30C85A]' : 'text-white'}`}
          />
        </button>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
            {category}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${difficultyColors[difficulty]}`}>
            {difficultyLabels[difficulty]}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#30C85A] transition-colors duration-200">
          {name}
        </h3>

        <p className="text-gray-300 text-sm line-clamp-2 mb-4">
          {description}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-gray-400">
            <Icon name="PlayCircle" className="w-4 h-4" />
            <span className="text-xs">Video Drill</span>
          </div>
          <div className="flex items-center space-x-1 text-[#30C85A]">
            <span className="text-sm font-medium">View Drill</span>
            <Icon name="ArrowRight" className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </div>
        </div>
      </div>

      <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 group-hover:ring-[#30C85A]/30 transition-all duration-300 pointer-events-none" />
    </div>
  );
}

export default SkillCard;