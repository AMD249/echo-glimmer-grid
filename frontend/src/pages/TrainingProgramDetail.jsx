import { useState, useEffect, lazy, Suspense } from 'react';
import { useParams, Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  title: () => faker.commerce?.productName?.() || 'Elite Training Program',
  description: () => faker.lorem?.paragraphs?.(2) || 'A comprehensive training program designed to elevate your skills.',
  skillLevel: () => faker.helpers?.arrayElement?.(['Beginner', 'Intermediate', 'Advanced', 'Elite']) || 'Intermediate',
  durationWeeks: () => faker.number?.int?.({ min: 4, max: 16 }) || 8,
  int: (options = { min: 1, max: 100 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 100),
  sentence: () => faker.lorem?.sentence?.() || 'Master this essential skill.',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
};

const generateMockProgram = (id) => ({
  id: parseInt(id),
  title: fake.title(),
  description: fake.description(),
  skillLevel: fake.skillLevel(),
  durationWeeks: fake.durationWeeks(),
  drills: Array.from({ length: 8 }, (_, i) => ({
    id: fake.int({ min: 1, max: 1000 }),
    order: i + 1,
    name: fake.sentence(),
    description: fake.sentence(),
    recommendedReps: fake.int({ min: 10, max: 50 }),
    duration: fake.int({ min: 15, max: 45 }),
    skillId: fake.int({ min: 1, max: 10 }),
  })),
});

const Footer = lazy(() => import('../components/Footer'));

export default function TrainingProgramDetail() {
  const { id } = useParams();
  const [program, setProgram] = useState(() => generateMockProgram(id));
  const [completedDrills, setCompletedDrills] = useState(() => 
    new Set(program.drills.slice(0, 3).map(d => d.id))
  );
  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduleSuccess, setScheduleSuccess] = useState(false);

  const toggleDrillComplete = (drillId) => {
    setCompletedDrills(prev => {
      const next = new Set(prev);
      if (next.has(drillId)) next.delete(drillId);
      else next.add(drillId);
      return next;
    });
  };

  const handleAddToSchedule = async () => {
    setIsScheduling(true);
    await new Promise(r => setTimeout(r, 800));
    setScheduleSuccess(true);
    setIsScheduling(false);
    setTimeout(() => setScheduleSuccess(false), 3000);
  };

  const progress = (completedDrills.size / program.drills.length) * 100;

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Header />
      
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-[#1F2937] rounded-2xl p-8 mb-8 shadow-[0_8px_32px_rgba(0,0,0,0.5)] border border-gray-800">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div className="mb-4 md:mb-0">
                  <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
                    {program.title}
                  </h1>
                  <div className="flex items-center space-x-4 text-gray-300">
                    <span className="px-3 py-1 bg-[#14572D] text-[#30C85A] rounded-full text-sm font-medium">
                      {program.skillLevel}
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Clock" className="w-4 h-4" />
                      <span>{program.durationWeeks} weeks</span>
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[#30C85A]">{Math.round(progress)}%</div>
                  <div className="text-sm text-gray-400">Complete</div>
                </div>
              </div>
              
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                {program.description}
              </p>
              
              <div className="w-full bg-gray-700 rounded-2xl h-3 overflow-hidden shadow-inner">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#14572D] to-[#30C85A] rounded-2xl"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                />
              </div>
            </div>

            <div className="grid gap-6 mb-8">
              {program.drills.map((drill, index) => (
                <motion.div
                  key={drill.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className={`bg-[#1F2937] rounded-2xl p-6 border transition-all duration-300 ${
                    completedDrills.has(drill.id)
                      ? 'border-[#30C85A] shadow-[0_0_16px_rgba(48,200,90,0.3)]'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                        completedDrills.has(drill.id)
                          ? 'bg-[#30C85A] text-white'
                          : 'bg-gray-700 text-gray-300'
                      }`}>
                        {drill.order}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-white mb-1">
                          {drill.name}
                        </h3>
                        <p className="text-gray-400 mb-3">
                          {drill.description}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-gray-300">
                          <span className="flex items-center space-x-1">
                            <Icon name="Repeat" className="w-4 h-4" />
                            <span>{drill.recommendedReps} reps</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Icon name="Timer" className="w-4 h-4" />
                            <span>{drill.duration} min</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleDrillComplete(drill.id)}
                      className={`p-3 rounded-full transition-all duration-300 ${
                        completedDrills.has(drill.id)
                          ? 'bg-[#30C85A] text-white'
                          : 'bg-gray-700 text-gray-400 hover:bg-gray-600'
                      }`}
                    >
                      <Icon name={completedDrills.has(drill.id) ? 'Check' : 'Circle'} className="w-5 h-5" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-gray-800 sticky bottom-4"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <div>
                  <h3 className="text-xl font-semibold text-white mb-1">
                    Ready to continue?
                  </h3>
                  <p className="text-gray-400">
                    {completedDrills.size} of {program.drills.length} drills completed
                  </p>
                </div>
                <div className="flex space-x-4">
                  <Link
                    to="/schedule"
                    className="px-6 py-3 rounded-2xl bg-gray-700 text-white hover:bg-gray-600 transition-all duration-300 font-medium"
                  >
                    View Schedule
                  </Link>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleAddToSchedule}
                    disabled={isScheduling}
                    className="px-6 py-3 rounded-2xl bg-[#30C85A] text-white hover:bg-[#14572D] transition-all duration-300 font-medium shadow-lg hover:shadow-[#30C85A]/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {isScheduling ? (
                      <>
                        <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                        <span>Scheduling...</span>
                      </>
                    ) : scheduleSuccess ? (
                      <>
                        <Icon name="Check" className="w-4 h-4" />
                        <span>Added!</span>
                      </>
                    ) : (
                      <>
                        <Icon name="Plus" className="w-4 h-4" />
                        <span>Add to Schedule</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </main>

      <Suspense fallback={<div className="h-64" />}>
        <Footer />
      </Suspense>
    </div>
  );
}