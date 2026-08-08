import React from 'react';
import { Award, MapPin, Film, Users } from 'lucide-react';

export default function ProofStrip() {
  const stats = [
    {
      icon: Film,
      value: 'Cinematic',
      label: 'Wedding Films',
      detail: 'Crafted with Emotion',
    },
    {
    icon: MapPin,
    value: 'Bangalore',
    label: 'Nationwide Coverage',
    detail: 'Capturing Weddings Across India',
    },
    {
      icon: Award,
      value: '9+ Years',
      label: 'Editorial Mastery',
      detail: 'Magazine-Grade Storytelling',
    },
    {
      icon: Users,
      value: 'Building',
      label: 'Wedding Community',
      detail: 'One Story at a Time',
    },
  ];

  return (
    <section className="bg-brand-card/90 border-y border-brand-border/60 py-10 relative z-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:gap-8 justify-center [grid-template-columns:repeat(auto-fit,minmax(220px,220px))]">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center p-4 rounded-md bg-brand-bg/50 border border-brand-border/30 hover:border-brand-gold/40 transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-brand-elevated flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <IconComponent className="w-5 h-5 text-brand-gold" />
                </div>
                <span className="font-serif text-2xl sm:text-3xl font-semibold text-brand-cream group-hover:text-brand-gold transition-colors">
                  {stat.value}
                </span>
                <span className="text-xs uppercase tracking-wider font-semibold text-brand-cream/90 mt-1">
                  {stat.label}
                </span>
                <span className="text-[11px] text-brand-muted mt-0.5">
                  {stat.detail}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
