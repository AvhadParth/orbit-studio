import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight, Eye, Layout, Briefcase, User, Star } from 'lucide-react';

export default function Templates() {
  const [filter, setFilter] = useState('All');

  const templates = [
    {
      id: 'startup',
      title: 'Neon Horizon',
      category: 'Startup',
      description: 'High-converting tech landing page with interactive 3D hero, glass metrics cards, and dark theme.',
      rating: '4.9',
      downloads: '14.2k',
      accent: 'from-purple-600 to-blue-500',
      badgeColor: 'bg-purple-950/60 text-purple-300 border-purple-500/30',
      previewIllustration: (
        <div className="w-full h-52 bg-[#090d22] relative overflow-hidden flex flex-col justify-between p-4 group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-grid-pattern opacity-25" />
          <div className="flex items-center justify-between z-10">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-cyan-300">3D HERO READY</span>
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          </div>
          
          {/* Abstract 3D shape preview */}
          <div className="relative z-10 flex items-center justify-center my-auto">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-purple-500 via-blue-500 to-cyan-400 p-[1px] shadow-xl rotate-12 group-hover:rotate-45 transition-transform duration-700">
              <div className="w-full h-full bg-[#050816] rounded-[15px] flex items-center justify-center">
                <Layout className="w-8 h-8 text-cyan-300" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between z-10 border-t border-white/10 pt-2 text-[10px] text-slate-400">
            <span>React R3F</span>
            <span>Tailwind v4</span>
          </div>
        </div>
      )
    },
    {
      id: 'portfolio',
      title: 'Spatial Canvas',
      category: 'Portfolio',
      description: 'Showcase your work with immersive 3D spatial cards, cursor physics, and interactive case study modals.',
      rating: '5.0',
      downloads: '18.9k',
      accent: 'from-cyan-400 to-teal-500',
      badgeColor: 'bg-cyan-950/60 text-cyan-300 border-cyan-500/30',
      previewIllustration: (
        <div className="w-full h-52 bg-[#090d22] relative overflow-hidden flex flex-col justify-between p-4 group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-dots-pattern opacity-30" />
          <div className="flex items-center justify-between z-10">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-purple-300">SPATIAL GALLERY</span>
            <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          </div>

          {/* Abstract 3D Portfolio gallery preview */}
          <div className="relative z-10 flex items-center justify-center my-auto gap-3">
            <div className="w-16 h-20 rounded-xl bg-cyan-500/20 border border-cyan-400/40 p-2 shadow-lg -rotate-6 group-hover:-rotate-12 transition-transform duration-500">
              <User className="w-6 h-6 text-cyan-300" />
            </div>
            <div className="w-20 h-24 rounded-xl bg-purple-500/30 border border-purple-400/40 p-2 shadow-xl z-10 group-hover:scale-110 transition-transform duration-500">
              <Sparkles className="w-8 h-8 text-purple-200" />
            </div>
            <div className="w-16 h-20 rounded-xl bg-blue-500/20 border border-blue-400/40 p-2 shadow-lg rotate-6 group-hover:rotate-12 transition-transform duration-500">
              <Briefcase className="w-6 h-6 text-blue-300" />
            </div>
          </div>

          <div className="flex items-center justify-between z-10 border-t border-white/10 pt-2 text-[10px] text-slate-400">
            <span>Fluid Shaders</span>
            <span>60 FPS</span>
          </div>
        </div>
      )
    },
    {
      id: 'agency',
      title: 'Aura Digital',
      category: 'Agency',
      description: 'Premium creative agency layout with dark mode glassmorphic grids, client showcases, and interactive cursor effects.',
      rating: '4.8',
      downloads: '9.4k',
      accent: 'from-blue-600 to-purple-600',
      badgeColor: 'bg-blue-950/60 text-blue-300 border-blue-500/30',
      previewIllustration: (
        <div className="w-full h-52 bg-[#090d22] relative overflow-hidden flex flex-col justify-between p-4 group-hover:scale-105 transition-transform duration-500">
          <div className="absolute inset-0 bg-grid-pattern opacity-25" />
          <div className="flex items-center justify-between z-10">
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-emerald-300">STUDIO ARCHITECTURE</span>
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>

          {/* Abstract 3D Agency preview */}
          <div className="relative z-10 flex items-center justify-center my-auto">
            <div className="w-32 h-20 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 p-[1px] shadow-2xl">
              <div className="w-full h-full bg-[#070a1c] rounded-[15px] p-2 flex items-center justify-around">
                <div className="w-6 h-6 rounded-lg bg-cyan-400/20 flex items-center justify-center">
                  <Briefcase className="w-3.5 h-3.5 text-cyan-300" />
                </div>
                <div className="w-6 h-6 rounded-lg bg-purple-400/20 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                </div>
                <div className="w-6 h-6 rounded-lg bg-emerald-400/20 flex items-center justify-center">
                  <Eye className="w-3.5 h-3.5 text-emerald-300" />
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between z-10 border-t border-white/10 pt-2 text-[10px] text-slate-400">
            <span>Multi-page</span>
            <span>GSAP + R3F</span>
          </div>
        </div>
      )
    }
  ];

  const filteredTemplates = filter === 'All' 
    ? templates 
    : templates.filter(t => t.category === filter);

  return (
    <section id="templates" className="py-28 px-8 relative z-10 bg-[#050816]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-cyan-500/30 text-xs font-mono text-cyan-300 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>READY-TO-USE ARCHITECTURE</span>
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold tracking-tight text-white font-heading">
              Crafted templates for <br />
              <span className="text-gradient-purple-blue">every industry.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10">
            {['All', 'Startup', 'Portfolio', 'Agency'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-xl text-xs font-semibold transition-all ${
                  filter === cat
                    ? 'bg-[#7C5CFC] text-white shadow-lg shadow-purple-600/30'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredTemplates.map((template, index) => (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group glass-panel rounded-3xl overflow-hidden border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-2xl flex flex-col justify-between"
            >
              {/* Card Media Preview */}
              <div className="relative overflow-hidden border-b border-white/10">
                {template.previewIllustration}

                {/* Hover Quick Action Overlay */}
                <div className="absolute inset-0 bg-[#050816]/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button 
                    onClick={() => alert(`Previewing ${template.title} in Live 3D Viewport...`)}
                    className="px-5 py-2.5 rounded-xl bg-white text-black font-semibold text-xs flex items-center gap-2 shadow-xl hover:scale-105 transition-transform"
                  >
                    <Eye className="w-4 h-4" /> Live Preview
                  </button>
                  <a 
                    href="#cta"
                    className="px-5 py-2.5 rounded-xl bg-[#7C5CFC] text-white font-semibold text-xs flex items-center gap-2 shadow-xl hover:scale-105 transition-transform"
                  >
                    <span>Use Template</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs font-mono px-3 py-1 rounded-full border ${template.badgeColor}`}>
                    {template.category}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-amber-400 font-mono">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{template.rating}</span>
                    <span className="text-slate-500">({template.downloads})</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white font-heading mb-2 group-hover:text-cyan-300 transition-colors">
                  {template.title}
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed font-sans">
                  {template.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
