/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Play, Info, Gamepad2, Cpu, HardDrive, User, X, Camera } from 'lucide-react';
import { AkornMascot, MascotState } from './components/AkornMascot';
import { SetupWizard } from './components/SetupWizard';

// --- Types ---

interface Game {
  id: string;
  title: string;
  packageName: string;
  description: string;
  icon: string;
  banner: string;
  developer: string;
  year: string;
  category: string;
  extension: string;
}

const MOCK_GAMES: Game[] = [
  {
    id: '1',
    title: 'The Legend of Zelda: The Minish Cap',
    packageName: 'com.retroarch',
    description: 'Link shrinks down to save the Picori in this classic GBA adventure.',
    icon: 'https://picsum.photos/seed/minish/400/225',
    banner: 'https://picsum.photos/seed/minish-bg/1280/720',
    developer: 'Capcom',
    year: '2004',
    category: 'GameBoy Advance',
    extension: 'gba'
  },
  {
    id: '2',
    title: 'Castlevania: Aria of Sorrow',
    packageName: 'com.retroarch',
    description: 'A classic GBA action-adventure game featuring Soma Cruz.',
    icon: 'https://picsum.photos/seed/aria/400/225',
    banner: 'https://picsum.photos/seed/aria-bg/1280/720',
    developer: 'Konami',
    year: '2003',
    category: 'GameBoy Advance',
    extension: 'gba'
  },
  {
    id: '3',
    title: 'Crisis Core: Final Fantasy VII',
    packageName: 'org.ppsspp.ppsspp',
    description: 'Action RPG prequel to Final Fantasy VII following Zack Fair.',
    icon: 'https://picsum.photos/seed/crisis/400/225',
    banner: 'https://picsum.photos/seed/crisis-bg/1280/720',
    developer: 'Square Enix',
    year: '2007',
    category: 'PlayStation Portable',
    extension: 'iso'
  },
  {
    id: '4',
    title: 'Pokémon Platinum',
    packageName: 'com.dsemu.drastic',
    description: 'The definitive Gen 4 Pokémon experience in the Sinnoh region.',
    icon: 'https://picsum.photos/seed/platinum/400/225',
    banner: 'https://picsum.photos/seed/platinum-bg/1280/720',
    developer: 'Game Freak',
    year: '2008',
    category: 'Nintendo DS',
    extension: 'nds'
  },
  {
    id: '5',
    title: 'Metroid Fusion',
    packageName: 'com.retroarch',
    description: 'Samus Aran faces the X Parasite on a research station.',
    icon: 'https://picsum.photos/seed/fusion/400/225',
    banner: 'https://picsum.photos/seed/fusion-bg/1280/720',
    developer: 'Nintendo',
    year: '2002',
    category: 'GameBoy Advance',
    extension: 'gba'
  },
  {
    id: '6',
    title: 'Mario Kart DS',
    packageName: 'com.dsemu.drastic',
    description: 'The best-selling racing game on the DS with iconic tracks.',
    icon: 'https://picsum.photos/seed/mkds/400/225',
    banner: 'https://picsum.photos/seed/mkds-bg/1280/720',
    developer: 'Nintendo',
    year: '2005',
    category: 'Nintendo DS',
    extension: 'nds'
  },
  {
    id: '7',
    title: 'Grand Theft Auto: Liberty City Stories',
    packageName: 'org.ppsspp.ppsspp',
    description: 'Open world action on the go in the iconic Liberty City.',
    icon: 'https://picsum.photos/seed/lcs/400/225',
    banner: 'https://picsum.photos/seed/lcs-bg/1280/720',
    developer: 'Rockstar Games',
    year: '2005',
    category: 'PlayStation Portable',
    extension: 'iso'
  },
  {
    id: '8',
    title: 'Final Fantasy Tactics: The War of the Lions',
    packageName: 'org.ppsspp.ppsspp',
    description: 'The definitive version of the classic tactical RPG.',
    icon: 'https://picsum.photos/seed/fft/400/225',
    banner: 'https://picsum.photos/seed/fft-bg/1280/720',
    developer: 'Square Enix',
    year: '2007',
    category: 'PlayStation Portable',
    extension: 'iso'
  }
];

const MOCK_NEWS = [
  {
    id: 'n1',
    title: 'New Intel x86 Optimizations for PS2 Emulation',
    summary: 'AyaShell team releases new driver patches for PowerVR SGX544, boosting performance by 15%.',
    image: 'https://picsum.photos/seed/news1/800/400',
    date: 'Today'
  },
  {
    id: 'n2',
    title: 'Community Spotlight: Best GBA Hidden Gems',
    summary: 'Check out these underrated classics that run perfectly on your device.',
    image: 'https://picsum.photos/seed/news2/800/400',
    date: 'Yesterday'
  },
  {
    id: 'n3',
    title: 'AyaShell v1.1 Roadmap Revealed',
    summary: 'Cloud saves, multiplayer lobbies, and enhanced mascot interactions coming soon.',
    image: 'https://picsum.photos/seed/news3/800/400',
    date: '2 days ago'
  }
];

// --- Components ---

export default function App() {
  const [isSetupComplete, setIsSetupComplete] = useState<boolean | null>(null);
  const [userProfile, setUserProfile] = useState({ name: 'Aya', avatar: 'https://picsum.photos/seed/aya1/200/200' });
  const [games] = useState<Game[]>(MOCK_GAMES);
  const [activeTab, setActiveTab] = useState<'home' | 'library' | 'store' | 'profile'>('home');
  const [focusedRow, setFocusedRow] = useState(0);
  const [focusedCol, setFocusedCol] = useState(0);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [mascotState, setMascotState] = useState<MascotState>('idle');
  const [mascotImageUrl, setMascotImageUrl] = useState<string | null>(null);
  const [emulatorMapping, setEmulatorMapping] = useState({
    gba: 'com.retroarch',
    nds: 'com.dsemu.drastic',
    iso: 'org.ppsspp.ppsspp',
    pbp: 'org.ppsspp.ppsspp'
  });
  
  const categories = activeTab === 'library' 
    ? Array.from(new Set(games.map(g => g.category)))
    : activeTab === 'home'
      ? ['Recommended for You', 'Your Favorites']
      : ['Featured', 'New Releases', 'Community Picks'];

  const gamesByCategory = categories.map(cat => 
    activeTab === 'library' 
      ? games.filter(g => g.category === cat)
      : games.slice(0, 4) // Simplified for home/store
  );

  // Handle Keyboard/Controller Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedGame || showSettings) {
        if (e.key === 'Escape' || e.key === 'Backspace' || e.key === 'b') {
          setSelectedGame(null);
          setShowSettings(false);
          setMascotState('idle');
        }
        return;
      }

      // Tab Switching (L1/R1 simulation or specific keys)
      if (e.key === 'q') {
        const tabs: ('home' | 'library' | 'store' | 'profile')[] = ['home', 'library', 'store', 'profile'];
        const currentIndex = tabs.indexOf(activeTab);
        setActiveTab(tabs[(currentIndex - 1 + tabs.length) % tabs.length]);
        setFocusedRow(0);
        setFocusedCol(0);
        return;
      }
      if (e.key === 'e') {
        const tabs: ('home' | 'library' | 'store' | 'profile')[] = ['home', 'library', 'store', 'profile'];
        const currentIndex = tabs.indexOf(activeTab);
        setActiveTab(tabs[(currentIndex + 1) % tabs.length]);
        setFocusedRow(0);
        setFocusedCol(0);
        return;
      }

      if (e.key === 'ArrowRight' || e.key === 'd') {
        setFocusedCol((prev) => Math.min(prev + 1, gamesByCategory[focusedRow].length - 1));
        setMascotState('happy');
      } else if (e.key === 'ArrowLeft' || e.key === 'a') {
        setFocusedCol((prev) => Math.max(prev - 1, 0));
        setMascotState('happy');
      } else if (e.key === 'ArrowDown' || e.key === 's') {
        const nextRow = Math.min(focusedRow + 1, categories.length - 1);
        setFocusedRow(nextRow);
        setFocusedCol(prev => Math.min(prev, gamesByCategory[nextRow].length - 1));
        setMascotState('thinking');
      } else if (e.key === 'ArrowUp' || e.key === 'w') {
        const nextRow = Math.max(focusedRow - 1, 0);
        setFocusedRow(nextRow);
        setFocusedCol(prev => Math.min(prev, gamesByCategory[nextRow].length - 1));
        setMascotState('thinking');
      } else if (e.key === 'Enter' || e.key === ' ') {
        setSelectedGame(gamesByCategory[focusedRow][focusedCol]);
        setMascotState('launch');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [focusedRow, focusedCol, gamesByCategory, selectedGame, showSettings, categories.length, activeTab]);

  // Auto-scroll logic
  const scrollRefs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const rowRef = scrollRefs.current[focusedRow];
    if (rowRef) {
      const element = rowRef.children[focusedCol] as HTMLElement;
      if (element) {
        rowRef.scrollTo({
          left: element.offsetLeft - 100,
          behavior: 'smooth'
        });
      }
    }
  }, [focusedRow, focusedCol]);

  const handleSetupComplete = (data: { name: string; avatar: string; mascotImage: string | null }) => {
    const { mascotImage, ...profile } = data;
    setUserProfile(profile);
    setMascotImageUrl(mascotImage);
    setIsSetupComplete(true);
    localStorage.setItem('ayashall_setup_complete', 'true');
    localStorage.setItem('ayashall_user_profile', JSON.stringify(profile));
    if (mascotImage) {
      localStorage.setItem('ayashall_mascot_image', mascotImage);
    }
  };

  // Check for first launch
  useEffect(() => {
    const savedSetup = localStorage.getItem('ayashall_setup_complete');
    const savedProfile = localStorage.getItem('ayashall_user_profile');
    const savedMascot = localStorage.getItem('ayashall_mascot_image');
    
    if (savedSetup === 'true') {
      setIsSetupComplete(true);
    } else {
      setIsSetupComplete(false);
    }

    if (savedProfile) {
      setUserProfile(JSON.parse(savedProfile));
    }

    if (savedMascot) {
      setMascotImageUrl(savedMascot);
    }
  }, []);

  if (isSetupComplete === null) return null; // Prevent flicker

  if (!isSetupComplete) {
    return <SetupWizard onComplete={handleSetupComplete} />;
  }

  return (
    <div className="fixed inset-0 bg-aya-bg text-aya-text font-sans overflow-hidden flex flex-col">
      {/* Dynamic Background Art (Steam Style) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={gamesByCategory[focusedRow]?.[focusedCol]?.banner}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.15 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={gamesByCategory[focusedRow]?.[focusedCol]?.banner} 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-aya-bg via-transparent to-aya-bg" />
        </motion.div>
      </AnimatePresence>

      {/* Top Navigation (ChromeOS/Steam Mix) */}
      <header className="h-20 px-12 flex justify-between items-center z-20 shrink-0 border-b border-white/5 bg-black/20 backdrop-blur-md">
        <div className="flex items-center gap-12">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Gamepad2 className="text-black w-5 h-5" />
            </div>
            <h1 className="text-lg font-black tracking-tighter uppercase italic">AyaShell</h1>
          </div>
          
          <nav className="flex gap-2">
            {['home', 'library', 'store', 'profile'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition-all ${
                  activeTab === tab 
                    ? 'bg-white text-black shadow-xl' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-xs font-black text-emerald-500 uppercase tracking-tighter">{userProfile.name}</span>
            <span className="text-[10px] font-mono text-zinc-500">10:11 AM</span>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-emerald-500/20 overflow-hidden">
            <img src={userProfile.avatar} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </header>

      {/* Main Content Area - Scrollable but constrained above the dock */}
      <div className="flex-1 relative overflow-hidden">
        <main className="absolute inset-0 z-10 overflow-y-auto scrollbar-hide">
          {activeTab === 'home' && (
            <div className="px-12 pt-8 space-y-12">
              {/* Hero Section */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative h-[450px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-3xl group cursor-pointer"
                onClick={() => setSelectedGame(games[0])}
              >
                <img src={games[0].banner} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-aya-bg via-transparent to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-aya-bg/80 via-transparent to-transparent" />
                
                <div className="absolute inset-0 p-16 flex flex-col justify-end">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="px-3 py-1 bg-aya-primary text-aya-bg text-[10px] font-black rounded uppercase tracking-widest">Recently Played</div>
                    <span className="text-aya-muted text-xs font-bold uppercase tracking-widest">Last played: 2 hours ago</span>
                  </div>
                  <h2 className="text-7xl font-black tracking-tighter uppercase italic mb-4 leading-none text-aya-text">{games[0].title}</h2>
                  <p className="text-xl text-aya-muted max-w-xl mb-8 line-clamp-2">{games[0].description}</p>
                  <div className="flex gap-4">
                    <button className="px-10 py-4 bg-aya-primary text-aya-bg font-black rounded-xl flex items-center gap-3 hover:scale-105 transition-transform">
                      <Play className="w-5 h-5 fill-current" />
                      RESUME
                    </button>
                    <button className="px-10 py-4 bg-aya-tile/80 backdrop-blur-md text-aya-text font-black rounded-xl border border-white/10 hover:scale-105 transition-transform">
                      DETAILS
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* News Section */}
              <section>
                <h2 className="text-sm font-black uppercase tracking-[0.2em] text-aya-muted mb-6">News & Updates</h2>
                <div className="grid grid-cols-3 gap-6">
                  {MOCK_NEWS.map((news) => (
                    <div key={news.id} className="bg-aya-tile/50 border border-white/5 rounded-3xl overflow-hidden group cursor-pointer hover:border-aya-primary/30 transition-all">
                      <div className="h-40 overflow-hidden">
                        <img src={news.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                      </div>
                      <div className="p-6">
                        <span className="text-[10px] font-black text-aya-secondary uppercase tracking-widest">{news.date}</span>
                        <h3 className="text-lg font-bold text-aya-text mt-2 leading-tight">{news.title}</h3>
                        <p className="text-xs text-aya-muted mt-3 line-clamp-2">{news.summary}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {activeTab === 'profile' ? (
            <div className="p-20 max-w-4xl mx-auto">
              <div className="flex items-center gap-12 mb-12">
                <div className="w-40 h-40 rounded-[3rem] border-4 border-emerald-500 overflow-hidden shadow-2xl">
                  <img src={userProfile.avatar} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h2 className="text-6xl font-black tracking-tighter uppercase italic mb-2">{userProfile.name}</h2>
                  <p className="text-emerald-500 font-mono uppercase tracking-widest text-sm">Level 42 • System Administrator</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="p-8 bg-zinc-900/50 border border-white/5 rounded-3xl">
                  <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-6">Playtime Stats</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">Total Hours</span>
                      <span className="text-emerald-400 font-mono">1,248h</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">Games Owned</span>
                      <span className="text-emerald-400 font-mono">156</span>
                    </div>
                  </div>
                </div>
                <div className="p-8 bg-zinc-900/50 border border-white/5 rounded-3xl">
                  <h3 className="text-xs font-black text-zinc-500 uppercase tracking-widest mb-6">System Info</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">OS Version</span>
                      <span className="text-emerald-400 font-mono">v1.0.4-Akorn</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">Hardware</span>
                      <span className="text-emerald-400 font-mono">Intel Atom Z2560</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="px-12 py-12">
              {categories.map((category, rowIndex) => (
                <div key={category} className="mb-12">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className={`text-sm font-black uppercase tracking-[0.2em] transition-colors ${focusedRow === rowIndex ? 'text-emerald-400' : 'text-zinc-600'}`}>
                      {category}
                    </h2>
                  </div>
                  <div 
                    ref={el => { scrollRefs.current[rowIndex] = el; }}
                    className="flex gap-6 overflow-x-hidden py-4"
                  >
                    {gamesByCategory[rowIndex].map((game, colIndex) => {
                      const isFocused = focusedRow === rowIndex && focusedCol === colIndex;
                      const isSelected = selectedGame?.id === game.id;
                      
                      return (
                        <motion.div
                          key={game.id}
                          layoutId={`game-card-${game.id}`}
                          animate={{ 
                            scale: isFocused ? 1.05 : 1,
                            borderColor: isFocused ? 'var(--color-aya-primary)' : 'rgba(255,255,255,0.05)',
                            y: isFocused ? -10 : 0,
                            zIndex: isFocused ? 20 : 1,
                            backgroundColor: isFocused ? 'var(--color-aya-focus)' : 'var(--color-aya-tile)'
                          }}
                          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                          className={`relative w-[420px] aspect-[16/9] rounded-2xl border-2 overflow-hidden flex-shrink-0 shadow-2xl cursor-pointer group`}
                          onClick={() => setSelectedGame(game)}
                        >
                          <motion.img 
                            layoutId={`game-image-${game.id}`}
                            src={game.icon} 
                            className="w-full h-full object-cover" 
                            referrerPolicy="no-referrer" 
                          />
                          
                          {/* Rich Metadata Overlay */}
                          <div className={`absolute inset-0 bg-gradient-to-t from-aya-bg via-transparent to-transparent transition-opacity duration-300 ${isFocused ? 'opacity-100' : 'opacity-80'}`} />
                          
                          <div className={`absolute inset-0 p-6 flex flex-col justify-end transition-transform duration-300 ${isFocused ? 'translate-y-0' : 'translate-y-2'}`}>
                            <div className="flex justify-between items-start mb-2">
                              <motion.h3 layoutId={`game-title-${game.id}`} className="font-black text-aya-text text-xl tracking-tight uppercase italic truncate max-w-[70%]">
                                {game.title}
                              </motion.h3>
                              <div className="flex flex-col items-end gap-1">
                                <span className="px-2 py-1 bg-aya-primary/20 text-aya-primary text-[10px] font-black rounded border border-aya-primary/30 uppercase tracking-widest">
                                  {game.extension}
                                </span>
                                {activeTab === 'store' && (
                                  <span className="text-[10px] font-black text-aya-text bg-aya-tile px-2 py-0.5 rounded">FREE</span>
                                )}
                              </div>
                            </div>
                            
                            <div className={`flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-aya-muted transition-opacity duration-300 ${isFocused ? 'opacity-100' : 'opacity-0'}`}>
                              <span>{game.developer}</span>
                              <span className="w-1 h-1 bg-aya-muted/30 rounded-full" />
                              <span>{game.year}</span>
                              <div className="flex gap-0.5 ml-auto">
                                {[1, 2, 3, 4, 5].map(s => (
                                  <div key={s} className={`w-1.5 h-1.5 rounded-full ${s <= 4 ? 'bg-aya-secondary' : 'bg-aya-muted/20'}`} />
                                ))}
                              </div>
                            </div>
                            
                            {isFocused && (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="mt-3"
                              >
                                <p className="text-[11px] text-aya-muted line-clamp-2 leading-relaxed">
                                  {game.description}
                                </p>
                                {activeTab === 'store' && (
                                  <div className="mt-3 flex items-center gap-2">
                                    <div className="flex-1 h-1 bg-aya-muted/20 rounded-full overflow-hidden">
                                      <div className="w-1/3 h-full bg-aya-primary" />
                                    </div>
                                    <span className="text-[8px] font-black text-aya-muted">1.2GB</span>
                                  </div>
                                )}
                              </motion.div>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* Game Details Panel (Seamless Expansion) */}
        <AnimatePresence>
          {selectedGame && (
            <motion.div
              layoutId={`game-card-${selectedGame.id}`}
              className="absolute inset-0 z-50 bg-zinc-950 flex overflow-hidden"
            >
              <div className="flex-1 relative overflow-hidden">
                <motion.img 
                  layoutId={`game-image-${selectedGame.id}`}
                  src={selectedGame.banner} 
                  className="w-full h-full object-cover opacity-40" 
                  referrerPolicy="no-referrer" 
                />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/40 to-transparent" />
                
                <div className="absolute inset-0 p-24 flex flex-col justify-center max-w-3xl">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="flex items-center gap-4 mb-8">
                      <span className="px-4 py-1.5 bg-emerald-500 text-black text-[10px] font-black rounded-full uppercase tracking-[0.2em]">
                        {selectedGame.category}
                      </span>
                      <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest">
                        {selectedGame.developer} • {selectedGame.year}
                      </span>
                    </div>
                    
                    <motion.h2 
                      layoutId={`game-title-${selectedGame.id}`}
                      className="text-8xl font-black tracking-tighter uppercase italic mb-6 leading-[0.85]"
                    >
                      {selectedGame.title}
                    </motion.h2>
                    
                    <p className="text-2xl text-zinc-400 mb-16 leading-relaxed font-medium">
                      {selectedGame.description}
                    </p>
                    
                    <div className="flex gap-6">
                      <button className="px-16 py-6 bg-emerald-500 text-black font-black rounded-2xl flex items-center gap-6 hover:bg-emerald-400 transition-all shadow-2xl shadow-emerald-500/40 group scale-110 active:scale-100">
                        {activeTab === 'store' ? <Camera className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current" />}
                        {activeTab === 'store' ? 'INSTALL GAME' : 'LAUNCH GAME'}
                        <div className="w-8 h-8 rounded-lg bg-black/20 flex items-center justify-center text-xs font-bold text-black border border-black/10">A</div>
                      </button>
                      <button onClick={() => setSelectedGame(null)} className="px-12 py-6 bg-zinc-900 text-white font-black rounded-2xl flex items-center gap-4 hover:bg-zinc-800 transition-all border border-white/10">
                        BACK
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-xs font-bold text-white border border-white/10">B</div>
                      </button>
                    </div>
                  </motion.div>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                className="w-[450px] bg-zinc-900 border-l border-white/5 p-16 flex flex-col gap-12 relative z-10"
              >
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">System Path</h4>
                  <div className="p-4 bg-black/40 rounded-xl border border-white/5 font-mono text-[11px] text-zinc-400 break-all leading-relaxed">
                    /storage/emulated/0/ROMs/{selectedGame.category}/{selectedGame.title}.{selectedGame.extension}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.3em]">Emulator Profile</h4>
                  <div className="flex items-center gap-4 p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                    <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center shadow-inner">
                      <Cpu className="w-6 h-6 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-xs font-black text-white uppercase tracking-widest">{selectedGame.packageName.split('.').pop()}</p>
                      <p className="text-[10px] font-mono text-zinc-500 mt-1">{selectedGame.packageName}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-auto p-8 bg-zinc-950 rounded-[2rem] border border-white/5 flex flex-col items-center text-center">
                  <div className="w-24 h-24 mb-6">
                    <AkornMascot state="happy" imageUrl={mascotImageUrl} />
                  </div>
                  <h4 className="font-black text-emerald-400 uppercase italic tracking-tighter">Akorn says:</h4>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    "This one's a classic! I've optimized the core affinity for your Intel Atom processor. Ready when you are!"
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ChromeOS Style Shelf (Taskbar) - Solid Bottom Anchor */}
      <div className="h-20 px-12 bg-aya-tile border-t border-white/10 flex items-center justify-between z-30 shrink-0">
        <div className="flex items-center gap-8">
          <button className="w-12 h-12 rounded-full bg-aya-primary flex items-center justify-center shadow-lg shadow-aya-primary/20 hover:scale-110 transition-transform">
            <Gamepad2 className="text-aya-bg w-6 h-6" />
          </button>
          <div className="h-8 w-[1px] bg-white/10" />
          <div className="flex gap-4">
            {games.slice(0, 6).map((game) => (
              <button 
                key={game.id}
                onClick={() => setSelectedGame(game)}
                className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 hover:scale-110 transition-transform"
              >
                <img src={game.icon} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-12">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-aya-muted">
              <div className="w-6 h-6 rounded bg-aya-focus flex items-center justify-center text-[10px] font-bold text-aya-text border border-white/10">A</div>
              <span className="text-[10px] uppercase font-black tracking-widest">Select</span>
            </div>
            <div className="flex items-center gap-2 text-aya-muted">
              <div className="w-6 h-6 rounded bg-aya-focus flex items-center justify-center text-[10px] font-bold text-aya-text border border-white/10">B</div>
              <span className="text-[10px] uppercase font-black tracking-widest">Back</span>
            </div>
          </div>
          
          <div className="h-8 w-[1px] bg-white/10" />
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-aya-primary" />
              <span className="text-[10px] font-mono text-aya-muted">12%</span>
            </div>
            <div className="flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-aya-secondary" />
              <span className="text-[10px] font-mono text-aya-muted">38MB</span>
            </div>
          </div>
        </div>
      </div>

      {/* Game Details Panel (Slide-in) */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="fixed inset-0 z-50 bg-aya-bg flex"
          >
            <div className="flex-1 relative overflow-hidden">
              <img src={selectedGame.banner} className="w-full h-full object-cover opacity-30" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-r from-aya-bg via-aya-bg/50 to-transparent" />
              
              <div className="absolute inset-0 p-20 flex flex-col justify-center max-w-2xl">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="px-3 py-1 bg-aya-primary text-aya-bg text-[10px] font-black rounded uppercase tracking-widest mb-6 inline-block">
                    {selectedGame.category}
                  </span>
                  <h2 className="text-6xl font-black tracking-tighter uppercase italic mb-4 leading-none text-aya-text">
                    {selectedGame.title}
                  </h2>
                  <p className="text-xl text-aya-muted mb-12 leading-relaxed">
                    {selectedGame.description}
                  </p>
                  
                  <div className="flex gap-4">
                    <button className="px-12 py-5 bg-aya-primary text-aya-bg font-black rounded-xl flex items-center gap-4 hover:bg-aya-primary/80 transition-all shadow-xl shadow-aya-primary/20 group">
                      LAUNCH GAME
                      <div className="w-6 h-6 rounded bg-black/20 flex items-center justify-center text-[10px] font-bold text-aya-bg border border-black/10">A</div>
                    </button>
                    <button onClick={() => setSelectedGame(null)} className="px-12 py-5 bg-aya-tile text-aya-text font-black rounded-xl flex items-center gap-4 hover:bg-aya-focus transition-all border border-white/5">
                      BACK
                      <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center text-[10px] font-bold text-aya-text border border-white/10">B</div>
                    </button>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="w-1/3 bg-aya-tile border-l border-white/5 p-12 flex flex-col gap-8">
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono text-aya-muted uppercase tracking-widest">File Path</h4>
                <p className="text-sm font-mono text-aya-muted">/storage/emulated/0/ROMs/{selectedGame.category}/{selectedGame.title}.{selectedGame.extension}</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono text-aya-muted uppercase tracking-widest">Emulator Mapping</h4>
                <div className="flex items-center gap-3 p-4 bg-black/40 rounded-xl border border-white/5">
                  <div className="w-8 h-8 bg-aya-focus rounded flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-aya-primary" />
                  </div>
                  <p className="text-xs font-mono text-aya-muted">{selectedGame.packageName}</p>
                </div>
              </div>
              <div className="mt-auto">
                <div className="p-6 bg-aya-primary/5 rounded-2xl border border-aya-primary/10">
                  <div className="flex items-center gap-3 mb-4">
                    <Info className="w-5 h-5 text-aya-primary" />
                    <h4 className="font-bold text-aya-primary">System Optimization</h4>
                  </div>
                  <p className="text-xs text-aya-muted leading-relaxed">
                    Optimized for PowerVR SGX544. Dynamic recompilation active.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settings Screen */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-50 bg-aya-bg/90 backdrop-blur-xl p-20 flex flex-col items-center justify-center"
          >
            <div className="max-w-xl w-full">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-4">
                  <Settings className="w-8 h-8 text-aya-primary" />
                  <h2 className="text-3xl font-bold tracking-tight text-aya-text uppercase">SYSTEM SETTINGS</h2>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-aya-muted">
                    <div className="w-6 h-6 rounded bg-aya-tile flex items-center justify-center text-[10px] font-bold text-aya-text border border-white/10">B</div>
                    <span className="text-[10px] uppercase font-bold tracking-widest">Back</span>
                  </div>
                  <button onClick={() => setShowSettings(false)} className="p-2 hover:bg-aya-tile rounded-full">
                    <X className="w-6 h-6 text-aya-text" />
                  </button>
                </div>
              </div>
              
              <div className="space-y-4">
                {[
                  { icon: User, label: 'Profile & Identity', value: 'Aya' },
                  { icon: Gamepad2, label: 'Controller Mapping', value: 'Generic X-Input' },
                  { icon: Cpu, label: 'Performance Mode', value: 'Ultra-Lightweight' },
                  { icon: HardDrive, label: 'Storage Management', value: 'Internal / SD Card' },
                ].map((item, i) => (
                  <div key={i} className="p-6 bg-aya-tile border border-white/5 rounded-2xl flex items-center justify-between hover:border-aya-primary/50 transition-all cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-aya-focus rounded-lg flex items-center justify-center group-hover:bg-aya-primary/10 transition-colors">
                        <item.icon className="w-5 h-5 text-aya-muted group-hover:text-aya-primary" />
                      </div>
                      <span className="font-medium text-aya-text">{item.label}</span>
                    </div>
                    <span className="text-sm font-mono text-aya-muted">
                      {item.label === 'Profile & Identity' ? userProfile.name : item.value}
                    </span>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 flex gap-6">
                <div className="flex-1 p-8 bg-aya-primary/5 border border-aya-primary/10 rounded-3xl flex items-center gap-6">
                  <div className="w-20 h-20 bg-aya-tile rounded-2xl border border-white/10 overflow-hidden shadow-xl relative group">
                    <img 
                      src={userProfile.avatar} 
                      alt="User Avatar"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-aya-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Camera className="w-6 h-6 text-aya-text" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-aya-primary">{userProfile.name}'s Profile</h4>
                    <p className="text-xs text-aya-muted">System User • GT-P5210</p>
                  </div>
                </div>

                <div className="flex-1 p-8 bg-aya-tile/50 border border-white/5 rounded-3xl flex items-center gap-6">
                  <div className="w-20 h-20 relative scale-75 -ml-4">
                    <AkornMascot state="idle" imageUrl={mascotImageUrl} />
                  </div>
                  <div>
                    <h4 className="font-bold text-aya-text">Akorn</h4>
                    <p className="text-xs text-aya-muted italic">System Guide • v1.0.4</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AkornMascot state={mascotState} imageUrl={mascotImageUrl} />
    </div>
  );
}
