import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SkillCard from '../components/SkillCard';

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || "Skill Drill",
  productDescription: () => faker.commerce?.productDescription?.() || "Improve your technique with this focused drill.",
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  word: () => faker.lorem?.word?.() || "dribbling",
  int: (opts = { min: 1, max: 3 }) => faker.number?.int?.(opts) || Math.floor(Math.random() * 3) + 1,
};

const generateMockBookmarks = (count = 8) => {
  const difficulties = ['beginner', 'intermediate', 'advanced'];
  const categories = ['Dribbling', 'Passing', 'Shooting', 'Defense', 'Fitness'];
  
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    name: fake.productName(),
    category: categories[fake.int({ min: 0, max: 4 })],
    videoUrl: "https://images.pexels.com/photos/13204961/pexels-photo-13204961.jpeg",
    description: fake.productDescription(),
    difficulty: difficulties[fake.int({ min: 0, max: 2 })],
    createdAt: fake.recentDate(),
  }));
};

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Bookmarks() {
  const [bookmarks, setBookmarks] = useState(() => generateMockBookmarks(8));
  const [sortBy, setSortBy] = useState('recent');
  const navigate = useNavigate();

  const handleBookmarkToggle = (id) => {
    setBookmarks(prev => prev.filter(item => item.id !== id));
  };

  const handleSkillClick = (skill) => {
    navigate(`/skills/${skill.id}`);
  };

  const sortedBookmarks = [...bookmarks].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Header />
      
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Your Bookmarks</h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Quick access to your saved drills and training content
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center justify-between mb-8"
          >
            <div className="flex items-center space-x-2">
              <Icon name="Bookmark" className="w-5 h-5 text-[#30C85A]" />
              <span className="text-white font-medium">
                {bookmarks.length} saved drills
              </span>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setSortBy('recent')}
                className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 ${
                  sortBy === 'recent'
                    ? 'bg-[#30C85A] text-white'
                    : 'bg-[#1F2937] text-gray-300 hover:text-white'
                }`}
              >
                Recent
              </button>
              <button
                onClick={() => setSortBy('alphabetical')}
                className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all duration-300 ${
                  sortBy === 'alphabetical'
                    ? 'bg-[#30C85A] text-white'
                    : 'bg-[#1F2937] text-gray-300 hover:text-white'
                }`}
              >
                A-Z
              </button>
            </div>
          </motion.div>

          {bookmarks.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#14572D] mb-6">
                <Icon name="Bookmark" className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">No Bookmarks Yet</h3>
              <p className="text-gray-400 mb-6">Start saving your favorite drills for quick access</p>
              <Link
                to="/skills"
                className="inline-flex items-center space-x-2 bg-[#30C85A] hover:bg-[#14572D] text-white px-6 py-3 rounded-2xl transition-all duration-300"
              >
                <Icon name="ArrowRight" className="w-4 h-4" />
                <span>Browse Skills</span>
              </Link>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {sortedBookmarks.map((skill, index) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <SkillCard
                    {...skill}
                    isBookmarked={true}
                    onBookmark={handleBookmarkToggle}
                    onClick={() => handleSkillClick(skill)}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-16 bg-gradient-to-r from-[#14572D] to-[#30C85A] rounded-2xl p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-white mb-2">Quick Launch</h3>
            <p className="text-white/90 mb-6">Start your next training session with one click</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/schedule"
                className="inline-flex items-center space-x-2 bg-white text-[#14572D] px-6 py-3 rounded-2xl font-medium hover:bg-gray-100 transition-all duration-300"
              >
                <Icon name="Calendar" className="w-4 h-4" />
                <span>Schedule Session</span>
              </Link>
              <Link
                to="/challenges"
                className="inline-flex items-center space-x-2 bg-[#1F2937] text-white px-6 py-3 rounded-2xl font-medium hover:bg-[#2D3748] transition-all duration-300"
              >
                <Icon name="Target" className="w-4 h-4" />
                <span>Daily Challenge</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}