'use client';
import React, { useState, useEffect } from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Series', href: '#seasons' },
    { label: 'Samples', href: '#demo' },
    { label: 'Plans', href: '#packages' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-[rgba(10,15,28,0.95)] backdrop-blur-xl border-b border-[rgba(245,241,235,0.06)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <AppLogo
            size={28}
            iconName="RadioIcon"
            text="Resonance"
            className="text-warm"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks?.map((l) => (
            <a
              key={l?.label}
              href={l?.href}
              className="text-sm font-medium text-[rgba(245,241,235,0.6)] hover:text-[#F5F1EB] transition-colors duration-200"
            >
              {l?.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="#demo"
            className="text-sm font-medium text-[#2DD4BF] hover:text-[#5EEAD4] transition-colors"
          >
            Listen to Samples
          </a>
          <a
            href="#booking"
            className="btn-primary text-sm px-6 py-2.5 rounded-lg"
          >
            Start a Project
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[#F5F1EB] p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          )}
        </button>
      </div>
      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[rgba(10,15,28,0.98)] backdrop-blur-xl border-t border-[rgba(245,241,235,0.08)] px-6 pb-8 pt-5">
          <nav className="flex flex-col gap-5">
            {navLinks?.map((l) => (
              <a
                key={l?.label}
                href={l?.href}
                onClick={() => setMenuOpen(false)}
                className="text-lg font-medium text-[rgba(245,241,235,0.7)] hover:text-[#2DD4BF] transition-colors"
              >
                {l?.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="btn-primary text-sm px-5 py-3 rounded-lg text-center mt-3"
            >
              Start a Project
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}