import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface VUMeterProps {
  label?: string;
  height?: number;
  width?: number;
  isActive?: boolean;
}

export const VUMeter: React.FC<VUMeterProps> = ({
  label,
  height = 120,
  width = 12,
  isActive = true
}) => {
  const [level, setLevel] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setLevel(0);
      return;
    }

    const interval = setInterval(() => {
      // Simulate random audio levels with more musical movement
      // Use time to create a "wave" like motion
      const time = Date.now() / 150; // Slower, more rhythmic base
      const base = 30 + Math.sin(time) * 20; 
      
      // Add random "transient" spikes
      const transient = Math.random() > 0.7 ? Math.random() * 40 : 0;
      
      // Add jitter
      const jitter = Math.random() * 10;
      
      const targetLevel = Math.min(100, Math.max(0, base + transient + jitter));
      
      // Smooth interpolation for needle-like movement
      setLevel(prev => prev + (targetLevel - prev) * 0.5);
      
    }, 50);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <div className="flex flex-col items-center gap-2">
      <div 
        className="relative bg-black/60 rounded-full border border-white/10 overflow-hidden shadow-inner"
        style={{ width, height }}
      >
        {/* LED Segments */}
        <div className="absolute inset-0 flex flex-col justify-end gap-[2px] p-[2px]">
          {[...Array(20)].map((_, i) => {
            const segmentValue = (i / 20) * 100;
            const isLit = level > segmentValue;
            
            // Color mapping: Green -> Yellow -> Red
            let colorClass = "bg-green-500";
            if (i > 14) colorClass = "bg-yellow-400";
            if (i > 17) colorClass = "bg-red-500";

            return (
              <div 
                key={i}
                className={cn(
                  "w-full h-full rounded-[1px] transition-opacity duration-75",
                  colorClass,
                  isLit ? "opacity-100 shadow-[0_0_4px_currentColor]" : "opacity-10"
                )}
                style={{ height: '5%' }}
              />
            );
          })}
        </div>
      </div>
      {label && (
        <span className="text-[9px] font-mono text-muted-foreground uppercase">{label}</span>
      )}
    </div>
  );
};
