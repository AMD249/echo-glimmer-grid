import { useState,useEffect,lazy,Suspense } from "react";
import { useParams } from "react-router-dom";
import { faker } from "@faker-js/faker";
import { motion,AnimatePresence } from "framer-motion";
import * as Icons from "lucide-react";
import Header from "../components/Header";
import ProgressBar from "../components/ProgressBar";

const Footer = lazy(() => import("../components/Footer"));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString(),
  int: (o={min:1,max:100}) => faker.number?.int?.(o) || Math.floor(Math.random()*100),
  sentence: () => faker.lorem?.sentence?.() || "Lorem ipsum dolor sit.",
  fullName: () => faker.person?.fullName?.() || "John Doe",
};

const generateSessions = (n=30) => Array.from({length:n},()=>({
  id: fake.uuid(),
  date: fake.pastDate(),
  drillsCompleted: fake.int({min:0,max:8}),
  totalDrills: fake.int({min:6,max:8}),
  duration: fake.int({min:20,max:60}),
  program: fake.sentence().split(" ").slice(0,2).join(" "),
}));

const generateMilestones = () => [
  {id:1,label:"First Drill",completed:true,date:fake.pastDate()},
  {id:2,label:"7-Day Streak",completed:true,date:fake.pastDate()},
  {id:3,label:"30-Day Streak",completed:false,date:null},
  {id:4,label:"100 Drills",completed:false,date:null},
];

export default function ProgressTracker() {
  const [timeframe,setTimeframe] = useState("week");
  const [sessions] = useState(()=>generateSessions());
  const [milestones] = useState(()=>generateMilestones());
  const [stats] = useState(()=>({drills:142,sessions:28,streak:7,time:2880}));

  const filtered = sessions.filter(s=>{
    const d = new Date(s.date);
    const now = new Date();
    if(timeframe==="week") return (now-d)/86400000<=7;
    if(timeframe==="month") return (now-d)/86400000<=30;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Header />
      <main className="container mx-auto px-4 md:px-6 pt-24 pb-12">
        <motion.div
          initial={{opacity:0,y:20}}
          animate={{opacity:1,y:0}}
          transition={{duration:0.8}}
          className="max-w-5xl mx-auto space-y-12"
        >
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">Progress Tracker</h1>
            <p className="text-gray-300">Your training journey at a glance</p>
          </div>

          <div className="flex justify-center gap-2 mb-8">
            {["week","month","all"].map(tf=> (
              <button
                key={tf}
                onClick={()=>setTimeframe(tf)}
                className={`px-4 py-2 rounded-2xl capitalize transition-all duration-300 ${
                  timeframe===tf ? "bg-[#30C85A] text-black" : "bg-[#1F2937] text-white hover:bg-[#14572D]"
                }`}
              >
                {tf}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            <div className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              <div className="text-3xl font-bold text-[#30C85A]">{stats.drills}</div>
              <div className="text-sm text-gray-400">Drills</div>
            </div>
            <div className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              <div className="text-3xl font-bold text-white">{stats.sessions}</div>
              <div className="text-sm text-gray-400">Sessions</div>
            </div>
            <div className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              <div className="text-3xl font-bold text-[#30C85A]">{stats.streak}</div>
              <div className="text-sm text-gray-400">Day Streak</div>
            </div>
            <div className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
              <div className="text-3xl font-bold text-white">{Math.floor(stats.time/60)}h</div>
              <div className="text-sm text-gray-400">Total Time</div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white mb-6">Timeline</h2>
            <div className="relative pl-8 border-l-2 border-[#14572D]">
              {filtered.map((s,i)=> (
                <motion.div
                  key={s.id}
                  initial={{opacity:0,x:-20}}
                  animate={{opacity:1,x:0}}
                  transition={{delay:i*0.05}}
                  className="mb-8 relative"
                >
                  <div className="absolute -left-[35px] top-1 w-4 h-4 rounded-full bg-[#30C85A] shadow-[0_0_8px_#30C85A]" />
                  <div className="bg-[#1F2937] rounded-2xl p-4 shadow-[0_4px_16px_rgba(0,0,0,0.4)]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">{s.program}</span>
                      <span className="text-gray-400 text-sm">{new Date(s.date).toLocaleDateString()}</span>
                    </div>
                    <ProgressBar value={s.drillsCompleted} max={s.totalDrills} label="Drills" />
                    <div className="mt-2 text-gray-400 text-sm">{s.duration} min</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-white mb-6">Milestones</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {milestones.map(m=> (
                <motion.div
                  key={m.id}
                  initial={{opacity:0,y:20}}
                  animate={{opacity:1,y:0}}
                  className={`rounded-2xl p-4 flex items-center gap-4 ${
                    m.completed ? "bg-[#14572D]/20 border border-[#30C85A]/30" : "bg-[#1F2937] border border-gray-700"
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    m.completed ? "bg-[#30C85A]" : "bg-gray-600"
                  }`}>
                    <Icons.Check className="w-5 h-5 text-black" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-medium">{m.label}</div>
                    {m.completed && (
                      <div className="text-gray-400 text-sm">{new Date(m.date).toLocaleDateString()}</div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}