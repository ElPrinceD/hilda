import React from 'react';
import { motion } from 'framer-motion';
import { config } from '../data/wrappedConfig';
export function Opening({ onStart }: {onStart: () => void;}) {
  return (
    <div className="min-h-[100dvh] flex flex-col items-center justify-center p-6 relative z-10">
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.9
        }}
        animate={{
          opacity: 1,
          scale: 1
        }}
        transition={{
          duration: 1,
          ease: 'easeOut'
        }}
        className="text-center max-w-md">
        
        <motion.div
          animate={{
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="mb-6 inline-block">
          
          <span className="text-6xl">✨</span>
        </motion.div>

        <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-br from-pink-400 via-purple-400 to-amber-400 text-transparent bg-clip-text leading-tight">
          {config.opening.title}
        </h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.5,
            duration: 0.8
          }}
          className="text-lg text-white/70 mb-12 font-sans leading-relaxed">
          
          {config.opening.subtext}
        </motion.p>

        <motion.button
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 1,
            duration: 0.8
          }}
          whileHover={{
            scale: 1.05
          }}
          whileTap={{
            scale: 0.95
          }}
          onClick={onStart}
          className="bg-white text-black font-semibold py-4 px-8 rounded-full text-lg shadow-[0_0_40px_rgba(236,72,153,0.4)] hover:shadow-[0_0_60px_rgba(236,72,153,0.6)] transition-shadow">
          
          {config.opening.buttonText}
        </motion.button>
      </motion.div>
    </div>);

}