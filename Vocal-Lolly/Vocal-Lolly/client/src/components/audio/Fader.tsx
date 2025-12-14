import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface FaderProps {
  label: string;
  min?: number;
  max?: number;
  value?: number;
  defaultValue?: number;
  height?: number;
  color?: string;
  onChange?: (value: number) => void;
  className?: string;
}

export const Fader: React.FC<FaderProps> = ({
  label,
  min = 0,
  max = 100,
  value: controlledValue,
  defaultValue = 75,
  height = 200,
  color = 'var(--color-primary)',
  onChange,
  className
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue !== undefined ? controlledValue : internalValue;
  
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVal = Number(e.target.value);
    if (controlledValue === undefined) {
      setInternalValue(newVal);
    }
    onChange?.(newVal);
  };

  const percentage = (value - min) / (max - min);

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      {/* Track Container */}
      <div 
        className="relative w-8 rounded-lg bg-black/50 border border-white/10 shadow-inner p-1"
        style={{ height }}
      >
        {/* Track Marks */}
        <div className="absolute top-2 bottom-2 left-0 w-full flex flex-col justify-between px-2 opacity-30 pointer-events-none">
          {[...Array(11)].map((_, i) => (
            <div key={i} className="w-full h-[1px] bg-white/50" />
          ))}
        </div>

        {/* Fill Level */}
        <div 
          className="absolute bottom-1 left-1 right-1 rounded-sm bg-current opacity-20 pointer-events-none transition-all duration-75"
          style={{ height: `${percentage * 100}%`, color }}
        />

        {/* Thumb (Standard input range, styled) */}
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={handleInput}
          className="absolute inset-0 opacity-0 cursor-ns-resize"
          style={{
            transformOrigin: 'center center',
            transform: 'rotate(-90deg) translateX(-50%) translateY(-50%)',
            width: height,
            height: 32,
            left: '50%',
            top: '50%'
          }}
        />

        {/* Visible Thumb Handle */}
        <div 
          className="absolute left-0 right-0 h-8 bg-linear-to-b from-neutral-600 to-neutral-800 rounded border border-white/20 shadow-lg pointer-events-none transition-all duration-75 group"
          style={{ bottom: `calc(${percentage * 100}% - 16px)` }}
        >
          <div className="absolute inset-x-1 top-1/2 -translate-y-1/2 h-[2px] bg-black/50" />
          <div 
            className="absolute inset-0 shadow-[0_0_15px_currentColor] opacity-50 group-hover:opacity-100 transition-opacity"
            style={{ color }}
          />
        </div>
      </div>

      <div className="text-center">
        <div className="text-[10px] font-bold tracking-widest uppercase text-muted-foreground mb-1">
          {label}
        </div>
        <div 
          className="text-xs font-mono font-medium border border-white/10 bg-black/40 px-2 py-0.5 rounded text-glow"
          style={{ color }}
        >
          {Math.round(value)} dB
        </div>
      </div>
    </div>
  );
};
