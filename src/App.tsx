import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Navigation from './components/Navigation';
import Loader from './components/Loader';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ScrollingBackground from './components/ScrollingBackground';
import PartnerSlider from './components/PartnerSlider';
import ClientLogos from './components/ClientLogos';
import ProductsSection from './components/ProductsSection';
import GallerySection from './components/GallerySection';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ClientsPage from './pages/ClientsPage';
import ProjectsPage from './pages/ProjectsPage';
import TeamPage from './pages/TeamPage';
import ContactPage from './pages/ContactPage';
import CareerPage from './pages/CareerPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoading, setIsLoading] = useState(true);
  const [previousPage, setPreviousPage] = useState('home');

  const pageOrder = ['home', 'about', 'services', 'clients', 'projects', 'team', 'contact', 'careers'];
  
  const getPageDirection = (from: string, to: string) => {
    const fromIndex = pageOrder.indexOf(from);
    const toIndex = pageOrder.indexOf(to);
    return fromIndex < toIndex ? 'left' : 'right';
  };

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handlePageChange = (page: string) => {
    setPreviousPage(currentPage);
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onPageChange={handlePageChange} />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage onPageChange={handlePageChange} />;
      case 'clients':
        return <ClientsPage onPageChange={handlePageChange} />;
      case 'projects':
        return <ProjectsPage onPageChange={handlePageChange} />;
      case 'team':
        return <TeamPage onPageChange={handlePageChange} />;
      case 'contact':
        return <ContactPage onPageChange={handlePageChange} />;
      case 'careers':
        return <CareerPage onPageChange={handlePageChange} />;
      default:
        return <HomePage onPageChange={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-white relative">
      <CustomCursor />
      <ScrollingBackground />
      <Loader isLoading={isLoading} onComplete={() => setIsLoading(false)} />
      
      {!isLoading && (
        <>
          <Navigation currentPage={currentPage} onPageChange={handlePageChange} />
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentPage} 
              className="relative z-10"
              initial={{ 
                x: getPageDirection(previousPage, currentPage) === 'left' ? '100%' : '-100%',
                opacity: 0
              }}
              animate={{ 
                x: 0,
                opacity: 1
              }}
              exit={{ 
                x: getPageDirection(previousPage, currentPage) === 'left' ? '-100%' : '100%',
                opacity: 0
              }}
              transition={{
                type: "tween",
                ease: "easeInOut",
                duration: 0.5
              }}
            >
              {renderPage()}
              {currentPage === 'home' && (
                <>
                  <ProductsSection />
                  <PartnerSlider />
                  <ClientLogos />
                </>
              )}
            </motion.div>
          </AnimatePresence>
          <Footer onPageChange={handlePageChange} />
        </>
      )}
    </div>
  );
}