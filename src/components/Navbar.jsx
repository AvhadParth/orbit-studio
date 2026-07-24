import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Orbit, Sparkles, ArrowRight, Layers, ShieldCheck, Zap } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav py-4 shadow-2xl shadow-purple-950/20' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7C5CFC] via-[#3B82F6] to-[#00D4FF] p-[1px] shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-all duration-300">
            <div className="w-full h-full bg-[#050816] rounded-[11px] flex items-center justify-center relative overflow-hidden">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-cyan-400 via-transparent to-transparent"
              />
              <Orbit className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              Orbit <span className="text-gradient-cyan">Studio</span>
            </span>
            <span className="text-[10px] tracking-widest uppercase font-mono text-slate-400 -mt-1 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              v2.5 Release
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="flex items-center gap-1 glass-panel px-6 py-2 rounded-full border border-white/10 shadow-inner">
          {[
            { name: 'Features', href: '#features' },
            { name: 'Studio Editor', href: '#editor' },
            { name: 'Templates', href: '#templates' },
            { name: 'Community', href: '#testimonials' },
            { name: 'Resources', href: '#stats' },
          ].map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="px-4 py-1.5 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-all duration-200"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-4">
          <a
            href="#editor"
            className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 transition-colors hidden lg:block"
          >
            Sign In
          </a>
          <motion.a
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            href="#cta"
            className="relative group overflow-hidden rounded-full p-[1px] font-semibold text-sm shadow-xl shadow-purple-600/25"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-[#7C5CFC] via-[#3B82F6] to-[#00D4FF] transition-all duration-300 group-hover:opacity-90"></span>
            <span className="relative px-6 py-2.5 rounded-full bg-[#050816]/60 backdrop-blur-md flex items-center gap-2 text-white group-hover:bg-transparent transition-all duration-300">
              <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
              <span>Start Building</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </span>
          </motion.a>
        </div>
      </div>
    </motion.header>
  );
}
