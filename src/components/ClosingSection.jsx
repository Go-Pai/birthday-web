import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { Heart } from 'lucide-react';

export default function ClosingSection() {
  const [clicked, setClicked] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  // Update window size
  React.useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="py-24 px-4 text-center relative z-20 flex flex-col items-center justify-center overflow-hidden">
      {/* Confetti saat Hati Diklik */}
      {clicked && (
        <Confetti 
          width={windowSize.width}
          height={windowSize.height}
          recycle={false} 
          numberOfPieces={300} 
          gravity={0.15}
          colors={['#f472b6', '#fb7185', '#fda4af', '#fecdd3', '#ffffff']} 
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 60, pointerEvents: 'none' }}
        />
      )}
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex flex-col items-center"
      >
        <p className="text-pink-900 text-lg md:text-xl font-medium mb-12 max-w-xl mx-auto leading-relaxed">
          "Dari ribuan hari yang sudah kita lewati, hari ini adalah salah satu yang paling istimewa. Mari buat lebih banyak kenangan indah bersama di tahun-tahun berikutnya."
        </p>

        {/* Hati yang berdetak (Interaktif) */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          whileHover={{ scale: 1.3, rotate: [0, -10, 10, 0] }}
          whileTap={{ scale: 0.8 }}
          onClick={() => setClicked(true)}
          className="cursor-pointer inline-block mb-12 text-pink-500 drop-shadow-[0_0_20px_rgba(236,72,153,0.8)] hover:text-pink-400 transition-colors"
        >
          <Heart size={72} fill="currentColor" strokeWidth={1} />
        </motion.div>

        <h3 className="text-4xl md:text-5xl text-pink-950 mb-16" style={{ fontFamily: "'Dancing Script', cursive" }}>
          Once again, Happy Birthday Sayang!
        </h3>
        
        {/* Garis Pemisah */}
        <div className="w-24 h-[1px] bg-pink-400/50 mb-8"></div>

        <p className="text-pink-800 text-sm md:text-base font-semibold tracking-wide uppercase">
          Made with <span className="text-pink-500 animate-pulse inline-block mx-1">❤️</span> especially for you
        </p>
      </motion.div>
    </div>
  );
}
