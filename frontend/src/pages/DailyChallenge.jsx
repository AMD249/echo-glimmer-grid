import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ChallengeCard from '../components/ChallengeCard';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'Alex Morgan',
  sentence: () => faker.lorem?.sentence?.() || 'Master the fundamentals.',
  paragraph: () => faker.lorem?.paragraph?.() || 'Focus on technique and consistency.',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  int: (opts = { min: 1, max: 100 }) => faker.number?.int?.(opts) || Math.floor(Math.random() * 100),
  difficulty: () => ['beginner', 'intermediate', 'advanced'][Math.floor(Math.random() * 3)],
  category: () => ['Dribbling', 'Passing', 'Shooting', 'Defending'][Math.floor(Math.random() * 4)],
};

const generateMockChallenge = () => ({
  id: fake.uuid(),
  title: `${fake.category()} Challenge`,
  description: fake.paragraph(),
  videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
  skillId: fake.int(),
  difficulty: fake.difficulty(),
  category: fake.category(),
  duration: fake.int({ min: 60, max: 300 }),
});

const generateMockHistory = (count = 5) =>
  Array.from({ length: count }, (_, i) => ({
    id: fake.uuid(),
    title: `${fake.category()} Challenge`,
    completedAt: fake.recentDate(),
    difficulty: fake.difficulty(),
    category: fake.category(),
  }));

export default function DailyChallenge() {
  const [challenge, setChallenge] = useState(() => generateMockChallenge());
  const [history, setHistory] = useState(() => generateMockHistory());
  const [completedToday, setCompletedToday] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const handleComplete = () => {
    setCompletedToday(true);
    setShowConfetti(true);
    setHistory(prev => [
      {
        id: challenge.id,
        title: challenge.title,
        completedAt: new Date().toISOString(),
        difficulty: challenge.difficulty,
        category: challenge.category,
      },
      ...prev,
    ]);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Header />
      <main className="container mx-auto px-4 md:px-6 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto space-y-12"
        >
          <div className="text-center space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold text-white">Daily Challenge</h1>
            <p className="text-gray-300 text-lg">Push your limits every day</p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative"
          >
            {completedToday && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex items-center justify-center bg-[#050506]/80 backdrop-blur-sm rounded-2xl z-10"
              >
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#30C85A]/20">
                    <Icon name="CheckCircle" className="w-10 h-10 text-[#30C85A]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Challenge Completed!</h3>
                  <p className="text-gray-300">Great job! Come back tomorrow for a new challenge.</p>
                  <Link
                    to="/dashboard"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#30C85A] text-black rounded-2xl font-semibold hover:bg-[#26a84a] transition-colors"
                  >
                    View Progress
                    <Icon name="ArrowRight" className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            )}
            <ChallengeCard
              id={challenge.id}
              title={challenge.title}
              description={challenge.description}
              videoUrl={challenge.videoUrl}
              onComplete={handleComplete}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">Challenge History</h2>
              <span className="text-sm text-gray-400">{history.length} completed</span>
            </div>
            <div className="grid gap-4">
              {history.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1 }}
                  className="bg-[#1F2937] rounded-2xl p-4 border border-gray-800 hover:border-[#30C85A]/30 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-[#14572D] flex items-center justify-center">
                        <Icon name="Trophy" className="w-6 h-6 text-[#30C85A]" />
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{item.title}</h4>
                        <p className="text-gray-400 text-sm">{new Date(item.completedAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      item.difficulty === 'advanced' ? 'bg-red-500/20 text-red-400' :
                      item.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {item.difficulty}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </main>
      <Footer />
      <AnimatePresence>
        {showConfetti && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-50"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#30C85A]/20 to-transparent" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{ scale: [0, 1.2, 1], rotate: [0, 360] }}
                transition={{ duration: 0.6 }}
                className="w-32 h-32 rounded-full bg-[#30C85A]/20 flex items-center justify-center"
              >
                <Icon name="Sparkles" className="w-16 h-16 text-[#30C85A]" />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}