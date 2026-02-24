/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Camera, Image as ImageIcon, Check, ChevronRight, Gamepad2, MessageSquare, Sparkles, Loader2 } from 'lucide-react';
import { AkornMascot, MascotState } from './AkornMascot';
import { generateMascotImage } from '../services/mascotService';

interface SetupWizardProps {
  onComplete: (userData: { name: string; avatar: string; mascotImage: string | null }) => void;
}

const AVATARS = [
  'https://picsum.photos/seed/aya1/200/200',
  'https://picsum.photos/seed/aya2/200/200',
  'https://picsum.photos/seed/aya3/200/200',
  'https://picsum.photos/seed/aya4/200/200',
];

const ControllerHint = ({ label, glyph }: { label: string; glyph: string }) => (
  <div className="flex items-center gap-2 text-zinc-500">
    <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center text-[10px] font-bold text-zinc-300 border border-zinc-700 shadow-sm">
      {glyph}
    </div>
    <span className="text-[10px] uppercase font-bold tracking-widest">{label}</span>
  </div>
);

export const SetupWizard: React.FC<SetupWizardProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(AVATARS[0]);
  const [isCustomImage, setIsCustomImage] = useState(false);
  const [mascotState, setMascotState] = useState<MascotState>('idle');
  const [mascotImageUrl, setMascotImageUrl] = useState<string | null>(null);
  const [isGeneratingMascot, setIsGeneratingMascot] = useState(false);

  const nextStep = () => {
    setStep((s) => s + 1);
    setMascotState('happy');
    setTimeout(() => setMascotState('idle'), 1000);
  };

  const handleComplete = () => {
    setMascotState('launch');
    setTimeout(() => {
      onComplete({ name: name || 'Aya', avatar: selectedAvatar, mascotImage: mascotImageUrl });
    }, 500);
  };

  const handleGenerateMascot = async () => {
    setIsGeneratingMascot(true);
    setMascotState('thinking');
    const url = await generateMascotImage();
    if (url) {
      setMascotImageUrl(url);
      setMascotState('happy');
    } else {
      setMascotState('idle');
    }
    setIsGeneratingMascot(false);
  };

  // Controller support for the wizard
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (step === 0) nextStep();
        else if (step === 1 && name.length > 0) nextStep();
        else if (step === 2) nextStep();
        else if (step === 3) handleComplete();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [step, name, selectedAvatar]);

  const getMascotMessage = () => {
    switch(step) {
      case 0: return "Yo! I'm Akorn. Let's get your shell ready!";
      case 1: return "First, what should I call you?";
      case 2: return "Looking good! Now, pick your style.";
      case 3: return "I can upgrade my look with AI! Want to see?";
      case 4: return "Perfect! You're ready to enter the shell.";
      default: return "";
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-[#0a0a0a] flex items-center justify-center p-8 overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 bg-radial-gradient from-emerald-900/20 to-transparent opacity-50 pointer-events-none" />
      
      {/* Akorn Guide */}
      <div className="absolute top-1/2 -translate-y-1/2 right-12 w-64 flex flex-col items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.9 }}
            className="mb-6 p-4 bg-zinc-900 border border-zinc-800 rounded-2xl relative shadow-2xl"
          >
            <div className="absolute -bottom-2 right-1/2 translate-x-1/2 w-4 h-4 bg-zinc-900 border-b border-r border-zinc-800 rotate-45" />
            <p className="text-xs font-bold text-emerald-400 text-center uppercase tracking-tight leading-tight">
              {getMascotMessage()}
            </p>
          </motion.div>
        </AnimatePresence>
        <div className="relative scale-125">
          <AkornMascot state={mascotState} imageUrl={mascotImageUrl} />
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="step0"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="max-w-xl text-center pr-64"
          >
            <div className="w-20 h-20 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/20 mx-auto mb-8">
              <Gamepad2 className="text-black w-10 h-10" />
            </div>
            <h1 className="text-5xl font-black tracking-tighter uppercase italic mb-4">AyaShell Setup</h1>
            <p className="text-zinc-400 text-lg mb-12">Initialize your profile for the ultimate retro experience.</p>
            <button 
              onClick={nextStep}
              className="px-10 py-4 bg-emerald-500 text-black font-black rounded-xl flex items-center gap-4 mx-auto hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 group"
            >
              INITIALIZE
              <div className="w-6 h-6 rounded bg-black/20 flex items-center justify-center text-[10px] font-bold text-black border border-black/10">A</div>
            </button>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="max-w-md w-full pr-64"
          >
            <h2 className="text-3xl font-bold mb-2 tracking-tight uppercase italic">Identity</h2>
            <p className="text-zinc-500 mb-8 text-sm">Enter your gamer tag.</p>
            
            <div className="relative mb-10">
              <User className="absolute left-5 top-1/2 -translate-y-1/2 text-emerald-500 w-5 h-5" />
              <input 
                autoFocus
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name..."
                className="w-full bg-zinc-900 border-2 border-zinc-800 rounded-xl py-5 pl-14 pr-5 text-xl font-bold focus:border-emerald-500 outline-none transition-all placeholder:text-zinc-700"
              />
            </div>

            <button 
              disabled={!name}
              onClick={nextStep}
              className="w-full py-4 bg-emerald-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-black font-black rounded-xl flex items-center justify-center gap-4 hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
            >
              NEXT
              <div className="w-6 h-6 rounded bg-black/20 flex items-center justify-center text-[10px] font-bold text-black border border-black/10">A</div>
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="max-w-xl w-full pr-64"
          >
            <h2 className="text-3xl font-bold mb-2 tracking-tight uppercase italic">Visuals</h2>
            <p className="text-zinc-500 mb-8 text-sm">Select your profile appearance.</p>
            
            <div className="grid grid-cols-4 gap-4 mb-10">
              {AVATARS.map((url, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setSelectedAvatar(url);
                    setIsCustomImage(false);
                  }}
                  className={`relative aspect-square rounded-2xl overflow-hidden border-4 transition-all ${selectedAvatar === url && !isCustomImage ? 'border-emerald-500 scale-105 shadow-2xl shadow-emerald-500/20' : 'border-zinc-800 opacity-50 hover:opacity-100'}`}
                >
                  <img src={url} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  {selectedAvatar === url && !isCustomImage && (
                    <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                      <Check className="text-white w-8 h-8" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="flex gap-4 mb-10">
              <button className="flex-1 p-4 bg-zinc-900 border-2 border-zinc-800 rounded-xl flex flex-col items-center gap-2 hover:border-emerald-500/50 transition-all group">
                <Camera className="w-6 h-6 text-zinc-500 group-hover:text-emerald-500" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Photo</span>
              </button>
              <button className="flex-1 p-4 bg-zinc-900 border-2 border-zinc-800 rounded-xl flex flex-col items-center gap-2 hover:border-emerald-500/50 transition-all group">
                <ImageIcon className="w-6 h-6 text-zinc-500 group-hover:text-emerald-500" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Upload</span>
              </button>
            </div>

            <button 
              onClick={nextStep}
              className="w-full py-4 bg-emerald-500 text-black font-black rounded-xl flex items-center justify-center gap-4 hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
            >
              CONFIRM
              <div className="w-6 h-6 rounded bg-black/20 flex items-center justify-center text-[10px] font-bold text-black border border-black/10">A</div>
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="max-w-xl w-full pr-64"
          >
            <h2 className="text-3xl font-bold mb-2 tracking-tight uppercase italic">Mascot Upgrade</h2>
            <p className="text-zinc-500 mb-8 text-sm">Use Gemini to generate a high-quality realistic anime mascot.</p>
            
            <div className="bg-zinc-900 border-2 border-zinc-800 rounded-3xl p-8 mb-10 flex flex-col items-center gap-6">
              <div className="w-48 h-48 bg-black/40 rounded-2xl border border-white/5 flex items-center justify-center overflow-hidden shadow-inner relative">
                {mascotImageUrl ? (
                  <img src={mascotImageUrl} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                ) : (
                  <div className="flex flex-col items-center gap-4 text-zinc-600">
                    <Sparkles className="w-12 h-12 opacity-20" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">No AI Image Yet</span>
                  </div>
                )}
                {isGeneratingMascot && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
                    <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
                    <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Generating...</span>
                  </div>
                )}
              </div>

              <button 
                disabled={isGeneratingMascot}
                onClick={handleGenerateMascot}
                className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded-xl flex items-center gap-3 transition-all border border-white/5"
              >
                <Sparkles className="w-4 h-4 text-emerald-500" />
                {mascotImageUrl ? 'REGENERATE MASCOT' : 'GENERATE WITH AI'}
              </button>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={nextStep}
                className="flex-1 py-4 bg-emerald-500 text-black font-black rounded-xl flex items-center justify-center gap-4 hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
              >
                {mascotImageUrl ? 'CONTINUE' : 'SKIP UPGRADE'}
                <div className="w-6 h-6 rounded bg-black/20 flex items-center justify-center text-[10px] font-bold text-black border border-black/10">A</div>
              </button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md text-center pr-64"
          >
            <div className="relative w-40 h-40 mx-auto mb-8">
              <img 
                src={selectedAvatar} 
                className="w-full h-full object-cover rounded-[2.5rem] border-4 border-emerald-500 shadow-2xl shadow-emerald-500/40" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center shadow-xl">
                <Check className="text-black w-6 h-6" />
              </div>
            </div>
            
            <h2 className="text-4xl font-black tracking-tighter uppercase italic mb-2">READY, {name}!</h2>
            <p className="text-zinc-400 text-sm mb-10">System optimization complete.</p>
            
            <button 
              onClick={handleComplete}
              className="px-10 py-4 bg-emerald-500 text-black font-black rounded-xl flex items-center gap-4 mx-auto hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20"
            >
              ENTER
              <div className="w-6 h-6 rounded bg-black/20 flex items-center justify-center text-[10px] font-bold text-black border border-black/10">A</div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Controller Hints Footer */}
      <div className="absolute bottom-12 left-12 flex gap-8">
        <ControllerHint glyph="A" label="Continue" />
        <ControllerHint glyph="B" label="Back" />
      </div>

      {/* Progress Indicator */}
      <div className="absolute bottom-12 right-12 flex gap-3">
        {[0, 1, 2, 3, 4].map((i) => (
          <div 
            key={i} 
            className={`h-1.5 rounded-full transition-all duration-500 ${step === i ? 'w-12 bg-emerald-500' : 'w-3 bg-zinc-800'}`} 
          />
        ))}
      </div>
    </div>
  );
};
