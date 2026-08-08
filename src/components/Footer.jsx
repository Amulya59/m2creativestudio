import React from 'react';
import { Camera, Phone, Mail, MessageCircle, MapPin, ArrowUp } from 'lucide-react';

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
    </svg>
  );
}

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-brand-bg text-brand-cream border-t border-brand-border/80 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-brand-border/40">
          <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full border border-brand-gold/40 flex items-center justify-center bg-brand-card">
                  <Camera className="w-5 h-5 text-brand-gold" />
                </div>
                <span className="font-serif text-2xl font-bold tracking-wider text-brand-cream">
                  M2 CREATIVE STUDIO
                </span>
              </div>
              <p className="text-xs text-brand-muted leading-relaxed font-light mb-6">
                Bangalore's premier luxury wedding photography & cinematography studio. 
                Documenting emotion-first, unposed stories across South India. Limited to 18 weddings per calendar year.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/m2_creative_studio/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-brand-border flex items-center justify-center text-brand-muted hover:text-brand-gold hover:border-brand-gold transition-colors"
                aria-label="Follow M2 Creative Studio on Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917349385820?text=Hi%20M2%20Studio,%20I'd%20like%20to%20inquire%20about%20wedding%20photography."
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-brand-border flex items-center justify-center text-brand-muted hover:text-emerald-400 hover:border-emerald-500 transition-colors"
                aria-label="Contact M2 Creative Studio on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs uppercase tracking-widest text-brand-gold font-semibold mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-xs text-brand-muted font-light">
              {['Stories', 'Why Us', 'Portfolio', 'Services', 'Process', 'Reviews', 'FAQ', 'Enquire'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase().replace(' ', '-')}`}
                    className="hover:text-brand-cream transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-widest text-brand-gold font-semibold mb-4">
              Service Regions
            </h3>
            <div className="flex items-start gap-2 text-xs text-brand-muted font-light mb-3">
              <MapPin className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
              <span>Based in Bangalore | Available Across India</span>
            </div>
            <p className="text-[11px] text-brand-muted/70 leading-relaxed font-light">
              Capturing weddings across India—from intimate hometown celebrations to grand destination weddings, wherever your story begins.
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-widest text-brand-gold font-semibold mb-4">
              Studio Contact
            </h3>
            <ul className="space-y-3 text-xs text-brand-muted font-light">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="tel:+917349385820" className="hover:text-brand-cream transition-colors">
                  +91 73493 85820
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <a href="mailto:mayurkatigar25@gmail.com" className="hover:text-brand-cream transition-colors">
                 mayurkatigar25@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/917349385820"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:underline"
                >
                  WhatsApp Instant Inquiry
                </a>
              </li>
              <li className="text-[11px] text-brand-muted/60 pt-1">
                Studio: M2 CREATIVE EVENTS RENUKA DIGITAL STUDIO, 1st Floor, Mukund Building, near Government Primary School, Prashanth Nagar, T. Dasarahalli, Bengaluru - 560057
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-muted font-light">
          <p>© {new Date().getFullYear()} M2 Creative Studio. All Rights Reserved.</p>
          
          <div className="flex items-center gap-6">
            <span>Luxury Wedding Photography Bangalore</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-brand-gold hover:text-brand-cream transition-colors"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
