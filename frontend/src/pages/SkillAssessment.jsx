import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import AssessmentForm from '../components/AssessmentForm';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  skillName: () => faker.commerce?.productName?.().replace(/\d/g,'') || 'Dribbling',
  sentence: () => faker.lorem?.sentence?.() || 'Master close ball control and quick direction changes.',
  number: (opts) => faker.number?.int?.(opts) || 5,
  category: () => faker.helpers?.arrayElement?.(['Technical','Tactical','Physical','Mental']) || 'Technical',
  difficulty: () => faker.helpers?.arrayElement?.(['Beginner','Intermediate','Advanced']) || 'Intermediate',
  duration: () => faker.number?.int?.({min:30,max:300}) || 120,
  videoUrl: () => 'https://images.pexels.com/photos/7188095/pexels-photo-7188095.jpeg',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString()
};

const generateMockSkills = (count = 8) => Array.from({ length: count }, (_,i) => ({
  id: i + 1,
  name: fake.skillName(),
  description: fake.sentence(),
  category: fake.category(),
  difficulty: fake.difficulty(),
  duration_seconds: fake.duration(),
  video_url: fake.videoUrl()
}));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function SkillAssessment() {
  const [skills] = useState(() => generateMockSkills());
  const [results, setResults] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const handleAssessmentSubmit = async (assessmentData) => {
    const avg = assessmentData.reduce((s,d) => s + d.rating, 0) / assessmentData.length;
    const strengths = assessmentData.filter(d => d.rating >= 8).map(d => d.skillName);
    const areas = assessmentData.filter(d => d.rating <= 4).map(d => d.skillName);
    
    setResults({
      overall: Math.round(avg * 10),
      strengths,
      areas_for_improvement: areas,
      summary: {
        strengths: strengths.length ? strengths : ['Consistent effort across skills'],
        areas_for_improvement: areas.length ? areas : ['Continue refining all areas']
      }
    });
    setShowResults(true);
  };

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      <main className="container mx-auto px-4 md:px-6 pt-24 pb-12">
        <AnimatePresence mode="wait">
          {!showResults ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <AssessmentForm skills={skills} onSubmit={handleAssessmentSubmit} />
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto"
            >
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                  className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#30C85A] mb-4"
                >
                  <Icon name="Trophy" className="w-10 h-10 text-white" />
                </motion.div>
                <h2 className="text-4xl md:text-5xl font-bold mb-2">Assessment Complete</h2>
                <p className="text-gray-300 text-lg">Your personalized training insights</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
                >
                  <h3 className="text-xl font-semibold mb-4 text-[#30C85A]">Strengths</h3>
                  <ul className="space-y-2">
                    {results.summary.strengths.map((s,i) => (
                      <motion.li
                        key={i}
                        initial={{ x: -10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        className="flex items-center space-x-2"
                      >
                        <Icon name="CheckCircle" className="w-4 h-4 text-[#30C85A]" />
                        <span>{s}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"
                >
                  <h3 className="text-xl font-semibold mb-4 text-orange-400">Focus Areas</h3>
                  <ul className="space-y-2">
                    {results.summary.areas_for_improvement.map((a,i) => (
                      <motion.li
                        key={i}
                        initial={{ x: 10, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        className="flex items-center space-x-2"
                      >
                        <Icon name="Target" className="w-4 h-4 text-orange-400" />
                        <span>{a}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="bg-gradient-to-r from-[#14572D] to-[#30C85A] rounded-2xl p-6 text-center mb-8"
              >
                <div className="text-5xl font-bold mb-2">{results.overall}%</div>
                <div className="text-lg">Overall Skill Level</div>
              </motion.div>

              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <button
                  onClick={() => setShowResults(false)}
                  className="px-6 py-3 rounded-2xl bg-[#1F2937] text-white hover:bg-[#374151] transition-all duration-300"
                >
                  Retake Assessment
                </button>
                <a
                  href="/dashboard"
                  className="px-6 py-3 rounded-2xl bg-[#30C85A] text-white hover:bg-[#14572D] transition-all duration-300 text-center"
                >
                  View Dashboard
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <Suspense fallback={<div className="h-32" />}>
        <Footer />
      </Suspense>
    </div>
  );
}