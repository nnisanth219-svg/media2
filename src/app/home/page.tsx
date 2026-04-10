import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import MarqueeTicker from './components/MarqueeTicker';
import SeasonsSection from './components/SeasonsSection';
import DemoPlayerSection from './components/DemoPlayerSection';
import PackagesSection from './components/PackagesSection';
import BookingSection from './components/BookingSection';

export default function HomePage() {
  return (
    <main
      className="min-h-screen overflow-x-hidden"
      style={{ background: '#0A0F1C' }}
    >
      <Header />
      <HeroSection />
      <MarqueeTicker />
      <SeasonsSection />
      <DemoPlayerSection />
      <PackagesSection />
      <BookingSection />
      <Footer />
    </main>
  );
}