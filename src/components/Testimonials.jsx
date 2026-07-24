import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle2, Sparkles } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Emma Carter',
      role: 'Creative Director',
      company: 'Apex Design Lab',
      avatarBg: 'from-purple-500 to-indigo-600',
      initials: 'EC',
      quote: 'Orbit Studio allowed our agency to ship 3D interactive landing pages in days instead of weeks. The GLSL shaders and instant Webflow export feel like pure magic.',
      rating: 5,
    },
    {
      name: 'Daniel Ross',
      role: 'Founder & CEO',
      company: 'Veloce AI',
      avatarBg: 'from-cyan-400 to-blue-600',
      initials: 'DR',
      quote: 'Our conversion rate jumped 42% after switching our product launch page to an Orbit Studio template. The 60fps WebGL rendering is butter smooth.',
      rating: 5,
    },
    {
      name: 'Sophia Kim',
      role: 'Lead Product Designer',
      company: 'Mirage Spatial',
      avatarBg: 'from-blue-500 to-purple-600',
      initials: 'SK',
      quote: 'The real-time multi-cursor collaboration and visual node graph give our team complete creative freedom. I cannot recommend Orbit Studio enough!',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-28 px-8 relative z-10 bg-[#050816] overflow-hidden">
      {/* Background glowing blurred orb */}
      <div className="absolute bottom-10 left-1/4 w-[500px] h-[500px] bg-[#7C5CFC]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-cyan-500/30 text-xs font-mono text-cyan-300 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>LOVED BY CREATORS WORLDWIDE</span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold tracking-tight text-white mb-6 font-heading">
            Trusted by lead designers <br />
            <span className="text-gradient-cyan">and visionary founders.</span>
          </h2>

          <p className="text-slate-300 text-lg font-sans">
            See how top design teams use Orbit Studio to build world-class 3D web experiences.
          </p>
        </div>

        {/* 3 Testimonials Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 shadow-2xl relative flex flex-col justify-between group"
            >
              {/* Top Quote Icon & 5 Star Rating */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-white/10 group-hover:text-cyan-400/20 transition-colors" />
                </div>

                {/* Quote Body */}
                <p className="text-slate-200 text-sm leading-relaxed font-sans mb-8 italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                {/* Avatar */}
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${t.avatarBg} p-[1px] shadow-lg shrink-0`}>
                  <div className="w-full h-full bg-[#050816] rounded-[15px] flex items-center justify-center font-heading font-bold text-sm text-cyan-300">
                    {t.initials}
                  </div>
                </div>

                {/* Info */}
                <div>
                  <h4 className="font-heading font-bold text-white text-base flex items-center gap-1.5">
                    <span>{t.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  </h4>
                  <p className="text-xs text-slate-400 font-sans">
                    {t.role} • <span className="text-slate-300 font-semibold">{t.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
