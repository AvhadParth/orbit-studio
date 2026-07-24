import React from 'react';
import { motion } from 'framer-motion';
import { MousePointerClick, Box, Users, Rocket, Sparkles, ArrowRight, Layers, Move, Zap, Globe } from 'lucide-react';

export default function Features() {
  const features = [
    {
      id: 'drag-drop',
      title: 'Drag & Drop Builder',
      description: 'Build visually without code. Intuitively layout 3D viewports, canvas elements, and responsive typography.',
      icon: MousePointerClick,
      badge: 'Visual Editor',
      accent: 'from-purple-500 to-indigo-500',
      glow: 'shadow-purple-500/20',
      borderGlow: 'hover:border-purple-500/50',
      preview: (
        <div className="w-full h-36 bg-[#070b1e] rounded-xl p-3 border border-white/10 relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <motion.div 
            animate={{ x: [-20, 20, -20], y: [-10, 10, -10] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 p-0.5 shadow-xl relative"
          >
            <div className="w-full h-full bg-[#0d132b] rounded-[14px] flex items-center justify-center">
              <Move className="w-8 h-8 text-cyan-300 animate-pulse" />
            </div>
          </motion.div>
          <div className="absolute top-2 right-2 text-[10px] font-mono text-purple-300 bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/30">
            Snap to Grid
          </div>
        </div>
      )
    },
    {
      id: '3d-components',
      title: '3D Components',
      description: 'Ready-made interactive objects. Drag in customizable WebGL models, particles, lights, and physics nodes.',
      icon: Box,
      badge: 'WebGL & Spline Ready',
      accent: 'from-cyan-400 to-blue-500',
      glow: 'shadow-cyan-500/20',
      borderGlow: 'hover:border-cyan-400/50',
      preview: (
        <div className="w-full h-36 bg-[#070b1e] rounded-xl p-3 border border-white/10 relative overflow-hidden flex items-center justify-center gap-2">
          <div className="absolute inset-0 bg-grid-pattern opacity-20" />
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            className="w-16 h-16 rounded-xl border border-cyan-400/40 flex items-center justify-center bg-cyan-950/30 shadow-lg shadow-cyan-500/20"
          >
            <Box className="w-8 h-8 text-cyan-300" />
          </motion.div>
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            className="w-14 h-14 rounded-full border border-purple-400/40 flex items-center justify-center bg-purple-950/30 shadow-lg shadow-purple-500/20"
          >
            <Sparkles className="w-6 h-6 text-purple-300" />
          </motion.div>
        </div>
      )
    },
    {
      id: 'collaboration',
      title: 'Real-Time Collaboration',
      description: 'Work together instantly. Multi-cursor co-editing with live spatial previews and inline comment threads.',
      icon: Users,
      badge: 'Multi-User Engine',
      accent: 'from-blue-500 to-cyan-400',
      glow: 'shadow-blue-500/20',
      borderGlow: 'hover:border-blue-400/50',
      preview: (
        <div className="w-full h-36 bg-[#070b1e] rounded-xl p-3 border border-white/10 relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-300">
            <span className="font-mono text-[10px] text-cyan-400">ACTIVE CURSORS (3)</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          </div>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-lg border border-white/5">
              <div className="w-6 h-6 rounded-full bg-purple-500 text-white font-bold text-[10px] flex items-center justify-center">EC</div>
              <span className="text-xs text-slate-200">Emma Carter edited Glass Material</span>
            </div>
            <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-lg border border-white/5">
              <div className="w-6 h-6 rounded-full bg-cyan-500 text-black font-bold text-[10px] flex items-center justify-center">DR</div>
              <span className="text-xs text-slate-200">Daniel Ross tweaked lighting angle</span>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'deployment',
      title: 'One-Click Deployment',
      description: 'Publish anywhere in seconds. Global edge CDN delivery with automated asset optimization and custom domains.',
      icon: Rocket,
      badge: 'Global Edge CDN',
      accent: 'from-indigo-500 to-purple-600',
      glow: 'shadow-indigo-500/20',
      borderGlow: 'hover:border-indigo-500/50',
      preview: (
        <div className="w-full h-36 bg-[#070b1e] rounded-xl p-3 border border-white/10 relative overflow-hidden flex flex-col items-center justify-center gap-2">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-500/30">
            <Globe className="w-3.5 h-3.5" />
            <span>Deployed to orbit.studio/app</span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-slate-400">
            <span>Latency: 12ms</span>
            <span>•</span>
            <span>99.99% Uptime</span>
          </div>
        </div>
      )
    }
  ];

  return (
    <section id="features" className="py-28 px-8 relative z-10 bg-[#050816]">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#7C5CFC]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-cyan-500/30 text-xs font-mono text-cyan-300 mb-4"
          >
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>UNMATCHED CREATIVE FREEDOM</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-6xl font-bold tracking-tight text-white mb-6 font-heading"
          >
            Everything you need to create <br />
            <span className="text-gradient-purple-blue">extraordinary web experiences.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-300 text-lg font-sans"
          >
            Combine the raw power of WebGL and 3D modeling with the speed of modern no-code workflows.
          </motion.p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className={`group glass-panel rounded-3xl p-8 border border-white/10 ${item.borderGlow} transition-all duration-300 relative overflow-hidden shadow-2xl ${item.glow}`}
            >
              {/* Top Accent Gradient Line */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              {/* Card Badge */}
              <div className="flex items-center justify-between mb-6">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${item.accent} p-[1px] shadow-lg`}>
                  <div className="w-full h-full bg-[#090e24] rounded-[15px] flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-cyan-300 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                </div>
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 group-hover:text-cyan-300 transition-colors">
                  {item.badge}
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-white font-heading mb-3 group-hover:text-cyan-300 transition-colors">
                {item.title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-6 font-sans">
                {item.description}
              </p>

              {/* Visual Preview Box */}
              {item.preview}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
