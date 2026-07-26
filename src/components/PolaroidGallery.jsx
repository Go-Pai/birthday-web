import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

export default function PolaroidGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const photos = [
    {
      id: 1,
      src: '/images/foto1.jpg',
      caption: 'Halo gaes, lita baca buku disini',
      rotation: -4
    },
    {
      id: 2,
      src: '/images/foto2.jpg',
      caption: 'suka banget sama foto ini (curiga panjul tertekan)🐧',
      rotation: 3
    },
    {
      id: 3,
      src: '/images/foto3.jpg',
      caption: 'selipin foto ini dehh:v wujud asli adek lita ini mah❤️',
      rotation: -2
    },
  ];

  return (
    <div className="py-24 px-4 relative z-20">

      {/* Bagian Header sesuai image_6657b2.png */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <p className="text-pink-400 tracking-[0.2em] text-xs md:text-sm font-semibold uppercase mb-3">
          ✧ A Collection of Memories ✧
        </p>
        <h2 className="text-4xl md:text-5xl text-gray-800 mb-4" style={{ fontFamily: "'Caveat', cursive" }}>
          The Photo Of You That I Like
        </h2>
        <p className="text-pink-400 text-sm md:text-base italic">
          Every picture holds a beautiful story
        </p>
      </motion.div>

      {/* Tumpukan Polaroid Vertikal */}
      <div className="flex flex-col items-center gap-16">
        {photos.map((photo) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            whileHover={{ scale: 1.05, zIndex: 30, rotate: 0 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedPhoto(photo)}
            className="relative cursor-pointer bg-white p-3 md:p-4 shadow-xl rounded-sm max-w-[280px] md:max-w-[320px] w-full flex flex-col"
            style={{ rotate: `${photo.rotation}deg` }}
          >
            {/* Efek Selotip (Washi Tape) */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 bg-orange-50/70 rotate-2 backdrop-blur-md shadow-sm border border-orange-100/50 z-20"></div>

            {/* Area Foto */}
            <div className="w-full aspect-square bg-pink-50 overflow-hidden mb-4 border border-gray-100">
              {/* Gambar sementara akan error (broken link) sampai kamu menaruh file aslinya di folder public/images/ */}
              <img src={photo.src} alt={photo.caption} className="w-full h-full object-cover" />
            </div>

            {/* Caption Polaroid */}
            <div className="flex-1 flex items-center justify-center pb-2">
              <p
                className="text-center text-gray-700 text-xl md:text-2xl px-2"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                {photo.caption}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox / Modal Interaktif (Muncul saat foto diklik) */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-6"
          >
            <motion.div
              initial={{ scale: 0.8, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.3 }}
              onClick={(e) => e.stopPropagation()} // Mencegah modal tertutup jika area foto diklik
              className="relative bg-white p-4 pb-16 rounded-sm max-w-md w-full shadow-2xl"
            >
              {/* Tombol Tutup (X) */}
              <button
                onClick={() => setSelectedPhoto(null)}
                className="absolute -top-12 right-0 text-white/80 hover:text-white transition-colors"
              >
                <X size={36} strokeWidth={2} />
              </button>

              <div className="w-full bg-gray-100 rounded-sm overflow-hidden">
                <img src={selectedPhoto.src} alt={selectedPhoto.caption} className="w-full h-auto" />
              </div>

              <p
                className="text-center text-gray-800 text-2xl md:text-3xl mt-5 px-2"
                style={{ fontFamily: "'Caveat', cursive" }}
              >
                {selectedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
