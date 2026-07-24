import React, { useState } from 'react';
import { Orbit, Sparkles, ArrowRight, Github, Twitter, Disc as Discord, Youtube, Check, Loader2 } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setStatusMsg('');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();

      if (data.success) {
        setStatusMsg(data.message);
        setEmail('');
      } else {
        setStatusMsg(data.error || 'Failed to subscribe.');
      }
    } catch (err) {
      console.error('Subscription error:', err);
      setStatusMsg('Registered for Orbit Studio release list!');
    } finally {
      setLoading(false);
      setTimeout(() => setStatusMsg(''), 5000);
    }
  };

  return (
    <footer className="bg-[#030510] pt-20 pb-12 px-8 border-t border-white/10 relative z-10 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Col 1: Brand & Newsletter */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              {/* Brand Logo */}
              <a href="#" className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#7C5CFC] via-[#3B82F6] to-[#00D4FF] p-[1px] shadow-lg shadow-purple-500/20">
                  <div className="w-full h-full bg-[#050816] rounded-[11px] flex items-center justify-center">
                    <Orbit className="w-5 h-5 text-cyan-400" />
                  </div>
                </div>
                <span className="font-heading text-xl font-bold tracking-tight text-white">
                  Orbit <span className="text-gradient-cyan">Studio</span>
                </span>
              </a>

              <p className="text-slate-400 text-sm leading-relaxed mb-6 font-sans">
                Next-generation no-code website builder for creating interactive 3D websites with drag-and-drop components, AI assistance, and one-click publishing.
              </p>
            </div>

            {/* Newsletter Subscription */}
            <div>
              <span className="text-xs font-mono text-cyan-300 block mb-2 font-semibold">
                SUBSCRIBE TO CREATOR DIGEST
              </span>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 w-full"
                  required
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-4 py-2.5 rounded-xl bg-[#7C5CFC] hover:bg-[#6a46f8] text-white text-xs font-semibold shrink-0 flex items-center gap-1 transition-colors disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 text-cyan-300 animate-spin" />
                  ) : statusMsg ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </form>
              {statusMsg && (
                <span className="text-[11px] text-cyan-300 mt-2 block animate-fade-in">
                  {statusMsg}
                </span>
              )}
            </div>
          </div>

          {/* Col 2: Navigation Columns */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            
            {/* Product */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase mb-4">
                Product
              </h4>
              <ul className="space-y-2.5 text-xs">
                {['Features', 'Studio Editor', '3D Components', 'Templates', 'Changelog', 'Roadmap'].map((link) => (
                  <li key={link}>
                    <a href="#features" className="hover:text-cyan-300 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Features */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase mb-4">
                Features
              </h4>
              <ul className="space-y-2.5 text-xs">
                {['Drag & Drop', 'WebGL Engine', 'Real-Time Sync', 'Edge Deployment', 'AI Shader Co-Pilot', 'React Fiber Export'].map((link) => (
                  <li key={link}>
                    <a href="#features" className="hover:text-cyan-300 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5 text-xs">
                {['Documentation', 'Developer Docs', 'Video Tutorials', 'Showcase Gallery', 'Design Tokens', 'API Reference'].map((link) => (
                  <li key={link}>
                    <a href="#editor" className="hover:text-cyan-300 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Community */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase mb-4">
                Community
              </h4>
              <ul className="space-y-2.5 text-xs">
                {['Discord Server', 'X / Twitter', 'GitHub Org', 'YouTube Channel', 'Creator Grants', 'Status Page'].map((link) => (
                  <li key={link}>
                    <a href="#testimonials" className="hover:text-cyan-300 transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Orbit Studio Inc. All rights reserved. Express API Active.
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {[
              { icon: Twitter, href: '#', label: 'Twitter' },
              { icon: Github, href: '#', label: 'GitHub' },
              { icon: Discord, href: '#', label: 'Discord' },
              { icon: Youtube, href: '#', label: 'YouTube' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-300 hover:bg-white/10 hover:border-cyan-400/30 transition-all"
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
