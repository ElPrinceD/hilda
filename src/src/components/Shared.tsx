import React, { useEffect, useState, useRef, createElement } from 'react';
import { motion, useInView, useSpring, useTransform } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';
import { config } from '../data/wrappedConfig';
// --- ANIMATED COUNTER ---
export function AnimatedCounter({
  value,
  suffix = ''



}: {value: number;suffix?: string;}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, {
    once: true,
    margin: '-50px'
  });
  const spring = useSpring(0, {
    duration: 2000,
    bounce: 0
  });
  const display = useTransform(
    spring,
    (current) => Math.round(current) + suffix
  );
  useEffect(() => {
    if (inView) {
      spring.set(value);
    }
  }, [inView, spring, value]);
  return <motion.span ref={ref}>{display}</motion.span>;
}
// --- FADE IN WRAPPER ---
export function FadeIn({
  children,
  delay = 0,
  className = ''




}: {children: React.ReactNode;delay?: number;className?: string;}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        margin: '-50px'
      }}
      transition={{
        duration: 0.7,
        delay,
        ease: 'easeOut'
      }}
      className={className}>
      
      {children}
    </motion.div>);

}
// --- WAVE BARS (Equalizer) ---
export function WaveBars() {
  return (
    <div className="flex items-end justify-center gap-1 h-12">
      {[...Array(5)].map((_, i) =>
      <motion.div
        key={i}
        className="w-2 bg-gradient-to-t from-pink-500 to-purple-500 rounded-full"
        animate={{
          height: ['20%', '100%', '40%', '80%', '20%']
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: i * 0.15
        }} />

      )}
    </div>);

}
// --- MUSIC TOGGLE (plays a YouTube video silently in the background) ---
export function MusicToggle() {
  const [isMuted, setIsMuted] = useState(true);
  const playerRef = useRef<any>(null);
  useEffect(() => {
    if (!config.theme.youtubeId) return;
    const w = window as any;
    // Load the YouTube IFrame API once.
    if (!w.YT || !w.YT.Player) {
      const existing = document.getElementById('yt-iframe-api');
      if (!existing) {
        const tag = document.createElement('script');
        tag.id = 'yt-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        document.body.appendChild(tag);
      }
    }
    const createPlayer = () => {
      playerRef.current = new w.YT.Player('yt-bg-player', {
        videoId: config.theme.youtubeId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          loop: 1,
          playlist: config.theme.youtubeId,
          modestbranding: 1,
          playsinline: 1
        },
        events: {
          onReady: (e: any) => {
            // Autoplay is only allowed while muted.
            e.target.mute();
            e.target.playVideo();
          }
        }
      });
    };
    if (w.YT && w.YT.Player) {
      createPlayer();
    } else {
      w.onYouTubeIframeAPIReady = createPlayer;
    }
    // Turn the sound on at the first tap/click anywhere.
    const unmuteOnInteraction = () => {
      const p = playerRef.current;
      if (p && p.unMute) {
        p.unMute();
        p.setVolume(60);
        p.playVideo();
        setIsMuted(false);
      }
      document.removeEventListener('pointerdown', unmuteOnInteraction);
      document.removeEventListener('keydown', unmuteOnInteraction);
      document.removeEventListener('touchstart', unmuteOnInteraction);
    };
    document.addEventListener('pointerdown', unmuteOnInteraction);
    document.addEventListener('keydown', unmuteOnInteraction);
    document.addEventListener('touchstart', unmuteOnInteraction);
    return () => {
      document.removeEventListener('pointerdown', unmuteOnInteraction);
      document.removeEventListener('keydown', unmuteOnInteraction);
      document.removeEventListener('touchstart', unmuteOnInteraction);
    };
  }, []);
  const toggleMute = () => {
    const p = playerRef.current;
    if (!p) return;
    if (isMuted) {
      p.unMute();
      p.setVolume(60);
      p.playVideo();
      setIsMuted(false);
    } else {
      p.mute();
      setIsMuted(true);
    }
  };
  if (!config.theme.youtubeId) return null;
  return (
    <>
      {/* Hidden background player — audio only */}
      <div className="fixed -bottom-px -right-px w-px h-px overflow-hidden opacity-0 pointer-events-none -z-10">
        <div id="yt-bg-player" />
      </div>

      <button
        onClick={toggleMute}
        className="fixed top-6 right-6 z-50 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 shadow-lg hover:bg-white/20 transition-colors"
        aria-label={isMuted ? 'Unmute music' : 'Mute music'}>
        
        {isMuted ? <VolumeX size={20} /> : <Music size={20} />}
      </button>
    </>);

}
// --- FLOATING HEARTS BACKGROUND ---
export function FloatingHearts() {
  const [hearts, setHearts] = useState<
    {
      id: number;
      left: string;
      delay: number;
      duration: number;
      size: number;
    }[]>(
    []);
  useEffect(() => {
    const newHearts = Array.from({
      length: 15
    }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 5,
      duration: 10 + Math.random() * 10,
      size: 10 + Math.random() * 20
    }));
    setHearts(newHearts);
  }, []);
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-30">
      {hearts.map((heart) =>
      <motion.div
        key={heart.id}
        className="absolute bottom-[-50px] text-pink-500/40"
        style={{
          left: heart.left,
          fontSize: heart.size
        }}
        animate={{
          y: ['0vh', '-120vh'],
          x: ['0px', `${Math.sin(heart.id) * 50}px`, '0px'],
          rotate: [0, 180, 360]
        }}
        transition={{
          y: {
            duration: heart.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: heart.delay
          },
          x: {
            duration: heart.duration / 2,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: heart.delay
          },
          rotate: {
            duration: heart.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: heart.delay
          }
        }}>
        
          ❤️
        </motion.div>
      )}
    </div>);

}