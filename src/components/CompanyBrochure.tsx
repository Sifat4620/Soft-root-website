import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Download, X, Maximize2, Award, Users, Globe, TrendingUp, Code, Shield, Zap, Target, BookOpen } from 'lucide-react';
import { Button } from './ui/button';

interface BrochureProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CompanyBrochure({ isOpen, onClose }: BrochureProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  const brochurePages = [
    {
      id: 0,
      title: "Cover Page",
      content: (
        <div className="h-full bg-gradient-to-br from-green-600 via-green-700 to-gray-900 text-white flex flex-col items-center justify-center p-12 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgb3BhY2l0eT0iMC4xIj4KPHBhdGggZD0iTTAgMEg0MFY0MEgwVjBaIiBmaWxsPSJ3aGl0ZSIvPgo8L2c+Cjwvc3ZnPgo=')] opacity-20" />
          </div>
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center relative z-10"
          >
            <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center mb-8 mx-auto shadow-2xl">
              <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center">
                <Code className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-7xl font-bold mb-4 tracking-tight">Soft Root</h1>
            <p className="text-3xl mb-8 opacity-90 font-light">Company Brochure 2024</p>
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-2xl">
              <p className="text-xl opacity-90 font-medium">Leading Software Development Company</p>
              <p className="text-lg opacity-70 mt-3 font-light">Transforming Businesses Through Technology Innovation</p>
            </div>
          </motion.div>
        </div>
      )
    },
    {
      id: 1,
      title: "About Us",
      content: (
        <div className="h-full bg-gradient-to-br from-gray-50 via-white to-green-50/30 p-12 flex flex-col relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzAwMDAwMCIgZmlsbC1vcGFjaXR5PSIwLjAyIi8+Cjwvc3ZnPgo=')] opacity-50" />
          <div className="relative z-10">
            <div className="mb-8">
              <h2 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">About Soft Root</h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-green-600 to-green-400 rounded-full mb-6" />
            </div>
            
            <div className="flex-1 space-y-8">
              <p className="text-xl text-gray-700 leading-relaxed font-light">
                Soft Root is a leading software development company with over 15 years of experience in delivering 
                innovative technology solutions. We specialize in custom software development, mobile applications, 
                cloud solutions, and AI-powered systems.
              </p>
              
              <div className="grid grid-cols-2 gap-8 my-10">
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 text-center shadow-lg border border-green-100">
                  <Award className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <div className="text-4xl font-bold text-green-600 mb-2">300+</div>
                  <div className="text-lg text-gray-600 font-medium">Projects Completed</div>
                </div>
                <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 text-center shadow-lg border border-blue-100">
                  <Users className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                  <div className="text-4xl font-bold text-blue-600 mb-2">75+</div>
                  <div className="text-lg text-gray-600 font-medium">Global Clients</div>
                </div>
              </div>
              
              <div className="bg-gradient-to-r from-green-600/5 to-blue-600/5 rounded-3xl p-8 border border-gray-200">
                <p className="text-lg text-gray-700 leading-relaxed font-light">
                  Our mission is to deliver exceptional software solutions that drive business growth, 
                  enhance operational efficiency, and create lasting value for our clients through innovation and excellence.
                </p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 2,
      title: "Our Services",
      content: (
        <div className="h-full bg-gradient-to-br from-white via-gray-50/50 to-green-50/20 p-12 relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzAwMDAwMCIgZmlsbC1vcGFjaXR5PSIwLjAyIi8+Cjwvc3ZnPgo=')] opacity-50" />
          <div className="relative z-10">
            <div className="mb-10">
              <h2 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">Our Services</h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-green-600 to-blue-400 rounded-full mb-6" />
              <p className="text-xl text-gray-600 font-light">Comprehensive technology solutions for modern businesses</p>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-green-100 group hover:shadow-xl transition-all duration-300">
                <Code className="w-14 h-14 text-green-600 mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Custom Software Development</h3>
                <p className="text-gray-600 text-lg font-light leading-relaxed">Tailored solutions built to your exact specifications with cutting-edge technologies</p>
              </div>
              
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-blue-100 group hover:shadow-xl transition-all duration-300">
                <Globe className="w-14 h-14 text-blue-600 mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Cloud Solutions</h3>
                <p className="text-gray-600 text-lg font-light leading-relaxed">Scalable cloud infrastructure and seamless migration services</p>
              </div>
              
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-purple-100 group hover:shadow-xl transition-all duration-300">
                <Zap className="w-14 h-14 text-purple-600 mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">AI & Machine Learning</h3>
                <p className="text-gray-600 text-lg font-light leading-relaxed">Intelligent automation and advanced predictive analytics</p>
              </div>
              
              <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-lg border border-orange-100 group hover:shadow-xl transition-all duration-300">
                <Shield className="w-14 h-14 text-orange-600 mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Enterprise Security</h3>
                <p className="text-gray-600 text-lg font-light leading-relaxed">Comprehensive security audits and robust implementations</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 3,
      title: "Success Stories",
      content: (
        <div className="h-full bg-gradient-to-br from-gray-50 via-white to-blue-50/30 p-12 relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzAwMDAwMCIgZmlsbC1vcGFjaXR5PSIwLjAyIi8+Cjwvc3ZnPgo=')] opacity-40" />
          <div className="relative z-10">
            <div className="mb-10">
              <h2 className="text-5xl font-bold text-gray-900 mb-4 tracking-tight">Success Stories</h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-green-600 to-purple-500 rounded-full mb-6" />
              <p className="text-xl text-gray-600 font-light">Real impact, measurable results</p>
            </div>
            
            <div className="space-y-10">
              <div className="bg-gradient-to-br from-green-50/80 via-white to-blue-50/80 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-green-100">
                <div className="flex items-start gap-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Global E-commerce Platform</h3>
                    <p className="text-lg text-gray-600 mb-6 font-light leading-relaxed">Multi-vendor marketplace with AI-powered recommendations, serving millions of users worldwide</p>
                    <div className="flex gap-6">
                      <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-md">
                        <span className="text-3xl font-bold text-green-600">400%</span>
                        <div className="text-sm text-gray-600 font-medium">Sales Increase</div>
                      </div>
                      <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-md">
                        <span className="text-3xl font-bold text-blue-600">75M+</span>
                        <div className="text-sm text-gray-600 font-medium">Active Users</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50/80 via-white to-pink-50/80 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-purple-100">
                <div className="flex items-start gap-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-3xl font-bold text-gray-900 mb-4">Healthcare Management System</h3>
                    <p className="text-lg text-gray-600 mb-6 font-light leading-relaxed">Comprehensive patient management platform with integrated telemedicine capabilities</p>
                    <div className="flex gap-6">
                      <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-md">
                        <span className="text-3xl font-bold text-purple-600">85%</span>
                        <div className="text-sm text-gray-600 font-medium">Wait Time Reduction</div>
                      </div>
                      <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-6 py-3 shadow-md">
                        <span className="text-3xl font-bold text-pink-600">10M+</span>
                        <div className="text-sm text-gray-600 font-medium">Patient Records</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 4,
      title: "Contact Us",
      content: (
        <div className="h-full bg-gradient-to-br from-gray-900 via-green-800 to-gray-900 text-white p-12 flex flex-col justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMiIgZmlsbD0id2hpdGUiIGZpbGwtb3BhY2l0eT0iMC4xIi8+Cjwvc3ZnPgo=')] opacity-30" />
          </div>
          <div className="relative z-10 text-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-6xl font-bold mb-8 tracking-tight">Get In Touch</h2>
              <p className="text-2xl mb-16 opacity-90 font-light">Ready to transform your business with technology?</p>
              
              <div className="grid grid-cols-1 gap-8 max-w-2xl mx-auto">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-2xl hover:bg-white/15 transition-all duration-300">
                  <h3 className="text-2xl font-bold mb-4">Email Us</h3>
                  <p className="text-xl opacity-90 font-light">hello@softroot.com</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-2xl hover:bg-white/15 transition-all duration-300">
                  <h3 className="text-2xl font-bold mb-4">Call Us</h3>
                  <p className="text-xl opacity-90 font-light">+1 (555) 123-4567</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-2xl hover:bg-white/15 transition-all duration-300">
                  <h3 className="text-2xl font-bold mb-4">Visit Us</h3>
                  <p className="text-xl opacity-90 font-light">123 Tech Street, Silicon Valley, CA 94000</p>
                </div>
              </div>
              
              <div className="mt-16">
                <p className="text-lg opacity-70 font-light">© 2024 Soft Root. All rights reserved.</p>
              </div>
            </motion.div>
          </div>
        </div>
      )
    }
  ];

  const nextPage = () => {
    if (currentPage < brochurePages.length - 1) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsFlipping(false);
      }, 300);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-gradient-to-br from-black/95 via-gray-900/95 to-black/95 backdrop-blur-md z-50 flex items-center justify-center p-8"
        onClick={onClose}
      >
        {/* Ambient lighting effect */}
        <div className="absolute inset-0 bg-gradient-radial from-green-500/10 via-transparent to-transparent opacity-30" />
        
        <motion.div
          initial={{ scale: 0.7, opacity: 0, rotateX: -15 }}
          animate={{ scale: 1, opacity: 1, rotateX: 0 }}
          exit={{ scale: 0.7, opacity: 0, rotateX: -15 }}
          className="relative max-w-5xl w-full h-[700px] perspective-1000"
          onClick={(e) => e.stopPropagation()}
          style={{ perspective: '2000px' }}
        >
          {/* Book Base/Stand */}
          <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-4/5 h-8 bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 rounded-full opacity-30 blur-lg" />
          
          {/* Realistic Book Container */}
          <motion.div
            className="relative w-full h-full bg-white shadow-2xl overflow-hidden"
            style={{
              borderRadius: '8px 12px 12px 8px',
              transformStyle: 'preserve-3d',
              boxShadow: `
                0 0 0 1px rgba(0,0,0,0.1),
                0 4px 8px rgba(0,0,0,0.1),
                0 8px 24px rgba(0,0,0,0.15),
                0 16px 48px rgba(0,0,0,0.2),
                inset -4px 0 8px rgba(0,0,0,0.05)
              `
            }}
          >
            {/* Book Spine */}
            <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-b from-gray-200 via-gray-100 to-gray-200 border-r border-gray-300">
              <div className="h-full bg-gradient-to-r from-gray-300/50 to-transparent w-2" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-semibold text-gray-600 whitespace-nowrap">
                SOFT ROOT
              </div>
            </div>

            {/* Header */}
            <div className="absolute top-0 left-6 right-0 bg-gradient-to-r from-white/98 to-white/95 backdrop-blur-sm border-b border-gray-200/50 p-6 flex items-center justify-between z-20">
              <div className="flex items-center gap-6">
                <BookOpen className="w-6 h-6 text-green-600" />
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Company Brochure</h3>
                  <span className="text-sm text-gray-500 font-medium">
                    Page {currentPage + 1} of {brochurePages.length}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" className="gap-2 bg-white/80 hover:bg-white">
                  <Download className="w-4 h-4" />
                  Download PDF
                </Button>
                <Button variant="outline" size="sm" className="bg-white/80 hover:bg-white">
                  <Maximize2 className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={onClose} className="bg-white/80 hover:bg-white">
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Book Content with Realistic Page Turning */}
            <div className="relative mt-20 ml-6 h-[calc(100%-5rem)] overflow-hidden">
              <motion.div
                className="relative w-full h-full origin-left"
                animate={{
                  rotateY: isFlipping ? (currentPage % 2 === 0 ? -15 : 15) : 0,
                  scale: isFlipping ? 0.98 : 1
                }}
                transition={{ 
                  duration: 0.8, 
                  ease: [0.4, 0.0, 0.2, 1],
                  type: "tween"
                }}
                style={{ 
                  transformStyle: 'preserve-3d',
                  transformOrigin: 'left center'
                }}
              >
                {/* Current Page */}
                <motion.div 
                  className="absolute inset-0 bg-white overflow-hidden"
                  style={{
                    borderRadius: '0 8px 8px 0',
                    boxShadow: 'inset -2px 0 4px rgba(0,0,0,0.05)'
                  }}
                >
                  {brochurePages[currentPage]?.content}
                </motion.div>

                {/* Page Curl Effect */}
                {isFlipping && (
                  <motion.div
                    className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-gray-200/80 to-transparent pointer-events-none"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    exit={{ scaleX: 0 }}
                    transition={{ duration: 0.4 }}
                    style={{
                      borderRadius: '0 8px 8px 0',
                      transformOrigin: 'right center'
                    }}
                  />
                )}
              </motion.div>

              {/* Page Shadows and Depth */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Right page shadow */}
                <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-gray-300/30 via-gray-200/20 to-transparent" />
                {/* Inner binding shadow */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-gray-400/20 via-gray-300/10 to-transparent" />
                {/* Top and bottom shadows */}
                <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-gray-200/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-gray-200/20 to-transparent" />
              </div>
            </div>

            {/* Enhanced Navigation */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-6 bg-white/95 backdrop-blur-md rounded-2xl px-8 py-4 border border-white/50 shadow-xl">
              <Button
                variant="outline"
                size="lg"
                onClick={prevPage}
                disabled={currentPage === 0}
                className="rounded-xl border-green-200 hover:border-green-300 hover:bg-green-50 disabled:opacity-30 transition-all duration-300"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>
              
              <div className="flex gap-3">
                {brochurePages.map((_, index) => (
                  <motion.button
                    key={index}
                    onClick={() => setCurrentPage(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-500 ${
                      index === currentPage 
                        ? 'bg-green-600 scale-125 shadow-lg' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  />
                ))}
              </div>
              
              <Button
                variant="outline"
                size="lg"
                onClick={nextPage}
                disabled={currentPage === brochurePages.length - 1}
                className="rounded-xl border-green-200 hover:border-green-300 hover:bg-green-50 disabled:opacity-30 transition-all duration-300"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>

            {/* Page Stack Effect (showing pages underneath) */}
            <div className="absolute -right-1 top-2 bottom-2 w-2 bg-gradient-to-b from-gray-100 via-white to-gray-100 rounded-r-lg opacity-60" />
            <div className="absolute -right-2 top-4 bottom-4 w-1 bg-gradient-to-b from-gray-200 via-gray-100 to-gray-200 rounded-r-lg opacity-40" />
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}