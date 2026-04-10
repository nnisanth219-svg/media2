'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const REEL_FRAMES = [
  { label: 'FOUNDER STORIES', sub: 'Building in the Open', color: '#E85D4C' },
  { label: 'PRODUCT LAUNCHES', sub: 'The Moment of Truth', color: '#2DD4BF' },
  { label: 'INDUSTRY INSIGHTS', sub: 'Expert Perspectives', color: '#F59E0B' },
  { label: 'COMPANY CULTURE', sub: 'Inside the Process', color: '#E85D4C' },
];

const WAVE_BARS = Array.from({ length: 28 }, (_, i) => ({
  height: Math.round(35 + Math.sin(i * 0.7) * 15),
  duration: (0.6 + (i % 5) * 0.12).toFixed(2),
  delay: (i * 0.05).toFixed(2),
}));

export default function HeroSection() {
  const frameRef = useRef<HTMLDivElement>(null);
  const currentFrame = useRef(0);

  useEffect(() => {
    const frames = frameRef.current?.querySelectorAll<HTMLDivElement>('.reel-frame');
    if (!frames || frames.length === 0) return;
    frames[0].style.opacity = '1';

    const interval = setInterval(() => {
      frames[currentFrame.current].style.opacity = '0';
      currentFrame.current = (currentFrame.current + 1) % frames.length;
      frames[currentFrame.current].style.opacity = '1';
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden noise-overlay">
      {/* Atmospheric BG */}
      <div
        className="scroll-blur-bg fixed inset-0 -z-20"
        style={{
          background: 'radial-gradient(ellipse 75% 55% at 50% 45%, #111827 0%, #0A0F1C 70%)',
        }}
      />
      {/* Coral glow blob */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -z-10 pointer-events-none"
        style={{
          width: 600,
          height: 450,
          background: 'radial-gradient(ellipse, rgba(232,93,76,0.12) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />
      {/* Teal glow lower-left */}
      <div
        className="absolute bottom-0 left-0 -z-10 pointer-events-none"
        style={{
          width: 350,
          height: 350,
          background: 'radial-gradient(ellipse, rgba(45,212,191,0.06) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />
      {/* Amber glow right */}
      <div
        className="absolute top-1/4 right-0 -z-10 pointer-events-none"
        style={{
          width: 300,
          height: 300,
          background: 'radial-gradient(ellipse, rgba(245,158,11,0.05) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-24 flex flex-col lg:flex-row items-center gap-16 lg:gap-20">

        {/* LEFT: Copy */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 border border-[rgba(232,93,76,0.25)] rounded-full px-4 py-1.5 mb-8"
            style={{
              background: 'rgba(232,93,76,0.05)',
              animation: 'fadeInUp 0.8s ease-out 0.2s both',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#E85D4C] glow-coral" />
            <span className="text-xs font-medium text-[#E85D4C] tracking-wider uppercase">
              Premium Audio Production
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display font-semibold leading-[1.1] mb-6"
            style={{
              fontSize: 'clamp(2.8rem, 6vw, 5.5rem)',
              color: '#F5F1EB',
              animation: 'fadeInUp 1s ease-out 0.35s both',
            }}
          >
            Stories That
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, #E85D4C 0%, #2DD4BF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Resonate.
            </span>
          </h1>

          {/* Sub */}
          <p
            className="text-lg lg:text-xl text-[rgba(245,241,235,0.6)] leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10"
            style={{ animation: 'fadeInUp 0.9s ease-out 0.55s both', fontWeight: 400 }}
          >
            Boutique podcast production for visionary brands. We craft audio
            narratives that turn your expertise into content audiences genuinely
            want to hear.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            style={{ animation: 'fadeInUp 0.9s ease-out 0.7s both' }}
          >
            <a href="#booking" className="btn-primary px-8 py-3.5 rounded-lg text-base glow-coral">
              Start Your Project
            </a>
            <a href="#demo" className="btn-secondary px-8 py-3.5 rounded-lg text-base flex items-center justify-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
              Listen to Samples
            </a>
          </div>

          {/* Stats row */}
          <div
            className="flex items-center gap-10 mt-12 justify-center lg:justify-start"
            style={{ animation: 'fadeInUp 0.9s ease-out 0.85s both' }}
          >
            {[
              { val: '200+', label: 'Episodes Crafted' },
              { val: '60+', label: 'Brand Partners' },
              { val: '8.2M', label: 'Minutes Streamed' },
            ].map((s) => (
              <div key={s.label} className="text-center lg:text-left">
                <div
                  className="text-2xl font-semibold font-display"
                  style={{ color: '#2DD4BF' }}
                >
                  {s.val}
                </div>
                <div className="text-xs text-[rgba(245,241,235,0.45)] tracking-wide mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Device mockup */}
        <div
          className="relative flex-shrink-0"
          style={{ animation: 'fadeInScale 1.1s ease-out 0.5s both' }}
        >
          {/* Floating now playing card — top left */}
          <div
            className="absolute -left-10 top-14 z-20 hidden lg:block"
            style={{ animation: 'deviceFloat 5s ease-in-out 0.5s infinite' }}
          >
            <div
              className="rounded-xl px-4 py-3 text-xs font-medium"
              style={{
                background: 'rgba(17,24,39,0.9)',
                border: '1px solid rgba(232,93,76,0.25)',
                backdropFilter: 'blur(14px)',
                color: '#E85D4C',
                minWidth: 170,
              }}
            >
              <div className="text-[10px] text-[rgba(245,241,235,0.45)] uppercase tracking-wider mb-1.5">Now Playing</div>
              <div style={{ color: '#F5F1EB' }}>The Founder&apos;s Path Ep.24</div>
              <div className="flex items-center gap-1.5 mt-2.5">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="wave-bar rounded-full bg-[#E85D4C]"
                    style={{
                      width: 2.5,
                      height: 12,
                      '--duration': `${0.6 + i * 0.12}s`,
                      '--delay': `${i * 0.08}s`,
                    } as React.CSSProperties}
                  />
                ))}
                <span className="text-[10px] text-[rgba(245,241,235,0.4)] ml-1.5">18:32</span>
              </div>
            </div>
          </div>

          {/* Floating production card — bottom right */}
          <div
            className="absolute -right-8 bottom-20 z-20 hidden lg:block"
            style={{ animation: 'deviceFloat 6s ease-in-out 1s infinite' }}
          >
            <div
              className="rounded-xl px-4 py-3 text-xs"
              style={{
                background: 'rgba(17,24,39,0.9)',
                border: '1px solid rgba(45,212,191,0.25)',
                backdropFilter: 'blur(14px)',
                minWidth: 160,
              }}
            >
              <div className="text-[10px] text-[rgba(245,241,235,0.4)] uppercase tracking-wider mb-1.5">Production Status</div>
              <div className="font-medium font-display" style={{ color: '#2DD4BF' }}>In Post-Production</div>
              <div className="text-[10px] text-[rgba(245,241,235,0.4)] mt-1">Episode releasing Friday</div>
            </div>
          </div>

          {/* Device shell */}
          <div
            className="device-float relative"
            style={{
              width: 260,
              height: 520,
              borderRadius: '2rem',
              border: '1px solid rgba(245,241,235,0.1)',
              background: '#0A0F1C',
              overflow: 'hidden',
              boxShadow: '0 0 0 1px rgba(245,241,235,0.05), 0 28px 70px rgba(0,0,0,0.5), 0 0 50px rgba(232,93,76,0.06)',
            }}
          >
            {/* Notch */}
            <div
              className="absolute top-3 left-1/2 -translate-x-1/2 z-30 rounded-full"
              style={{ width: 76, height: 20, background: '#0A0F1C', border: '1px solid rgba(245,241,235,0.05)' }}
            />

            {/* Reel frames */}
            <div ref={frameRef} className="absolute inset-0">
              {REEL_FRAMES.map((f, i) => (
                <div
                  key={i}
                  className="reel-frame absolute inset-0 flex flex-col items-center justify-center px-6"
                  style={{
                    opacity: 0,
                    transition: 'opacity 0.5s ease',
                    background: `radial-gradient(ellipse at 50% 30%, ${f.color}12 0%, #0A0F1C 70%)`,
                  }}
                >
                  <AppImage
                    src={
                      i === 0
                        ? 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400'
                        : i === 1
                        ? 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400'
                        : i === 2
                        ? 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400'
                        : 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400'
                    }
                    alt={`${f.label} — audio storytelling production`}
                    fill
                    className="object-cover"
                    style={{ opacity: 0.3 }}
                  />
                  <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(10,15,28,0.92) 0%, transparent 55%)' }} />
                  <div className="relative z-10 text-center">
                    <div
                      className="text-[10px] font-semibold tracking-wider uppercase mb-3"
                      style={{ color: f.color }}
                    >
                      {f.label}
                    </div>
                    <div className="text-lg font-medium font-display text-[#F5F1EB] leading-tight mb-5">
                      {f.sub}
                    </div>
                    {/* Waveform */}
                    <div className="flex items-end justify-center gap-[3px] h-9">
                      {WAVE_BARS.slice(0, 14).map((b, j) => (
                        <div
                          key={j}
                          className="wave-bar rounded-full"
                          style={{
                            width: 2.5,
                            height: b.height * 0.35,
                            background: f.color,
                            '--duration': `${b.duration}s`,
                            '--delay': `${b.delay}s`,
                            opacity: 0.65,
                          } as React.CSSProperties}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom bar */}
            <div
              className="absolute bottom-0 left-0 right-0 px-5 py-4 z-20"
              style={{ background: 'rgba(10,15,28,0.9)', backdropFilter: 'blur(14px)' }}
            >
              <div className="flex items-center justify-between mb-2.5">
                <div className="w-2 h-2 rounded-full bg-[#E85D4C] glow-coral" />
                <span className="text-[10px] text-[rgba(245,241,235,0.4)] tracking-wider uppercase">Resonance</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E85D4C" strokeWidth="1.5"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>
              </div>
              <div className="h-[2px] rounded-full bg-[rgba(245,241,235,0.06)]">
                <div className="h-full rounded-full bg-[#E85D4C] progress-anim" style={{ width: '0%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-[10px] uppercase tracking-wider text-[rgba(245,241,235,0.4)]">Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E85D4C" strokeWidth="1.5" strokeLinecap="round"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
      </div>
    </section>
  );
}