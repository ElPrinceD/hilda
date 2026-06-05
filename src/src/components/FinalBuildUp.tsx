import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { config } from '../data/wrappedConfig';
export function FinalBuildUp({ onComplete }: {onComplete: () => void;}) {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, {
    once: true,
    margin: '-100px'
  });
  const lines = config.finalBuildUp.lines;
  useEffect(() => {
    if (!inView) return;
    // Reveal lines one by one with a delay
    const interval = setInterval(() => {
      setVisibleLines((prev) => {
        if (prev < lines.length) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 2000); // 2 seconds per line for dramatic effect
    return () => clearInterval(interval);
  }, [inView, lines.length]);
  const isComplete = visibleLines === lines.length;
  return (
    <div
      ref={ref}
      className="min-h-[100dvh] flex flex-col items-center justify-center p-6 relative z-20 bg-[#0a0a0f]">
      
      <div className="max-w-md w-full space-y-8 text-center">
        {lines.map((line, index) =>
        <motion.p
          key={index}
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity:
            index < visibleLines ?
            index === lines.length - 1 ?
            1 :
            0.5 :
            0,
            y: index < visibleLines ? 0 : 20,
            scale:
            index === lines.length - 1 && index < visibleLines ? 1.1 : 1
          }}
          transition={{
            duration: 1.5,
            ease: 'easeOut'
          }}
          className={`font-display ${index === lines.length - 1 ? 'text-4xl text-pink-400 font-bold mt-12' : 'text-xl text-white'}`}>
          
            {line}
          </motion.p>
        )}

        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: isComplete ? 1 : 0
          }}
          transition={{
            duration: 1,
            delay: 1
          }}
          className="pt-16">
          
          <button
            onClick={onComplete}
            disabled={!isComplete}
            className="bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-4 px-10 rounded-full text-xl shadow-[0_0_40px_rgba(236,72,153,0.5)] hover:shadow-[0_0_60px_rgba(236,72,153,0.7)] transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed">
            
            {config.finalBuildUp.buttonText}
          </button>
        </motion.div>
      </div>
    </div>);

}