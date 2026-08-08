import React, { useState, useEffect } from 'react';
import { MessageCircle, Calendar } from 'lucide-react';

export default function FloatingCTA() {
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <a
        href="https://wa.me/917349385820?text=Hi%20M2%20Studio,%20I'm%20interested%20in%20checking%20wedding%20date%20availability."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 p-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-emerald-400"
        aria-label="Chat on WhatsApp"
        title="Chat with Founder on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-white text-emerald-600" />
        <span className="sr-only">WhatsApp Inquiry</span>
      </a>

      {showStickyBar && (
        <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-brand-bg/95 backdrop-blur-md border-t border-brand-border px-4 py-3 shadow-2xl flex items-center justify-between animate-fade-in">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-brand-gold font-semibold">
              M2 Creative Studio
            </span>
            <span className="text-xs text-brand-cream font-medium">
              18 Weddings / Year Limit
            </span>
          </div>

          <a
            href="#enquire"
            className="px-5 py-2.5 bg-gold-gradient text-brand-bg text-xs font-semibold uppercase tracking-wider rounded shadow-gold-glow flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Check Date</span>
          </a>
        </div>
      )}
    </>
  );
}
