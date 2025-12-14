import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SavePresetDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string, description: string) => void;
}

export const SavePresetDialog: React.FC<SavePresetDialogProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');

  const handleSave = () => {
    if (name.trim()) {
      onSave(name, description);
      setName('');
      setDescription('');
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-[400px] bg-neutral-900 border border-white/10 rounded-lg shadow-2xl overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="h-12 bg-black/40 border-b border-white/5 flex items-center justify-between px-4">
              <span className="font-tech text-primary tracking-widest uppercase text-sm flex items-center gap-2">
                <Save size={14} />
                SAVE PRESET
              </span>
              <button onClick={onClose} className="text-white/50 hover:text-white transition-colors">
                <X size={16} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">Preset Name</label>
                <input 
                  autoFocus
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="MY CUSTOM SOUND"
                  className="w-full bg-black border border-white/10 rounded px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-primary placeholder:text-white/20"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase text-muted-foreground font-bold tracking-widest">Description</label>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description of the sound..."
                  rows={3}
                  className="w-full bg-black border border-white/10 rounded px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-primary placeholder:text-white/20 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={onClose}
                  className="flex-1 px-4 py-2 rounded bg-white/5 hover:bg-white/10 text-xs font-bold tracking-widest text-muted-foreground hover:text-white transition-colors"
                >
                  CANCEL
                </button>
                <button 
                  onClick={handleSave}
                  disabled={!name.trim()}
                  className="flex-1 px-4 py-2 rounded bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-xs font-bold tracking-widest text-white transition-colors shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                >
                  SAVE PRESET
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
