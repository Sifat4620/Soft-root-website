import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
import AnimatedLogo from './AnimatedLogo';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handlePageChange = (page: string) => {
    onPageChange(page);
    setIsMenuOpen(false);
  };

  const leftNavItems = [
    { name: 'Home', page: 'home' },
    { name: 'About Us', page: 'about' },
    { name: 'Services', page: 'services' },
    { name: 'Clients', page: 'clients' }
  ];

  const rightNavItems = [
    { name: 'Projects', page: 'projects' },
    { name: 'Team', page: 'team' },
    { name: 'Careers', page: 'careers' },
    { name: 'Contact Us', page: 'contact' }
  ];

  const allNavItems = [...leftNavItems, ...rightNavItems];

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -50 }}
      animate={{ 
        opacity: 1, 
        y: 0,
      }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 w-full z-50"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center py-6">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex w-full items-center justify-between">
            {/* Left Navigation */}
            <motion.div 
              className="flex items-center space-x-1 rounded-full px-6 py-3 bg-white/95 backdrop-blur-md shadow-lg border border-white/20"
              layout
            >
              {leftNavItems.map((item) => (
                <motion.button
                  key={item.page}
                  onClick={() => handlePageChange(item.page)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                    currentPage === item.page 
                      ? 'text-white bg-green-600 shadow-lg shadow-green-600/30' 
                      : 'text-gray-700 hover:text-green-600 hover:bg-gray-50'
                  }`}
                  data-cursor="pointer"
                >
                  <span className="relative z-10">{item.name}</span>
                  {currentPage === item.page && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-green-600 rounded-full shadow-lg shadow-green-600/30"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}
                </motion.button>
              ))}
            </motion.div>

            {/* Center Logo */}
            <motion.div 
              className="flex items-center justify-center p-2"
              whileHover={{ scale: 1.05 }}
              onClick={() => handlePageChange('home')}
              data-cursor="pointer"
            >
              <AnimatedLogo size="h-24" />
            </motion.div>

            {/* Right Navigation */}
            <motion.div 
              className="flex items-center space-x-1 rounded-full px-6 py-3 bg-white/95 backdrop-blur-md shadow-lg border border-white/20"
              layout
            >
              {rightNavItems.map((item) => (
                <motion.button
                  key={item.page}
                  onClick={() => handlePageChange(item.page)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                    currentPage === item.page 
                      ? 'text-white bg-green-600 shadow-lg shadow-green-600/30' 
                      : 'text-gray-700 hover:text-green-600 hover:bg-gray-50'
                  }`}
                  data-cursor="pointer"
                >
                  <span className="relative z-10">{item.name}</span>
                  {currentPage === item.page && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 bg-green-600 rounded-full shadow-lg shadow-green-600/30"
                      transition={{ type: "spring", duration: 0.5 }}
                    />
                  )}
                </motion.button>
              ))}
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-4 rounded-full bg-white/95 backdrop-blur-md text-gray-700 border border-white/20 shadow-lg"
              data-cursor="pointer"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            className="lg:hidden bg-white/95 backdrop-blur-md rounded-2xl mx-4 mb-4 border border-white/20 shadow-xl overflow-hidden"
          >
            <div className="p-6 space-y-3">
              {allNavItems.map((item) => (
                <motion.button
                  key={item.page}
                  onClick={() => handlePageChange(item.page)}
                  whileHover={{ x: 4 }}
                  className={`w-full text-left px-5 py-4 rounded-xl font-medium transition-all duration-300 ${
                    currentPage === item.page 
                      ? 'text-white bg-green-600 shadow-lg shadow-green-600/30' 
                      : 'text-gray-700 hover:text-green-600 hover:bg-gray-50'
                  }`}
                  data-cursor="pointer"
                >
                  {item.name}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}