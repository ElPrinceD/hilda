import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { config } from '../data/wrappedConfig';
export function FinalReveal() {
  const [accepted, setAccepted] = useState(false);
  const handleAccept = () => {
    setAccepted(true);
    // Trigger massive confetti burst
    const duration = 3000;
    const end = Date.now() + duration;
    const frame = () => {
      confetti({
        particleCount: 5,
        angle: 60,
        spread: 55,
        origin: {
          x: 0
        },
        colors: ['#ec4899', '#a855f7', '#f59e0b', '#ffffff']
      });
      confetti({
        particleCount: 5,
        angle: 120,
        spread: 55,
        origin: {
          x: 1
        },
        colors: ['#ec4899', '#a855f7', '#f59e0b', '#ffffff']
      });
      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6 relative z-30 bg-[#0a0a0f] overflow-hidden">
      {/* Dynamic background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(236,72,153,0.15)_0%,transparent_70%)]" />

      <AnimatePresence mode="wait">
        {!accepted ?
        <motion.div
          key="question"
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          exit={{
            opacity: 0,
            scale: 1.1,
            filter: 'blur(10px)'
          }}
          transition={{
            duration: 1
          }}
          className="text-center max-w-md w-full z-10">
          
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-pink-200 leading-tight">
              {config.finalReveal.title}
            </h1>
            <p className="text-xl text-pink-300/80 mb-16 font-medium">
              {config.finalReveal.subtitle}
            </p>

            <div className="flex flex-col gap-4">
              <motion.button
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              onClick={handleAccept}
              className="w-full bg-white text-pink-600 font-bold py-5 px-8 rounded-2xl text-xl shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              
                {config.finalReveal.buttonYes1}
              </motion.button>

              <motion.button
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              onClick={handleAccept}
              className="w-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold py-5 px-8 rounded-2xl text-xl shadow-[0_0_30px_rgba(236,72,153,0.4)]">
              
                {config.finalReveal.buttonYes2}
              </motion.button>
            </div>
          </motion.div> :

        <motion.div
          key="success"
          initial={{
            opacity: 0,
            y: 50
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.5
          }}
          className="text-center z-10">
          
            <motion.div
            animate={{
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
            className="text-8xl mb-8">
            
              ❤️
            </motion.div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-white">
              {config.finalReveal.successMessage}
            </h2>
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}