import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ currentPage, onNavClick, onProfileClick }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', route: '/' },
    { label: 'Skills', route: '/skills' },
    { label: 'Programs', route: '/programs' },
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Challenges', route: '/challenges' },
    { label: 'Bookmarks', route: '/bookmarks' },
    { label: 'Schedule', route: '/schedule' }
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#050506]/95 backdrop-blur-lg' : 'bg-[#050506]'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/"
            className="text-2xl font-bold tracking-tight text-white hover:text-[#30C85A] transition-colors duration-300"
            onClick={() => onNavClick && onNavClick('home')}
          >
            mobile-dialer-collective
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.route}
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <NavLink
                  to={link.route}
                  onClick={() => onNavClick && onNavClick(link.label.toLowerCase())}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-all duration-300 relative ${
                      isActive
                        ? 'text-[#30C85A]'
                        : 'text-gray-300 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#30C85A]"
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
              }}
              className="md:hidden p-2 rounded-xl bg-[#14572D]/20 text-white hover:bg-[#14572D]/30 transition-all duration-300"
            >
              <Icon name={isMenuOpen ? 'X' : 'Menu'} className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onProfileClick}
              className="hidden md:flex items-center space-x-2 px-4 py-2 rounded-2xl bg-[#14572D] text-white hover:bg-[#30C85A] transition-all duration-300 shadow-lg hover:shadow-[#30C85A]/25"
            >
              <Icon name="User" className="w-4 h-4" />
              <span className="text-sm font-medium">Profile</span>
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden border-t border-gray-800"
            >
              <div className="py-4 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.route}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <NavLink
                      to={link.route}
                      onClick={() => {
                        setIsMenuOpen(false);
                        onNavClick && onNavClick(link.label.toLowerCase());
                      }}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-2xl text-base font-medium transition-all duration-300 ${
                          isActive
                            ? 'bg-[#14572D]/30 text-[#30C85A]'
                            : 'text-gray-300 hover:bg-[#14572D]/20 hover:text-white'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onProfileClick}
                  className="w-full mt-4 px-4 py-3 rounded-2xl bg-[#14572D] text-white hover:bg-[#30C85A] transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Icon name="User" className="w-4 h-4" />
                  <span className="font-medium">Profile</span>
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}