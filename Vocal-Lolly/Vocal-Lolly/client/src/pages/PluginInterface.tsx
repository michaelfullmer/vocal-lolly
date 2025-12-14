import React, { useState, useEffect } from 'react';
import { Knob } from '@/components/audio/Knob';
import { Fader } from '@/components/audio/Fader';
import { VUMeter } from '@/components/audio/VUMeter';
import { Toggle } from '@/components/audio/Toggle';
import { SettingsDialog } from '@/components/audio/SettingsDialog';
import { SavePresetDialog } from '@/components/audio/SavePresetDialog';
import { cn } from '@/lib/utils';
import bgTexture from '@assets/generated_images/dark_brushed_metal_texture_with_subtle_purple_sheen.png';
import logoIcon from '@assets/generated_images/glowing_neon_lollipop_icon_cyber_style.png';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings, Home, Save } from 'lucide-react';
import { Link } from 'wouter';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllPresets, createPreset } from '@/lib/api';
import type { Preset as DBPreset } from '@shared/schema';

// --- Types ---
type Preset = {
  id: string;
  name: string;
  description: string;
  isUser?: boolean;
  params: {
    retune: number;
    humanize: number;
    amount: number;
    formant: number;
    drive: number;
    width: number;
    reverb: number;
    highPass: boolean;
    limiter: boolean;
  };
};

// --- Preset Data ---
const DEFAULT_PRESETS: Preset[] = [
  {
    id: 'weezy',
    name: 'WEEZY F BABY',
    description: 'THE CLASSIC LOLLIPOP SOUND. HARD TUNING, NO MERCY.',
    params: {
      retune: 0,
      humanize: 0,
      amount: 100,
      formant: 0,
      drive: 25,
      width: 100,
      reverb: 15,
      highPass: true,
      limiter: true,
    }
  },
  {
    id: 'deep',
    name: 'SCREWED UP',
    description: 'SLOWED DOWN, DEEP PITCHED, HOUSTON STYLE.',
    params: {
      retune: 20,
      humanize: 10,
      amount: 80,
      formant: -4,
      drive: 60,
      width: 120,
      reverb: 40,
      highPass: false,
      limiter: true,
    }
  },
  {
    id: 'chipmunk',
    name: 'HYPER POP',
    description: 'PITCHED UP, FAST AND GLITCHY.',
    params: {
      retune: 0,
      humanize: 0,
      amount: 95,
      formant: 3.5,
      drive: 10,
      width: 150,
      reverb: 10,
      highPass: true,
      limiter: true,
    }
  },
  {
    id: 'robot',
    name: 'CYBER VOX',
    description: 'PURE ROBOTIC TEXTURE WITH WIDE STEREO FIELD.',
    params: {
      retune: 0,
      humanize: 0,
      amount: 100,
      formant: -1,
      drive: 85,
      width: 180,
      reverb: 5,
      highPass: true,
      limiter: true,
    }
  }
];

export default function PluginInterface() {
  const queryClient = useQueryClient();
  const [isBypassed, setIsBypassed] = useState(false);
  const [scale, setScale] = useState('Chromatic');
  const [key, setKey] = useState('C');
  
  // Preset Management
  const [currentPresetIndex, setCurrentPresetIndex] = useState(0);
  
  // UI State
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSaveOpen, setIsSaveOpen] = useState(false);

  // Parameter State
  const [params, setParams] = useState(DEFAULT_PRESETS[0].params);

  // Fetch presets from database
  const { data: userPresets = [], isLoading } = useQuery({
    queryKey: ['presets'],
    queryFn: getAllPresets,
  });

  // Combine default and user presets
  const presets = [...DEFAULT_PRESETS, ...userPresets];
  const currentPreset = presets[currentPresetIndex];

  // Mutation for creating presets
  const createPresetMutation = useMutation({
    mutationFn: createPreset,
    onSuccess: (newPreset) => {
      queryClient.invalidateQueries({ queryKey: ['presets'] });
      // Switch to the newly created preset
      const newIndex = DEFAULT_PRESETS.length + userPresets.length;
      setCurrentPresetIndex(newIndex);
    },
  });

  const loadPreset = (index: number) => {
    setCurrentPresetIndex(index);
    setParams(presets[index].params);
  };

  const nextPreset = () => {
    const next = (currentPresetIndex + 1) % presets.length;
    loadPreset(next);
  };

  const prevPreset = () => {
    const prev = (currentPresetIndex - 1 + presets.length) % presets.length;
    loadPreset(prev);
  };

  const handleSavePreset = (name: string, description: string) => {
    createPresetMutation.mutate({
      name: name.toUpperCase(),
      description: description.toUpperCase() || 'CUSTOM USER PRESET',
      isUser: true,
      params: { ...params }
    });
  };

  const updateParam = (key: keyof typeof params, value: number | boolean) => {
    setParams(prev => ({ ...prev, [key]: value }));
  };

  const keys = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const scales = ['Major', 'Minor', 'Chromatic', 'Pentatonic'];

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-8 overflow-hidden select-none">
      
      {/* Plugin Chassis */}
      <div 
        className="relative w-[1000px] h-[650px] rounded-xl shadow-2xl overflow-hidden flex flex-col border border-white/10"
        style={{
          backgroundImage: `url(${bgTexture})`,
          backgroundSize: 'cover',
          boxShadow: '0 0 50px rgba(0,0,0,0.8), inset 0 0 100px rgba(0,0,0,0.8)'
        }}
      >
        {/* Dialog Overlays */}
        <SettingsDialog isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)} />
        <SavePresetDialog 
          isOpen={isSaveOpen} 
          onClose={() => setIsSaveOpen(false)} 
          onSave={handleSavePreset}
        />

        {/* Screw Heads (Visual Details) */}
        <div className="absolute top-4 left-4 w-4 h-4 rounded-full bg-neutral-800 shadow-inner border border-black/50 flex items-center justify-center opacity-80"><div className="w-2 h-[1px] bg-black/60 rotate-45" /><div className="w-2 h-[1px] bg-black/60 -rotate-45 absolute" /></div>
        <div className="absolute top-4 right-4 w-4 h-4 rounded-full bg-neutral-800 shadow-inner border border-black/50 flex items-center justify-center opacity-80"><div className="w-2 h-[1px] bg-black/60 rotate-12" /><div className="w-2 h-[1px] bg-black/60 -rotate-78 absolute" /></div>
        <div className="absolute bottom-4 left-4 w-4 h-4 rounded-full bg-neutral-800 shadow-inner border border-black/50 flex items-center justify-center opacity-80"><div className="w-2 h-[1px] bg-black/60 rotate-90" /><div className="w-2 h-[1px] bg-black/60 absolute" /></div>
        <div className="absolute bottom-4 right-4 w-4 h-4 rounded-full bg-neutral-800 shadow-inner border border-black/50 flex items-center justify-center opacity-80"><div className="w-2 h-[1px] bg-black/60 rotate-45" /><div className="w-2 h-[1px] bg-black/60 -rotate-45 absolute" /></div>

        {/* --- HEADER --- */}
        <header className="h-24 bg-black/30 border-b border-white/5 flex items-center justify-between px-8 backdrop-blur-sm z-10">
          <div className="flex items-center gap-4">
            {/* Home/Back Button */}
            <Link href="/">
              <button className="w-10 h-10 rounded-full bg-black/20 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-primary/50 transition-all text-white/50 hover:text-primary">
                 <Home size={16} />
              </button>
            </Link>
            
            <img src={logoIcon} alt="LilliPop Logo" className="w-12 h-12 object-contain drop-shadow-[0_0_15px_rgba(168,85,247,0.4)]" />
            <div>
              <h1 className="font-display text-3xl tracking-widest text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] leading-none">
                LILLI<span className="text-primary">POP</span>
              </h1>
              <p className="font-tech text-xs tracking-[0.4em] text-muted-foreground uppercase mt-1">Vocal Processor Unit</p>
            </div>
          </div>

          {/* Preset Selector */}
          <div className="flex flex-col items-end gap-1">
             <div className="flex items-center justify-between w-full">
               <div className="text-[9px] font-bold text-muted-foreground tracking-widest uppercase mb-1">PRESET BANK</div>
               <button 
                  onClick={() => setIsSaveOpen(true)}
                  className="text-[9px] font-bold text-primary hover:text-white tracking-widest uppercase mb-1 flex items-center gap-1 transition-colors"
               >
                 <Save size={10} />
                 SAVE
               </button>
             </div>
             
             <div className="flex items-center gap-2">
                <button 
                  onClick={prevPreset}
                  className="w-8 h-12 bg-black/40 border border-white/10 rounded hover:bg-white/5 hover:border-primary/50 transition-all flex items-center justify-center text-primary"
                >
                  ◀
                </button>

                <div className="relative w-64 h-12 bg-black rounded border-2 border-neutral-700 overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,1)] group">
                   <div className="absolute inset-0 screen-scanline opacity-20 pointer-events-none z-10" />
                   
                   <AnimatePresence mode="wait">
                     <motion.div 
                       key={currentPreset.id}
                       initial={{ y: 20, opacity: 0 }}
                       animate={{ y: 0, opacity: 1 }}
                       exit={{ y: -20, opacity: 0 }}
                       transition={{ duration: 0.2 }}
                       className="w-full h-full flex flex-col items-center justify-center text-primary font-mono relative"
                     >
                        <span className="text-sm font-bold text-glow tracking-widest flex items-center gap-2">
                           {currentPreset.isUser && <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse shadow-[0_0_5px_currentColor]" />}
                           {currentPreset.name}
                        </span>
                        <span className="text-[9px] text-primary/60 tracking-wider truncate max-w-[90%]">{currentPreset.description}</span>
                     </motion.div>
                   </AnimatePresence>

                   {/* Visual Glitch Elements */}
                   <div className="absolute top-0 right-0 p-1">
                      <div className="flex gap-[2px]">
                        <div className="w-1 h-1 bg-primary/40 rounded-full animate-pulse" />
                        <div className="w-1 h-1 bg-primary/20 rounded-full" />
                      </div>
                   </div>
                </div>

                <button 
                  onClick={nextPreset}
                  className="w-8 h-12 bg-black/40 border border-white/10 rounded hover:bg-white/5 hover:border-primary/50 transition-all flex items-center justify-center text-primary"
                >
                  ▶
                </button>
             </div>
          </div>
        </header>

        {/* --- MAIN CONTENT --- */}
        <main className="flex-1 p-8 grid grid-cols-12 gap-8 relative z-0">
          
          {/* LEFT: PITCH CORRECTION */}
          <div className="col-span-3 flex flex-col gap-8 bg-black/20 rounded-lg border border-white/5 p-6 shadow-inner relative">
             <div className="absolute top-0 left-4 -translate-y-1/2 bg-neutral-900 px-2 text-[10px] font-bold text-muted-foreground tracking-widest border border-white/10 rounded-full shadow-lg">
                PITCH CORRECTION
             </div>

             <div className="grid grid-cols-2 gap-4">
               {/* Key Selector */}
               <div className="col-span-2 flex flex-col gap-2">
                 <label className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Scale / Key</label>
                 <div className="flex gap-2">
                    <select 
                      value={key} onChange={(e) => setKey(e.target.value)}
                      className="flex-1 bg-black border border-white/10 rounded px-2 py-1 text-sm font-mono text-primary focus:outline-none focus:border-primary/50"
                    >
                      {keys.map(k => <option key={k} value={k}>{k}</option>)}
                    </select>
                    <select 
                      value={scale} onChange={(e) => setScale(e.target.value)}
                      className="flex-1 bg-black border border-white/10 rounded px-2 py-1 text-sm font-mono text-primary focus:outline-none focus:border-primary/50"
                    >
                      {scales.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                 </div>
               </div>

               <Knob 
                 label="Retune" 
                 min={0} max={400} 
                 value={params.retune} 
                 onChange={(v) => updateParam('retune', v)}
                 color="var(--color-primary)" 
               />
               <Knob 
                 label="Humanize" 
                 min={0} max={100} 
                 value={params.humanize}
                 onChange={(v) => updateParam('humanize', v)} 
                 color="var(--color-primary)" 
               />
             </div>
             
             <div className="mt-auto flex justify-center pb-2">
               <div className="w-full h-24 bg-black/40 rounded border border-white/10 relative overflow-hidden flex items-center justify-center shadow-inner">
                  {/* Fake Note Grid */}
                  <div className="absolute inset-0 grid grid-rows-6 opacity-20">
                    {[...Array(6)].map((_,i) => <div key={i} className="border-b border-white/20 w-full" />)}
                  </div>
                  <div className="text-[10px] text-white/20 font-mono absolute top-1 left-2">CORRECTION GRAPH</div>
                  
                  {/* Dynamic Visualization based on retune speed */}
                  <motion.div 
                    className="absolute w-2 h-2 bg-primary rounded-full shadow-[0_0_10px_currentColor]"
                    animate={{ 
                      y: [0, -20, 10, -5, 0], 
                      x: [0, 20, 40, 60, 80] 
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: params.retune < 10 ? 0.5 : 2, // Faster movement for faster retune
                      ease: "linear"
                    }}
                  />
                  {/* Trail */}
                  <motion.div 
                     className="absolute w-2 h-2 bg-primary/30 rounded-full blur-sm"
                     animate={{ 
                      y: [0, -20, 10, -5, 0], 
                      x: [0, 20, 40, 60, 80] 
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: params.retune < 10 ? 0.5 : 2,
                      ease: "linear",
                      delay: 0.1
                    }}
                  />
               </div>
             </div>
          </div>

          {/* CENTER: THE LOLLIPOP KNOB */}
          <div className="col-span-6 flex flex-col items-center justify-center relative">
            {/* Dynamic Background Glow - Pulses with "Music" */}
            <motion.div 
              className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full pointer-events-none"
              animate={{ 
                opacity: [0.3, 0.6, 0.3],
                scale: [0.8, 1.1, 0.8]
              }}
              transition={{ 
                duration: 2, // 120 BPM-ish
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            
            <div className="relative z-10 flex flex-col items-center gap-8">
               <div className="relative">
                 {/* Outer Ring - Spins based on Amount value */}
                 <motion.div 
                   className="absolute inset-[-30px] rounded-full border border-white/5 border-dashed pointer-events-none"
                   animate={{ rotate: 360 }}
                   transition={{ 
                     duration: Math.max(2, 60 - (params.amount * 0.5)), // Speed increases with amount
                     repeat: Infinity, 
                     ease: "linear" 
                   }}
                 />
                 
                 {/* Inner Energy Ring - Counter-rotates */}
                 <motion.div 
                   className="absolute inset-[-15px] rounded-full border border-primary/20 pointer-events-none"
                   style={{ borderTopColor: 'transparent', borderBottomColor: 'transparent' }}
                   animate={{ rotate: -360 }}
                   transition={{ 
                     duration: Math.max(3, 40 - (params.amount * 0.3)), 
                     repeat: Infinity, 
                     ease: "linear" 
                   }}
                 />

                 {/* Core Glow - Reacts to Amount */}
                 <motion.div 
                    className="absolute inset-0 rounded-full bg-primary/10 blur-xl pointer-events-none"
                    animate={{ opacity: params.amount / 100 }}
                 />
                 
                 <Knob 
                    label="THE LOLLIPOP" 
                    size={180} 
                    value={params.amount}
                    onChange={(v) => updateParam('amount', v)}
                    color="var(--color-accent)" 
                    className="scale-125 relative z-20"
                 />
                 
                 <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-center w-full">
                    <span className="text-xs font-display text-accent tracking-[0.5em] text-glow">AMOUNT</span>
                 </div>
               </div>

               <div className="flex gap-8 items-end justify-center w-full px-12">
                  <VUMeter label="IN" isActive={!isBypassed} />
                  {/* Reduction Meter reacts to Amount */}
                  <div className="relative">
                    <VUMeter label="REDUCTION" isActive={!isBypassed && params.amount > 0} />
                    {/* Visual indicator that this is the main meter */}
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full shadow-[0_0_5px_currentColor]" />
                  </div>
                  <VUMeter label="OUT" isActive={!isBypassed} />
               </div>
            </div>
          </div>

          {/* RIGHT: EFFECTS */}
          <div className="col-span-3 flex flex-col gap-8 bg-black/20 rounded-lg border border-white/5 p-6 shadow-inner relative">
             <div className="absolute top-0 right-4 -translate-y-1/2 bg-neutral-900 px-2 text-[10px] font-bold text-muted-foreground tracking-widest border border-white/10 rounded-full shadow-lg">
                FX CHAIN
             </div>

             <div className="grid grid-cols-2 gap-y-6 gap-x-2">
               <Knob 
                 label="Formant" min={-12} max={12} 
                 value={params.formant}
                 onChange={(v) => updateParam('formant', v)}
                 size={56} color="var(--color-destructive)" 
               />
               <Knob 
                 label="Drive" min={0} max={100} 
                 value={params.drive}
                 onChange={(v) => updateParam('drive', v)}
                 size={56} color="var(--color-destructive)" 
               />
               <Knob 
                 label="Width" min={0} max={200} 
                 value={params.width}
                 onChange={(v) => updateParam('width', v)}
                 size={56} color="var(--color-destructive)" 
               />
               <Knob 
                 label="Reverb" min={0} max={100} 
                 value={params.reverb}
                 onChange={(v) => updateParam('reverb', v)}
                 size={56} color="var(--color-destructive)" 
               />
             </div>

             <div className="mt-auto flex flex-col gap-3">
               <div className="flex justify-between items-center bg-black/40 p-2 rounded border border-white/5">
                 <span className="text-[10px] font-bold text-muted-foreground uppercase">High Pass</span>
                 <Toggle 
                   label="" 
                   isOn={params.highPass} 
                   onToggle={() => updateParam('highPass', !params.highPass)} 
                   color="var(--color-destructive)" 
                 />
               </div>
               <div className="flex justify-between items-center bg-black/40 p-2 rounded border border-white/5">
                 <span className="text-[10px] font-bold text-muted-foreground uppercase">Limiter</span>
                 <Toggle 
                   label="" 
                   isOn={params.limiter} 
                   onToggle={() => updateParam('limiter', !params.limiter)} 
                   color="var(--color-destructive)" 
                 />
               </div>
             </div>
          </div>

        </main>

        {/* --- FOOTER --- */}
        <footer className="h-16 bg-black/40 border-t border-white/5 flex items-center justify-between px-8 relative">
           <div className="flex items-center gap-6">
              <Toggle label="BYPASS" isOn={isBypassed} onToggle={() => setIsBypassed(!isBypassed)} color="var(--color-destructive)" />
              <div className="h-8 w-[1px] bg-white/10" />
              <div className="flex flex-col">
                <span className="text-[9px] text-muted-foreground">SAMPLE RATE</span>
                <span className="text-xs font-mono text-primary">48.0 kHz</span>
              </div>
           </div>

           <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-4">
             <div className="text-[10px] text-white/10 tracking-[1em] font-display">DESIGNED BY REPLIT</div>
             
             {/* Settings Button */}
             <button 
               onClick={() => setIsSettingsOpen(true)}
               className="flex items-center gap-2 px-3 py-1 rounded bg-black/40 border border-white/10 hover:border-primary/50 text-[10px] text-muted-foreground hover:text-white transition-all uppercase tracking-widest"
             >
               <Settings size={12} />
               Settings
             </button>
           </div>

           <div className="flex items-center gap-4">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">MASTER OUT</span>
              <Fader label="" height={40} className="w-32 rotate-90" defaultValue={0} min={-60} max={6} />
           </div>
        </footer>

      </div>
      
      {/* Ambient Floor Reflection */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-linear-to-t from-primary/5 to-transparent pointer-events-none blur-3xl" />
    </div>
  );
}
