import React from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ToggleProps {
  label: string;
  isOn: boolean;
  onToggle: () => void;
  color?: string;
}

export const Toggle: React.FC<ToggleProps> = ({
  label,
  isOn,
  onToggle,
  color = 'var(--color-primary)'
}) => {
  return (
    <div className="flex flex-col items-center gap-2 cursor-pointer group" onClick={onToggle}>
      <div className="relative w-12 h-16 bg-black/40 rounded-sm border border-white/20 shadow-inner flex items-center justify-center">
        {/* Switch Body */}
        <motion.div 
          className="w-8 h-12 bg-linear-to-b from-neutral-600 to-neutral-800 rounded-sm border border-white/10 shadow-lg relative overflow-hidden"
          animate={{
            y: isOn ? -2 : 2,
            rotateX: isOn ? 15 : -15
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        >
            {/* LED Strip on switch */}
            <div 
                className={cn(
                    "absolute top-1 left-1/2 -translate-x-1/2 w-4 h-1 rounded-full transition-all duration-300",
                    isOn ? "opacity-100 shadow-[0_0_8px_currentColor]" : "opacity-20 bg-neutral-900"
                )}
                style={{ backgroundColor: color }}
            />
            
            {/* Grip lines */}
            <div className="absolute bottom-2 left-0 right-0 flex flex-col gap-1 px-1 opacity-50">
                <div className="h-[1px] bg-black/50" />
                <div className="h-[1px] bg-black/50" />
                <div className="h-[1px] bg-black/50" />
            </div>
        </motion.div>
      </div>
      
      {/* Label */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">
            {label}
        </span>
        <div 
            className={cn(
                "w-1 h-1 rounded-full transition-all duration-300",
                isOn ? "opacity-100 shadow-[0_0_5px_currentColor]" : "opacity-20 bg-neutral-500"
            )}
            style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
};
