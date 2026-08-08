import React from 'react';
import { CheckCircle2, MessageSquare, CalendarCheck, FileText, Camera, Film, Gift } from 'lucide-react';

export default function Process() {
  const steps = [
    {
      number: '01',
      icon: MessageSquare,
      title: 'Inquiry & Date Check',
      description: 'Fill out our short wedding check form. We reply within 15 minutes to confirm date availability for our 18 annual slots.',
    },
    {
      number: '02',
      icon: CalendarCheck,
      title: 'Vision Consultation',
      description: 'A relaxed 30-minute meeting (at our Indiranagar studio or Zoom for NRI couples) to align on ceremony flow and your aesthetic vision.',
    },
    {
      number: '03',
      icon: FileText,
      title: 'Date Lock & Contract',
      description: 'Transparent contract terms with simple retainer booking. Once locked, your date is exclusively reserved.',
    },
    {
      number: '04',
      icon: Camera,
      title: 'Timeline & Moodboard',
      description: 'We map venue lighting, ritual timing, and family portrait lists to guarantee effortless flow on your wedding day.',
    },
    {
      number: '05',
      icon: Film,
      title: 'Unobtrusive Celebration',
      description: 'Our founder-led team captures real moments with zero staged disruption to your sacred rituals or family interactions.',
    },
    {
      number: '06',
      icon: Gift,
      title: 'Fast Preview & Heirlooms',
      description: 'Receive your 100+ photo preview gallery within 4 weeks, followed by full 4K films and handcrafted Italian leather albums.',
    },
  ];

  return (
    <section id="process" className="py-24 bg-brand-bg relative scroll-mt-20 border-t border-brand-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-gold text-xs uppercase tracking-widest block mb-3 font-semibold">
            Simple & Transparent Journey
          </span>
          <h2 className="text-3xl sm:text-5xl font-normal text-brand-cream mb-6">
            From First Hello to <span className="italic text-gold-gradient font-light">Heirloom Delivery</span>
          </h2>
          <p className="text-brand-muted text-base sm:text-lg font-light leading-relaxed">
            We prioritize zero friction, clear communication, and total reliability every step of the way.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const IconComp = step.icon;
            return (
              <div
                key={index}
                className="bg-brand-card/70 border border-brand-border/60 p-8 rounded-md hover:border-brand-gold/50 transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif text-3xl font-bold text-brand-gold/40 group-hover:text-brand-gold transition-colors">
                      {step.number}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-brand-elevated flex items-center justify-center">
                      <IconComp className="w-5 h-5 text-brand-gold" />
                    </div>
                  </div>

                  <h3 className="text-xl font-serif text-brand-cream mb-3 group-hover:text-brand-gold transition-colors">
                    {step.title}
                  </h3>

                  <p className="text-xs text-brand-muted leading-relaxed font-light">
                    {step.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-brand-border/30 flex items-center gap-1.5 text-[11px] text-brand-gold/80 font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Guaranteed Experience Step</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#enquire"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 text-xs font-semibold uppercase tracking-widest rounded bg-gold-gradient text-brand-bg hover:brightness-110 transition-all shadow-gold-glow"
          >
            <span>Start Step 01 — Check Availability</span>
          </a>
        </div>
      </div>
    </section>
  );
}
