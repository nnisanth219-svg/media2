'use client';
import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

const SERIES = [
  {
    id: 'founder',
    label: 'Collection 01',
    name: 'Founder Chronicles',
    tagline: 'The untold stories behind companies that changed everything.',
    description:
      'We spend weeks with visionary leaders, capturing their pivotal moments, failures, and breakthroughs. Each episode reveals the human story behind the business headlines — intimate conversations that inspire and educate your audience.',
    accentColor: '#E85D4C',
    accentBg: 'rgba(232,93,76,0.05)',
    accentBorder: 'rgba(232,93,76,0.2)',
    stats: [
      { val: '8 eps', label: 'Per Collection' },
      { val: '5 days', label: 'Production Time' },
      { val: '3.2M', label: 'Avg Downloads' },
    ],
    episodeTitle: 'The Pivot Point — Sara Chen',
    episodeDuration: '42:15',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800',
    imageAlt: 'Business leader in thoughtful discussion during professional podcast recording',
    clients: ['Notion', 'Linear', 'Figma'],
  },
  {
    id: 'market',
    label: 'Collection 02',
    name: 'Market Pulse',
    tagline: 'Real-time insights from the people shaping tomorrow.',
    description:
      'Our team embeds with analysts, researchers, and industry pioneers to capture emerging trends as they happen. The result: timely episodes that position your brand at the forefront of the conversation.',
    accentColor: '#2DD4BF',
    accentBg: 'rgba(45,212,191,0.05)',
    accentBorder: 'rgba(45,212,191,0.2)',
    stats: [
      { val: '12 eps', label: 'Per Quarter' },
      { val: 'Weekly', label: 'Release Schedule' },
      { val: '1.8M', label: 'Monthly Reach' },
    ],
    episodeTitle: 'AI Infrastructure — The Next Decade',
    episodeDuration: '51:33',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800',
    imageAlt: 'Team collaboration in modern office discussing market strategy',
    clients: ['Stripe', 'Andreessen Horowitz', 'Sequoia'],
  },
  {
    id: 'studio',
    label: 'Collection 03',
    name: 'Studio Sessions',
    tagline: 'Inside the creative process of exceptional teams.',
    description:
      'We document how remarkable products come to life — from first sketch to final launch. These behind-the-scenes narratives reveal the craft, culture, and collaboration that separate good companies from legendary ones.',
    accentColor: '#F59E0B',
    accentBg: 'rgba(245,158,11,0.05)',
    accentBorder: 'rgba(245,158,11,0.2)',
    stats: [
      { val: '6 eps', label: 'Per Series' },
      { val: '10 days', label: 'First Episode' },
      { val: '890K', label: 'Engaged Listeners' },
    ],
    episodeTitle: 'Designing the Impossible — Notion Docs',
    episodeDuration: '38:47',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800',
    imageAlt: 'Creative team working together in design studio environment',
    clients: ['Apple', 'Pixar', 'IDEO'],
  },
];

export default function SeasonsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    const els = sectionRef.current?.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    els?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="seasons" ref={sectionRef} className="py-28 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="reveal inline-flex items-center gap-2 border border-[rgba(245,241,235,0.1)] rounded-full px-4 py-1.5 mb-6">
            <span className="text-xs font-medium tracking-wider uppercase text-[rgba(245,241,235,0.5)]">
              Production Collections
            </span>
          </div>
          <h2
            className="reveal font-display font-medium tracking-tight text-[#F5F1EB] stagger-1"
            style={{ fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: 1.1 }}
          >
            Three Formats.
            <br />
            <span style={{ color: '#E85D4C' }}>Endless Possibilities.</span>
          </h2>
          <p className="reveal stagger-2 text-lg text-[rgba(245,241,235,0.55)] max-w-xl mx-auto mt-5 leading-relaxed">
            Each collection is designed for different storytelling goals — pick the format that amplifies your brand&apos;s unique perspective.
          </p>
        </div>

        {/* Series blocks */}
        <div className="flex flex-col gap-28">
          {SERIES.map((series, idx) => (
            <div
              key={series.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}
            >
              {/* Image side */}
              <div className={`relative ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div
                  className={`reveal-${idx % 2 === 0 ? 'left' : 'right'} relative overflow-hidden`}
                  style={{ borderRadius: idx === 0 ? '2rem 2rem 2rem 0.5rem' : idx === 1 ? '0.5rem 2rem 2rem 2rem' : '2rem 0.5rem 2rem 2rem' }}
                >
                  <div style={{ height: 460 }}>
                    <AppImage
                      src={series.image}
                      alt={series.imageAlt}
                      fill
                      className="object-cover"
                      style={{ filter: 'brightness(0.8)' }}
                    />
                  </div>
                  {/* Accent overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg, ${series.accentColor}14 0%, transparent 60%, rgba(10,15,28,0.7) 100%)`,
                    }}
                  />

                  {/* Episode card */}
                  <div
                    className="absolute bottom-6 left-6 right-6 rounded-xl px-4 py-3.5"
                    style={{
                      background: 'rgba(10,15,28,0.88)',
                      border: `1px solid ${series.accentBorder}`,
                      backdropFilter: 'blur(16px)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div
                          className="text-[10px] uppercase tracking-wider mb-1"
                          style={{ color: series.accentColor, fontWeight: 600 }}
                        >
                          Latest Episode
                        </div>
                        <div className="text-sm font-medium text-[#F5F1EB]">
                          {series.episodeTitle}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: series.accentColor }}
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="#0A0F1C">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                        <span className="text-[10px] text-[rgba(245,241,235,0.45)]">
                          {series.episodeDuration}
                        </span>
                      </div>
                    </div>
                    {/* Mini waveform */}
                    <div className="flex items-end gap-[2px] mt-3 h-5">
                      {Array.from({ length: 28 }).map((_, i) => (
                        <div
                          key={i}
                          className="wave-bar flex-shrink-0 rounded-full"
                          style={{
                            width: 2,
                            height: Math.round(7 + Math.sin(i * 0.6) * 7),
                            background: series.accentColor,
                            '--duration': `${0.5 + (i % 4) * 0.15}s`,
                            '--delay': `${i * 0.03}s`,
                            opacity: 0.55,
                          } as React.CSSProperties}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Copy side */}
              <div className={`${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className={`reveal-${idx % 2 === 0 ? 'right' : 'left'}`}>
                  {/* Series label */}
                  <div
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider uppercase mb-4"
                    style={{
                      background: series.accentBg,
                      border: `1px solid ${series.accentBorder}`,
                      color: series.accentColor,
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: series.accentColor }}
                    />
                    {series.label}
                  </div>

                  <h3
                    className="font-display font-medium tracking-tight text-[#F5F1EB] mb-3"
                    style={{ fontSize: 'clamp(1.7rem, 3.2vw, 2.8rem)', lineHeight: 1.1 }}
                  >
                    {series.name}
                  </h3>
                  <p
                    className="text-lg font-medium mb-4"
                    style={{ color: series.accentColor }}
                  >
                    {series.tagline}
                  </p>
                  <p className="text-[rgba(245,241,235,0.6)] leading-relaxed mb-8">
                    {series.description}
                  </p>

                  {/* Stats */}
                  <div className="flex gap-10 mb-8">
                    {series.stats.map((s) => (
                      <div key={s.label}>
                        <div
                          className="text-2xl font-medium font-display"
                          style={{ color: series.accentColor }}
                        >
                          {s.val}
                        </div>
                        <div className="text-xs text-[rgba(245,241,235,0.4)] tracking-wide mt-1">
                          {s.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Client logos text */}
                  <div
                    className="flex items-center gap-3 pt-5 border-t"
                    style={{ borderColor: 'rgba(245,241,235,0.06)' }}
                  >
                    <span className="text-xs text-[rgba(245,241,235,0.35)] uppercase tracking-wider">
                      Featured:
                    </span>
                    {series.clients.map((c) => (
                      <span
                        key={c}
                        className="text-xs font-medium text-[rgba(245,241,235,0.55)] border border-[rgba(245,241,235,0.08)] rounded-full px-3 py-1"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}