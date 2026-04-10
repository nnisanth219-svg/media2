'use client';
import React, { useState, useEffect, useRef } from 'react';

const TIERS = [
  { id: 'essential', label: 'Essential — $6,200', color: '#2DD4BF' },
  { id: 'professional', label: 'Professional — $14,800', color: '#E85D4C' },
  { id: 'enterprise', label: 'Enterprise — $28,500', color: '#F59E0B' },
];

const MONTHS = [
  'April 2026', 'May 2026', 'June 2026', 'July 2026',
  'August 2026', 'September 2026', 'October 2026', 'November 2026',
  'December 2026', 'January 2027', 'February 2027', 'March 2027',
];

export default function BookingSection() {
  const [form, setForm] = useState({
    concept: '',
    tier: 'professional',
    month: 'June 2026',
    email: '',
  });
  const [submitted, setSubmitted] = useState(false);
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend connection point — submit form data to booking API
    setSubmitted(true);
  };

  const activeTier = TIERS.find((t) => t.id === form.tier);

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="py-28 px-6 lg:px-12 relative overflow-hidden noise-overlay"
      style={{ background: 'linear-gradient(180deg, #0A0F1C 0%, #111827 60%, #0A0F1C 100%)' }}
    >
      {/* Coral glow bg */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{
          width: 650,
          height: 450,
          background: 'radial-gradient(ellipse, rgba(232,93,76,0.06) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="reveal inline-flex items-center gap-2 border border-[rgba(232,93,76,0.25)] rounded-full px-4 py-1.5 mb-6" style={{ background: 'rgba(232,93,76,0.05)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E85D4C] glow-coral" />
            <span className="text-xs font-medium tracking-wider uppercase text-[#E85D4C]">
              Begin Your Project
            </span>
          </div>
          <h2
            className="reveal font-display font-medium tracking-tight text-[#F5F1EB] stagger-1"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.12 }}
          >
            Share Your Vision.
            <br />
            <span style={{ color: '#E85D4C' }}>We&apos;ll Build the Series.</span>
          </h2>
          <p className="reveal stagger-2 text-[rgba(245,241,235,0.5)] mt-4 text-base">
            A few details. One minute of your time. We&apos;ll respond within one business day with a tailored production proposal.
          </p>
        </div>

        {/* Form */}
        {!submitted ? (
          <form
            onSubmit={handleSubmit}
            className="reveal-scale stagger-2 rounded-2xl p-8 lg:p-10"
            style={{
              background: 'rgba(17,24,39,0.65)',
              border: '1px solid rgba(232,93,76,0.15)',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 28px 70px rgba(0,0,0,0.35)',
            }}
          >
            {/* Show concept */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[rgba(245,241,235,0.8)] mb-2">
                Your Podcast Concept
                <span style={{ color: '#E85D4C' }}> *</span>
              </label>
              <input
                type="text"
                required
                className="form-input w-full rounded-xl px-4 py-3.5 text-base"
                placeholder="e.g. A series exploring how design-led companies navigate growth challenges"
                value={form.concept}
                onChange={(e) => setForm({ ...form, concept: e.target.value })}
                suppressHydrationWarning={true}
              />
            </div>

            {/* Tier selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[rgba(245,241,235,0.8)] mb-3">
                Select Your Plan
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {TIERS.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setForm({ ...form, tier: t.id })}
                    className="text-left px-4 py-3 rounded-xl border transition-all duration-200 text-sm font-medium"
                    suppressHydrationWarning={true}
                    style={{
                      background: form.tier === t.id ? `${t.color}10` : 'rgba(17,24,39,0.5)',
                      borderColor: form.tier === t.id ? t.color : 'rgba(245,241,235,0.08)',
                      color: form.tier === t.id ? t.color : 'rgba(245,241,235,0.5)',
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Launch month */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-[rgba(245,241,235,0.8)] mb-2">
                Preferred Launch Timeline
              </label>
              <select
                className="form-select form-input w-full rounded-xl px-4 py-3.5 text-base appearance-none"
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
                suppressHydrationWarning={true}
              >
                {MONTHS.map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            {/* Email */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-[rgba(245,241,235,0.8)] mb-2">
                Your Email Address
                <span style={{ color: '#E85D4C' }}> *</span>
              </label>
              <input
                type="email"
                required
                className="form-input w-full rounded-xl px-4 py-3.5 text-base"
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                suppressHydrationWarning={true}
              />
            </div>

            {/* Summary line */}
            {form.concept && (
              <div
                className="mb-6 px-4 py-3 rounded-xl text-sm"
                style={{
                  background: `${activeTier?.color}0A`,
                  border: `1px solid ${activeTier?.color}20`,
                  color: 'rgba(245,241,235,0.6)',
                }}
              >
                <span style={{ color: activeTier?.color, fontWeight: 500 }}>
                  {activeTier?.label.split('—')[0].trim()}
                </span>{' '}
                · Launching {form.month} · &quot;{form.concept.slice(0, 60)}{form.concept.length > 60 ? '…' : ''}&quot;
              </div>
            )}

            <button
              type="submit"
              className="btn-primary w-full py-4 rounded-xl text-base glow-coral"
              suppressHydrationWarning={true}
            >
              Submit Your Project →
            </button>

            <p className="text-center text-xs text-[rgba(245,241,235,0.3)] mt-4">
              No payment required. We&apos;ll send a detailed proposal within 24 hours.
            </p>
          </form>
        ) : (
          <div
            className="reveal-scale rounded-2xl p-12 text-center"
            style={{
              background: 'rgba(17,24,39,0.65)',
              border: '1px solid rgba(45,212,191,0.25)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div className="text-5xl mb-4">🎙️</div>
            <h3 className="text-2xl font-medium font-display text-[#F5F1EB] mb-3">
              Project Submitted.
            </h3>
            <p className="text-[rgba(245,241,235,0.55)] mb-6">
              We&apos;ve received your concept. Expect a custom production proposal in your inbox within one business day.
            </p>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
              style={{ background: 'rgba(45,212,191,0.08)', border: '1px solid rgba(45,212,191,0.25)', color: '#2DD4BF' }}
            >
              <span className="w-2 h-2 rounded-full bg-[#2DD4BF] glow-teal" />
              Confirmed — {form.month}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}