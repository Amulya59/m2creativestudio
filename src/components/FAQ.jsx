import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'What is your pricing structure and starting investment?',
      answer:
        'Our custom wedding photography & cinematography commissions typically start from the ₹2.5L–₹3.5L band for single-day celebrations, scaling upwards depending on the number of days, team size, aerial drone requirements, and handcrafted heirloom album specifications. We share transparent itemized proposals right after our initial date check.',
    },
    {
      question: 'Do you charge extra for travel to Mysore, Coorg, Mangalore, or destination venues?',
      answer:
        'We regularly shoot across Bangalore, Mysore, Coorg, Mangalore, Udupi, Hassan, and destination resorts across South India. For events outside Bangalore, travel and lodging logistics are either handled directly by your planning team or billed transparently at actual costs without marked-up hidden fees.',
    },
    {
      question: 'Why do you strictly limit bookings to 18 weddings a year?',
      answer:
        'Quality over volume is our founding principle. By taking only ~1.5 weddings per month, our lead directors personally oversee every single wedding day shoot, edit every skin tone, and sequence every film frame. You receive full founder-level dedication, not outsourced freelancers.',
    },
    {
      question: 'How fast will we receive our photos and wedding films?',
      answer:
        'We deliver your curated 100+ photo preview gallery within 4 weeks of your wedding date so you can share memories while momentum is high. The complete high-res digital photo suite, 4K cinema feature film, and physical leather heirloom album are delivered within 8 to 10 weeks.',
    },
    {
      question: 'Do you have experience with traditional Hindu, Christian, and Muslim Nikah rituals?',
      answer:
        'Yes, equal multi-faith representation is a core strength. Whether it is sacred morning Brahmin temple mantap rituals in Udupi, an ivory floral Nikah in Bangalore, or a candlelit cathedral wedding in Mysore, our directors understand every sacred cue and never interrupt key moments.',
    },
    {
      question: 'We are camera-shy and hate awkward posing. How do you direct us?',
      answer:
        '95% of our couples say the exact same thing! Our directing style relies on movement-based prompts and natural interactions rather than frozen artificial poses. We let you talk, laugh, and focus on each other while we capture you at your natural best.',
    },
    {
      question: 'Do we get all the raw unedited files?',
      answer:
        'Yes! Alongside your fully color-graded editorial gallery and 4K cinema film, we offer high-capacity hard-drive archival delivery of all raw unedited camera footage upon request for your family records.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-brand-bg relative scroll-mt-20 border-t border-brand-border/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-card border border-brand-gold/30 text-brand-gold text-xs uppercase tracking-widest mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal text-brand-cream mb-4">
            Everything You Need <span className="italic text-gold-gradient font-light">to Know</span>
          </h2>
          <p className="text-brand-muted text-base sm:text-lg font-light">
            Got questions before checking your date? We have answered the most common inquiries below.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-md transition-all duration-300 ${
                  isOpen
                    ? 'bg-brand-card border-brand-gold/50 shadow-lg'
                    : 'bg-brand-card/40 border-brand-border/60 hover:border-brand-border'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-brand-gold rounded-md"
                  aria-expanded={isOpen}
                >
                  <span className="font-serif text-lg sm:text-xl text-brand-cream font-medium">
                    {faq.question}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-full border border-brand-border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-brand-gold text-brand-bg rotate-180' : 'text-brand-gold'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-brand-muted font-light leading-relaxed border-t border-brand-border/30 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center p-6 bg-brand-card/80 border border-brand-border rounded-md">
          <p className="text-xs text-brand-cream mb-2 font-medium">
            Have a specific custom ritual or multi-city itinerary requirement?
          </p>
          <a
            href="https://wa.me/919876543210?text=Hi%20M2%20Creative%20Studio,%20I%20have%20a%20question%20about%20my%20wedding%20coverage."
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-brand-gold hover:underline font-semibold"
          >
            Chat directly with our studio founder on WhatsApp →
          </a>
        </div>
      </div>
    </section>
  );
}
