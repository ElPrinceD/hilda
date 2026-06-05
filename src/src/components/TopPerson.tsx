import React from 'react';
import { motion } from 'framer-motion';
import { config } from '../data/wrappedConfig';
import { FadeIn } from './Shared';
export function TopPerson() {
  return (
    <div className="min-h-screen py-24 px-6 flex flex-col justify-center max-w-md mx-auto relative z-10">
      <FadeIn>
        <h2 className="font-display text-4xl font-bold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">
          {config.topPerson.sectionTitle}
        </h2>
      </FadeIn>

      <div className="space-y-4">
        {config.topPerson.stats.map((stat, index) =>
        <FadeIn key={index} delay={index * 0.15}>
            <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-5 flex items-center gap-4 shadow-xl">
              <div className="bg-amber-500/20 w-12 h-12 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
                🥇
              </div>
              <div className="flex-1">
                <p className="text-sm text-white/60 font-medium mb-1">
                  {stat.label}
                </p>
                <p className="font-display text-xl font-bold text-white">
                  {stat.value}
                </p>
              </div>
            </div>
          </FadeIn>
        )}
      </div>
    </div>);

}