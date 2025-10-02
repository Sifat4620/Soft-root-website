import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function ScrollingBackground() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating geometric shapes */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute opacity-5"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: scrollY * (0.1 + Math.random() * 0.2) * (i % 2 === 0 ? -1 : 1),
            x: scrollY * (0.05 + Math.random() * 0.1) * (i % 3 === 0 ? -1 : 1),
            rotate: [0, 360],
          }}
          transition={{
            y: { duration: 0 },
            x: { duration: 0 },
            rotate: { duration: 20 + (i * 2), repeat: Infinity, ease: "linear" }
          }}
        >
          {i % 4 === 0 && (
            <div className="w-8 h-8 border-2 border-green-500/20 rounded-full" />
          )}
          {i % 4 === 1 && (
            <div className="w-6 h-6 bg-blue-500/20 rotate-45" />
          )}
          {i % 4 === 2 && (
            <div className="w-10 h-2 bg-purple-500/20 rounded-full" />
          )}
          {i % 4 === 3 && (
            <div className="w-4 h-8 bg-orange-500/20 rounded-full" />
          )}
        </motion.div>
      ))}

      {/* Parallax circles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`circle-${i}`}
          className="absolute rounded-full bg-gradient-to-r from-green-400/5 to-blue-400/5 blur-xl"
          style={{
            width: `${100 + i * 50}px`,
            height: `${100 + i * 50}px`,
            left: `${10 + i * 10}%`,
            top: `${10 + i * 8}%`,
          }}
          animate={{
            y: scrollY * (0.3 + i * 0.1) * (i % 2 === 0 ? -1 : 1),
            x: scrollY * (0.1 + i * 0.05),
          }}
          transition={{ duration: 0 }}
        />
      ))}

      {/* Grid pattern */}
      <motion.div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(16, 185, 129, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(16, 185, 129, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
        animate={{
          backgroundPosition: [
            '0px 0px',
            `${scrollY * 0.5}px ${scrollY * 0.3}px`
          ]
        }}
        transition={{ duration: 0 }}
      />

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-green-400/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          y: scrollY * -0.2,
        }}
        transition={{
          scale: { duration: 8, repeat: Infinity },
          opacity: { duration: 6, repeat: Infinity },
          y: { duration: 0 }
        }}
      />
      
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-l from-blue-400/10 to-transparent rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
          y: scrollY * -0.15,
        }}
        transition={{
          scale: { duration: 10, repeat: Infinity },
          opacity: { duration: 8, repeat: Infinity },
          y: { duration: 0 }
        }}
      />
    </div>
  );
}