import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';

export default function MagicVase() {
  const [isBlooming, setIsBlooming] = useState(false);
  const [hasBloomed, setHasBloomed] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  return (
    <div className="relative flex flex-col items-center justify-center w-full py-16">

      {hasBloomed && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={isBlooming}
          numberOfPieces={40}
          gravity={0.08}
          initialVelocityY={20}
          colors={['#000000', '#111111', '#222222', '#333333', '#444444']}
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 0, pointerEvents: 'none' }}
          drawShape={(ctx) => {
            const hex = ctx.fillStyle.toLowerCase();
            let emoji = '🌸';
            if (hex === '#111111') emoji = '🌼'; // Yellow
            else if (hex === '#222222') emoji = '💮'; // White
            else if (hex === '#333333') emoji = '🌻'; // Sunflower
            else if (hex === '#444444') emoji = '🌺'; // Red/Pink

            ctx.beginPath();
            ctx.font = '35px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(emoji, 0, 0);
          }}
        />
      )}

      <motion.div
        animate={!isBlooming ? { scale: [1, 1.05, 1] } : { scale: 1 }}
        transition={!isBlooming ? { repeat: Infinity, duration: 2 } : {}}
        whileHover={{ scale: 1.05, rotate: isBlooming ? [0, -2, 2, 0] : 0 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => {
          setIsBlooming(!isBlooming);
          setHasBloomed(true);
        }}
        className="cursor-pointer relative flex flex-col items-center mt-32"
      >
        <motion.div
          initial={{ scale: 0, opacity: 0, y: 120 }}
          animate={isBlooming ? { scale: 1, opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, type: "spring", bounce: 0.4 }}
          className="absolute bottom-24 z-0 origin-bottom"
        >
          <svg width="260" height="260" viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Stems */}
            <path d="M130,260 Q130,150 130,80" stroke="#2B7E43" strokeWidth="8" fill="none" />
            <path d="M130,260 Q100,180 70,120" stroke="#2B7E43" strokeWidth="6" fill="none" />
            <path d="M130,260 Q160,180 190,120" stroke="#2B7E43" strokeWidth="6" fill="none" />
            <path d="M130,260 Q90,200 45,170" stroke="#2B7E43" strokeWidth="5" fill="none" />
            <path d="M130,260 Q170,200 215,160" stroke="#2B7E43" strokeWidth="5" fill="none" />

            {/* Leaves */}
            <ellipse cx="110" cy="160" rx="18" ry="10" fill="#58A769" transform="rotate(-30 110 160)" />
            <ellipse cx="150" cy="180" rx="16" ry="9" fill="#58A769" transform="rotate(20 150 180)" />
            <ellipse cx="80" cy="190" rx="15" ry="8" fill="#58A769" transform="rotate(-40 80 190)" />
            <ellipse cx="170" cy="140" rx="15" ry="8" fill="#58A769" transform="rotate(40 170 140)" />
            <ellipse cx="95" cy="130" rx="14" ry="7" fill="#58A769" transform="rotate(-15 95 130)" />
            <ellipse cx="185" cy="170" rx="14" ry="7" fill="#58A769" transform="rotate(25 185 170)" />

            {/* Purple Flower */}
            <g transform="translate(70, 120) scale(0.8)">
              <circle cx="0" cy="-22" r="16" fill="#A78BFA" />
              <circle cx="19" cy="-11" r="16" fill="#A78BFA" />
              <circle cx="19" cy="11" r="16" fill="#A78BFA" />
              <circle cx="0" cy="22" r="16" fill="#A78BFA" />
              <circle cx="-19" cy="11" r="16" fill="#A78BFA" />
              <circle cx="-19" cy="-11" r="16" fill="#A78BFA" />
              <circle cx="0" cy="0" r="12" fill="#FDE047" />
            </g>

            {/* Yellow Flower */}
            <g transform="translate(190, 120) scale(0.85)">
              <circle cx="0" cy="-22" r="18" fill="#FBBF24" />
              <circle cx="21" cy="-7" r="18" fill="#FBBF24" />
              <circle cx="13" cy="18" r="18" fill="#FBBF24" />
              <circle cx="-13" cy="18" r="18" fill="#FBBF24" />
              <circle cx="-21" cy="-7" r="18" fill="#FBBF24" />
              <circle cx="0" cy="0" r="12" fill="#D97706" />
            </g>

            {/* Small Pink Flower 1 */}
            <g transform="translate(45, 170) scale(0.6)">
              <circle cx="-12" cy="-12" r="12" fill="#F472B6" />
              <circle cx="12" cy="-12" r="12" fill="#F472B6" />
              <circle cx="0" cy="-20" r="12" fill="#F472B6" />
              <path d="M-18,-5 L18,-5 L0,15 Z" fill="#F472B6" />
            </g>

            {/* Small Pink Flower 2 */}
            <g transform="translate(215, 160) scale(0.6)">
              <circle cx="-12" cy="-12" r="12" fill="#F472B6" />
              <circle cx="12" cy="-12" r="12" fill="#F472B6" />
              <circle cx="0" cy="-20" r="12" fill="#F472B6" />
              <path d="M-18,-5 L18,-5 L0,15 Z" fill="#F472B6" />
            </g>

            {/* Main Pink Flower */}
            <g transform="translate(130, 80) scale(1.1)">
              <circle cx="0" cy="-25" r="20" fill="#F472B6" />
              <circle cx="24" cy="-8" r="20" fill="#F472B6" />
              <circle cx="15" cy="20" r="20" fill="#F472B6" />
              <circle cx="-15" cy="20" r="20" fill="#F472B6" />
              <circle cx="-24" cy="-8" r="20" fill="#F472B6" />

              {/* Petal Lines */}
              <line x1="0" y1="0" x2="0" y2="-30" stroke="#BE185D" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="0" y1="0" x2="20" y2="-10" stroke="#BE185D" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="0" y1="0" x2="12" y2="18" stroke="#BE185D" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="0" y1="0" x2="-12" y2="18" stroke="#BE185D" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="0" y1="0" x2="-20" y2="-10" stroke="#BE185D" strokeWidth="2.5" strokeLinecap="round" />

              <circle cx="0" cy="0" r="14" fill="#FDE047" />
            </g>
          </svg>
        </motion.div>

        {/* Vase SVG */}
        <div className="z-10 drop-shadow-2xl">
          <svg width="180" height="200" viewBox="0 0 200 240" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Vase Body */}
            <path d="M70,80 Q70,70 80,70 L120,70 Q130,70 130,80 L145,110 Q175,145 175,190 Q175,230 115,230 L85,230 Q25,230 25,190 Q25,145 55,110 Z" fill="#F472B6" />
            {/* Vase Rim/Top */}
            <path d="M65,70 L135,70 L140,85 L60,85 Z" fill="#DB2777" stroke="#BE185D" strokeWidth="2" strokeLinejoin="round" />
            {/* Highlight curve */}
            <path d="M45,150 Q35,180 55,210" stroke="#FBCFE8" strokeWidth="10" strokeLinecap="round" fill="none" />
          </svg>
        </div>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: !isBlooming ? 1 : 0 }}
        className="text-pink-500 mt-12 font-medium tracking-wide"
        style={{ fontFamily: "'Caveat', cursive", fontSize: '2rem' }}
      >
        coba klik vase nya ayy
      </motion.p>
    </div>
  );
}
