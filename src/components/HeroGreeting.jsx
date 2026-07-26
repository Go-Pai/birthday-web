import React from 'react';
import { motion } from 'framer-motion';

export default function HeroGreeting() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.5, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.3, y: 30 },
    show: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 60, damping: 12 }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="w-full flex flex-col items-center justify-center text-center px-4 relative pt-24 pb-12 overflow-hidden"
    >
      {/* Import font Lora atau sejenis untuk tampilan elegan */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;1,400&family=Quicksand:wght@300;400;500&family=Dancing+Script:wght@400;600&display=swap');`}
      </style>

      {/* Floating Flowers in Background */}
      <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-[20%] left-[10%] md:left-[20%] text-3xl opacity-80">🌸</motion.div>
      <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 5 }} className="absolute top-[35%] right-[10%] md:right-[15%] text-2xl opacity-80">🌺</motion.div>
      <motion.div animate={{ y: [0, -12, 0] }} transition={{ repeat: Infinity, duration: 3.5 }} className="absolute bottom-[10%] left-[15%] text-2xl opacity-80">🌷</motion.div>
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 4.5 }} className="absolute bottom-[20%] right-[20%] text-3xl opacity-80">🌼</motion.div>

      {/* Subtitle Top */}
      <motion.div 
        variants={itemVariants}
        className="flex items-center gap-2 text-pink-500 mb-8"
      >
        <span className="text-xl">🌸</span>
        <span className="uppercase tracking-[0.2em] text-xs md:text-sm font-medium" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          Your Special Day
        </span>
        <span className="text-xl">🌸</span>
      </motion.div>

      {/* Main Title Stacked */}
      <div
        className="flex flex-col items-center gap-2 mb-12"
        style={{ fontFamily: "'Dancing Script', cursive" }}
      >
        {/* Glow neon effect pada teks agar cocok dengan tema pink pastel */}
        <motion.h1 variants={itemVariants} className="text-5xl md:text-8xl text-pink-400 font-normal drop-shadow-[0_0_8px_rgba(244,114,182,0.6)]">
          Happy
        </motion.h1>
        <motion.h1 variants={itemVariants} className="text-6xl md:text-9xl text-pink-500 font-normal italic drop-shadow-[0_0_10px_rgba(236,72,153,0.6)]">
          Birthday
        </motion.h1>
        <motion.h1 variants={itemVariants} className="text-6xl md:text-9xl text-pink-600 font-normal mt-2 drop-shadow-[0_0_12px_rgba(219,39,119,0.5)]">
          Dek Lita
        </motion.h1>
      </div>

      {/* Footer Text */}
      <motion.div
        variants={itemVariants}
        className="flex flex-col items-center mt-4"
      >
        <div className="w-[1px] h-12 bg-pink-400/50 mb-6"></div>
        <p className="uppercase tracking-[0.3em] text-[10px] md:text-xs text-pink-500/80 font-medium" style={{ fontFamily: "'Quicksand', sans-serif" }}>
          THE MOST SPECIAL DAY
        </p>
      </motion.div>
    </motion.div>
  );
}
