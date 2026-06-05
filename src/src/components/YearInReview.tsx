import React, { lazy } from 'react';
import { config } from '../data/wrappedConfig';
import { FadeIn } from './Shared';
export function YearInReview() {
  return (
    <div className="py-24 px-6 max-w-md mx-auto relative z-10">
      <FadeIn>
        <h2 className="font-display text-4xl font-bold mb-16 text-center">
          {config.yearInReview.sectionTitle}
        </h2>
      </FadeIn>

      <div className="space-y-16 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-pink-500/0 before:via-pink-500/50 before:to-purple-500/0">
        {config.yearInReview.moments.map((moment, index) =>
        <FadeIn
          key={index}
          delay={0.2}
          className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
          
            {/* Timeline Dot */}
            <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-[#0a0a0f] bg-pink-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 absolute left-0 md:left-1/2 -translate-x-1/2 z-10">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>

            {/* Content Card */}
            <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] ml-12 md:ml-0 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
              <div className="aspect-video w-full rounded-xl overflow-hidden mb-4 bg-white/10">
                <img
                src={moment.photoUrl}
                alt={moment.title}
                className="w-full h-full object-cover"
                loading="lazy" />
              
              </div>
              <span className="text-pink-400 font-medium text-sm tracking-wider uppercase mb-2 block">
                {moment.date}
              </span>
              <h3 className="font-display text-xl font-bold mb-2 text-white">
                {moment.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {moment.description}
              </p>
            </div>
          </FadeIn>
        )}
      </div>
    </div>);

}