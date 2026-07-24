import React, { useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers, Award, Sparkles, Globe, TrendingUp } from 'lucide-react';

export default function Stats() {
  const stats = [
    {
      value: '500K+',
      label: 'Projects Created',
      description: 'Websites & 3D apps built by global creators',
      icon: Layers,
      accent: 'from-purple-500 to-indigo-500',
    },
    {
      value: '98%',
      label: 'Customer Satisfaction',
      description: 'Rated 5-stars by professional design agencies',
      icon: Award,
      accent: 'from-cyan-400 to-blue-500',
    },
    {
      value: '80+',
      label: 'Premium Templates',
      description: 'Production-ready 3D components & scenes',
      icon: Sparkles,
      accent: 'from-blue-500 to-purple-600',
    },
    {
      value: '45+',
      label: 'Countries',
      description: 'Global developer community & edge nodes',
      icon: Globe,
      accent: 'from-indigo-500 to-cyan-400',
    },
  ];

  return (
    <section id="stats" className="py-24 px-8 relative z-10 bg-[#050816] border-y border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-2xl relative overflow-hidden group"
            >
              {/* Background Glow */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-[#7C5CFC]/10 rounded-full blur-2xl group-hover:bg-[#00D4FF]/20 transition-all duration-300" />

              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${stat.accent} p-[1px] mb-6 shadow-lg`}>
                <div className="w-full h-full bg-[#050816] rounded-[15px] flex items-center justify-center">
                  <stat.icon className="w-6 h-6 text-cyan-300 group-hover:scale-110 transition-transform" />
                </div>
              </div>

              {/* Metric Value */}
              <div className="font-heading font-bold text-5xl lg:text-6xl text-white tracking-tight mb-2 group-hover:text-gradient-cyan transition-colors">
                {stat.value}
              </div>

              {/* Label & Subtitle */}
              <h3 className="font-heading font-bold text-lg text-slate-200 mb-1">
                {stat.label}
              </h3>
              <p className="text-xs text-slate-400 font-sans leading-relaxed">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
