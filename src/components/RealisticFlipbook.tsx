import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, BookOpen, Code, Users, Award, Target, Globe, MousePointer2 } from 'lucide-react';
import { Button } from './ui/button';

export default function RealisticFlipbook() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');
  const [isBookOpen, setIsBookOpen] = useState(false);

  const brochurePages = [
    {
      id: 0,
      title: "Cover",
      type: "cover",
      content: (
        <div className="h-full bg-gradient-to-br from-green-600 via-green-700 to-gray-900 text-white p-12 flex flex-col justify-center items-center relative overflow-hidden">
          {/* Background texture */}
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTAgMEg0MFY0MEgwVjBaIiBmaWxsPSJ3aGl0ZSIgZmlsbC1vcGFjaXR5PSIwLjA1Ii8+Cjwvc3ZnPgo=')] opacity-50" />
          </div>
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="text-center relative z-10"
          >
            <div className="w-32 h-32 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mb-12 mx-auto border border-white/20 shadow-2xl">
              <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center">
                <Code className="w-10 h-10 text-green-600" />
              </div>
            </div>
            
            <h1 className="text-8xl font-bold mb-6 tracking-tight">Soft Root</h1>
            <p className="text-4xl mb-12 opacity-90 font-light">Company Portfolio</p>
            
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-10 border border-white/30 shadow-2xl max-w-md mx-auto">
              <p className="text-2xl opacity-90 font-medium mb-4">Leading Software Development</p>
              <p className="text-xl opacity-70 font-light">Transforming Ideas into Digital Reality</p>
              <div className="mt-8 text-lg opacity-60">2024 Edition</div>
            </div>
          </motion.div>
        </div>
      )
    },
    {
      id: 1,
      title: "About Us",
      type: "content",
      content: (
        <div className="h-full bg-gradient-to-br from-white via-gray-50 to-green-50/30 relative overflow-hidden p-16">
          <div className="max-w-4xl">
            <h2 className="text-7xl font-bold text-gray-900 mb-8 tracking-tight">About Soft Root</h2>
            <div className="w-32 h-2 bg-gradient-to-r from-green-600 to-green-400 rounded-full mb-12" />
            
            <p className="text-3xl text-gray-700 leading-relaxed mb-12 font-light">
              A leading software development company with over 15 years of experience delivering 
              innovative technology solutions that transform businesses worldwide.
            </p>
            
            <div className="grid grid-cols-3 gap-8 mb-12">
              <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-green-100">
                <div className="text-5xl font-bold text-green-600 mb-3">300+</div>
                <div className="text-xl text-gray-600">Projects Delivered</div>
              </div>
              <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-blue-100">
                <div className="text-5xl font-bold text-blue-600 mb-3">75+</div>
                <div className="text-xl text-gray-600">Global Clients</div>
              </div>
              <div className="text-center p-8 bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl border border-purple-100">
                <div className="text-5xl font-bold text-purple-600 mb-3">99.5%</div>
                <div className="text-xl text-gray-600">Client Satisfaction</div>
              </div>
            </div>
            
            <p className="text-2xl text-gray-600 leading-relaxed font-light">
              Specializing in custom software development, cloud solutions, AI-powered systems, 
              and enterprise digital transformation initiatives.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "Our Services",
      type: "content",
      content: (
        <div className="h-full bg-gradient-to-br from-gray-50 via-white to-blue-50/30 relative overflow-hidden p-16">
          <div className="max-w-4xl ml-auto">
            <h2 className="text-7xl font-bold text-gray-900 mb-8 tracking-tight">Our Services</h2>
            <div className="w-32 h-2 bg-gradient-to-r from-blue-600 to-purple-500 rounded-full mb-12" />
            
            <p className="text-2xl text-gray-600 mb-16 font-light">
              Comprehensive technology solutions for modern businesses
            </p>
            
            <div className="space-y-8">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-green-100">
                <div className="flex items-center mb-6">
                  <Code className="w-12 h-12 text-green-600 mr-6" />
                  <h3 className="text-3xl font-bold text-gray-900">Custom Development</h3>
                </div>
                <p className="text-xl text-gray-600 font-light">Tailored software solutions built to your exact specifications and business requirements</p>
              </div>
              
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-blue-100">
                <div className="flex items-center mb-6">
                  <Globe className="w-12 h-12 text-blue-600 mr-6" />
                  <h3 className="text-3xl font-bold text-gray-900">Cloud Solutions</h3>
                </div>
                <p className="text-xl text-gray-600 font-light">Scalable cloud infrastructure, migration services, and cloud-native architecture design</p>
              </div>
              
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-purple-100">
                <div className="flex items-center mb-6">
                  <Target className="w-12 h-12 text-purple-600 mr-6" />
                  <h3 className="text-3xl font-bold text-gray-900">AI & Automation</h3>
                </div>
                <p className="text-xl text-gray-600 font-light">Intelligent systems, machine learning solutions, and business process automation</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Contact Us",
      type: "back",
      content: (
        <div className="h-full bg-gradient-to-br from-gray-900 via-green-800 to-gray-900 text-white relative overflow-hidden p-16">
          <div className="text-center h-full flex flex-col justify-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-7xl font-bold mb-12 tracking-tight">Get In Touch</h2>
              <p className="text-4xl mb-20 opacity-90 font-light">Ready to transform your business?</p>
              
              <div className="space-y-10 max-w-3xl mx-auto">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/30 shadow-2xl">
                  <h3 className="text-3xl font-bold mb-6">Email Us</h3>
                  <p className="text-2xl opacity-90 font-light">hello@softroot.com</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/30 shadow-2xl">
                  <h3 className="text-3xl font-bold mb-6">Call Us</h3>
                  <p className="text-2xl opacity-90 font-light">+1 (555) 123-4567</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-12 border border-white/30 shadow-2xl">
                  <h3 className="text-3xl font-bold mb-6">Visit Us</h3>
                  <p className="text-2xl opacity-90 font-light">123 Tech Street, Silicon Valley, CA</p>
                </div>
              </div>
              
              <div className="mt-20">
                <p className="text-xl opacity-70 font-light">© 2024 Soft Root. Excellence in Software Development.</p>
              </div>
            </motion.div>
          </div>
        </div>
      )
    }
  ];

  const nextPage = () => {
    if (currentPage < brochurePages.length - 1 && !isFlipping) {
      setIsFlipping(true);
      setFlipDirection('next');
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsFlipping(false);
      }, 800);
    }
  };

  const prevPage = () => {
    if (currentPage > 0 && !isFlipping) {
      setIsFlipping(true);
      setFlipDirection('prev');
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsFlipping(false);
      }, 800);
    }
  };

  const goToPage = (pageIndex: number) => {
    if (pageIndex !== currentPage && !isFlipping) {
      setIsFlipping(true);
      setFlipDirection(pageIndex > currentPage ? 'next' : 'prev');
      setTimeout(() => {
        setCurrentPage(pageIndex);
        setIsFlipping(false);
      }, 800);
    }
  };

  const openBook = () => {
    setIsBookOpen(true);
  };

  const closeBook = () => {
    setIsBookOpen(false);
    setCurrentPage(0);
  };

  return (
    <section className="py-32 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
      {/* Background ambiance */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl text-white mb-6 tracking-tight">
            Company <span className="text-green-400">Brochure</span>
          </h2>
          <p className="text-2xl text-gray-300 max-w-3xl mx-auto font-light">
            Experience our portfolio through this interactive digital brochure
          </p>
        </motion.div>

        {/* Realistic Book */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotateX: -15, rotateY: 10 }}
          whileInView={{ opacity: 1, scale: 1, rotateX: 0, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative max-w-6xl mx-auto"
          style={{ perspective: '2000px', transformStyle: 'preserve-3d' }}
        >
          {/* Book shadows */}
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 w-4/5 h-16 bg-black/40 rounded-full blur-3xl" />
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-3/5 h-8 bg-black/60 rounded-full blur-xl" />
          
          {/* Book container */}
          <motion.div 
            className={`relative w-full mx-auto transition-all duration-1000 ease-out ${
              isBookOpen ? 'h-[800px]' : 'h-[600px]'
            }`}
            style={{ transformStyle: 'preserve-3d' }}
            animate={{
              rotateX: isBookOpen ? -5 : -20,
              rotateY: isBookOpen ? 0 : 15,
              scale: isBookOpen ? 1 : 0.85
            }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            {/* Closed Book Cover */}
            <AnimatePresence>
              {!isBookOpen && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-green-700 via-green-800 to-gray-900 rounded-2xl z-40 cursor-pointer group overflow-hidden"
                  onClick={openBook}
                  initial={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: -25 }}
                  transition={{ duration: 0.8 }}
                  whileHover={{ scale: 1.02 }}
                  style={{
                    backgroundImage: `linear-gradient(135deg, #059669 0%, #047857 25%, #065f46 50%, #374151 75%, #1f2937 100%)`,
                    boxShadow: `
                      0 0 0 3px rgba(255,255,255,0.1),
                      0 10px 20px rgba(0,0,0,0.3),
                      0 20px 40px rgba(0,0,0,0.4),
                      0 40px 80px rgba(0,0,0,0.5),
                      inset 0 0 60px rgba(255,255,255,0.05)
                    `
                  }}
                  data-cursor="pointer"
                >
                  {/* Book spine effect */}
                  <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-black/30 to-transparent" />
                  
                  {/* Cover content */}
                  <div className="h-full flex flex-col justify-center items-center text-white relative z-10 p-12">
                    <motion.div
                      className="w-24 h-24 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center mb-8 border border-white/20"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center">
                        <Code className="w-8 h-8 text-green-600" />
                      </div>
                    </motion.div>
                    
                    <motion.h1 
                      className="text-6xl font-bold mb-4 tracking-tight"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.8 }}
                    >
                      Soft Root
                    </motion.h1>
                    
                    <motion.p 
                      className="text-2xl mb-12 opacity-90 font-light text-center"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5, duration: 0.8 }}
                    >
                      Company Portfolio 2024
                    </motion.p>
                    
                    <motion.div
                      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/30 text-center group-hover:bg-white/15 transition-all duration-300"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7, duration: 0.8 }}
                    >
                      <div className="flex items-center justify-center gap-3 mb-2">
                        <MousePointer2 className="w-5 h-5" />
                        <span className="text-lg font-medium">Click to Open</span>
                      </div>
                      <p className="text-sm opacity-75">Explore Our Digital Journey</p>
                    </motion.div>
                  </div>
                  
                  {/* Cover texture overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-black/20 pointer-events-none" />
                  
                  {/* Realistic binding shadow */}
                  <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Book spine */}
            <motion.div 
              className="absolute left-0 top-0 bottom-0 w-12 z-30 rounded-l-2xl"
              animate={{
                rotateY: isBookOpen ? -15 : 0,
                x: isBookOpen ? -6 : 0
              }}
              transition={{ duration: 0.8 }}
              style={{
                background: 'linear-gradient(to bottom, #4b5563 0%, #374151 20%, #1f2937 50%, #374151 80%, #4b5563 100%)',
                boxShadow: 'inset -3px 0 6px rgba(0,0,0,0.3), 2px 0 8px rgba(0,0,0,0.2)'
              }}
            >
              <div className="h-full bg-gradient-to-r from-black/30 via-transparent to-black/10 w-full rounded-l-2xl" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-bold text-white whitespace-nowrap tracking-wider opacity-80">
                SOFT ROOT
              </div>
              
              {/* Enhanced spine details */}
              <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-white/20 rounded-full" />
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-white/20 rounded-full" />
              <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-green-400/60 rounded-full" />
              <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-green-400/60 rounded-full" />
            </motion.div>

            {/* Page content area */}
            <AnimatePresence>
              {isBookOpen && (
                <motion.div 
                  className="ml-12 h-full relative overflow-hidden rounded-r-2xl"
                  initial={{ opacity: 0, rotateY: -25 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: -25 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  {/* CSS-only page flip animation */}
                  <div className="relative h-full">
                    <div className="book-page">
                      <div className={`page-content ${isFlipping ? `flipping-${flipDirection}` : ''}`}>
                        {/* Next page (underneath) */}
                        <div className="page-underneath">
                          {flipDirection === 'next' 
                            ? brochurePages[Math.min(currentPage + 1, brochurePages.length - 1)]?.content 
                            : brochurePages[Math.max(currentPage - 1, 0)]?.content}
                        </div>
                        
                        {/* Current page (on top, flipping) */}
                        <div className="page-top">
                          {brochurePages[currentPage]?.content}
                          
                          {/* Page details */}
                          <div className="absolute left-8 top-1/4 w-1 h-1 bg-gray-400 rounded-full opacity-40" />
                          <div className="absolute left-8 top-1/2 w-1 h-1 bg-gray-400 rounded-full opacity-40" />
                          <div className="absolute left-8 top-3/4 w-1 h-1 bg-gray-400 rounded-full opacity-40" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Page shadows */}
                  <div className="absolute inset-0 pointer-events-none z-5">
                    <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-gray-200/30 to-transparent" />
                    <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-gray-300/20 to-transparent" />
                    <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-gray-200/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-gray-200/20 to-transparent" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Page stack effect */}
            <AnimatePresence>
              {isBookOpen && (
                <>
                  <motion.div
                    className="absolute -right-2 top-4 bottom-4 w-4 bg-gradient-to-b from-gray-100 via-white to-gray-100 rounded-r-xl z-20"
                    style={{ boxShadow: '3px 0 6px rgba(0,0,0,0.15)' }}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 0.85, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                  />
                  <motion.div
                    className="absolute -right-5 top-6 bottom-6 w-3 bg-gradient-to-b from-gray-200 via-gray-100 to-gray-200 rounded-r-lg z-10"
                    style={{ boxShadow: '3px 0 6px rgba(0,0,0,0.2)' }}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 0.7, x: 0 }}
                    exit={{ opacity: 0, x: -15 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                  />
                  <motion.div
                    className="absolute -right-8 top-8 bottom-8 w-2 bg-gradient-to-b from-gray-300 via-gray-200 to-gray-300 rounded-r-md z-0"
                    style={{ boxShadow: '2px 0 4px rgba(0,0,0,0.25)' }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 0.5, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                  />
                </>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Navigation controls */}
          <AnimatePresence>
            {isBookOpen && (
              <motion.div 
                className="absolute -bottom-24 left-1/2 transform -translate-x-1/2 flex items-center gap-8 bg-white/95 backdrop-blur-md rounded-3xl px-12 py-6 border border-white/50 shadow-2xl"
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ delay: 0.8, duration: 0.6 }}
              >
                <Button
                  variant="outline"
                  size="lg"
                  onClick={prevPage}
                  disabled={currentPage === 0 || isFlipping}
                  className="rounded-2xl border-green-200 hover:border-green-300 hover:bg-green-50 disabled:opacity-30 transition-all duration-300 group"
                  data-cursor="pointer"
                >
                  <ChevronLeft className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </Button>
                
                <div className="flex gap-4">
                  {brochurePages.map((_, index) => (
                    <motion.button
                      key={index}
                      onClick={() => goToPage(index)}
                      disabled={isFlipping}
                      className={`w-4 h-4 rounded-full transition-all duration-500 ${
                        index === currentPage 
                          ? 'bg-green-600 scale-125 shadow-lg' 
                          : 'bg-gray-300 hover:bg-gray-400 hover:scale-110'
                      }`}
                      whileHover={{ scale: index === currentPage ? 1.25 : 1.3 }}
                      whileTap={{ scale: 0.9 }}
                      data-cursor="pointer"
                    />
                  ))}
                </div>
                
                <Button
                  variant="outline"
                  size="lg"
                  onClick={nextPage}
                  disabled={currentPage === brochurePages.length - 1 || isFlipping}
                  className="rounded-2xl border-green-200 hover:border-green-300 hover:bg-green-50 disabled:opacity-30 transition-all duration-300 group"
                  data-cursor="pointer"
                >
                  <ChevronRight className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </Button>
                
                <div className="ml-4 border-l border-gray-200 pl-4">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={closeBook}
                    disabled={isFlipping}
                    className="rounded-2xl border-red-200 hover:border-red-300 hover:bg-red-50 transition-all duration-300 group"
                    data-cursor="pointer"
                  >
                    <BookOpen className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                    Close Book
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Page counter */}
          <AnimatePresence>
            {isBookOpen && (
              <motion.div 
                className="absolute top-8 right-8 bg-black/80 backdrop-blur-md text-white px-6 py-3 rounded-2xl shadow-lg z-30"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <BookOpen className="w-5 h-5 text-green-400" />
                  <span className="text-lg font-medium">
                    Page {currentPage + 1} of {brochurePages.length}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {/* Initial instructions */}
          <AnimatePresence>
            {!isBookOpen && (
              <motion.div 
                className="absolute -bottom-20 left-1/2 transform -translate-x-1/2 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 1.5, duration: 0.8 }}
              >
                <p className="text-gray-300 text-lg mb-2">Click the book cover to open our portfolio</p>
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="text-green-400"
                >
                  ↑
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>


    </section>
  );
}