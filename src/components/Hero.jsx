import React, { useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { 
  Play, Sparkles, Box, Layers, Sliders, Cpu, Eye, Code, Zap,
  MousePointer, ArrowUpRight, CheckCircle2, RotateCw, Sparkle
} from 'lucide-react';

export default function Hero() {
  // Mouse position state for radial glow tracking
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeTab, setActiveTab] = useState('3d');
  const [activeNode, setActiveNode] = useState('Glass Sphere');
  const [sphereRotation, setSphereRotation] = useState(45);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Parallax tilt for the float dashboard
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const handleHeroMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleHeroMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section 
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative min-h-screen pt-32 pb-24 px-8 overflow-hidden flex items-center justify-center bg-[#050816]"
    >
      {/* Dynamic Cursor Glow */}
      <div 
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(124, 92, 252, 0.15), transparent 80%)`,
        }}
      />

      {/* Hero Background Elements */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute inset-0 bg-dots-pattern opacity-20 pointer-events-none" />

      {/* Blurred Animated Glowing Blobs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#7C5CFC]/20 rounded-full blur-[140px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] bg-[#00D4FF]/15 rounded-full blur-[150px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '3s' }} />
      <div className="absolute top-1/3 right-1/3 w-[350px] h-[350px] bg-blue-600/15 rounded-full blur-[130px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '5s' }} />

      {/* Tiny Star Particles (SVG) */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(24)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-cyan-300 animate-ping"
            style={{
              top: `${(i * 37) % 90 + 5}%`,
              left: `${(i * 53) % 95 + 2}%`,
              width: `${(i % 3) + 1.5}px`,
              height: `${(i % 3) + 1.5}px`,
              opacity: 0.2 + (i % 5) * 0.15,
              animationDuration: `${3 + (i % 4) * 2}s`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column - Copy & CTAs */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col items-start text-left"
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-purple-500/30 text-xs font-semibold tracking-wide uppercase text-cyan-300 mb-8 shadow-lg shadow-purple-500/10"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>Next-Gen 3D Web Builder</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
            <span className="text-slate-300 font-normal">AI Powered</span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.08] mb-6 font-heading">
            Build immersive <br />
            <span className="text-gradient-cyan relative">
              websites
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-cyan-400/40" viewBox="0 0 200 12" fill="none">
                <path d="M2 10C50 3 150 3 198 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span> <br />
            that feel alive.
          </h1>

          {/* Subheading */}
          <p className="text-lg lg:text-xl text-slate-300 font-sans font-normal leading-relaxed mb-10 max-w-xl">
            Create beautiful interactive experiences with drag-and-drop 3D components, AI assistance, and one-click publishing.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#cta"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-[#7C5CFC] via-[#3B82F6] to-[#00D4FF] text-white font-semibold text-base shadow-2xl shadow-purple-600/40 flex items-center justify-center gap-3 group relative overflow-hidden"
            >
              <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <Box className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
              <span>Start Building Free</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </motion.a>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => alert("Launching Orbit Studio Interactive Demo Video...")}
              className="px-7 py-4 rounded-2xl glass-panel border border-white/15 text-white font-semibold text-base hover:bg-white/10 flex items-center justify-center gap-3 transition-all shadow-lg"
            >
              <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center border border-cyan-400/30 text-cyan-300">
                <Play className="w-4 h-4 fill-cyan-300 translate-x-0.5" />
              </div>
              <span>Watch Demo</span>
            </motion.button>
          </div>

          {/* Micro Trust Bullet Points */}
          <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400 font-medium pt-2 border-t border-white/10 w-full">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>No coding required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Export to React & Webflow</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-400" />
              <span>60 FPS WebGL Physics</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Premium Floating 3D Dashboard Mockup */}
        <motion.div 
          style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 relative flex justify-center perspective-1000"
        >
          {/* Animated Glowing Orbs Behind Dashboard */}
          <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#7C5CFC]/30 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#00D4FF]/25 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }} />

          {/* Dashboard Container - Floating */}
          <div className="w-full max-w-xl glass-panel-glow rounded-3xl p-4 shadow-2xl border border-white/15 relative animate-float backdrop-blur-2xl bg-[#0f172a]/80">
            
            {/* Window Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 px-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                <span className="text-xs text-slate-400 font-mono ml-2">orbit-studio // main_canvas.3d</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 rounded-lg px-2.5 py-1 text-xs text-slate-300 border border-white/10 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>WebGL 2.0 • 60 FPS</span>
              </div>
            </div>

            {/* Dashboard Inner Grid */}
            <div className="grid grid-cols-12 gap-3 h-[420px]">
              
              {/* Left Sidebar - Layers & Tools */}
              <div className="col-span-3 bg-[#0a0f24]/90 rounded-2xl p-3 border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    <span className="flex items-center gap-1.5"><Layers className="w-3.5 h-3.5 text-cyan-400" /> Layers</span>
                  </div>
                  <div className="space-y-1">
                    {[
                      { name: 'Glass Sphere', icon: Box, active: activeNode === 'Glass Sphere' },
                      { name: 'Orbital Ring', icon: RotateCw, active: activeNode === 'Orbital Ring' },
                      { name: 'Mesh Grid', icon: Cpu, active: activeNode === 'Mesh Grid' },
                      { name: 'Ambient Light', icon: Sparkles, active: activeNode === 'Ambient Light' },
                    ].map((layer) => (
                      <button
                        key={layer.name}
                        onClick={() => setActiveNode(layer.name)}
                        className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          layer.active 
                            ? 'bg-[#7C5CFC]/30 text-cyan-300 border border-[#7C5CFC]/50 shadow-sm' 
                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <layer.icon className={`w-3.5 h-3.5 ${layer.active ? 'text-cyan-400' : 'text-slate-500'}`} />
                        <span className="truncate">{layer.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-white/10">
                  <div className="text-[10px] text-slate-500 font-mono mb-1">AI ASSISTANT</div>
                  <div className="p-2 rounded-xl bg-purple-950/30 border border-purple-500/30 text-[11px] text-purple-200 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 animate-pulse" />
                    <span className="truncate">"Add glass refraction"</span>
                  </div>
                </div>
              </div>

              {/* Center Canvas - 3D Render Interactive Preview */}
              <div className="col-span-6 bg-[#030612] rounded-2xl p-4 border border-white/10 relative overflow-hidden flex flex-col items-center justify-center group">
                
                {/* Canvas grid lines */}
                <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

                {/* Simulated 3D Glass Sphere Object */}
                <div className="relative w-44 h-44 flex items-center justify-center">
                  
                  {/* Outer Orbiting Glow Ring */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border border-cyan-400/40 border-dashed p-2"
                  />
                  
                  {/* Inner Orb Sphere */}
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.05, 1],
                      rotateY: [0, 180, 360],
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-36 h-36 rounded-full bg-gradient-to-tr from-[#7C5CFC] via-[#3B82F6] to-[#00D4FF] p-[2px] shadow-[0_0_50px_rgba(124,92,252,0.5)] relative overflow-hidden cursor-grab active:cursor-grabbing"
                  >
                    <div className="w-full h-full rounded-full bg-[#050816]/70 backdrop-blur-md relative flex items-center justify-center">
                      <div className="absolute -top-6 -left-6 w-24 h-24 bg-cyan-400/40 rounded-full blur-xl" />
                      <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-purple-500/50 rounded-full blur-xl" />
                      <Box className="w-12 h-12 text-cyan-300 drop-shadow-[0_0_15px_rgba(0,212,255,0.8)]" />
                    </div>
                  </motion.div>

                  {/* Floating Cursor Overlay inside Canvas */}
                  <motion.div 
                    animate={{ 
                      x: [20, -30, 20], 
                      y: [-20, 30, -20] 
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-4 right-4 pointer-events-none"
                  >
                    <MousePointer className="w-5 h-5 text-cyan-400 drop-shadow-[0_0_8px_rgba(0,212,255,0.8)] fill-cyan-400" />
                    <span className="ml-5 -mt-3 block text-[10px] font-mono px-2 py-0.5 bg-cyan-500 text-black font-bold rounded-md shadow-md">
                      Designer_01
                    </span>
                  </motion.div>
                </div>

                {/* Canvas Bottom Toolbar */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between bg-white/5 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-xs">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Sliders className="w-3.5 h-3.5 text-purple-400" />
                    <span className="font-mono text-[11px]">{activeNode}</span>
                  </div>
                  <span className="text-[10px] text-cyan-400 font-mono">X: 120 Y: 45 Z: 0</span>
                </div>
              </div>

              {/* Right Sidebar - Properties Panel */}
              <div className="col-span-3 bg-[#0a0f24]/90 rounded-2xl p-3 border border-white/10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    <span className="flex items-center gap-1.5"><Sliders className="w-3.5 h-3.5 text-purple-400" /> Properties</span>
                  </div>

                  <div className="space-y-3">
                    {/* Material Slider */}
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                        <span>Roughness</span>
                        <span className="font-mono text-cyan-400">0.12</span>
                      </div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full w-[25%]" />
                      </div>
                    </div>

                    {/* Transmission Slider */}
                    <div>
                      <div className="flex justify-between text-[11px] text-slate-300 mb-1">
                        <span>Refraction</span>
                        <span className="font-mono text-cyan-400">1.52</span>
                      </div>
                      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full w-[75%]" />
                      </div>
                    </div>

                    {/* Color Swatches */}
                    <div>
                      <span className="text-[11px] text-slate-400 block mb-1">Emission</span>
                      <div className="flex gap-1.5">
                        <div className="w-5 h-5 rounded-full bg-[#7C5CFC] ring-2 ring-white/50 cursor-pointer" />
                        <div className="w-5 h-5 rounded-full bg-[#00D4FF] cursor-pointer hover:scale-110 transition-transform" />
                        <div className="w-5 h-5 rounded-full bg-pink-500 cursor-pointer hover:scale-110 transition-transform" />
                        <div className="w-5 h-5 rounded-full bg-amber-400 cursor-pointer hover:scale-110 transition-transform" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Deploy Card */}
                <div className="bg-gradient-to-br from-purple-900/40 to-blue-900/40 p-2.5 rounded-xl border border-purple-400/30">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-white mb-1">
                    <span>Export Target</span>
                    <span className="text-[9px] bg-cyan-400/20 text-cyan-300 px-1.5 py-0.5 rounded font-mono">React Three Fiber</span>
                  </div>
                  <button className="w-full py-1 bg-[#7C5CFC] hover:bg-[#6b47fc] text-white text-[11px] font-semibold rounded-lg shadow-md transition-colors flex items-center justify-center gap-1">
                    <Zap className="w-3 h-3" /> One-Click Export
                  </button>
                </div>
              </div>

            </div>

            {/* Floating Glass Widget Notification Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 glass-panel border border-cyan-400/30 p-3 rounded-2xl shadow-2xl flex items-center gap-3 bg-[#0a0f24]/90 backdrop-blur-xl max-w-xs"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400 to-blue-500 flex items-center justify-center text-black font-bold shrink-0 shadow-lg">
                <Sparkle className="w-5 h-5 fill-white text-white" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white">AI Physics Generated</h4>
                <p className="text-[11px] text-slate-400">Dynamic refraction & 60fps lighting compiled.</p>
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
