import React from 'react';
import { Star, ChevronDown, Calendar, ArrowRight, ShieldCheck, Clock, Images } from 'lucide-react';
import heroImage from "../images/hero.JPG";


export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-brand-bg">
      <div className="absolute inset-0 z-0">
        <img
          src= {heroImage}
          alt="Emotional unposed moment of Indian bride and groom during golden hour ritual, M2 Creative Studio Bangalore"
          className="w-full h-full object-cover object-center scale-105 filter brightness-75 contrast-110 opacity-40 transition-transform duration-10000 ease-out"
          loading="eager"
          fetchPriority="high"
          width="2000"
          height="1333"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/60 to-brand-bg/40" />
        <div className="absolute inset-0 bg-radial-at-c from-transparent via-brand-bg/50 to-brand-bg" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-brand-card/90 border border-brand-gold/30 backdrop-blur-md mb-8 animate-fade-in">
          <div className="flex items-center gap-1 text-brand-gold">
            <Star className="w-3.5 h-3.5 fill-brand-gold" />
          </div>
          <span className="text-xs tracking-wider text-brand-cream/90 font-medium">
            Exclusively 18 Weddings a Year
          </span>
          <span className="text-brand-border hidden sm:inline">|</span>
          <span className="text-xs text-brand-gold/90 font-medium hidden sm:inline">
            Based in Bangalore • Available Across India
          </span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-brand-cream leading-[1.05] tracking-tight mb-6 max-w-4xl">
         Your Wedding, remembered the way<br />
          <span className="italic font-light text-gold-gradient">it actually felt.</span>
        </h1>

        <p className="font-sans text-base sm:text-lg md:text-xl text-brand-muted max-w-2xl font-light leading-relaxed mb-10">
          Unposed, emotion-first storytelling for weddings across South India. 
          Created for couples who treat wedding photography as a lifelong legacy—not a line-item vendor cost.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-12">
          <a
            href="#enquire"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold uppercase tracking-widest rounded-sm bg-gold-gradient text-brand-bg hover:brightness-110 transition-all transform hover:-translate-y-0.5 shadow-gold-glow group focus:outline-none focus:ring-2 focus:ring-brand-gold"
          >
            <Calendar className="w-4 h-4 text-brand-bg" />
            <span>Check My Wedding Date</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium tracking-widest uppercase rounded-sm border border-brand-border hover:border-brand-gold/60 text-brand-cream hover:text-brand-gold bg-brand-card/40 backdrop-blur-sm transition-all focus:outline-none focus:ring-2 focus:ring-brand-gold"
          >
            <span>View Portfolio</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-brand-border/40 w-full max-w-xl text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2.5 text-brand-muted text-xs">
            <ShieldCheck className="w-4 h-4 text-brand-gold shrink-0" />
            <span>Zero Staged Directing</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2.5 text-brand-muted text-xs">
            <Clock className="w-4 h-4 text-brand-gold shrink-0" />
            <span>15-Min Response Guarantee</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2.5 text-brand-muted text-xs">
            <Star className="w-4 h-4 text-brand-gold shrink-0" />
            <span>Multi-Faith Specialization</span>
          </div>
        </div>
      </div>

      <a
        href="#stories"
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center text-brand-muted hover:text-brand-gold transition-colors focus:outline-none"
        aria-label="Scroll down to featured wedding stories"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase mb-1 font-sans">Discover</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-brand-gold" />
      </a>
    </section>
  );
}
