import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '../data/wrappedConfig';
import { FadeIn } from './Shared';
import { ChevronRight } from 'lucide-react';
export function Reasons() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const reasons = config.reasons.items;
  const handleNext = () => {
    if (currentIndex < reasons.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0); // loop back or just stay, let's loop for fun
    }
  };
  return (
    <div className="min-h-screen py-24 px-6 flex flex-col justify-center max-w-md mx-auto relative z-10">
      <FadeIn>
        <h2 className="font-display text-3xl font-bold mb-16 text-center text-white/80">
          {config.reasons.sectionTitle}
        </h2>
      </FadeIn>

      <div className="flex-1 flex flex-col items-center justify-center relative min-h-[300px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{
              opacity: 0,
              scale: 0.9,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}
            exit={{
              opacity: 0,
              scale: 1.1,
              y: -20
            }}
            transition={{
              duration: 0.5,
              ease: 'easeOut'
            }}
            className="absolute inset-0 flex items-center justify-center text-center">
            
            <h3 className="font-display text-3xl md:text-4xl font-bold leading-tight text-transparent bg-clip-text bg-gradient-to-br from-pink-300 to-purple-400 px-4">
              "{reasons[currentIndex]}"
            </h3>
          </motion.div>
        </AnimatePresence>
      </div>

      <FadeIn delay={0.4} className="mt-12 flex flex-col items-center gap-8">
        <div className="flex gap-2">
          {reasons.map((_, idx) =>
          <div
            key={idx}
            className={`h-1.5 rounded-full transition-all duration-500 ${idx === currentIndex ? 'w-8 bg-pink-500' : 'w-2 bg-white/20'}`} />

          )}
        </div>

        <button
          onClick={handleNext}
          className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors active:scale-95"
          aria-label="Next reason">
          
          <ChevronRight size={32} />
        </button>
      </FadeIn>
    </div>);

}