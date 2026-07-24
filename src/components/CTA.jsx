import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Box, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

export default function CTA() {
  return (
    <section id="cta" className="py-28 px-8 relative z-10 bg-[#050816] overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        
        {/* Large Rounded Mesh Gradient Container */}
        <div className="relative rounded-[40px] p-12 lg:p-20 overflow-hidden bg-gradient-to-r from-[#111827] via-[#1a103c] to-[#0a1835] border border-purple-500/30 shadow-2xl">
          
          {/* Animated Mesh & Radial Orbs */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-[#7C5CFC]/30 to-[#00D4FF]/20 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[450px] h-[450px] bg-[#00D4FF]/20 rounded-full blur-[120px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '3s' }} />
          <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

          {/* Floating Glowing 3D Geometry Shapes */}
          <motion.div 
            animate={{ y: [-15, 15, -15], rotate: [0, 20, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-12 left-12 w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-400 to-blue-500 p-[1px] shadow-2xl shadow-cyan-500/30 opacity-70 hidden md:block"
          >
            <div className="w-full h-full bg-[#050816]/80 backdrop-blur-md rounded-[15px] flex items-center justify-center">
              <Box className="w-8 h-8 text-cyan-300" />
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [15, -15, 15], rotate: [0, -20, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-12 right-16 w-24 h-24 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 p-[1px] shadow-2xl shadow-purple-500/30 opacity-70 hidden md:block"
          >
            <div className="w-full h-full bg-[#050816]/80 backdrop-blur-md rounded-full flex items-center justify-center">
              <Sparkles className="w-10 h-10 text-purple-300 animate-pulse" />
            </div>
          </motion.div>

          {/* CTA Center Content */}
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-cyan-400/40 text-xs font-mono text-cyan-300 mb-8"
            >
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              <span>START CREATING IN MINUTES</span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-7xl font-bold tracking-tight text-white mb-6 font-heading leading-tight"
            >
              Ready to build something <br />
              <span className="text-gradient-cyan">extraordinary?</span>
            </motion.h2>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-lg lg:text-xl text-slate-300 font-sans mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Join over 500,000 creators, designers, and agencies crafting the future of the 3D interactive web.
            </motion.p>

            {/* Main Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Welcome to Orbit Studio! Free account workspace generated.");
                }}
                className="px-10 py-5 rounded-2xl bg-gradient-to-r from-[#7C5CFC] via-[#3B82F6] to-[#00D4FF] text-white font-bold text-lg shadow-2xl shadow-purple-600/50 flex items-center justify-center gap-3 group relative overflow-hidden w-full sm:w-auto"
              >
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <Sparkles className="w-5 h-5 text-cyan-200" />
                <span>Start Building Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </motion.div>

            {/* Micro details */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 mt-10">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free 14-day Pro trial</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-cyan-400" /> No credit card required</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-purple-400" /> Cancel anytime</span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
