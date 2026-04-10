import React from 'react';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  return (
    <footer className="border-t border-[rgba(245,241,235,0.06)] py-12 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Logo */}
        <AppLogo size={26} iconName="RadioIcon" text="Resonance" className="text-[rgba(245,241,235,0.6)]" />

        {/* Links */}
        <div className="flex items-center gap-8 text-sm text-[rgba(245,241,235,0.45)]">
          <a href="#seasons" className="hover:text-[#F5F1EB] transition-colors font-medium">Series</a>
          <a href="#demo"    className="hover:text-[#F5F1EB] transition-colors font-medium">Samples</a>
          <a href="#packages" className="hover:text-[#F5F1EB] transition-colors font-medium">Plans</a>
          <a href="#booking"  className="hover:text-[#F5F1EB] transition-colors font-medium">Contact</a>
        </div>

        {/* Legal */}
        <div className="flex items-center gap-4 text-xs text-[rgba(245,241,235,0.3)]">
          <span>© 2026 Resonance Audio</span>
          <span className="w-px h-3 bg-[rgba(245,241,235,0.12)]" />
          <a href="#" className="hover:text-[rgba(245,241,235,0.6)] transition-colors">Privacy</a>
          <span className="w-px h-3 bg-[rgba(245,241,235,0.12)]" />
          <a href="#" className="hover:text-[rgba(245,241,235,0.6)] transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}