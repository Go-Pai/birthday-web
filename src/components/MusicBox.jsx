import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, SkipForward, SkipBack, Music } from 'lucide-react';

export default function MusicBox() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSong, setCurrentSong] = useState(0);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  // Daftar 3 lagu. Nanti ganti path 'src' dengan nama file mp3 kamu di folder public/music/
  const playlist = [
    { id: 1, title: "Line Without a Hook", artist: "Ricky Montgomery", src: "/music/lagu1.mp3" },
    { id: 2, title: "I'm Not Okay (I Promise)", artist: "My Chemical Romance", src: "/music/lagu2.mp3" },
    { id: 3, title: "Take Aim", artist: "Sleep Token", src: "/music/lagu3.mp3" },
  ];

  // Logika Play & Pause
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Logika Ganti Lagu
  const playNext = () => {
    setCurrentSong((prev) => (prev === playlist.length - 1 ? 0 : prev + 1));
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentSong((prev) => (prev === 0 ? playlist.length - 1 : prev - 1));
    setIsPlaying(true);
  };

  const changeSong = (index) => {
    setCurrentSong(index);
    setIsPlaying(true);
  };

  // Update Progress Bar
  const handleTimeUpdate = () => {
    const current = audioRef.current.currentTime;
    const duration = audioRef.current.duration;
    if (duration) {
      setProgress((current / duration) * 100);
    }
  };

  // Otomatis play saat lagu diganti dari playlist
  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play();
    }
  }, [currentSong]);

  // Otomatis play saat PIN dibuka
  useEffect(() => {
    const handleUnlock = () => {
      setIsPlaying(true);
      if (audioRef.current) {
        audioRef.current.play();
      }
    };
    document.addEventListener('pin-unlocked', handleUnlock);
    return () => {
      document.removeEventListener('pin-unlocked', handleUnlock);
    };
  }, []);

  return (
    <div className="py-24 px-4 max-w-3xl mx-auto relative z-20">
      
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl text-gray-800 mb-3" style={{ fontFamily: "'Caveat', cursive" }}>
          Our Song
        </h2>
        <p className="text-pink-400 text-sm md:text-base italic">
          Songs that always remind me of you
        </p>
      </motion.div>

      {/* Main Player Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        whileHover={{ scale: 1.02 }}
        className="bg-pink-100/90 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-xl border-2 border-pink-300 flex flex-col-reverse md:flex-row items-center gap-10 mb-8 cursor-default"
      >
        
        {/* Kiri: Info & Controls */}
        <div className="w-full md:w-2/3 flex flex-col justify-center text-center md:text-left">
          <h3 className="text-2xl font-bold text-pink-950 mb-1">{playlist[currentSong].title}</h3>
          <p className="text-pink-900 mb-8">{playlist[currentSong].artist}</p>
          
          {/* Progress Bar (Bar Menit) */}
          <div className="w-full h-2 bg-pink-50 rounded-full mb-8 overflow-hidden border border-pink-100">
            <div 
              className="h-full bg-pink-400 transition-all duration-300 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Controls Button */}
          <div className="flex items-center justify-center md:justify-start gap-8">
            <button onClick={playPrev} className="text-pink-200 hover:text-pink-500 transition-colors">
              <SkipBack size={32} />
            </button>
            <button 
              onClick={togglePlay} 
              className="w-16 h-16 bg-pink-400 hover:bg-pink-500 text-white rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-95"
            >
              {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
            </button>
            <button onClick={playNext} className="text-pink-200 hover:text-pink-500 transition-colors">
              <SkipForward size={32} />
            </button>
          </div>
        </div>

        {/* Kanan: Piringan Hitam (Vinyl) */}
        <div className="w-full md:w-1/3 flex justify-center">
          <motion.div 
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="w-40 h-40 md:w-48 md:h-48 bg-gray-900 rounded-full shadow-2xl border-4 border-gray-800 flex items-center justify-center relative"
          >
            {/* Tekstur Garis Vinyl */}
            <div className="absolute inset-2 border border-gray-700/50 rounded-full"></div>
            <div className="absolute inset-5 border border-gray-700/50 rounded-full"></div>
            <div className="absolute inset-8 border border-gray-700/50 rounded-full"></div>
            <div className="absolute inset-11 border border-gray-700/50 rounded-full"></div>
            
            {/* Label Tengah Vinyl */}
            <div className="w-14 h-14 bg-pink-300 rounded-full flex items-center justify-center border-2 border-gray-900 z-10 shadow-inner">
              <div className="w-4 h-4 bg-white rounded-full border border-gray-300"></div>
            </div>
          </motion.div>
        </div>

      </motion.div>

      {/* Bawah: Playlist 3 Lagu */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-pink-100/80 backdrop-blur-md rounded-2xl p-4 shadow-sm border-2 border-pink-300"
      >
        {playlist.map((song, index) => (
          <motion.div 
            key={song.id}
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => changeSong(index)}
            className={`flex items-center gap-4 p-3 rounded-xl cursor-pointer transition-colors ${
              currentSong === index ? 'bg-pink-50 border border-pink-200' : 'hover:bg-pink-50/50 border border-transparent'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${currentSong === index ? 'bg-pink-400 text-white shadow-md' : 'bg-pink-200 text-pink-600'}`}>
              {currentSong === index && isPlaying ? <Music size={18} className="animate-pulse" /> : <Play size={18} className="ml-0.5" />}
            </div>
            <div className="flex-grow">
              <h4 className={`font-medium text-sm md:text-base ${currentSong === index ? 'text-pink-600' : 'text-pink-950'}`}>{song.title}</h4>
              <p className="text-xs md:text-sm text-pink-900">{song.artist}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Elemen Audio Tersembunyi */}
      <audio 
        ref={audioRef} 
        src={playlist[currentSong].src} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={playNext}
      />

    </div>
  );
}
