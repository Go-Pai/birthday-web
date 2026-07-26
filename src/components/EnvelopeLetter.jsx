import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EnvelopeLetter() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center px-4 w-full relative pt-8 pb-12">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          // TAMPILAN AMPLOP TERTUTUP
          <motion.div
            key="envelope"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 200, opacity: 0, scale: 0.8, transition: { duration: 0.5 } }}
            whileHover={{ scale: 1.05 }}
            onClick={() => setIsOpen(true)}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="relative w-80 h-56 cursor-pointer mt-2"
          >
            {/* Animasi mengambang / pulsing agar mengundang klik */}
            <motion.div 
              animate={{ y: [0, -8, 0] }} 
              transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
              className="w-full h-full relative"
            >
              {/* Bagian Belakang Amplop */}
              <div className="absolute inset-0 bg-pink-300 rounded-xl shadow-2xl" />
              
              {/* Surat yang mengintip di dalam amplop */}
              <motion.div 
                   animate={{ y: isHovered ? -40 : 0 }}
                   transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                   className="absolute inset-x-4 top-2 bottom-12 bg-[#fdfbf7] rounded-md shadow-inner flex items-start justify-center pt-4"
                   style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/crumpled-paper.png")' }}
              >
                   <span style={{ fontFamily: "'Caveat', cursive" }} className="text-pink-500 text-2xl font-bold mt-2">
                     Open Me ❤️
                   </span>
              </motion.div>
              
              {/* Lipatan Bawah, Kiri, Kanan (Tumpang Tindih) */}
              <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden rounded-xl">
                 {/* Kiri */}
                 <div className="absolute inset-0 bg-pink-400" style={{ clipPath: 'polygon(0 0, 50% 50%, 0 100%)' }} />
                 {/* Kanan */}
                 <div className="absolute inset-0 bg-pink-400" style={{ clipPath: 'polygon(100% 0, 50% 50%, 100% 100%)' }} />
                 {/* Bawah */}
                 <div className="absolute inset-0 bg-pink-500 shadow-[0_-5px_15px_rgba(0,0,0,0.1)]" style={{ clipPath: 'polygon(0 100%, 50% 50%, 100% 100%)' }} />
              </div>

              {/* Tutup Amplop Atas (Flap) - Membuka saat di-hover */}
              <motion.div
                animate={{ rotateX: isHovered ? 180 : 0 }}
                transition={{ type: 'spring', stiffness: 150, damping: 15 }}
                style={{ transformOrigin: 'top', clipPath: 'polygon(0 0, 100% 0, 50% 55%)' }}
                className="absolute inset-0 bg-pink-600 z-20 rounded-xl"
              />
              
              {/* Segel Hati (Hilang saat tutup terbuka) */}
              <motion.div 
                animate={{ opacity: isHovered ? 0 : 1, scale: isHovered ? 0.5 : 1 }}
                className="absolute top-[48%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
              >
                <div className="w-14 h-14 bg-red-400 rounded-full flex items-center justify-center shadow-xl border-4 border-pink-100 text-2xl">
                  💌
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        ) : (
          // TAMPILAN KERTAS SURAT TERBUKA
          <motion.div
            key="letter"
            initial={{ opacity: 0, scale: 0.4, y: 150 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: -3 }}
            exit={{ opacity: 0, scale: 0.5, y: 150, transition: { duration: 0.4 } }}
            transition={{ type: 'spring', damping: 12, stiffness: 70, delay: 0.3 }}
            className="max-w-2xl w-full mx-auto my-6 p-8 md:p-14 bg-[#fdfbf7] shadow-2xl rounded-sm relative z-40"
            style={{
              backgroundImage: 'url("https://www.transparenttextures.com/patterns/crumpled-paper.png")',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
            }}
          >
            <style>
              {`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&display=swap');`}
            </style>
            
            {/* Tombol Tutup */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center hover:bg-pink-200 transition-colors shadow-sm text-lg font-bold"
            >
              ✕
            </motion.button>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="text-gray-800 text-3xl md:text-4xl pr-12"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              untuk dek lita,
            </motion.div>
            
            {/* Isi Surat */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
              className="min-h-[250px] w-full mt-6 text-gray-700 text-2xl leading-relaxed space-y-4" 
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              <p>
                Selamat ulang tahun, adekk cantikk dan pendek!! 🎉
              </p>
              <p>
                Terima kasih ya adek sudah menjadi bagian terindah untuk itoo. itoo harap di ulang tahun adek ini, dan punya uang yang banyak buat nemuin itoo mwehehe
              </p>
              <p>
                I love you more than words can say. ❤️
              </p>
              <p className="mt-12 text-right">
                With love,<br/>
                vito
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
