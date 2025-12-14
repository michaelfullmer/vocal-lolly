import React from 'react';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { Download, Play, Music2, Cpu, ArrowRight } from 'lucide-react';
import bgTexture from '@assets/generated_images/dark_brushed_metal_texture_with_subtle_purple_sheen.png';
import logoIcon from '@assets/generated_images/glowing_neon_lollipop_icon_cyber_style.png';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-primary/30">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]">
        <div className="flex items-center gap-3">
          <img src={logoIcon} alt="Logo" className="w-8 h-8 object-contain" />
          <span className="font-display text-xl tracking-widest">LILLI<span className="text-primary">POP</span></span>
        </div>
        <div className="flex items-center gap-8 text-sm font-bold tracking-widest text-muted-foreground">
          <a href="#" className="hover:text-white transition-colors">FEATURES</a>
          <a href="#" className="hover:text-white transition-colors">PRESETS</a>
          <a href="#" className="hover:text-white transition-colors">SPECS</a>
          <Link href="/demo">
            <button className="px-6 py-2 bg-white text-black rounded-full hover:bg-primary hover:text-white transition-all duration-300">
              LAUNCH DEMO
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 z-0">
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay" />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />
           <div className="absolute bottom-0 left-0 right-0 h-[50vh] bg-primary/5 blur-[120px]" />
        </div>

        <div className="relative z-10 text-center max-w-4xl px-4 flex flex-col items-center gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-[10px] font-bold tracking-[0.3em] uppercase mb-6 text-primary">
              The Official Sound
            </div>
            <h1 className="font-display text-6xl md:text-8xl font-bold tracking-tighter leading-none mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50">INSTANT</span><br/>
              <span className="text-primary drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]">WEEZY</span>
            </h1>
            <p className="font-tech text-lg md:text-xl text-muted-foreground tracking-wide max-w-2xl mx-auto">
              The definitive vocal chain. Zero latency pitch correction, formant shifting, and that iconic robotic texture in one powerful plugin.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 mb-4"
          >
             <Link href="/demo">
                <button className="relative px-12 py-5 bg-white text-black rounded-full font-display text-lg tracking-widest hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(168,85,247,0.6)] flex items-center gap-4 group cursor-pointer z-50">
                   <Play fill="currentColor" className="group-hover:text-primary transition-colors" />
                   <span className="group-hover:text-primary transition-colors">LAUNCH WEB DEMO</span>
                </button>
             </Link>
             <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-4">Try it live in your browser • No download required</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col md:flex-row gap-4 mt-4"
          >
             {/* VST3 Button */}
             <button className="group relative px-8 py-4 bg-neutral-900 border border-white/20 rounded hover:border-primary/50 transition-all duration-300 w-64 flex items-center justify-between overflow-hidden">
                <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <div className="flex items-center gap-4 relative z-10">
                   <Music2 className="text-primary" />
                   <div className="flex flex-col items-start">
                     <span className="text-xs text-muted-foreground font-bold tracking-wider">DOWNLOAD</span>
                     <span className="text-lg font-bold">VST3 Plugin</span>
                   </div>
                </div>
                <Download size={16} className="text-white/30 group-hover:text-white transition-colors relative z-10" />
             </button>

             {/* Standalone Button */}
             <button className="group relative px-8 py-4 bg-neutral-900 border border-white/20 rounded hover:border-primary/50 transition-all duration-300 w-64 flex items-center justify-between overflow-hidden">
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <div className="flex items-center gap-4 relative z-10">
                   <Cpu className="text-white" />
                   <div className="flex flex-col items-start">
                     <span className="text-xs text-muted-foreground font-bold tracking-wider">DOWNLOAD</span>
                     <span className="text-lg font-bold">Standalone</span>
                   </div>
                </div>
                <Download size={16} className="text-white/30 group-hover:text-white transition-colors relative z-10" />
             </button>
          </motion.div>

          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.5 }}
             className="text-[10px] text-muted-foreground tracking-widest uppercase mt-8"
          >
            Compatible with Ableton • FL Studio • Logic Pro • Pro Tools
          </motion.div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-32 px-8 bg-neutral-950 border-t border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
           <div className="flex flex-col gap-4 group">
              <div className="w-12 h-12 rounded bg-neutral-900 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                 <div className="w-6 h-6 bg-primary/20 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                 </div>
              </div>
              <h3 className="font-display text-xl tracking-wide">ZERO LATENCY</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                 Engineered for live performance. Track through the plugin with absolutely no delay. Perfect for stage and studio.
              </p>
           </div>

           <div className="flex flex-col gap-4 group">
              <div className="w-12 h-12 rounded bg-neutral-900 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                 <Cpu className="text-white/50 group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-display text-xl tracking-wide">STANDALONE MODE</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                 Don't need a DAW? Run LilliPop as a standalone application. Built-in audio device management and MIDI support.
              </p>
           </div>

           <div className="flex flex-col gap-4 group">
              <div className="w-12 h-12 rounded bg-neutral-900 border border-white/10 flex items-center justify-center group-hover:border-primary/50 transition-colors">
                 <Music2 className="text-white/50 group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-display text-xl tracking-wide">PRESET BANK</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                 Instantly switch between 4 iconic vocal chains. From subtle correction to hard-tuned robotic effects.
              </p>
           </div>
        </div>
      </section>

    </div>
  );
}
