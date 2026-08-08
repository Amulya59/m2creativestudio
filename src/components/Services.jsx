import React from 'react';
import { Camera, Film, Compass, Sun, Gift, Globe, Layers, Plane, Sparkles } from 'lucide-react';

export default function Services() {
  const servicesList = [
    {
      icon: Camera,
      title: 'Luxury Wedding Photography',
      scope: 'Multi-lead director coverage, high-resolution unposed editorial frames, dual perspective ritual capture, complete color-graded high-res digital gallery.',
    },
    {
      icon: Film,
      title: '4K Cinema Wedding Films',
      scope: '5–7 minute signature cinema feature film, full ceremony documentary cut, wireless lavalier crystal audio recording, licensed soundtrack composition.',
    },
    {
      icon: Compass,
      title: 'Pre-Wedding Editorial Shoots',
      scope: '1-day concept shoot, bespoke moodboard curation, scenic location scouting (Coorg estates, Nandi sunrise, beach cliffs in Udupi), hair & wardrobe styling consultation.',
    },
    {
      icon: Sun,
      title: 'Sacred Rituals & Pre-Wedding Functions',
      scope: 'Dedicated coverage for Engagement, Haldi, Mehendi, Sangeet, and traditional family puja ceremonies across all traditions.',
    },
    {
      icon: Gift,
      title: 'Handcrafted Heirloom Albums',
      scope: 'Custom Italian full-grain leather covers, thick lay-flat velvet archival pages, archival UV protection, personalized gold foil debossing.',
    },
    {
      icon: Plane,
      title: 'Destination Wedding Expertise',
      scope: 'Full travel-ready team for palace, beach resort, and hill estate weddings across Mysore, Coorg, Mangalore, Udupi, Goa, Rajasthan, and international venues.',
    },
    {
      icon: Layers,
      title: 'Aerial Drone Cinematography',
      scope: 'Certified drone pilots for grand venue establishing shots, procession drone coverage, and cinematic landscape backdrops.',
    },
    {
      icon: Globe,
      title: 'NRI Remote Planning Portal',
      scope: 'Dedicated Zoom timeline planning, cloud video previews, asynchronous family proofing portal, and international shipping for albums.',
    },
  ];

  return (
    <section id="services" className="py-24 bg-brand-card/40 border-t border-brand-border/60 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-card border border-brand-gold/30 text-brand-gold text-xs uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Studio Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal text-brand-cream mb-6">
            Bespoke Services & <span className="italic text-gold-gradient font-light">Craftsmanship</span>
          </h2>
          <p className="text-brand-muted text-base sm:text-lg font-light leading-relaxed">
            Tailored to capture your wedding story with zero compromises. Every commission is custom-tailored during our initial vision consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <div
                key={idx}
                className="bg-brand-bg/90 border border-brand-border/60 hover:border-brand-gold/50 p-6 rounded-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-brand-elevated border border-brand-gold/20 flex items-center justify-center mb-5 group-hover:border-brand-gold transition-colors">
                    <IconComponent className="w-5 h-5 text-brand-gold" />
                  </div>

                  <h3 className="text-lg font-serif text-brand-cream mb-3 group-hover:text-brand-gold transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs text-brand-muted leading-relaxed font-light">
                    {service.scope}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-brand-border/30 flex items-center justify-between">
                  <a
                    href="#enquire"
                    className="text-[11px] font-semibold uppercase tracking-wider text-brand-gold hover:text-brand-cream transition-colors"
                  >
                    Inquire Scope →
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-brand-muted font-light">
            Need custom multi-day coverage across Bangalore, Mysore & Coorg? {' '}
            <a href="#enquire" className="text-brand-gold hover:underline font-normal">
              Check availability to get a custom tailored proposal.
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
