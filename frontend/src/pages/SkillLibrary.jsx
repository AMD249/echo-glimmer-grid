import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SkillCard from '../components/SkillCard';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  skillName: () => faker.commerce?.productName?.() || 'Dribbling Drill',
  category: () => faker.helpers?.arrayElement?.(['Dribbling', 'Passing', 'Shooting', 'Defense', 'Fitness']) || 'Dribbling',
  description: () => faker.lorem?.sentence?.() || 'Improve your ball control with this essential drill.',
  difficulty: () => faker.helpers?.arrayElement?.(['beginner', 'intermediate', 'advanced']) || 'beginner',
  duration: () => faker.number?.int?.({ min: 30, max: 300 }) || 120,
};

const generateMockSkills = (count = 24) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    name: fake.skillName(),
    category: fake.category(),
    video_url: 'https://images.pexels.com/photos/7188095/pexels-photo-7188095.jpeg',
    description: fake.description(),
    duration_seconds: fake.duration(),
    difficulty: fake.difficulty(),
  }));
};

const categories = ['All', 'Dribbling', 'Passing', 'Shooting', 'Defense', 'Fitness'];

export default function SkillLibrary() {
  const [skills, setSkills] = useState(() => generateMockSkills(24));
  const [filteredSkills, setFilteredSkills] = useState(skills);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [bookmarkedIds, setBookmarkedIds] = useState(() => new Set(skills.slice(0, 6).map(s => s.id)));

  useEffect(() => {
    let filtered = skills;
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(skill => skill.category === selectedCategory);
    }
    if (searchTerm) {
      filtered = filtered.filter(skill => 
        skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        skill.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredSkills(filtered);
  }, [skills, selectedCategory, searchTerm]);

  const handleBookmark = (id) => {
    setBookmarkedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const handleSkillClick = (skill) => {
    console.log('Skill clicked:', skill);
  };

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
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Skill Library</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">Master every aspect of football with our comprehensive drill collection</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-2xl mx-auto mb-8"
          >
            <div className="relative">
              <Icon name="Search" className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search drills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-[#1F2937] border border-gray-700 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#30C85A] focus:border-transparent"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-2xl font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-[#30C85A] text-black shadow-lg shadow-[#30C85A]/25'
                    : 'bg-[#1F2937] text-gray-300 hover:bg-[#14572D] hover:text-white'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory + searchTerm}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredSkills.map((skill, index) => (
                <motion.div
                  key={skill.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <SkillCard
                    {...skill}
                    isBookmarked={bookmarkedIds.has(skill.id)}
                    onBookmark={handleBookmark}
                    onClick={() => handleSkillClick(skill)}
                  />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredSkills.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <Icon name="SearchX" className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">No drills found</h3>
              <p className="text-gray-400">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}