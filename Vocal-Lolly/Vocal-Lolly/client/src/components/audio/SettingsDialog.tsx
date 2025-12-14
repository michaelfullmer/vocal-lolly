import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mic, Music, Cpu, Keyboard } from 'lucide-react';
import { Toggle } from './Toggle';
import { cn } from '@/lib/utils';

interface SettingsDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsDialog: React.FC<SettingsDialogProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('audio');

  const tabs = [
    { id: 'audio', label: 'AUDIO', icon: Mic },
    { id: 'midi', label: 'MIDI', icon: Keyboard },
    { id: 'system', label: 'SYSTEM', icon: Cpu },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="w-[600px] bg-neutral-900 border border-white/10 rounded-lg shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="h-12 bg-black/40 border-b border-white/5 flex items-center justify-between px-4">
              <span className="font-tech text-muted-foreground tracking-widest uppercase text-sm">STANDALONE SETTINGS</span>
              <button onClick={onClose} className="text-white/50 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-1 min-h-[400px]">
              {/* Sidebar */}
              <div className="w-40 bg-black/20 border-r border-white/5 p-2 flex flex-col gap-1">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2 rounded text-xs font-bold tracking-wider transition-colors",
                      activeTab === tab.id 
                        ? "bg-primary/10 text-primary" 
                        : "text-muted-foreground hover:text-white hover:bg-white/5"
                    )}
                  >
                    <tab.icon size={14} />
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div className="flex-1 p-6 bg-neutral-900/50">
                {activeTab === 'audio' && (
                  <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">Audio Device Type</label>
                      <select className="w-full bg-black border border-white/10 rounded px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-primary">
                        <option>CoreAudio</option>
                        <option>ASIO</option>
                        <option>DirectSound</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">Input Device</label>
                      <select className="w-full bg-black border border-white/10 rounded px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-primary">
                        <option>MacBook Pro Microphone</option>
                        <option>Universal Audio Apollo Twin</option>
                        <option>Scarlett 2i2</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">Output Device</label>
                      <select className="w-full bg-black border border-white/10 rounded px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-primary">
                        <option>External Headphones</option>
                        <option>MacBook Pro Speakers</option>
                        <option>Universal Audio Apollo Twin</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                          <label className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">Sample Rate</label>
                          <select className="w-full bg-black border border-white/10 rounded px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-primary">
                            <option>44100 Hz</option>
                            <option>48000 Hz</option>
                            <option>88200 Hz</option>
                            <option>96000 Hz</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                          <label className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">Buffer Size</label>
                          <select className="w-full bg-black border border-white/10 rounded px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-primary">
                            <option>128 Samples (2.9ms)</option>
                            <option>256 Samples (5.8ms)</option>
                            <option>512 Samples (11.6ms)</option>
                          </select>
                       </div>
                    </div>
                  </div>
                )}

                {activeTab === 'midi' && (
                  <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4 duration-300">
                    <div className="space-y-4">
                      <label className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">Active MIDI Inputs</label>
                      <div className="flex flex-col gap-2">
                        {['IAC Driver Bus 1', 'MPK mini', 'Keystation 49'].map(device => (
                          <div key={device} className="flex items-center justify-between bg-black/40 p-3 rounded border border-white/5">
                             <span className="text-sm font-mono text-white">{device}</span>
                             <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_8px_currentColor]" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'system' && (
                  <div className="flex flex-col gap-6 animate-in fade-in slide-in-from-right-4 duration-300">
                     <div className="space-y-4">
                        <div className="flex justify-between items-center bg-black/40 p-3 rounded border border-white/5">
                          <span className="text-sm text-white">Check for Updates</span>
                          <button className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded text-xs text-white transition-colors">CHECK NOW</button>
                        </div>
                        <div className="flex justify-between items-center bg-black/40 p-3 rounded border border-white/5">
                          <span className="text-sm text-white">Show Tooltips</span>
                          <div className="w-8 h-4 bg-primary/20 rounded-full relative">
                             <div className="absolute right-0 top-0 bottom-0 w-4 bg-primary rounded-full" />
                          </div>
                        </div>
                     </div>
                     <div className="mt-auto pt-4 border-t border-white/5">
                        <p className="text-[10px] text-muted-foreground text-center">
                          LilliPop VST v1.0.4 (Build 2025.12.13)<br/>
                          © 2025 Replit Audio. All rights reserved.
                        </p>
                     </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
