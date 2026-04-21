/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Ship, 
  Anchor, 
  Compass, 
  Map as MapIcon, 
  ChevronRight, 
  ChevronLeft, 
  RotateCcw,
  Waves,
  Wind,
  Globe
} from 'lucide-react';
import { cn } from './lib/utils';

interface Slide {
  id: number;
  title: string;
  subtitle?: string;
  content: string[];
  icon: React.ReactNode;
  bgImage: string;
  category: string;
}

const SLIDES: Slide[] = [
  {
    id: 1,
    title: "Dunia Pelayaran",
    subtitle: "Menjelajahi Samudra, Menghubungkan Bangsa",
    content: [
      "Pelayaran merupakan tulang punggung perdagangan global.",
      "Lebih dari 90% perdagangan dunia dilakukan melalui jalur laut.",
      "Menghubungkan benua melalui rute-rute strategis."
    ],
    icon: <Anchor className="w-12 h-12" />,
    bgImage: "https://images.unsplash.com/photo-1544943971-d85973ed2c5d?q=80&w=1920",
    category: "Beranda"
  },
  {
    id: 2,
    title: "Pentingnya Logistik Laut",
    subtitle: "Efisiensi dan Skala Besar",
    content: [
      "Kapasitas angkut yang sangat besar dibanding moda lain.",
      "Biaya transportasi yang lebih efisien untuk jarak jauh.",
      "Mendukung rantai pasok global (Global Supply Chain)."
    ],
    icon: <Ship className="w-12 h-12" />,
    bgImage: "https://images.unsplash.com/photo-1494412574041-ad520427c15b?q=80&w=1920",
    category: "Logistik"
  },
  {
    id: 3,
    title: "Jenis-Jenis Kapal Utama",
    subtitle: "Kebutuhan Berbeda, Solusi Berbeda",
    content: [
      "Kapal Peti Kemas (Container Ship): Mengangkut barang jadi.",
      "Kapal Tanker: Mengangkut minyak, gas, dan bahan kimia.",
      "Kapal Curah (Bulk Carrier): Mengangkut batu bara, bijih besi, gandum.",
      "Kapal Penumpang & Pesiar: Pariwisata dan transportasi orang."
    ],
    icon: <Globe className="w-12 h-12" />,
    bgImage: "https://images.unsplash.com/photo-1516216628859-9bccecab13ca?q=80&w=1920",
    category: "Armada"
  },
  {
    id: 4,
    title: "Teknologi Navigasi Modern",
    subtitle: "Aman di Tengah Samudra",
    content: [
      "Sistem Radar & Sonar: Deteksi objek dan kedalaman.",
      "GPS & ECDIS: Pemetaan digital dan penentuan posisi akurat.",
      "AIS (Automatic Identification System): Pelacakan kapal secara real-time.",
      "Autopilot: Kemampuan kemudi otomatis berbasis sensor."
    ],
    icon: <Compass className="w-12 h-12" />,
    bgImage: "https://images.unsplash.com/photo-1500514966906-fe245eea9344?q=80&w=1920",
    category: "Teknologi"
  },
  {
    id: 5,
    title: "Pelabuhan: Titik Hubung",
    subtitle: "Jantung Ekonomi Maritim",
    content: [
      "Pusat bongkar muat barang antar moda.",
      "Fasilitas pergudangan dan distribusi.",
      "Digitalisasi pelabuhan (Smart Port) untuk kecepatan layanan.",
      "Hub strategis seperti Singapura, Shanghai, dan Rotterdam."
    ],
    icon: <MapIcon className="w-12 h-12" />,
    bgImage: "https://images.unsplash.com/photo-1533035353720-f1c6a75cd8ab?q=80&w=1920",
    category: "Infrastruktur"
  },
  {
    id: 6,
    title: "Masa Depan Maritim",
    subtitle: "Hijau dan Cerdas",
    content: [
      "Green Shipping: Penggunaan bahan bakar rendah emisi (LNG, Amonia).",
      "Otomasi & Kapal Tanpa Awak: Meningkatkan keselamatan.",
      "Internet of Things (IoT) untuk pemantauan kargo.",
      "Keberlanjutan ekosistem laut."
    ],
    icon: <Wind className="w-12 h-12" />,
    bgImage: "https://images.unsplash.com/photo-1454496522488-7a8e488e8606?q=80&w=1920",
    category: "Visi"
  },
  {
    id: 7,
    title: "Terima Kasih",
    subtitle: "Mari Menjaga Samudra Kita",
    content: [
      "Sesi Tanya Jawab",
      "Kontak: maritime@bahari.com",
      "Website: www.bahari-presentasi.com"
    ],
    icon: <Waves className="w-12 h-12" />,
    bgImage: "https://images.unsplash.com/photo-1439405326854-014607f694d7?q=80&w=1920",
    category: "Selesai"
  }
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    if (currentSlide < SLIDES.length - 1) {
      setDirection(1);
      setCurrentSlide(s => s + 1);
    }
  }, [currentSlide]);

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(s => s - 1);
    }
  }, [currentSlide]);

  const resetSlides = () => {
    setDirection(-1);
    setCurrentSlide(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 1.05
    })
  };

  return (
    <div className="relative h-screen w-full flex flex-col justify-between p-16 overflow-hidden bg-maritime-950 grid-pattern">
      {/* Background Shapes */}
      <div className="geometric-shape circle-lg right-[-100px] top-[50px] z-0" />
      <div className="geometric-shape circle-sm right-[150px] top-[150px] z-0" />
      <div className="compass-line rotate-45 z-0" />
      <div className="compass-line -rotate-45 z-0" />

      {/* Background Images with overlay */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 300, damping: 30 },
            opacity: { duration: 0.4 },
            scale: { duration: 0.6 }
          }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-out scale-110 opacity-30"
            style={{ backgroundImage: `url(${SLIDES[currentSlide].bgImage})` }}
          />
          <div className="absolute inset-0 bg-maritime-950/60" />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Header */}
      <nav className="flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-maritime-accent rounded-sm flex items-center justify-center font-bold text-xs text-white">
            BA
          </div>
          <span className="text-xs font-bold tracking-[0.2em] uppercase opacity-70">
            Bahari Presentasi
          </span>
        </div>
        <div className="text-[10px] opacity-50 uppercase tracking-[0.25em]">
          Maritime Logistics & Navigation • Materi {SLIDES[currentSlide].category}
        </div>
      </nav>

      {/* Content Container */}
      <main className="flex-grow flex flex-col justify-center z-10 relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col"
          >
            <div className="accent-line mb-8" />
            
            <motion.h1 
              className="text-7xl md:text-8xl font-black tracking-tighter leading-none mb-4 uppercase"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {SLIDES[currentSlide].title.split(':').map((part, idx) => (
                <span key={idx}>{part}{idx !== SLIDES[currentSlide].title.split(':').length - 1 && <br />}</span>
              ))}
            </motion.h1>
            
            {SLIDES[currentSlide].subtitle && (
              <motion.p 
                className="text-xl md:text-2xl font-light text-maritime-blue-light max-w-xl leading-relaxed mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                {SLIDES[currentSlide].subtitle}
              </motion.p>
            )}

            <motion.ul 
              className="space-y-3 max-w-2xl mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              {SLIDES[currentSlide].content.map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + (i * 0.1) }}
                  className="flex items-center gap-3 text-sm tracking-wide text-[#F8FAFC]/80"
                >
                  <div className="w-1.5 h-1.5 rounded-sm bg-maritime-accent flex-shrink-0" />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer / Navigation Controls */}
      <footer className="flex justify-between items-end z-10">
        <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] opacity-40">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-maritime-accent"></div>
            Slide {String(currentSlide + 1).padStart(2, '0')}
          </div>
          <div>Global Maritime Authority</div>
        </div>

        <div className="flex gap-4">
          <div className="absolute left-1/2 -translate-x-1/2 bottom-12 flex gap-3">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > currentSlide ? 1 : -1);
                  setCurrentSlide(i);
                }}
                className={cn(
                  "w-2 h-2 transition-all duration-300 rounded-sm border border-white/20",
                  i === currentSlide ? "bg-maritime-accent w-6" : "bg-white/5 hover:bg-white/20"
                )}
              />
            ))}
          </div>

          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={cn(
              "p-3 border transition-colors",
              currentSlide === 0 
                ? "opacity-20 border-white/10 cursor-not-allowed" 
                : "border-white/10 hover:border-maritime-accent bg-white/5 cursor-pointer"
            )}
          >
            <ChevronLeft className="w-4 h-4 text-[#F8FAFC]" />
          </button>
          
          {currentSlide === SLIDES.length - 1 ? (
            <button
              onClick={resetSlides}
              className="p-3 border border-white/10 hover:border-maritime-accent bg-white/5 transition-all text-sm font-bold tracking-widest uppercase flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          ) : (
            <button
              onClick={nextSlide}
              className="p-3 border border-white/10 hover:border-maritime-accent bg-white/5 cursor-pointer transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-[#F8FAFC]" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
