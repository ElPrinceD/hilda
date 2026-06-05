import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingHearts, MusicToggle } from './src/components/Shared';
import { Opening } from './src/components/Opening';
import { TopPerson } from './src/components/TopPerson';
import { YearInReview } from './src/components/YearInReview';
import { DataInsights } from './src/components/DataInsights';
import { ListeningHabits } from './src/components/ListeningHabits';
import { Reasons } from './src/components/Reasons';
import { FinalBuildUp } from './src/components/FinalBuildUp';
import { FinalReveal } from './src/components/FinalReveal';
// For Magic Patterns routing/screen preview
import { useScreenInit } from './useScreenInit';
export function App() {
  const screenInit = useScreenInit();
  // Flow states:
  // 0 = Opening
  // 1 = Scrollable Journey
  // 2 = Final Build Up
  // 3 = Final Reveal
  const [step, setStep] = useState<number>(screenInit?.step ?? 0);
  // Scroll to top when entering the scrollable journey
  useEffect(() => {
    if (step === 1) {
      window.scrollTo(0, 0);
    }
  }, [step]);
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white font-sans overflow-x-hidden selection:bg-pink-500/30">
      <MusicToggle />
      <FloatingHearts />

      <AnimatePresence mode="wait">
        {step === 0 &&
        <motion.div
          key="opening"
          exit={{
            opacity: 0,
            y: -50
          }}
          transition={{
            duration: 0.8,
            ease: 'easeInOut'
          }}>
          
            <Opening onStart={() => setStep(1)} />
          </motion.div>
        }

        {step === 1 &&
        <motion.div
          key="journey"
          initial={{
            opacity: 0,
            y: 50
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.8,
            ease: 'easeInOut'
          }}
          className="pb-32" // padding for the transition button
        >
            <TopPerson />
            <YearInReview />
            <DataInsights />
            <ListeningHabits />
            <Reasons />

            {/* Transition to Final Build Up */}
            <div className="flex justify-center mt-24 px-6 relative z-10">
              <motion.button
              initial={{
                opacity: 0
              }}
              whileInView={{
                opacity: 1
              }}
              viewport={{
                once: true
              }}
              whileHover={{
                scale: 1.05
              }}
              whileTap={{
                scale: 0.95
              }}
              onClick={() => {
                window.scrollTo(0, 0);
                setStep(2);
              }}
              className="bg-white/10 backdrop-blur-md border border-white/20 text-white font-medium py-4 px-8 rounded-full shadow-lg hover:bg-white/20 transition-all">
              
                Continue to Final Results
              </motion.button>
            </div>
          </motion.div>
        }

        {step === 2 &&
        <motion.div
          key="buildup"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0,
            scale: 1.1
          }}
          transition={{
            duration: 1
          }}>
          
            <FinalBuildUp onComplete={() => setStep(3)} />
          </motion.div>
        }

        {step === 3 &&
        <motion.div
          key="reveal"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 1.5
          }}>
          
            <FinalReveal />
          </motion.div>
        }
      </AnimatePresence>
    </div>);

}