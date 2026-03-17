import { lazy, Suspense, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import ProgramCard from '../components/ProgramCard';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || "Elite Training Program",
  productDescription: () => faker.commerce?.productDescription?.() || "Comprehensive training plan to elevate your game.",
  int: (options = { min: 1, max: 12 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 12) + 1,
  pick: (arr) => arr?.[Math.floor(Math.random() * arr.length)] || arr[0],
};

const generatePrograms = (count = 12) => {
  const levels = ['beginner', 'intermediate', 'advanced'];
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.productName(),
    description: fake.productDescription(),
    skillLevel: fake.pick(levels),
    durationWeeks: fake.int({ min: 4, max: 16 }),
  }));
};

const Footer = lazy(() => import('../components/Footer'));

export default function TrainingPrograms() {
  const [programs, setPrograms] = useState(() => generatePrograms(12));
  const [filter, setFilter] = useState('all');
  const [visible, setVisible] = useState(6);
  const navigate = useNavigate();

  const filtered = programs.filter(p => filter === 'all' || p.skillLevel === filter);
  const shown = filtered.slice(0, visible);

  const loadMore = () => setVisible(v => Math.min(v + 6, filtered.length));

  const handleCardClick = (id) => navigate(`/programs/${id}`);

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
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Training Programs</h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">Structured multi-week plans to level up your football skills.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex justify-center mb-10"
          >
            <div className="flex gap-3 bg-[#1F2937] rounded-2xl p-2 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              {['all', 'beginner', 'intermediate', 'advanced'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => { setFilter(lvl); setVisible(6); }}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    filter === lvl
                      ? 'bg-[#30C85A] text-white shadow-[0_0_12px_#30C85A]'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
                </button>
              ))}
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {shown.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                >
                  <ProgramCard {...p} onClick={() => handleCardClick(p.id)} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {visible < filtered.length && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex justify-center mt-12"
            >
              <button
                onClick={loadMore}
                className="bg-[#30C85A] hover:bg-[#14572D] text-white font-semibold px-6 py-3 rounded-2xl shadow-[0_4px_16px_rgba(48,200,90,0.3)] hover:shadow-[0_6px_24px_rgba(48,200,90,0.5)] transition-all duration-300 flex items-center gap-2"
              >
                <Icon name="Plus" className="w-5 h-5" />
                Load More
              </button>
            </motion.div>
          )}
        </div>
      </main>
      <Suspense fallback={<div className="flex justify-center p-8">Loading...</div>}>
        <Footer />
      </Suspense>
    </div>
  );
}