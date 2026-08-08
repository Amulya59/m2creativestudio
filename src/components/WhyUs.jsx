import React from 'react';
import { Smile, Film, Palette, Volume2, BookOpen, Zap, CheckCircle2 } from 'lucide-react';

export default function WhyUs() {
  const benefits = [
    {
      icon: Smile,
      title: 'Emotion-First, Zero Forced Poses',
      objection: 'Will photographers interfere with our rituals?',
      description: 'We don\'t pause sacred mantras or force awkward poses. We document real laughter, quiet glances, and parent tears as they naturally unfold.',
    },
    {
      icon: Film,
      title: 'Deep Storytelling Sequencing',
      objection: 'Will they miss the fast-paced ceremony moments?',
      description: 'Our two-lead director system ensures one lens captures sacred altar rituals while the second documents raw guest reactions.',
    },
    {
      icon: Palette,
      title: 'Timeless Editorial Color Grading',
      objection: 'Will our photos look dated in 10 years?',
      description: 'We avoid hyper-saturated filters or muted brown trends. Our signature color palette retains natural skin tones and rich Indian hues.',
    },
    {
      icon: Volume2,
      title: 'Cinematic 4K Film & Crisp Audio',
      objection: 'Will wedding video feel like a long 3-hour DVD?',
      description: 'We craft 5–7 minute cinema films paired with wireless lavalier mics to record crystal-clear wedding vows, Nikah declarations, and blessings.',
    },
    {
      icon: BookOpen,
      title: 'Archival Physical Heirloom Delivery',
      objection: 'What if digital files get lost or corrupted?',
      description: 'Every full-scope booking includes a custom handcrafted Italian leather heirloom album with museum-grade velvet print pages.',
    },
    {
      icon: Zap,
      title: '4-Week Preview Gallery Guarantee',
      objection: 'How long will we wait to see our photos?',
      description: 'Receive your curated 100+ photo preview gallery within 4 weeks of your wedding date so you can share highlights while excitement is fresh.',
    },
  ];

  return (
    <section id="why-us" className="py-24 bg-brand-card/60 border-y border-brand-border/60 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-brand-gold text-xs uppercase tracking-widest block mb-3 font-semibold">
            The M2 Difference
          </span>
          <h2 className="text-3xl sm:text-5xl font-normal text-brand-cream mb-6">
            Designed to Eliminate Every <span className="italic text-gold-gradient font-light">Wedding Photography Anxiety</span>
          </h2>
          <p className="text-brand-muted text-base sm:text-lg font-light leading-relaxed">
            Most studios treat photography as a volume checklist. Here is why discerning couples in Bangalore, Mysore & Coorg trust M2 Creative Studio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComp = benefit.icon;
            return (
              <div
                key={index}
                className="bg-brand-bg/80 border border-brand-border/60 hover:border-brand-gold/40 p-8 rounded-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="w-12 h-12 rounded-full bg-brand-elevated border border-brand-gold/20 flex items-center justify-center mb-6 group-hover:border-brand-gold/60 transition-colors">
                    <IconComp className="w-6 h-6 text-brand-gold" />
                  </div>

                  <h3 className="text-xl font-serif text-brand-cream mb-2 group-hover:text-brand-gold transition-colors">
                    {benefit.title}
                  </h3>

                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-brand-gold/80 mb-4 bg-brand-card px-2.5 py-1 rounded">
                    <CheckCircle2 className="w-3 h-3 text-brand-gold" />
                    <span>{benefit.objection}</span>
                  </div>

                  <p className="text-xs text-brand-muted leading-relaxed font-light">
                    {benefit.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-brand-border/30 flex items-center justify-between text-[11px] text-brand-cream/70 font-sans">
                  <span>Standard of Excellence</span>
                  <span className="text-brand-gold">0{index + 1}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 p-8 rounded-lg bg-brand-card border border-brand-gold/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-serif text-xl text-brand-cream mb-1">
              "We take only 18 weddings per calendar year."
            </h4>
            <p className="text-xs text-brand-muted font-light">
              This strict limit ensures total artistic focus, zero burnout, and personal founder involvement in every edit.
            </p>
          </div>
          <a
            href="#enquire"
            className="shrink-0 px-6 py-3 text-xs uppercase font-semibold tracking-wider rounded bg-gold-gradient text-brand-bg hover:brightness-110 transition-all shadow-gold-glow"
          >
            Reserve Your 2026 / 2027 Date
          </a>
        </div>
      </div>
    </section>
  );
}
