import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import * as Icons from 'lucide-react'

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle
  return <LucideIcon {...props} />
}

export default function SignUp() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.username.trim()) newErrors.username = 'Username required'
    if (!form.email.trim()) newErrors.email = 'Email required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Invalid email'
    if (!form.password) newErrors.password = 'Password required'
    else if (form.password.length < 6) newErrors.password = 'Min 6 characters'
    if (form.password !== form.confirmPassword) newErrors.confirmPassword = 'Passwords mismatch'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length) return setErrors(newErrors)
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setShowSuccess(true)
      setTimeout(() => navigate('/dashboard'), 1500)
    }, 1000)
  }

  const handleGoogle = () => {
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setShowSuccess(true)
      setTimeout(() => navigate('/dashboard'), 1500)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-[#050506] text-white font-['Inter']">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-4 md:px-6 py-12 md:py-24 flex flex-col items-center"
      >
        <Link to="/" className="text-3xl font-bold tracking-tight text-white hover:text-[#30C85A] transition-colors duration-300 mb-10">
          mobile-dialer-collective
        </Link>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="w-full max-w-md bg-[#1F2937] rounded-2xl shadow-[0_16px_48px_rgba(0,0,0,0.5)] border border-gray-800 p-8"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
            <p className="text-gray-400">Join the training revolution</p>
          </div>

          <AnimatePresence>
            {showSuccess ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-center py-8"
              >
                <Icon name="CheckCircle" className="w-16 h-16 text-[#30C85A] mx-auto mb-4" />
                <h2 className="text-xl font-semibold text-white">Welcome Aboard!</h2>
                <p className="text-gray-400 mt-2">Redirecting to dashboard...</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { name: 'username', type: 'text', icon: 'User', placeholder: 'Username' },
                  { name: 'email', type: 'email', icon: 'Mail', placeholder: 'Email' },
                  { name: 'password', type: 'password', icon: 'Lock', placeholder: 'Password' },
                  { name: 'confirmPassword', type: 'password', icon: 'Lock', placeholder: 'Confirm Password' }
                ].map((field, idx) => (
                  <motion.div
                    key={field.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                  >
                    <div className="relative">
                      <Icon name={field.icon} className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type={field.type}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        className={`w-full pl-10 pr-4 py-3 bg-gray-800 border rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#30C85A] transition-all duration-300 ${errors[field.name] ? 'border-red-500' : 'border-gray-600'}`}
                      />
                    </div>
                    <AnimatePresence>
                      {errors[field.name] && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="text-red-400 text-sm mt-2"
                        >
                          {errors[field.name]}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ))}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#30C85A] hover:bg-[#14572D] text-white font-bold py-3 rounded-2xl shadow-[0_4px_16px_rgba(48,200,90,0.3)] hover:shadow-[0_6px_20px_rgba(48,200,90,0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                      <span>Creating...</span>
                    </>
                  ) : (
                    <>
                      <Icon name="UserPlus" className="w-5 h-5" />
                      <span>Sign Up</span>
                    </>
                  )}
                </motion.button>

                <div className="relative flex items-center justify-center my-4">
                  <div className="h-px bg-gray-700 w-full" />
                  <span className="bg-[#1F2937] px-3 text-gray-400 text-sm">or</span>
                  <div className="h-px bg-gray-700 w-full" />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={handleGoogle}
                  disabled={isSubmitting}
                  className="w-full bg-white text-black font-bold py-3 rounded-2xl shadow-[0_4px_16px_rgba(0,0,0,0.2)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.3)] transition-all duration-300 disabled:opacity-50 flex items-center justify-center space-x-2"
                >
                  <Icon name="Chrome" className="w-5 h-5" />
                  <span>Continue with Google</span>
                </motion.button>

                <p className="text-center text-gray-400 text-sm">
                  Already have an account?{' '}
                  <Link to="/login" className="text-[#30C85A] hover:underline">Log in</Link>
                </p>
              </form>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  )
}