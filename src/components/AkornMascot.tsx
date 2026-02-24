/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

export type MascotState = 'idle' | 'happy' | 'thinking' | 'launch';

interface AkornMascotProps {
  state: MascotState;
  imageUrl?: string | null;
}

/**
 * AkornMascot: A lightweight SVG-based sprite component with support for AI-generated images.
 * Optimized for low-memory devices by using a single SVG with multiple symbols.
 */
export const AkornMascot: React.FC<AkornMascotProps> = ({ state, imageUrl }) => {
  // Animation variants for the container
  const containerVariants = {
    idle: { 
      y: [0, -4, 0],
      transition: { repeat: Infinity, duration: 2, ease: "linear" }
    },
    happy: { 
      y: [0, -20, 0],
      scale: 1.1,
      transition: { 
        y: { duration: 0.4, ease: "easeOut" },
        scale: { type: 'spring', stiffness: 400, damping: 10 }
      }
    },
    thinking: { 
      scale: 0.95,
      opacity: 0.8,
      transition: { duration: 0.3 }
    },
    launch: {
      scale: 1.2,
      rotate: [0, -5, 5, 0],
      transition: { duration: 0.2 }
    }
  } as any;

  return (
    <motion.div 
      className="fixed bottom-8 right-8 z-50 flex flex-col items-center pointer-events-none"
      variants={containerVariants}
      animate={state}
    >
      <div className="relative w-28 h-28">
        {/* Ambient Glow */}
        <div className="absolute inset-0 bg-emerald-500/10 rounded-full blur-2xl" />
        
        {imageUrl ? (
          <motion.img 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            src={imageUrl} 
            alt="Akorn Mascot"
            className="w-full h-full object-contain drop-shadow-2xl"
            referrerPolicy="no-referrer"
          />
        ) : (
          /* SVG Sprite Sheet Fallback */
          <svg 
            viewBox="0 0 100 100" 
            className="w-full h-full drop-shadow-2xl"
            xmlns="http://www.w3.org/2000/svg"
          >
          {/* Shared Definitions (Dreads, Tail, etc.) */}
          <defs>
            {/* Realistic Fur Gradients */}
            <radialGradient id="akornFace" cx="50%" cy="40%" r="60%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="40%" stopColor="#f59e0b" />
              <stop offset="80%" stopColor="#b45309" />
              <stop offset="100%" stopColor="#78350f" />
            </radialGradient>
            
            <linearGradient id="tracksuit" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="50%" stopColor="#f1f5f9" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>

            <linearGradient id="dreadBase" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#292524" />
              <stop offset="100%" stopColor="#0c0a09" />
            </linearGradient>

            {/* Advanced Fur Filter */}
            <filter id="realisticFur" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="4" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
            </filter>

            {/* Rim Lighting Effect */}
            <filter id="rimLight">
              <feGaussianBlur in="SourceAlpha" stdDeviation="1" result="blur" />
              <feOffset dx="-1" dy="-1" result="offset" />
              <feComposite in="SourceGraphic" in2="offset" operator="out" result="rim" />
              <feFlood floodColor="white" floodOpacity="0.5" result="color" />
              <feComposite in="color" in2="rim" operator="in" />
              <feMerge>
                <feMergeNode in="SourceGraphic" />
                <feMergeNode />
              </feMerge>
            </filter>

            <g id="detailedDreads">
              {/* Jonathan Davis style: thin, messy, textured dreads */}
              <path d="M32 5 Q 25 20 28 45" stroke="url(#dreadBase)" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <path d="M38 2 Q 35 25 40 50" stroke="#1c1917" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M45 0 Q 48 30 46 55" stroke="url(#dreadBase)" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <path d="M55 0 Q 52 30 54 55" stroke="#1c1917" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              <path d="M62 2 Q 65 25 60 50" stroke="url(#dreadBase)" strokeWidth="3" fill="none" strokeLinecap="round" />
              <path d="M68 5 Q 75 20 72 45" stroke="#1c1917" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              {/* Individual hair strands for realism */}
              <path d="M30 10 Q 22 25 25 40" stroke="#44403c" strokeWidth="0.5" fill="none" opacity="0.4" />
              <path d="M70 10 Q 78 25 75 40" stroke="#44403c" strokeWidth="0.5" fill="none" opacity="0.4" />
            </g>

            <g id="realisticEyes">
              {/* Complex Anime Eye Structure */}
              <ellipse cx="0" cy="0" rx="7" ry="10" fill="#0c0a09" />
              {/* Iris with gradient and texture */}
              <ellipse cx="0" cy="2" rx="5" ry="7" fill="#065f46" />
              <ellipse cx="0" cy="2" rx="4" ry="6" fill="#10b981" opacity="0.4" />
              {/* Pupil */}
              <ellipse cx="0" cy="1" rx="2" ry="3" fill="black" />
              {/* Multi-layered highlights */}
              <circle cx="-3" cy="-4" r="3" fill="white" />
              <circle cx="2" cy="5" r="1.5" fill="white" opacity="0.6" />
              <circle cx="4" cy="-1" r="0.8" fill="white" opacity="0.3" />
            </g>
          </defs>

          {/* Frame: IDLE */}
          {state === 'idle' && (
            <g id="frame-idle">
              {/* Tail - Realistic Squirrel Tail with layered fur */}
              <g filter="url(#realisticFur)">
                <path d="M75 75 Q 115 50 90 10 Q 75 -5 60 20" stroke="#78350f" strokeWidth="20" fill="none" strokeLinecap="round" />
                <path d="M75 75 Q 115 50 90 10 Q 75 -5 60 20" stroke="#d97706" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.5" />
              </g>
              
              {/* Tracksuit Body (Akon style) */}
              <g filter="url(#rimLight)">
                <path d="M20 90 Q 50 110 80 90 L 75 55 Q 50 40 25 55 Z" fill="url(#tracksuit)" />
                {/* Fabric creases */}
                <path d="M30 65 Q 40 60 50 65" stroke="#94a3b8" strokeWidth="1" fill="none" opacity="0.3" />
                <path d="M70 65 Q 60 60 50 65" stroke="#94a3b8" strokeWidth="1" fill="none" opacity="0.3" />
                {/* Zipper and hoodie strings */}
                <path d="M50 55 L 50 100" stroke="#10b981" strokeWidth="2.5" />
                <path d="M42 58 Q 40 75 35 80" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
                <path d="M58 58 Q 60 75 65 80" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
              </g>

              {/* Head - Realistic hybrid */}
              <g filter="url(#realisticFur)">
                <circle cx="50" cy="45" r="32" fill="url(#akornFace)" />
                {/* Cat Ears with fur tufts */}
                <path d="M25 35 L 10 5 L 45 25 Z" fill="#78350f" />
                <path d="M75 35 L 90 5 L 55 25 Z" fill="#78350f" />
                <path d="M28 32 L 18 15 L 40 25 Z" fill="#f9a8d4" opacity="0.4" />
                <path d="M72 32 L 82 15 L 60 25 Z" fill="#f9a8d4" opacity="0.4" />
              </g>
              
              <use href="#detailedDreads" />
              
              {/* Eyes */}
              <g transform="translate(36, 45)">
                <use href="#realisticEyes" />
              </g>
              <g transform="translate(64, 45)">
                <use href="#realisticEyes" />
              </g>
              
              {/* Realistic Muzzle */}
              <circle cx="50" cy="58" r="10" fill="#fef3c7" opacity="0.3" />
              <path d="M48 55 L 52 55 L 50 58 Z" fill="#f472b6" />
              <path d="M45 62 Q 50 66 55 62" stroke="#1c1917" strokeWidth="1.5" fill="none" strokeLinecap="round" />
              
              {/* Whiskers */}
              <path d="M25 55 L 10 52" stroke="#1c1917" strokeWidth="0.5" opacity="0.2" />
              <path d="M75 55 L 90 52" stroke="#1c1917" strokeWidth="0.5" opacity="0.2" />
            </g>
          )}

          {/* Frame: HAPPY */}
          {state === 'happy' && (
            <g id="frame-happy">
              <g filter="url(#realisticFur)">
                <path d="M75 75 Q 120 40 95 0 Q 80 -10 65 15" stroke="#78350f" strokeWidth="22" fill="none" strokeLinecap="round" />
                <circle cx="50" cy="40" r="34" fill="url(#akornFace)" />
              </g>
              <path d="M15 85 Q 50 110 85 85 L 80 50 Q 50 35 20 50 Z" fill="url(#tracksuit)" filter="url(#rimLight)" />
              <use href="#detailedDreads" transform="translate(0, -5)" />
              {/* Happy Eyes */}
              <path d="M30 40 Q 38 30 46 40" stroke="#1c1917" strokeWidth="6" fill="none" strokeLinecap="round" />
              <path d="M54 40 Q 62 30 70 40" stroke="#1c1917" strokeWidth="6" fill="none" strokeLinecap="round" />
              {/* Cat Smile */}
              <path d="M42 55 Q 50 65 58 55" stroke="#1c1917" strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
          )}

          {/* Frame: THINKING */}
          {state === 'thinking' && (
            <g id="frame-thinking">
              <path d="M20 90 Q 50 110 80 90 L 75 55 Q 50 40 25 55 Z" fill="url(#tracksuit)" filter="url(#rimLight)" />
              <circle cx="50" cy="45" r="32" fill="url(#akornFace)" filter="url(#realisticFur)" />
              <use href="#detailedDreads" />
              {/* Thinking Eyes */}
              <g transform="translate(36, 40)">
                <ellipse cx="0" cy="0" rx="6" ry="9" fill="#0c0a09" />
                <circle cx="-2" cy="-3" r="2" fill="white" />
              </g>
              <g transform="translate(64, 40)">
                <ellipse cx="0" cy="0" rx="6" ry="9" fill="#0c0a09" />
                <circle cx="-2" cy="-3" r="2" fill="white" />
              </g>
              {/* Paw on chin */}
              <circle cx="50" cy="65" r="12" fill="#78350f" filter="url(#realisticFur)" />
              <path d="M44 65 Q 50 60 56 65" stroke="#f9a8d4" strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>
          )}

          {/* Frame: LAUNCH */}
          {state === 'launch' && (
            <g id="frame-launch">
              <path d="M20 90 Q 50 110 80 90 L 75 55 Q 50 40 25 55 Z" fill="url(#tracksuit)" filter="url(#rimLight)" />
              <circle cx="50" cy="45" r="32" fill="url(#akornFace)" filter="url(#realisticFur)" />
              <use href="#detailedDreads" />
              {/* Excited Eyes */}
              <g transform="translate(36, 42)">
                <circle cx="0" cy="0" r="8" fill="#0c0a09" />
                <circle cx="-2" cy="-3" r="3" fill="white" />
              </g>
              <g transform="translate(64, 42)">
                <circle cx="0" cy="0" r="8" fill="#0c0a09" />
                <circle cx="-2" cy="-3" r="3" fill="white" />
              </g>
              {/* Pointing Paw */}
              <path d="M80 65 L 100 50" stroke="#ffffff" strokeWidth="14" fill="none" strokeLinecap="round" filter="url(#rimLight)" />
              <path d="M95 50 L 100 50" stroke="#10b981" strokeWidth="6" fill="none" strokeLinecap="round" />
            </g>
          )}
        </svg>
        )}
      </div>

      {/* Label */}
      <motion.div 
        className="mt-2 px-3 py-1 bg-zinc-900/80 backdrop-blur-sm border border-zinc-700 rounded-md text-[10px] font-mono text-emerald-400 uppercase tracking-widest shadow-md"
        animate={{ opacity: state === 'thinking' ? 0.5 : 1 }}
      >
        Akorn
      </motion.div>
    </motion.div>
  );
};
