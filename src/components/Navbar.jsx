import React, { useState, useEffect } from 'react';
import { Calendar, Phone, Menu, X, MessageCircle } from 'lucide-react';
import logo from "../images/logo.jpeg";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Stories', href: '#stories' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-brand-bg/90 backdrop-blur-md border-b border-brand-border/60 py-4 shadow-xl'
          : 'bg-gradient-to-b from-brand-bg/80 via-brand-bg/40 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-brand-gold rounded-md p-1"
            aria-label="M2 Creative Studio Home"
          >
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand-gold/60 shadow-xl">
            <img
            src={logo}
            alt="M2 Creative Studio Logo"
            className="w-[108%] h-[108%] object-cover scale-105"
            />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-wider text-brand-cream group-hover:text-brand-gold transition-colors">
                M2 CREATIVE STUDIO
              </span>
              <span className="text-[10px] tracking-[0.25em] text-brand-muted uppercase font-sans -mt-1">
                Luxury Studio • Bangalore
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center space-x-8" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase tracking-widest text-brand-cream/80 hover:text-brand-gold transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-brand-gold hover:after:w-full after:transition-all focus:outline-none focus:text-brand-gold"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-4">
            <a
              href="https://wa.me/917349385820?text=Hi%20M2%20Creative%20Studio,%20I'm%20planning%20my%20wedding%20and%20would%20love%20to%20check%20availability."
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-brand-border hover:border-emerald-500/50 hover:bg-emerald-950/30 text-brand-muted hover:text-emerald-400 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            
            <a
              href="#enquire"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider rounded-sm bg-gold-gradient text-brand-bg hover:brightness-110 transition-all transform hover:-translate-y-0.5 shadow-gold-glow focus:outline-none focus:ring-2 focus:ring-brand-gold"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Consultation</span>
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-brand-cream hover:text-brand-gold rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-gold"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-bg/95 backdrop-blur-xl border-b border-brand-border px-6 py-6 transition-all animate-fade-in">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm tracking-widest uppercase text-brand-cream/90 hover:text-brand-gold py-2 border-b border-brand-border/40"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href="#enquire"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center px-6 py-3 text-xs uppercase font-semibold tracking-wider rounded-sm bg-gold-gradient text-brand-bg shadow-gold-glow"
              >
                Book Consultation
              </a>
              <a
                href="https://wa.me/919876543210?text=Hi%20M2%20Creative%20Studio,%20I'm%20planning%20my%20wedding%20and%20would%20love%20to%20check%20availability."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center px-6 py-3 text-xs uppercase font-medium tracking-wider rounded-sm border border-emerald-500/40 text-emerald-400 bg-emerald-950/20 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
