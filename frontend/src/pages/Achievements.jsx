import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BadgeList from '../components/BadgeList';
import ProgressBar from '../components/ProgressBar';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || "Alex Morgan",
  int: (opts = { min: 1, max: 100 }) => faker.number?.int?.(opts) || Math.floor(Math.random() * 100),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  sentence: () => faker.lorem?.sentence?.() || "Great achievement unlocked!",
  paragraph: () => faker.lorem?.paragraph?.() || "Keep pushing your limits."
};

const generateBadges = (count = 8) => {
  const badgeIcons = ['Trophy', 'Star', 'Target', 'Zap', 'Flame', 'Award', 'Medal', 'Shield'];
  const rarities = ['Common', 'Rare', 'Epic', 'Legendary'];
  return Array.from({ length: count }, (_, i) => ({
    id: fake.uuid(),
    name: fake.sentence().replace(/\.$/, ''),
    description: fake.paragraph(),
    icon: badgeIcons[i % badgeIcons.length],
    earnedAt: fake.recentDate(),
    rarity: rarities[fake.int({ min: 0, max: 3 })]
  }));
};

const generateNextMilestones = () => [
  { label: 'Complete 50 Drills', current: 42, max: 50 },
  { label: '7-Day Streak', current: 5, max: 7 },
  { label: 'Finish 3 Programs', current: 2, max: 3 },
  { label: 'Train 10 Hours', current: 7.5, max: 10 }
];

export default function Achievements() {
  const [badges] = useState(() => generateBadges(8));
  const [milestones] = useState(() => generateNextMilestones());

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Your Achievements</h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Celebrate every milestone on your football journey. Each badge represents dedication, skill, and progress.
            </p>
          </motion.div>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-16"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-bold">Earned Badges</h2>
              <div className="flex items-center space-x-2 text-[#30C85A]">
                <Icon name="Award" className="w-5 h-5" />
                <span className="font-semibold">{badges.length} Unlocked</span>
              </div>
            </div>
            <BadgeList badges={badges} />
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-8">Next Milestones</h2>
            <div className="grid gap-6">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                  className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-gray-800"
                >
                  <ProgressBar
                    value={milestone.current}
                    max={milestone.max}
                    label={milestone.label}
                  />
                </motion.div>
              ))}
            </div>
          </motion.section>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-16 text-center"
          >
            <Link
              to="/skills"
              className="inline-flex items-center space-x-2 bg-[#30C85A] hover:bg-[#14572D] text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-300 shadow-[0_4px_16px_rgba(48,200,90,0.3)] hover:shadow-[0_6px_24px_rgba(48,200,90,0.5)]"
            >
              <Icon name="Play" className="w-5 h-5" />
              <span>Continue Training</span>
            </Link>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}