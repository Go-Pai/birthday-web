import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, Heart, Gift } from 'lucide-react';

export default function OurJourney() {
  const milestones = [
    {
      id: 1,
      tag: "THE VERY BEGINNING",
      title: "Awal Cerita Kita",
      desc: "Siapa yak yang dulu di grup wo tiba tiba ada yang ngide giveaway pulsa?:V",
      icon: <Sparkles size={18} className="text-pink-400" />
    },
    {
      id: 2,
      tag: "THE ROLLERCOASTER",
      title: "Drama Sebelum Jadian",
      desc: "Inget banget aku sedrama apa kemaren mau nembak kamu haha. sampe ada yang nangis wkwk. ily sayang",
      icon: <MessageCircle size={18} className="text-pink-400" />
    },
    {
      id: 3,
      tag: "WHY I LOVE YOU",
      title: "Things I Love About You",
      desc: "Apa nyak??:v gk bisa diungkapkan kalo ini mah, intinya gk bisa diem adek tuh haha. Pokoknya keluguan adek itu yang itoo suka:v",
      icon: <Heart size={18} className="text-pink-400" />
    },
    {
      id: 4,
      tag: "TODAY",
      title: "A Special Birthday",
      desc: "Pokoknya happy birthday sayangku cinta, semoga adek sehat selalu ya, kejar tujuan adek",
      icon: <Gift size={18} className="text-pink-400" />
    }
  ];

  return (
    <div className="py-24 px-4 max-w-5xl mx-auto relative z-20 overflow-hidden">

      {/* Bagian Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16 md:mb-24"
      >
        <p className="text-pink-400 tracking-[0.2em] text-xs md:text-sm font-semibold uppercase mb-3">
          — Our Journey —
        </p>
        <h2 className="text-4xl md:text-5xl text-gray-800" style={{ fontFamily: "'Caveat', cursive" }}>
          Memories We've Written Together
        </h2>
      </motion.div>

      {/* Kontainer Timeline */}
      <div className="relative">
        {/* Garis Vertikal Pink yang Lebih Tegas */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[4px] bg-pink-400 md:-translate-x-1/2 rounded-full shadow-sm"></div>

        {/* Render Kartu Perjalanan */}
        <div className="flex flex-col gap-12 md:gap-8">
          {milestones.map((item, index) => {
            // Logika untuk menentukan apakah kartu di kiri atau kanan
            const isEven = index % 2 === 0;

            return (
              <div key={item.id} className={`relative flex items-center justify-between md:justify-normal ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'}`}>

                {/* Spacer (Ruang Kosong) untuk penyeimbang di Desktop */}
                <div className="hidden md:block w-[45%]"></div>

                {/* Konten Kartu */}
                <motion.div
                  initial={{ opacity: 0, filter: 'blur(10px)', x: isEven ? 50 : -50 }}
                  whileInView={{ opacity: 1, filter: 'blur(0px)', x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, type: "spring", bounce: 0.2 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  className={`w-[calc(100%-4rem)] md:w-[45%] ml-auto md:ml-0 bg-pink-100/90 backdrop-blur-md p-6 md:p-8 rounded-2xl border-2 border-pink-300 shadow-xl relative cursor-pointer`}
                >
                  <div className="flex items-center gap-2 mb-3">
                    {item.icon}
                    <span className="text-[10px] md:text-xs font-bold text-pink-400 tracking-widest uppercase">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl text-pink-950 mb-3" style={{ fontFamily: "'Caveat', cursive" }}>
                    {item.title}
                  </h3>
                  <p className="text-pink-900 text-sm md:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
