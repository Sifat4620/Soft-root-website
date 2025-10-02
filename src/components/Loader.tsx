import { motion, AnimatePresence } from 'motion/react';
import AnimatedLogo from './AnimatedLogo';

interface LoaderProps {
  isLoading: boolean;
  onComplete: () => void;
}

export default function Loader({ isLoading, onComplete }: LoaderProps) {
  const circles = [
    { delay: 0, color: "from-green-500 to-green-600" },
    { delay: 0.3, color: "from-blue-500 to-blue-600" },
    { delay: 0.6, color: "from-purple-500 to-purple-600" },
    { delay: 0.9, color: "from-orange-500 to-orange-600" },
    { delay: 1.2, color: "from-pink-500 to-pink-600" }
  ];

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          onAnimationComplete={() => {
            if (!isLoading) onComplete();
          }}
          className="fixed inset-0 z-50 bg-white"
        >
          {/* Multiple Moving Circles */}
          {circles.map((circle, index) => (
            <motion.div
              key={index}
              initial={{ 
                x: "10vw", 
                y: "90vh",
                scale: 0,
                opacity: 0
              }}
              animate={{ 
                x: "90vw", 
                y: "10vh",
                scale: [0, 1, 1, 0],
                opacity: [0, 0.8, 0.8, 0]
              }}
              transition={{ 
                duration: 2.5,
                delay: circle.delay,
                times: [0, 0.2, 0.8, 1],
                ease: "easeInOut"
              }}
              className={`absolute w-16 h-16 bg-gradient-to-r ${circle.color} rounded-full blur-sm`}
            />
          ))}
          
          {/* Perfectly Centered Content */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                className="flex justify-center mb-6"
              >
                <AnimatedLogo size="h-32" />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="space-y-2"
              >
                <h2 className="text-3xl text-gray-800 text-center">
                  <span className="text-green-600">SOFT</span> ROOT
                </h2>
                <p className="text-gray-600 text-lg text-center">
                  Loading Innovation...
                </p>
              </motion.div>
              
              {/* Loading dots */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="flex justify-center space-x-2 mt-6"
              >
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5]
                    }}
                    transition={{
                      duration: 1,
                      delay: i * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="w-3 h-3 bg-green-500 rounded-full"
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}