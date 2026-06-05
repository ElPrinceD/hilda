import React from 'react';
import { motion } from 'framer-motion';
import { config } from '../data/wrappedConfig';
import { FadeIn, AnimatedCounter } from './Shared';
export function DataInsights() {
  return (
    <div className="min-h-screen py-24 px-6 flex flex-col justify-center max-w-md mx-auto relative z-10">
      <FadeIn>
        <h2 className="font-display text-4xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          {config.dataInsights.sectionTitle}
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 gap-6">
        {config.dataInsights.stats.map((stat, index) =>
        <FadeIn key={index} delay={index * 0.1}>
            <div className="bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden">
              {/* Background decorative element */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-pink-500/20 rounded-full blur-2xl"></div>

              <p className="text-white/70 font-medium mb-3 relative z-10">
                {stat.label}
              </p>

              <div className="font-display text-5xl font-bold text-white relative z-10">
                {typeof stat.value === 'number' ?
              <AnimatedCounter
                value={stat.value}
                suffix={stat.type === 'percent' ? '%' : ''} /> :


              <span>{stat.value}</span>
              }
              </div>

              {/* Progress bar for percentages */}
              {stat.type === 'percent' && typeof stat.value === 'number' &&
            <div className="w-full h-2 bg-white/10 rounded-full mt-6 overflow-hidden relative z-10">
                  <motion.div
                className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
                initial={{
                  width: 0
                }}
                whileInView={{
                  width: `${stat.value}%`
                }}
                viewport={{
                  once: true,
                  margin: '-50px'
                }}
                transition={{
                  duration: 1.5,
                  delay: 0.5,
                  ease: 'easeOut'
                }} />
              
                </div>
            }
            </div>
          </FadeIn>
        )}
      </div>
    </div>);

}