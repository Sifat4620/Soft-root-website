import { motion } from 'motion/react';
import logo from 'figma:asset/37b4c9e6ff0846d7f164d784b2976ab820c81527.png';

export default function AnimatedLogo({ className = "", size = "h-16" }: { className?: string; size?: string }) {
  return (
    <motion.div
      initial={{ scale: 0, rotate: -180 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{
        duration: 1.5,
        ease: "easeInOut",
        type: "spring",
        stiffness: 260,
        damping: 20
      }}
      className={`${className}`}
    >
      <motion.img
        src={logo}
        alt="Soft Root"
        className={`${size} w-auto`}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}