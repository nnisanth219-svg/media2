'use client';
import React, { useState, useEffect, useRef } from 'react';

const TIERS = [
  {
    id: 'essential',
    pass: 'Essential',
    emoji: '🎙️',
    tagline: 'Perfect for companies testing the podcast waters.',
    price: '$6,200',
    period: '/ series',
    accentColor: '#2DD4BF',
    accentBg: 'rgba(45,212,191,0.05)',
    accentBorder: 'rgba(45,212,191,0.2)',
    features: [
      '6 produced episodes',
      '48-hour turnaround per episode',
      'Professional remote recording setup',
      'Full editing & audio mastering',
      'Show notes with timestamps',
      'Distribution to major platforms',
    ],
    hoverReveal: {
      episodes: '6 eps',
      turnaround: '48 hrs',
      channels: 'All Major Platforms',
      format: 'Interview or Narrative',
    },
    popular: false,
  },
  {
    id: 'professional',
    pass: 'Professional',
    emoji: '🎚️',
    tagline: 'For brands ready to make audio a core content pillar.',
    price: '$14,800',
    period: '/ series',
    accentColor: '#E85D4C',
    accentBg: 'rgba(232,93,76,0.05)',
    accentBorder: 'rgba(232,93,76,0.25)',
    features: [
      '10 produced episodes',
      '36-hour turnaround per episode',
      'On-location recording (2 sessions)',
      'Custom sonic branding package',
      'Branded audiograms for social',
      'Video podcast production',
      'Monthly performance analytics',
    ],
    hoverReveal: {
      episodes: '10 eps',
      turnaround: '36 hrs',
      channels: 'All Platforms + YouTube',
      format: 'Multi-format Series',
    },
    popular: true,
  },
  {
    id: 'enterprise',
    pass: 'Enterprise',
    emoji: '�',
    tagline: 'Comprehensive audio strategy for industry leaders.',
    price: '$28,500',
    period: '/ series',
    accentColor: '#F59E0B',
    accentBg: 'rgba(245,158,11,0.05)',
    accentBorder: 'rgba(245,158,11,0.2)',
    features: [
      '16 produced episodes',
      '24-hour priority turnaround',
      'Multiple location coverage',
      'Premium sound design suite',
      'Full video production package',
      'PR distribution to tech media',
      'Dedicated executive producer',
      'Quarterly strategy sessions',
    ],
    hoverReveal: {
      episodes: '16 eps',
      turnaround: '24 hrs',
      channels: 'Premium Distribution',
      format: 'Custom Programming',
    },
    popular: false,
  },
];

export default function PackagesSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedTier, setSelectedTier] = useState('professional');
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
    const els = sectionRef?.current?.querySelectorAll('.reveal, .reveal-scale');
    els?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section id="packages" ref={sectionRef} className="py-28 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 border border-[rgba(245,241,235,0.1)] rounded-full px-4 py-1.5 mb-6">
            <span className="text-xs font-medium tracking-wider uppercase text-[rgba(245,241,235,0.5)]">
              Production Plans
            </span>
          </div>
          <h2
            className="reveal font-display font-medium tracking-tight text-[#F5F1EB] stagger-1"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 1.1 }}
          >
            Choose Your Approach.
            <br />
            <span style={{ color: '#E85D4C' }}>We Execute Flawlessly.</span>
          </h2>
          <p className="reveal stagger-2 text-[rgba(245,241,235,0.55)] text-lg mt-4 max-w-lg mx-auto">
            Every plan includes end-to-end production, distribution, and a dedicated producer. Transparent pricing, no surprises.
          </p>
        </div>

        {/* Tier cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TIERS?.map((tier, idx) => {
            const isHovered = hoveredId === tier?.id;
            const isSelected = selectedTier === tier?.id;
            return (
              <div
                key={tier?.id}
                className={`reveal-scale stagger-${idx + 2} tier-card relative rounded-2xl overflow-hidden cursor-pointer`}
                style={{
                  background: isHovered ? tier?.accentBg : 'rgba(17,24,39,0.5)',
                  border: `1px solid ${isSelected ? tier?.accentColor : isHovered ? tier?.accentBorder : 'rgba(245,241,235,0.06)'}`,
                  backdropFilter: 'blur(16px)',
                  boxShadow: isHovered
                    ? `0 0 0 1px ${tier?.accentBorder}, 0 20px 50px rgba(0,0,0,0.35), 0 0 35px ${tier?.accentColor}12`
                    : '0 6px 28px rgba(0,0,0,0.25)',
                  transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
                onMouseEnter={() => setHoveredId(tier?.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedTier(tier?.id)}
              >
                {/* Popular badge */}
                {tier?.popular && (
                  <div
                    className="absolute top-4 right-4 text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full"
                    style={{ background: tier?.accentColor, color: '#0A0F1C' }}
                  >
                    Most Popular
                  </div>
                )}
                <div className="p-7">
                  {/* Pass header */}
                  <div className="mb-6">
                    <div className="text-3xl mb-3">{tier?.emoji}</div>
                    <div
                      className="text-[10px] font-semibold uppercase tracking-wider mb-1"
                      style={{ color: tier?.accentColor }}
                    >
                      {tier?.pass}
                    </div>
                    <p className="text-sm text-[rgba(245,241,235,0.5)] leading-snug">{tier?.tagline}</p>
                  </div>

                  {/* Price */}
                  <div className="mb-6">
                    <div
                      className="text-4xl font-medium font-display"
                      style={{ color: tier?.accentColor }}
                    >
                      {tier?.price}
                    </div>
                    <div className="text-sm text-[rgba(245,241,235,0.4)]">{tier?.period}</div>
                  </div>

                  {/* Hover reveal stats */}
                  <div
                    className="grid grid-cols-2 gap-3 mb-6 rounded-xl p-4 transition-all duration-300"
                    style={{
                      background: isHovered ? `${tier?.accentColor}0D` : 'rgba(255,255,255,0.02)',
                      border: `1px solid ${isHovered ? tier?.accentBorder : 'rgba(245,241,235,0.04)'}`,
                    }}
                  >
                    {Object.entries(tier?.hoverReveal)?.map(([k, v]) => (
                      <div key={k}>
                        <div className="text-[10px] text-[rgba(245,241,235,0.35)] uppercase tracking-wider mb-0.5 capitalize">
                          {k === 'hoverReveal' ? '' : k?.replace(/([A-Z])/g, ' $1')}
                        </div>
                        <div className="text-sm font-medium text-[#F5F1EB]">{v}</div>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <ul className="space-y-2.5 mb-8">
                    {tier?.features?.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-[rgba(245,241,235,0.7)]">
                        <svg
                          className="flex-shrink-0 mt-0.5"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={tier?.accentColor}
                          strokeWidth="2"
                          strokeLinecap="round"
                        >
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href="#booking"
                    className="block w-full text-center py-3.5 rounded-xl text-sm font-medium transition-all duration-200"
                    onClick={() => setSelectedTier(tier?.id)}
                    style={{
                      background: tier?.popular ? tier?.accentColor : isHovered ? tier?.accentColor : 'transparent',
                      color: tier?.popular || isHovered ? (tier?.accentColor === '#F59E0B' ? '#0A0F1C' : '#fff') : tier?.accentColor,
                      border: `1px solid ${tier?.accentColor}`,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    Start Your Project
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compare note */}
        <p className="reveal text-center text-sm text-[rgba(245,241,235,0.35)] mt-8">
          All plans include a pre-production strategy session. Discounts available for multi-series commitments.
          <a href="#booking" className="text-[#2DD4BF] ml-1 hover:underline transition-colors">Get in touch.</a>
        </p>
      </div>
    </section>
  );
}