import React, { useEffect, useState } from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Timer({ initialSeconds = 60, onComplete, isActive: controlledActive, label = 'Timer' }) {
  const [seconds, setSeconds] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const active = controlledActive !== undefined ? controlledActive : isRunning;

  useEffect(() => {
    if (seconds <= 0) {
      setIsRunning(false);
      setIsCompleted(true);
      if (onComplete) onComplete();
      return;
    }

    if (!active) return;

    const interval = setInterval(() => {
      setSeconds(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [active, seconds, onComplete]);

  useEffect(() => {
    setSeconds(initialSeconds);
    setIsCompleted(false);
  }, [initialSeconds]);

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  const progress = ((initialSeconds - seconds) / initialSeconds) * 100;

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setSeconds(initialSeconds);
    setIsRunning(false);
    setIsCompleted(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-full max-w-md mx-auto bg-[#050506] text-white rounded-2xl shadow-[0_8px_32px_rgba(20,87,45,0.3)] p-8 space-y-6"
    >
      <div className="text-center space-y-2">
        <h2 className="text-xl font-semibold tracking-tight">{label}</h2>
        <div className="relative w-48 h-48 mx-auto">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              stroke="#1F2937"
              strokeWidth="8"
              fill="none"
            />
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              stroke="#30C85A"
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray="283"
              strokeDashoffset={283 - (283 * progress) / 100}
              className="drop-shadow-[0_0_8px_rgba(48,200,90,0.6)]"
              initial={{ strokeDashoffset: 283 }}
              animate={{ strokeDashoffset: 283 - (283 * progress) / 100 }}
              transition={{ duration: 1, ease: 'linear' }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.span
              className="text-5xl font-bold tabular-nums"
              animate={{ scale: isCompleted ? [1, 1.1, 1] : 1 }}
              transition={{ duration: 0.3 }}
            >
              {String(minutes).padStart(2, '0')}:{String(remainingSeconds).padStart(2, '0')}
            </motion.span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-4">
        {!active && seconds > 0 && !isCompleted && (
          <motion.button
            onClick={handleStart}
            className="flex items-center gap-2 px-6 py-3 bg-[#30C85A] text-black rounded-2xl font-semibold hover:bg-[#26a84a] active:scale-95 transition-all duration-300 shadow-[0_4px_16px_rgba(48,200,90,0.4)]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Icon name="Play" size={20} />
            Start
          </motion.button>
        )}

        {active && (
          <motion.button
            onClick={handlePause}
            className="flex items-center gap-2 px-6 py-3 bg-[#F59E0B] text-black rounded-2xl font-semibold hover:bg-[#d97706] active:scale-95 transition-all duration-300 shadow-[0_4px_16px_rgba(245,158,11,0.4)]"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Icon name="Pause" size={20} />
            Pause
          </motion.button>
        )}

        <motion.button
          onClick={handleReset}
          className="flex items-center gap-2 px-6 py-3 bg-[#1F2937] text-white rounded-2xl font-semibold hover:bg-[#374151] active:scale-95 transition-all duration-300"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Icon name="RotateCcw" size={20} />
          Reset
        </motion.button>
      </div>

      {isCompleted && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-lg font-semibold text-[#30C85A] drop-shadow-[0_0_4px_rgba(48,200,90,0.8)]"
        >
          Time's up! Great work!
        </motion.div>
      )}
    </motion.div>
  );
}