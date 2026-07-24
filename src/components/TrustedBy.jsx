import React from 'react';
import { motion } from 'framer-motion';
import { Hexagon, Disc, Triangle, Shield, Aperture, Layers } from 'lucide-react';

export default function TrustedBy() {
  const logos = [
    { name: 'NovaLabs', icon: Hexagon, desc: 'AI Infrastructure' },
    { name: 'Pixel Forge', icon: Disc, desc: 'Creative Engine' },
    { name: 'Skyframe', icon: Triangle, desc: '3D Spatial Cloud' },
    { name: 'LumaTech', icon: Shield, desc: 'Design Systems' },
    { name: 'North Studio', icon: Aperture, desc: 'Digital Agency' },
    { name: 'Vertex', icon: Layers, desc: 'WebGL Computing' },
  ];

  return (
    <section className="py-16 px-8 relative z-10 border-y border-white/5 bg-[#050816]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-xs font-semibold tracking-widest uppercase text-slate-300 mb-10">
          Powering immersive digital experiences for world-class teams
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4, scale: 1.03 }}
              className="group glass-panel p-4 rounded-2xl border-white/5 hover:border-cyan-400/30 transition-all duration-300 flex flex-col items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-cyan-500/10"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#7C5CFC]/20 transition-colors duration-300">
                <logo.icon className="w-5 h-5 text-slate-400 group-hover:text-cyan-300 transition-colors duration-300" />
              </div>
              <span className="font-heading font-bold text-sm tracking-tight text-slate-300 group-hover:text-white transition-colors duration-300">
                {logo.name}
              </span>
              <span className="text-[10px] text-slate-300 font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mt-1">
                {logo.desc}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
