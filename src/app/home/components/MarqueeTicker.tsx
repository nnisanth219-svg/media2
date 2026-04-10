import React from 'react';

const ITEMS = [
  'Founder Interviews',
  'Product Storytelling',
  'Industry Analysis',
  'Culture Conversations',
  'Launch Narratives',
  'Expert Roundtables',
  'Behind the Scenes',
  'Strategic Insights',
  'Team Dynamics',
  'Growth Stories',
  'Market Perspectives',
  'Innovation Spotlights',
];

export default function MarqueeTicker() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <div
      className="w-full overflow-hidden border-y py-4"
      style={{
        borderColor: 'rgba(245,241,235,0.06)',
        background: 'rgba(17,24,39,0.5)',
      }}
    >
      <div className="flex whitespace-nowrap animate-marquee">
        {doubled?.map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-6 px-6 text-xs font-medium tracking-wider uppercase"
            style={{
              color: i % 3 === 0 ? '#E85D4C' : i % 3 === 1 ? '#2DD4BF' : 'rgba(245,241,235,0.4)',
            }}
          >
            {item}
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: i % 2 === 0 ? '#E85D4C' : '#2DD4BF', opacity: 0.5 }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}