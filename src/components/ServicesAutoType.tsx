import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ServicesAutoTypeProps {
  services: string[];
  delay?: number;
  speed?: number;
  pauseBetween?: number;
  className?: string;
}

export default function ServicesAutoType({ 
  services, 
  delay = 0, 
  speed = 50, 
  pauseBetween = 1500,
  className = "" 
}: ServicesAutoTypeProps) {
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [showCursor, setShowCursor] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setHasStarted(true);
      setIsTyping(true);
    }, delay);

    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!hasStarted || !isTyping) return;

    const currentService = services[currentServiceIndex];
    
    if (currentCharIndex < currentService.length) {
      const timer = setTimeout(() => {
        setDisplayText(currentService.slice(0, currentCharIndex + 1));
        setCurrentCharIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timer);
    } else {
      // Finished typing current service, pause and move to next
      const pauseTimer = setTimeout(() => {
        const nextIndex = (currentServiceIndex + 1) % services.length;
        setCurrentServiceIndex(nextIndex);
        setCurrentCharIndex(0);
        setDisplayText('');
      }, pauseBetween);

      return () => clearTimeout(pauseTimer);
    }
  }, [currentCharIndex, currentServiceIndex, hasStarted, isTyping, services, speed, pauseBetween]);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    return () => clearInterval(cursorTimer);
  }, []);

  return (
    <div className={`min-h-[2em] ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={`${currentServiceIndex}-${currentCharIndex}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="inline-block"
        >
          {displayText}
          {showCursor && (
            <span className="animate-pulse text-green-600">|</span>
          )}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}