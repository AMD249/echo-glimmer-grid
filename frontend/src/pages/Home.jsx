import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { faker } from '@faker-js/faker'
import Header from '../components/Header'
import StatsWidget from '../components/StatsWidget'
import Footer from '../components/Footer'

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle
  return <LucideIcon {...props} />
}

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  fullName: () => faker.person?.fullName?.() || 'Alex Morgan',
  productName: () => faker.commerce?.productName?.() || 'Elite Training Program',
  productDescription: () => faker.commerce?.productDescription?.() || 'Master advanced techniques',
  int: (opts = { min: 1, max: 10 }) => faker.number?.int?.(opts) || 5,
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
  pastDate: () => faker.date?.past?.()?.toISOString?.() || new Date().toISOString()
}

const generatePrograms = (count = 3) => Array.from({ length: count }, () => ({
  id: fake.uuid(),
  title: fake.productName(),
  description: fake.productDescription(),
  skillLevel: ['Beginner', 'Intermediate', 'Advanced'][fake.int({ min: 0, max: 2 })],
  durationWeeks: fake.int({ min: 2, max: 8 }),
  image: 'https://images.pexels.com/photos/13204961/pexels-photo-13204961.jpeg'
}))

const Home = () => {
  const [user] = useState(() => ({ name: fake.fullName() }))
  const [programs] = useState(() => generatePrograms())
  const [todayChallenge] = useState(() => ({
    id: fake.uuid(),
    title: 'Speed Dribble Challenge',
    description: 'Complete 50 dribbles in under 2 minutes',
    difficulty: 'Intermediate'
  }))

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <Header />
      
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <img src="https://images.pexels.com/photos/18420917/pexels-photo-18420917.jpeg" alt="Football stadium" className="w-full h-full object-cover" onError={(e) => (e.target.src = 'https://placehold.co/1920x1080/1a1a2e/eaeaea?text=Stadium')}/>
          <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/50 to-transparent"/>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.h1 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
          >
            Welcome back, {user.name.split(' ')[0]}!
          </motion.h1>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 mb-8"
          >
            Ready to elevate your game today?
          </motion.p>
          
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/challenges">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#30C85A] hover:bg-[#14572D] text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-[0_4px_16px_rgba(48,200,90,0.3)] hover:shadow-[0_6px_20px_rgba(48,200,90,0.4)] transition-all duration-300 flex items-center space-x-2"
              >
                <Icon name="Zap" className="w-5 h-5"/>
                <span>Start Today's Challenge</span>
              </motion.button>
            </Link>
            
            <Link to="/programs">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white hover:bg-white hover:text-[#050506] px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 flex items-center space-x-2"
              >
                <Icon name="Play" className="w-5 h-5"/>
                <span>Browse Programs</span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Your Progress</h2>
            <p className="text-gray-400 text-lg">Track your journey to football excellence</p>
          </motion.div>
          
          <StatsWidget 
            streakDays={7}
            sessionsCompleted={42}
            achievements={12}
            totalTimeSeconds={86400}
          />
        </div>
      </section>

      <section className="py-20 md:py-32 bg-[#1F2937]/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Today's Challenge</h2>
            <p className="text-gray-400 text-lg">Push your limits with daily challenges</p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-2xl mx-auto bg-[#1F2937] rounded-2xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/10"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{todayChallenge.title}</h3>
                <p className="text-gray-400">{todayChallenge.description}</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-[#30C85A]/20 text-[#30C85A] text-sm font-medium">
                {todayChallenge.difficulty}
              </div>
            </div>
            
            <Link to={`/challenges`}>
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#30C85A] hover:bg-[#14572D] text-white py-3 rounded-2xl font-bold transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <Icon name="Target" className="w-5 h-5"/>
                <span>Accept Challenge</span>
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Programs</h2>
            <p className="text-gray-400 text-lg">Curated training programs for every level</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <motion.div 
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative bg-[#1F2937] rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/10 hover:border-[#30C85A]/30 transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onError={(e) => (e.target.src = 'https://placehold.co/600x400/1a1a2e/eaeaea?text=Program')}/>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-1 rounded-lg bg-[#30C85A]/20 text-[#30C85A] text-xs font-medium">
                      {program.skillLevel}
                    </span>
                    <span className="text-gray-400 text-sm">{program.durationWeeks} weeks</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{program.title}</h3>
                  <p className="text-gray-400 text-sm mb-4">{program.description}</p>
                  
                  <Link to={`/programs/${program.id}`}>
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full bg-[#14572D] hover:bg-[#30C85A] text-white py-2 rounded-2xl font-medium transition-all duration-300"
                    >
                      View Program
                    </motion.button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-[#1F2937]/30">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Quick Links</h2>
            <p className="text-gray-400 text-lg">Access your training tools instantly</p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { icon: 'Calendar', label: 'Schedule', route: '/schedule', color: 'bg-blue-500' },
              { icon: 'Bookmark', label: 'Bookmarks', route: '/bookmarks', color: 'bg-purple-500' },
              { icon: 'BarChart3', label: 'Progress', route: '/progress', color: 'bg-green-500' },
              { icon: 'Users', label: 'Community', route: '/challenges', color: 'bg-orange-500' }
            ].map((link, index) => (
              <motion.div 
                key={link.route}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="group"
              >
                <Link to={link.route} className="block bg-[#1F2937] rounded-2xl p-6 text-center shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/10 hover:border-[#30C85A]/30 transition-all duration-300">
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl ${link.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon name={link.icon} className="w-6 h-6 text-white"/>
                  </div>
                  <h3 className="text-white font-medium">{link.label}</h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Suspense fallback={<div className="h-64"/>}>
        <Footer/>
      </Suspense>
    </div>
  )
}

export default Home