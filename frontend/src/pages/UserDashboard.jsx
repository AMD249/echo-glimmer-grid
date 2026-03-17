import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatsWidget from '../components/StatsWidget';
import ProgressBar from '../components/ProgressBar';
import BadgeList from '../components/BadgeList';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  int: (opts = { min: 1, max: 100 }) => faker.number?.int?.(opts) || Math.floor(Math.random() * 100) + 1,
  sentence: () => faker.lorem?.sentence?.() || 'Keep pushing forward!',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  fullName: () => faker.person?.fullName?.() || 'Alex Morgan',
  jobTitle: () => faker.person?.jobTitle?.() || 'Striker',
};

const generateMockProgress = () => ({
  completed_drills: fake.int({ min: 15, max: 120 }),
  completed_sessions: fake.int({ min: 5, max: 40 }),
  streak_days: fake.int({ min: 1, max: 30 }),
  achievements: ['First Goal', 'Hat Trick', 'Clean Sheet', 'Assist Master', 'Speed Demon'],
  stats: {
    total_time_seconds: fake.int({ min: 3600, max: 86400 * 7 }),
    drills_completed: fake.int({ min: 15, max: 120 }),
    programs_completed: fake.int({ min: 1, max: 10 }),
  },
});

const generateMockBadges = (count = 6) =>
  Array.from({ length: count }, () => ({
    id: fake.uuid(),
    name: ['Goal Scorer', 'Dribble King', 'Team Player', 'Endurance Beast', 'Precision Pass', 'Defensive Wall'][fake.int({ min: 0, max: 5 })],
    description: fake.sentence(),
    icon: ['Award', 'Trophy', 'Star', 'Target', 'Zap', 'Shield'][fake.int({ min: 0, max: 5 })],
    earnedAt: fake.pastDate(),
    rarity: ['Common', 'Rare', 'Epic', 'Legendary'][fake.int({ min: 0, max: 3 })],
  }));

const generateMockHistory = (count = 5) =>
  Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: ['Dribbling Drills', 'Passing Accuracy', 'Shooting Practice', 'Defensive Positioning', 'Speed Training'][fake.int({ min: 0, max: 4 })],
    duration: fake.int({ min: 15, max: 60 }),
    completedAt: fake.pastDate(),
    score: fake.int({ min: 70, max: 100 }),
  }));

const generateMockGraphData = () =>
  Array.from({ length: 7 }, (_, i) => ({
    day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
    drills: fake.int({ min: 2, max: 12 }),
    minutes: fake.int({ min: 20, max: 90 }),
  }));

export default function UserDashboard() {
  const [progress, setProgress] = useState(() => generateMockProgress());
  const [badges, setBadges] = useState(() => generateMockBadges());
  const [history, setHistory] = useState(() => generateMockHistory());
  const [graphData, setGraphData] = useState(() => generateMockGraphData());
  const [motivation, setMotivation] = useState(fake.sentence());

  useEffect(() => {
    const interval = setInterval(() => setMotivation(fake.sentence()), 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative pt-32 pb-16 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#050506] via-[#050506]/80 to-[#050506]" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: 'url(https://images.pexels.com/photos/18420917/pexels-photo-18420917.jpeg)' }}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome back, {fake.fullName().split(' ')[0]}!</h1>
            <p className="text-xl text-gray-300 mb-2">{motivation}</p>
            <p className="text-sm text-gray-500">Position: {fake.jobTitle()}</p>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <StatsWidget
            streakDays={progress.streak_days}
            sessionsCompleted={progress.completed_sessions}
            achievements={badges.length}
            totalTimeSeconds={progress.stats.total_time_seconds}
          />
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid md:grid-cols-2 gap-8"
          >
            <div className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-white/10">
              <h3 className="text-xl font-semibold mb-4">Weekly Goals</h3>
              <div className="space-y-4">
                <ProgressBar label="Drills Completed" value={progress.completed_drills} max={100} />
                <ProgressBar label="Sessions Completed" value={progress.completed_sessions} max={30} />
                <ProgressBar label="Programs Finished" value={progress.stats.programs_completed} max={5} />
              </div>
            </div>

            <div className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-white/10">
              <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {history.map((h, i) => (
                  <motion.div
                    key={h.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#050506]/50"
                  >
                    <div>
                      <p className="font-medium">{h.title}</p>
                      <p className="text-xs text-gray-400">{new Date(h.completedAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-[#30C85A]">{h.score}%</p>
                      <p className="text-xs text-gray-500">{h.duration} min</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-white/10"
          >
            <h3 className="text-xl font-semibold mb-6">Achievements</h3>
            <BadgeList badges={badges} />
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-white/10"
          >
            <h3 className="text-xl font-semibold mb-6">Weekly Performance</h3>
            <div className="grid grid-cols-7 gap-2">
              {graphData.map((d, i) => (
                <motion.div
                  key={d.day}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.05 }}
                  className="text-center"
                >
                  <div className="h-24 bg-[#050506] rounded-2xl flex items-end justify-center p-2">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(d.drills / 12) * 100}%` }}
                      transition={{ duration: 0.8, delay: 0.9 + i * 0.05 }}
                      className="w-full bg-gradient-to-t from-[#14572D] to-[#30C85A] rounded-xl"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-2">{d.day}</p>
                  <p className="text-xs text-[#30C85A] font-semibold">{d.drills}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <Link
              to="/challenges"
              className="inline-flex items-center space-x-3 px-8 py-4 rounded-2xl bg-[#30C85A] text-black font-semibold text-lg shadow-lg hover:shadow-[#30C85A]/40 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              <Icon name="Zap" className="w-6 h-6" />
              <span>Jump to Challenge</span>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}