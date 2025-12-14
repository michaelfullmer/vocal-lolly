import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface KnobProps {
  label: string;
  min?: number;
  max?: number;
  value?: number;
  defaultValue?: number;
  size?: number;
  color?: string;
  onChange?: (value: number) => void;
  className?: string;
}

export const Knob: React.FC<KnobProps> = ({
  label,
  min = 0,
  max = 100,
  value: controlledValue,
  defaultValue = 50,
  size = 64,
  color = 'var(--color-primary)',
  onChange,
  className
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);

  const value = controlledValue !== undefined ? controlledValue : internalValue;

  // Calculate rotation: -135deg to +135deg
  const percentage = (value - min) / (max - min);
  const rotation = -135 + (percentage * 270);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setStartY(e.clientY);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      
      const delta = startY - e.clientY;
      const sensitivity = 0.5; // value change per pixel
      const newValue = Math.min(max, Math.max(min, value + (delta * sensitivity)));
      
      if (controlledValue === undefined) {
        setInternalValue(newValue);
      }
      setStartY(e.clientY);
      onChange?.(newValue);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, startY, value, min, max, onChange, controlledValue]);

  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div 
        className="relative rounded-full cursor-ns-resize touch-none select-none knob-shadow"
        style={{ width: size, height: size }}
        onMouseDown={handleMouseDown}
      >
        {/* Base Ring */}
        <div className="absolute inset-0 rounded-full bg-secondary border border-white/10" />
        
        {/* Indicator Ring (SVG) */}
        <svg className="absolute inset-0 rotate-90" width={size} height={size}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={(size / 2) - 4}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="3"
            strokeDasharray={`${2 * Math.PI * ((size / 2) - 4) * 0.75} ${2 * Math.PI * ((size / 2) - 4) * 0.25}`}
            strokeDashoffset={2 * Math.PI * ((size / 2) - 4) * 0.125}
            strokeLinecap="round"
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={(size / 2) - 4}
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeDasharray={`${2 * Math.PI * ((size / 2) - 4) * 0.75} ${2 * Math.PI * ((size / 2) - 4) * 0.25}`}
            strokeDashoffset={2 * Math.PI * ((size / 2) - 4) * 0.125}
            strokeLinecap="round"
            className="transition-all duration-75"
            style={{ 
              strokeDashoffset: (2 * Math.PI * ((size / 2) - 4) * 0.125) - (percentage * (2 * Math.PI * ((size / 2) - 4) * 0.75)),
              filter: `drop-shadow(0 0 4px ${color})`
            }}
          />
        </svg>

        {/* Knob Body */}
        <motion.div 
          className="absolute inset-[15%] rounded-full bg-linear-to-br from-neutral-700 to-neutral-900 border border-white/5 shadow-inner flex items-center justify-center"
          style={{ rotate: rotation }}
        >
          {/* Pointer */}
          <div className="w-1 h-3 bg-white rounded-full absolute top-1 shadow-[0_0_5px_rgba(255,255,255,0.8)]" />
        </motion.div>
      </div>
      
      <div className="text-center group">
        <div className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground group-hover:text-primary transition-colors duration-300">
          {label}
        </div>
        <div className="text-xs font-mono text-primary/80 font-medium tabular-nums">
          {Math.round(value)}
        </div>
      </div>
    </div>
  );
};
