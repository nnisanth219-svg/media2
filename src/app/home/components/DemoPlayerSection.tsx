'use client';
import React, { useState, useEffect, useRef } from 'react';

const SAMPLE_EPISODES = [
  {
    title: 'The Pivot That Saved Everything',
    show: 'Founder Chronicles',
    duration: '42:15',
    guest: 'Marcus Chen, CEO of Pathlight',
    description: 'How a near-death experience with his first startup led Marcus to discover the billion-dollar opportunity nobody else saw coming.',
    progress: 38,
    accentColor: '#E85D4C',
  },
  {
    title: 'The Infrastructure Edge',
    show: 'Market Pulse',
    duration: '51:33',
    guest: 'Dr. Elena Vasquez & James Park',
    description: 'Two infrastructure veterans unpack why the next decade belongs to companies that master the invisible layer beneath everything.',
    progress: 22,
    accentColor: '#2DD4BF',
  },
  {
    title: 'Designing the Un-designable',
    show: 'Studio Sessions',
    duration: '38:47',
    guest: 'Creative Team at Notion',
    description: 'Inside the three-year journey to reimagine documentation — from rejected prototypes to 30 million users.',
    progress: 55,
    accentColor: '#F59E0B',
  },
];

const WAVE_HEIGHTS = Array.from({ length: 60 }, (_, i) => Math.round(35 + Math.sin(i * 0.4) * 20));

export default function DemoPlayerSection() {
  const [activeEp, setActiveEp] = useState(0);
  const [playing, setPlaying] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.1 }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-scale');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const ep = SAMPLE_EPISODES[activeEp];

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="py-28 px-6 lg:px-12 relative overflow-hidden noise-overlay"
      style={{ background: 'linear-gradient(180deg, #0A0F1C 0%, #111827 50%, #0A0F1C 100%)' }}
    >
      {/* Glow bg */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 750,
          height: 550,
          background: `radial-gradient(ellipse, ${ep.accentColor}0A 0%, transparent 70%)`,
          filter: 'blur(70px)',
          transition: 'background 0.8s ease',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="reveal inline-flex items-center gap-2 border border-[rgba(245,241,235,0.1)] rounded-full px-4 py-1.5 mb-6">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#2DD4BF"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8" stroke="#2DD4BF" fill="none" strokeWidth="1.5"/></svg>
            <span className="text-xs font-medium tracking-wider uppercase text-[rgba(245,241,235,0.5)]">
              Sample Productions
            </span>
          </div>
          <h2
            className="reveal font-display font-medium tracking-tight text-[#F5F1EB] stagger-1"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 1.1 }}
          >
            Experience the Quality.
            <br />
            <span style={{ color: '#E85D4C' }}>Before We Begin.</span>
          </h2>
          <p className="reveal stagger-2 text-[rgba(245,241,235,0.55)] text-lg mt-4 max-w-lg mx-auto">
            Three sample episodes. Three distinct formats. Listen and imagine your story told with this level of craft.
          </p>
        </div>

        {/* Episode selector */}
        <div className="reveal stagger-2 flex flex-col sm:flex-row gap-3 mb-8 justify-center">
          {SAMPLE_EPISODES.map((e, i) => (
            <button
              key={i}
              onClick={() => { setActiveEp(i); setPlaying(false); }}
              className="flex-1 text-left px-4 py-3.5 rounded-xl border transition-all duration-300"
              suppressHydrationWarning={true}
              style={{
                background: activeEp === i ? `${e.accentColor}10` : 'rgba(17,24,39,0.5)',
                borderColor: activeEp === i ? e.accentColor : 'rgba(245,241,235,0.08)',
                maxWidth: 240,
              }}
            >
              <div
                className="text-[10px] font-semibold uppercase tracking-wider mb-1"
                style={{ color: e.accentColor }}
              >
                {e.show}
              </div>
              <div className="text-sm font-medium text-[#F5F1EB] leading-snug">{e.title}</div>
            </button>
          ))}
        </div>

        {/* Player */}
        <div
          className="reveal-scale stagger-3 rounded-2xl overflow-hidden"
          style={{
            background: 'rgba(17,24,39,0.75)',
            border: `1px solid ${ep.accentColor}25`,
            backdropFilter: 'blur(20px)',
            boxShadow: `0 0 0 1px ${ep.accentColor}08, 0 28px 70px rgba(0,0,0,0.45)`,
          }}
        >
          {/* Player header */}
          <div
            className="px-8 pt-8 pb-6 border-b"
            style={{ borderColor: 'rgba(245,241,235,0.05)' }}
          >
            <div className="flex items-start justify-between gap-6">
              <div className="flex-1">
                <div
                  className="text-[10px] font-semibold uppercase tracking-wider mb-2"
                  style={{ color: ep.accentColor }}
                >
                  {ep.show} · Sample Episode
                </div>
                <h3 className="text-2xl font-medium font-display text-[#F5F1EB] mb-1">{ep.title}</h3>
                <p className="text-sm text-[rgba(245,241,235,0.5)]">with {ep.guest}</p>
                <p className="text-sm text-[rgba(245,241,235,0.45)] mt-3 leading-relaxed max-w-xl">{ep.description}</p>
              </div>
              <div
                className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center"
                style={{ background: `${ep.accentColor}12`, border: `1px solid ${ep.accentColor}25` }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={ep.accentColor} strokeWidth="1.5"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></svg>
              </div>
            </div>
          </div>

          {/* Waveform + controls */}
          <div className="px-8 py-6">
            {/* Waveform visualization */}
            <div className="flex items-end gap-[2px] h-20 mb-4 cursor-pointer" onClick={() => setPlaying(!playing)}>
              {WAVE_HEIGHTS.map((h, i) => {
                const isPast = (i / WAVE_HEIGHTS.length) * 100 < ep.progress;
                return (
                  <div
                    key={i}
                    className={playing ? 'wave-bar' : ''}
                    style={{
                      flex: 1,
                      height: `${h}%`,
                      borderRadius: 1.5,
                      background: isPast ? ep.accentColor : 'rgba(245,241,235,0.1)',
                      transition: 'background 0.3s',
                      '--duration': playing ? `${0.5 + (i % 5) * 0.1}s` : '0s',
                      '--delay': `${i * 0.015}s`,
                    } as React.CSSProperties}
                  />
                );
              })}
            </div>

            {/* Progress bar */}
            <div className="h-1 rounded-full bg-[rgba(245,241,235,0.06)] mb-4 cursor-pointer">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${ep.progress}%`, background: ep.accentColor }}
              />
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setPlaying(!playing)}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200"
                  suppressHydrationWarning={true}
                  style={{
                    background: ep.accentColor,
                    boxShadow: `0 0 16px ${ep.accentColor}40`,
                  }}
                >
                  {playing ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#0A0F1C"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
                  ) : (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#0A0F1C"><path d="M8 5v14l11-7z"/></svg>
                  )}
                </button>
                <div>
                  <div className="text-xs font-medium text-[#F5F1EB]">
                    {Math.floor((parseInt(ep.duration) * ep.progress) / 100)}:
                    {String(Math.floor(((parseInt(ep.duration.split(':')[1]) * ep.progress) / 100))).padStart(2, '0')}
                    <span className="text-[rgba(245,241,235,0.35)]"> / {ep.duration}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-[rgba(245,241,235,0.35)]">1x</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(245,241,235,0.35)" strokeWidth="1.5"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
              </div>
            </div>
          </div>
        </div>

        {/* CTA below player */}
        <div className="reveal text-center mt-10">
          <p className="text-[rgba(245,241,235,0.5)] text-sm mb-4">
            Ready to tell your story with this level of polish?
          </p>
          <a href="#booking" className="btn-primary px-8 py-3.5 rounded-lg text-base inline-block glow-coral">
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  );
}