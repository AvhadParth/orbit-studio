import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Orbit, Sparkles, ArrowRight, User, LogOut, Settings, Layout, ChevronDown, Check } from 'lucide-react';

export default function Navbar({ currentUser, onOpenAuth, onSignOut }) {
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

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
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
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
        <nav className="flex items-center gap-1 glass-panel px-6 py-2 rounded-full border border-white/10 shadow-inner hidden md:flex">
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

        {/* Right Auth / Action Area */}
        <div className="flex items-center gap-4">
          {currentUser ? (
            /* Authenticated User Menu Dropdown */
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-full glass-panel border border-cyan-400/40 hover:border-cyan-400 transition-all text-left group"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#7C5CFC] to-[#00D4FF] p-[1px]">
                  <div className="w-full h-full bg-[#050816] rounded-full flex items-center justify-center font-bold text-xs text-cyan-300">
                    {currentUser.avatar || 'OS'}
                  </div>
                </div>
                <div className="hidden sm:block">
                  <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors leading-tight">
                    {currentUser.name}
                  </div>
                  <div className="text-[10px] text-slate-400 font-mono -mt-0.5">
                    {currentUser.role || 'Pro Plan'}
                  </div>
                </div>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* User Dropdown Menu */}
              <AnimatePresence>
                {userMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-2 w-56 glass-panel-glow rounded-2xl p-2 border border-white/20 shadow-2xl bg-[#090e24]/95 backdrop-blur-xl z-50"
                  >
                    <div className="p-2 border-b border-white/10 mb-1">
                      <p className="text-xs font-bold text-white">{currentUser.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{currentUser.email}</p>
                    </div>

                    <a
                      href="#editor"
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <Layout className="w-4 h-4 text-cyan-400" />
                      <span>My 3D Workspaces</span>
                    </a>

                    <a
                      href="#editor"
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
                    >
                      <Settings className="w-4 h-4 text-purple-400" />
                      <span>Account Settings</span>
                    </a>

                    <div className="border-t border-white/10 my-1"></div>

                    <button
                      onClick={() => {
                        setUserMenuOpen(false);
                        onSignOut();
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-rose-300 hover:text-rose-200 hover:bg-rose-950/40 transition-colors"
                    >
                      <LogOut className="w-4 h-4 text-rose-400" />
                      <span>Sign Out</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            /* Logged Out Actions */
            <>
              <button
                onClick={onOpenAuth}
                className="text-sm font-medium text-slate-300 hover:text-white px-3 py-2 transition-colors hidden sm:block"
              >
                Sign In
              </button>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenAuth}
                className="relative group overflow-hidden rounded-full p-[1px] font-semibold text-sm shadow-xl shadow-purple-600/25"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-[#7C5CFC] via-[#3B82F6] to-[#00D4FF] transition-all duration-300 group-hover:opacity-90"></span>
                <span className="relative px-6 py-2.5 rounded-full bg-[#050816]/60 backdrop-blur-md flex items-center gap-2 text-white group-hover:bg-transparent transition-all duration-300">
                  <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" />
                  <span>Start Building</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                </span>
              </motion.button>
            </>
          )}
        </div>
      </div>
    </motion.header>
  );
}
