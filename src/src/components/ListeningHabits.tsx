import React from 'react';
import { config } from '../data/wrappedConfig';
import { FadeIn, WaveBars } from './Shared';
export function ListeningHabits() {
  return (
    <div className="min-h-screen py-24 px-6 flex flex-col justify-center max-w-md mx-auto relative z-10">
      <FadeIn>
        <h2 className="font-display text-4xl font-bold mb-12 text-center">
          {config.listeningHabits.sectionTitle}
        </h2>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="bg-[#181818] rounded-3xl p-6 shadow-2xl border border-white/5">
          <div className="aspect-square w-full rounded-2xl overflow-hidden mb-8 relative shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <img
              src={config.listeningHabits.coverPhotoUrl}
              alt="Cover"
              className="w-full h-full object-cover" />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
              <WaveBars />
            </div>
          </div>

          <div className="space-y-6">
            {config.listeningHabits.stats.map((stat, index) =>
            <div
              key={index}
              className="flex justify-between items-end border-b border-white/10 pb-3 last:border-0 last:pb-0">
              
                <span className="text-white/60 text-sm font-medium uppercase tracking-wider">
                  {stat.label}
                </span>
                <span className="font-display text-xl font-bold text-white text-right ml-4">
                  {stat.value}
                </span>
              </div>
            )}
          </div>
        </div>
      </FadeIn>
    </div>);

}