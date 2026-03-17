import { useState,useEffect,lazy,Suspense } from "react"
import { useParams,Link } from "react-router-dom"
import { motion,AnimatePresence } from "framer-motion"
import { faker } from "@faker-js/faker"
import * as Icons from "lucide-react"
import Header from "../components/Header"
import Timer from "../components/Timer"
import SkillCard from "../components/SkillCard"
import Footer from "../components/Footer"

const fake={
  uuid:()=>faker.string?.uuid?.()||Math.random().toString(36).slice(2),
  productName:()=>faker.commerce?.productName?.()||"Drill",
  sentence:()=>faker.lorem?.sentence?.()||"Step description",
  paragraph:()=>faker.lorem?.paragraph?.()||"Detailed instructions",
  int:(o={min:30,max:180})=>faker.number?.int?.(o)||90,
  recentDate:()=>faker.date?.recent?.()?.toISOString?.()||new Date().toISOString(),
  fullName:()=>faker.person?.fullName?.()||"Coach",
  avatar:()=>"https://placehold.co/150x150/e2e8f0/64748b?text=Coach"
}

const generateDrill=()=>({
  id:fake.uuid(),
  name:fake.productName(),
  description:fake.paragraph(),
  category:"Dribbling",
  difficulty:"intermediate",
  durationSeconds:fake.int(),
  videoUrl:"https://images.pexels.com/photos/7188095/pexels-photo-7188095.jpeg",
  steps:Array.from({length:4},()=>fake.sentence()),
  tips:Array.from({length:3},()=>fake.sentence())
})

const generateSimilar=count=>Array.from({length:count},()=>({
  id:fake.uuid(),
  name:fake.productName(),
  category:"Dribbling",
  videoUrl:"https://images.pexels.com/photos/7188095/pexels-photo-7188095.jpeg",
  description:fake.sentence(),
  difficulty:"intermediate"
}))

export default function DrillDetail(){
  const {id}=useParams()
  const [drill]=useState(()=>generateDrill())
  const [similar]=useState(()=>generateSimilar(3))
  const [completed,setCompleted]=useState(false)
  const [bookmarked,setBookmarked]=useState(false)
  const [timerDone,setTimerDone]=useState(false)

  const handleComplete=()=>{
    setCompleted(true)
  }

  const toggleBookmark=()=>setBookmarked(p=>!p)

  return (
    <div className="min-h-screen bg-[#050506] font-['Inter']">
      <Header />
      <main className="container mx-auto px-4 md:px-6 pt-24 pb-12">
        <motion.div
          initial={{opacity:0,y:40}}
          animate={{opacity:1,y:0}}
          transition={{duration:0.8}}
          className="max-w-5xl mx-auto space-y-8"
        >
          <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.6)]">
            <video
              src={drill.videoUrl}
              className="w-full h-full object-cover"
              controls
              poster="https://images.pexels.com/photos/7188095/pexels-photo-7188095.jpeg"
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <motion.h1
                initial={{opacity:0,x:-20}}
                animate={{opacity:1,x:0}}
                transition={{delay:0.2}}
                className="text-3xl md:text-4xl font-bold text-white"
              >
                {drill.name}
              </motion.h1>
              <motion.p
                initial={{opacity:0,x:-20}}
                animate={{opacity:1,x:0}}
                transition={{delay:0.3}}
                className="text-gray-300 mt-2"
              >
                {drill.description}
              </motion.p>
            </div>
            <motion.button
              whileHover={{scale:1.05}}
              whileTap={{scale:0.95}}
              onClick={toggleBookmark}
              className={`p-3 rounded-full border transition-colors ${bookmarked?'bg-[#30C85A] text-black border-[#30C85A]':'bg-transparent text-white border-gray-600 hover:border-[#30C85A]'}`}
            >
              <Icons.Bookmark className={`w-5 h-5 ${bookmarked?'fill-current':''}`} />
            </motion.button>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{opacity:0,y:20}}
              animate={{opacity:1,y:0}}
              transition={{delay:0.4}}
              className="bg-[#1F2937] rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
            >
              <h2 className="text-xl font-semibold text-white mb-4">Instructions</h2>
              <ol className="space-y-3">
                {drill.steps.map((s,i)=>(
                  <li key={i} className="flex items-start gap-3">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#14572D] text-white text-sm font-bold mt-0.5">{i+1}</span>
                    <span className="text-gray-300">{s}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-6">
                <h3 className="text-sm font-semibold text-[#30C85A] mb-2">Pro Tips</h3>
                <ul className="space-y-2">
                  {drill.tips.map((t,i)=>(
                    <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                      <Icons.CheckCircle className="w-4 h-4 text-[#30C85A] mt-0.5" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <motion.div
              initial={{opacity:0,y:20}}
              animate={{opacity:1,y:0}}
              transition={{delay:0.5}}
            >
              <Timer
                initialSeconds={drill.durationSeconds}
                onComplete={()=>setTimerDone(true)}
                label="Training Timer"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{opacity:0,y:20}}
            animate={{opacity:1,y:0}}
            transition={{delay:0.6}}
            className="flex items-center justify-center gap-4"
          >
            <motion.button
              whileHover={{scale:1.02}}
              whileTap={{scale:0.98}}
              onClick={handleComplete}
              disabled={!timerDone||completed}
              className={`px-8 py-4 rounded-2xl font-semibold transition-all ${completed?'bg-gray-700 text-gray-400':'bg-[#30C85A] text-black hover:bg-[#26a84a] shadow-[0_4px_16px_rgba(48,200,90,0.4)]'}`}
            >
              {completed?'Completed!':'Mark Complete'}
            </motion.button>
            <Link
              to="/skills"
              className="px-6 py-3 rounded-2xl border border-gray-600 text-white hover:border-[#30C85A] hover:text-[#30C85A] transition-colors"
            >
              Back to Skills
            </Link>
          </motion.div>

          <motion.div
            initial={{opacity:0,y:20}}
            animate={{opacity:1,y:0}}
            transition={{delay:0.7}}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Similar Drills</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {similar.map(s=>{
                const Icon=({name:n,...p})=>{
                  const L=Icons?.[n]||Icons.HelpCircle
                  return <L {...p} />
                }
                return (
                  <SkillCard
                    key={s.id}
                    {...s}
                    isBookmarked={false}
                    onBookmark={()=>{}}
                    onClick={()=>{}}
                  />
                )
              })}
            </div>
          </motion.div>
        </motion.div>
      </main>
      <Suspense fallback={<div className="h-32"/>}>
        <Footer />
      </Suspense>
    </div>
  )
}