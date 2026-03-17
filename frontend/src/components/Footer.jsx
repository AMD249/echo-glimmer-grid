import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer({ links = [], copyright = 'mobile-dialer-collective' }) {
  return (
    <footer className="bg-[#050506] text-white">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold text-white font-['Inter']">
              mobile-dialer-collective
            </Link>
            <p className="text-gray-400 max-w-xs">
              Elevate your football skills with expert drills, personalized plans, and gamified training.
            </p>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Links</h3>
            <nav className="space-y-2">
              {links.map((link, idx) => (
                <Link
                  key={idx}
                  to={link.route}
                  className="block text-gray-400 hover:text-[#30C85A] transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#1F2937] hover:bg-[#30C85A] flex items-center justify-center transition-colors duration-300"
              >
                <Icon name="Twitter" className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#1F2937] hover:bg-[#30C85A] flex items-center justify-center transition-colors duration-300"
              >
                <Icon name="Instagram" className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#1F2937] hover:bg-[#30C85A] flex items-center justify-center transition-colors duration-300"
              >
                <Icon name="Facebook" className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {copyright}. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link
              to="/privacy"
              className="text-gray-500 hover:text-[#30C85A] text-sm transition-colors duration-300"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-gray-500 hover:text-[#30C85A] text-sm transition-colors duration-300"
            >
              Terms of Service
            </Link>
            <Link
              to="/contact"
              className="text-gray-500 hover:text-[#30C85A] text-sm transition-colors duration-300"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}