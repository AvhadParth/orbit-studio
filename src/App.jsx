import React, { useState } from 'react';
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
import AuthModal from './components/AuthModal';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white selection:bg-[#7C5CFC]/40 selection:text-cyan-200">
      {/* Fixed Header Navbar with Auth State */}
      <Navbar 
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthOpen(true)}
        onSignOut={handleSignOut}
      />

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

      {/* Auth Modal Overlay */}
      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
