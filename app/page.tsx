"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Camera, Calendar, MapPin } from "lucide-react";
import confetti from "canvas-confetti";

export default function Home() {
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [isAccepted, setIsAccepted] = useState(false);
  const [daysCount, setDaysCount] = useState(0);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const handleYesClick = () => {
    setIsAccepted(true);
    // ... existing confetti logic ...
  };

  const moveNoButton = () => {
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);
    setNoButtonPosition({ x, y });
  };

  useEffect(() => {
    if (isAccepted) {
      const target = 1460;
      const duration = 2000; // 2 seconds
      const stepTime = duration / target;
      
      let current = 0;
      const timer = setInterval(() => {
        current += 15; // Increment faster
        if (current >= target) {
          setDaysCount(target);
          clearInterval(timer);
        } else {
          setDaysCount(current);
        }
      }, stepTime * 15);
      
      return () => clearInterval(timer);
    }
  }, [isAccepted]);

  return (
    <div className="min-h-screen bg-[#FFF5F5] flex flex-col items-center justify-center p-6 overflow-hidden relative font-quicksand">
      {/* Floating Hearts Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              top: `${Math.random() * 100}%`, 
              left: `${Math.random() * 100}%`,
              opacity: 0,
              scale: 0
            }}
            animate={{ 
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 0.4, 0],
              scale: [0.5, 1.2, 0.5],
              rotate: [0, 45, 0]
            }}
            transition={{ 
              duration: 10 + Math.random() * 10, 
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
            className="absolute text-rose-200"
          >
            <Heart size={16 + Math.random() * 32} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {!isAccepted ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.5 } }}
            className="text-center z-10"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-pacifico text-rose-600 mb-16 drop-shadow-sm"
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 100 }}
            >
              Sonia, will you be my Valentine?
            </motion.h1>

            <div className="flex flex-col md:flex-row items-center justify-center gap-12">
              <motion.button
                whileHover={{ scale: 1.15, rotate: 2 }}
                whileTap={{ scale: 0.95 }}
                animate={{ 
                  scale: [1, 1.05, 1],
                  boxShadow: ["0px 0px 0px rgba(244, 63, 94, 0)", "0px 0px 20px rgba(244, 63, 94, 0.3)", "0px 0px 0px rgba(244, 63, 94, 0)"]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                onClick={handleYesClick}
                className="px-14 py-5 bg-rose-500 text-white rounded-full text-3xl font-bold shadow-xl hover:bg-rose-600 transition-all flex items-center gap-3 border-4 border-rose-200"
              >
                <Heart className="fill-current" size={32} /> Yes
              </motion.button>

              <motion.button
                ref={noButtonRef}
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                style={{
                  position: noButtonPosition.x === 0 ? "relative" : "fixed",
                  left: noButtonPosition.x,
                  top: noButtonPosition.y,
                  transition: "all 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                }}
                className="px-10 py-4 bg-white text-rose-300 rounded-full text-xl font-bold shadow-md border-2 border-rose-100 hover:bg-rose-50"
              >
                No
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center z-10 max-w-4xl w-full py-10"
          >
            <motion.h1 
              className="text-5xl md:text-7xl font-pacifico text-rose-600 mb-10"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              I knew you'd say yes! ❤️
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="bg-white/90 backdrop-blur-md p-8 md:p-12 rounded-[2.5rem] shadow-2xl border-b-8 border-rose-100 relative"
            >
              <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8 text-rose-400 font-bold tracking-widest text-sm uppercase">
                <span className="flex items-center gap-2"><MapPin size={18} /> Imphal</span>
                <div className="h-px w-12 bg-rose-200 hidden md:block" />
                <span className="flex items-center gap-2"><MapPin size={18} /> Austin</span>
              </div>

              <p className="text-3xl md:text-5xl font-pacifico text-rose-500 mb-12 leading-tight">
                "From Imphal to Austin, it’s always been you."
              </p>

              <div className="space-y-10">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, rotate: i % 2 === 0 ? 5 : -5 }}
                      animate={{ opacity: 1, rotate: i % 2 === 0 ? 2 : -2 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
                      className="aspect-[4/5] bg-white p-3 pb-10 rounded-sm shadow-lg border border-gray-100 flex flex-col group transition-all cursor-pointer"
                    >
                      <div className="flex-1 bg-rose-50 rounded-sm flex items-center justify-center overflow-hidden relative">
                        <Heart className="text-rose-100 group-hover:text-rose-200 transition-colors" size={48} />
                        <div className="absolute inset-0 bg-gradient-to-t from-rose-100/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="mt-4 font-pacifico text-rose-300 text-sm">Memory #{i}</div>
                    </motion.div>
                  ))}
                </div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5 }}
                  className="pt-8 border-t border-rose-100 flex flex-col items-center gap-2"
                >
                  <div className="flex items-center gap-3 text-rose-600 font-bold text-3xl md:text-4xl">
                    <Calendar className="text-rose-400" />
                    <span>{daysCount.toLocaleString()} days</span>
                  </div>
                  <p className="text-rose-400 font-medium italic text-lg">and counting...</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="absolute bottom-6 text-rose-300 font-medium text-sm tracking-wide z-20">
        Made with love by <span className="font-pacifico text-rose-400">Abhilash</span>
      </footer>
    </div>
  );
}
