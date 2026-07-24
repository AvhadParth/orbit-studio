import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import Features from './components/Features';
import EditorPreview from './components/EditorPreview';
import Templates from './components/Templates';
import Testimonials from './components/Testimonials';
import Stats from './components/Stats';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050816] text-white selection:bg-[#7C5CFC]/40 selection:text-cyan-200">
      {/* Fixed Header Navbar */}
      <Navbar />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero />

        {/* 2. Trusted By Brands */}
        <TrustedBy />

        {/* 3. Core Features */}
        <Features />

        {/* 4. Interactive Studio Editor Preview */}
        <EditorPreview />

        {/* 5. Templates Showcase */}
        <Templates />

        {/* 6. Client Testimonials */}
        <Testimonials />

        {/* 7. Key Statistics */}
        <Stats />

        {/* 8. Call To Action */}
        <CTA />
      </main>

      {/* 9. Footer */}
      <Footer />
    </div>
  );
}
