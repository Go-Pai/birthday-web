import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Delete } from 'lucide-react';

export default function PinLock() {
  const [pin, setPin] = useState('');
  const [isError, setIsError] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // PIN ulang tahun: 27 Juli 2004 (Format: DDMMYY)
  const correctPin = '270704';

  const handlePress = (num) => {
    if (pin.length < 6 && !isLoading && !unlocked) {
      const newPin = pin + num;
      setPin(newPin);
      
      // Jika sudah 6 angka, lakukan pengecekan
      if (newPin.length === 6) {
        if (newPin === correctPin) {
          // Sukses! Masuk ke state loading
          setTimeout(() => {
            setIsLoading(true);
            setTimeout(() => {
              setIsLoading(false);
              setUnlocked(true);
              setTimeout(() => {
                document.dispatchEvent(new CustomEvent('pin-unlocked'));
              }, 500); // Tunggu animasi exit selesai
            }, 3000); // 3 detik loading
          }, 300);
        } else {
          // Salah PIN, trigger animasi getar
          setIsError(true);
          setHasFailed(true);
          setTimeout(() => {
            setPin('');
            setIsError(false);
          }, 500);
        }
      }
    }
  };

  const handleDelete = () => {
    if (pin.length > 0 && !isLoading && !unlocked) {
      setPin(pin.slice(0, -1));
    }
  };

  return (
    <AnimatePresence>
      {!unlocked && (
        <motion.div 
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-pink-50/80 backdrop-blur-sm p-4"
        >
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center justify-center w-full max-w-xs px-4"
              >
                <h2 
                  className="text-pink-600 text-4xl text-center font-bold tracking-wide mb-8"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  loading dlu ya adek...
                </h2>
                
                {/* Progress Bar Container */}
                <div className="relative w-full h-3 bg-pink-100 rounded-full shadow-inner">
                   {/* Animated Progress Bar */}
                   <motion.div 
                     initial={{ width: "0%" }}
                     animate={{ width: "100%" }}
                     transition={{ duration: 2.8, ease: "easeInOut" }}
                     className="absolute top-0 left-0 h-full bg-pink-400 rounded-full shadow-sm"
                   />
                   
                   {/* Bunga di ujung progress bar */}
                   <motion.div
                     initial={{ left: "0%" }}
                     animate={{ left: "100%", rotate: 360 }}
                     transition={{ 
                       left: { duration: 2.8, ease: "easeInOut" },
                       rotate: { repeat: Infinity, duration: 2, ease: "linear" }
                     }}
                     className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 text-3xl drop-shadow-md z-10"
                   >
                     🌸
                   </motion.div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="numpad"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                className="bg-white/90 p-8 rounded-[2.5rem] shadow-xl max-w-sm w-full flex flex-col items-center border border-pink-100"
              >
                <h2 
                  className="text-pink-500 text-4xl mb-1 text-center font-bold tracking-wide"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  Happy birthday sayang
                </h2>
                <p className="text-pink-400 text-sm mb-6 text-center font-medium">
                  coba tebak kode nya dlu ya sayang
                </p>
                
                {/* Kotak Indikator PIN */}
                <motion.div 
                  className="flex gap-2 sm:gap-3 mb-4"
                  animate={isError ? { x: [-10, 10, -10, 10, -5, 5, 0] } : {}}
                  transition={{ duration: 0.4 }}
                >
                  {[...Array(6)].map((_, i) => (
                    <div 
                      key={i}
                      className={`w-10 h-14 sm:w-12 sm:h-16 flex items-center justify-center text-xl sm:text-2xl font-bold rounded-xl border-2 transition-all duration-300 ${
                        pin.length > i 
                          ? 'border-pink-400 bg-pink-200 text-pink-700 scale-110 shadow-sm' 
                          : 'border-pink-200 bg-white'
                      }`}
                    >
                      {pin[i] || ''}
                    </div>
                  ))}
                </motion.div>

                {/* Area Clue (Fixed height supaya tidak lompat) */}
                <div className="h-8 mb-6 flex items-center justify-center">
                  {hasFailed && (
                    <motion.p 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-sm text-pink-500 font-medium text-center"
                    >
                      clue: masa tanggal lahir sendiri lupa 🥺
                    </motion.p>
                  )}
                </div>

                {/* Numpad HP Virtual */}
                <div className="grid grid-cols-3 gap-4 sm:gap-6 w-full px-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                    <motion.button
                      key={num}
                      whileTap={{ scale: 0.9, backgroundColor: '#fbcfe8', color: '#db2777' }}
                      onClick={() => handlePress(num.toString())}
                      className="w-16 h-16 mx-auto rounded-full bg-pink-50/50 text-pink-500 text-2xl font-semibold shadow-sm border border-pink-100 transition-colors flex items-center justify-center"
                    >
                      {num}
                    </motion.button>
                  ))}
                  
                  <div className="w-16 h-16 mx-auto"></div> {/* Spacer */}
                  
                  <motion.button
                    whileTap={{ scale: 0.9, backgroundColor: '#fbcfe8', color: '#db2777' }}
                    onClick={() => handlePress('0')}
                    className="w-16 h-16 mx-auto rounded-full bg-pink-50/50 text-pink-500 text-2xl font-semibold shadow-sm border border-pink-100 transition-colors flex items-center justify-center"
                  >
                    0
                  </motion.button>
                  
                  <motion.button
                    whileTap={{ scale: 0.9, color: '#e11d48' }}
                    onClick={handleDelete}
                    className="w-16 h-16 mx-auto rounded-full bg-transparent text-pink-400 transition-colors flex items-center justify-center"
                  >
                    <Delete size={28} />
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
