import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  futureDate: () => faker.date?.future?.()?.toISOString?.() || new Date().toISOString(),
  int: (options = { min: 1, max: 10 }) => faker.number?.int?.(options) || Math.floor(Math.random() * 10),
  sentence: () => faker.lorem?.sentence?.() || 'Training session description',
};

const generateMockSessions = (count = 6) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    date: fake.futureDate(),
    programId: fake.int({ min: 1, max: 5 }),
    drills: Array.from({ length: fake.int({ min: 2, max: 5 }) }, () => fake.int({ min: 1, max: 20 })),
    reminderSet: Math.random() > 0.5,
    title: fake.sentence(),
  }));
};

export default function TrainingSchedule() {
  const [sessions, setSessions] = useState(() => generateMockSessions(6));
  const [showModal, setShowModal] = useState(false);
  const [editingSession, setEditingSession] = useState(null);
  const [formData, setFormData] = useState({ date: '', programId: '', reminderSet: false });
  const navigate = useNavigate();

  const handleAddSession = () => {
    setEditingSession(null);
    setFormData({ date: '', programId: '', reminderSet: false });
    setShowModal(true);
  };

  const handleEditSession = (session) => {
    setEditingSession(session);
    setFormData({ date: session.date.split('T')[0], programId: session.programId, reminderSet: session.reminderSet });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newSession = {
      id: editingSession?.id || fake.uuid(),
      date: new Date(formData.date).toISOString(),
      programId: parseInt(formData.programId),
      drills: Array.from({ length: fake.int({ min: 2, max: 5 }) }, () => fake.int({ min: 1, max: 20 })),
      reminderSet: formData.reminderSet,
      title: fake.sentence(),
    };

    if (editingSession) {
      setSessions(prev => prev.map(s => s.id === editingSession.id ? newSession : s));
    } else {
      setSessions(prev => [...prev, newSession]);
    }
    setShowModal(false);
  };

  const handleDelete = (id) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  const sortedSessions = [...sessions].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Header />
      
      <main className="container mx-auto px-4 md:px-6 pt-24 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Training Schedule</h1>
              <p className="text-gray-400">Plan and manage your upcoming training sessions</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleAddSession}
              className="bg-[#30C85A] hover:bg-[#14572D] text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300 shadow-lg"
            >
              <Icon name="Plus" className="w-5 h-5 inline mr-2" />
              Add Session
            </motion.button>
          </div>

          <div className="space-y-4">
            {sortedSessions.map((session, index) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-[#1F2937] rounded-2xl p-6 border border-gray-800 hover:border-[#30C85A]/30 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <div className="w-12 h-12 rounded-full bg-[#14572D] flex items-center justify-center">
                        <Icon name="Calendar" className="w-6 h-6 text-[#30C85A]" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">{session.title}</h3>
                        <p className="text-gray-400 text-sm">{format(new Date(session.date), 'EEEE, MMMM d, yyyy')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>{session.drills.length} drills</span>
                      {session.reminderSet && (
                        <span className="flex items-center gap-1 text-[#30C85A]">
                          <Icon name="Bell" className="w-4 h-4" />
                          Reminder set
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleEditSession(session)}
                      className="p-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-white transition-colors"
                    >
                      <Icon name="Edit" className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDelete(session.id)}
                      className="p-2 rounded-xl bg-red-900/20 hover:bg-red-900/40 text-red-400 transition-colors"
                    >
                      <Icon name="Trash2" className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {sessions.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-[#14572D]/30 flex items-center justify-center">
                <Icon name="Calendar" className="w-10 h-10 text-[#30C85A]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">No scheduled sessions</h3>
              <p className="text-gray-400 mb-4">Plan your first training session to get started</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddSession}
                className="bg-[#30C85A] hover:bg-[#14572D] text-white px-6 py-3 rounded-2xl font-semibold transition-all duration-300"
              >
                Schedule Session
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </main>

      <Footer />

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-[#1F2937] rounded-2xl p-6 w-full max-w-md border border-gray-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-white">
                  {editingSession ? 'Edit Session' : 'Schedule Session'}
                </h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 rounded-lg hover:bg-gray-800 text-gray-400 transition-colors"
                >
                  <Icon name="X" className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Date & Time</label>
                  <input
                    type="datetime-local"
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#30C85A]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Program</label>
                  <select
                    value={formData.programId}
                    onChange={(e) => setFormData(prev => ({ ...prev, programId: e.target.value }))}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-[#30C85A]"
                    required
                  >
                    <option value="">Select a program</option>
                    <option value="1">Beginner Fundamentals</option>
                    <option value="2">Advanced Techniques</option>
                    <option value="3">Pro Skills Masterclass</option>
                  </select>
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="reminder"
                    checked={formData.reminderSet}
                    onChange={(e) => setFormData(prev => ({ ...prev, reminderSet: e.target.checked }))}
                    className="w-4 h-4 text-[#30C85A] bg-gray-800 border-gray-600 rounded focus:ring-[#30C85A]"
                  />
                  <label htmlFor="reminder" className="ml-2 text-sm text-gray-300">Set reminder</label>
                </div>
                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-4 py-3 border border-gray-600 rounded-xl text-gray-300 hover:bg-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="flex-1 bg-[#30C85A] hover:bg-[#14572D] text-white px-4 py-3 rounded-xl font-semibold transition-colors"
                  >
                    {editingSession ? 'Update' : 'Schedule'}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}