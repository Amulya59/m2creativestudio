import React, { useState } from 'react';
import { Star, Play, MapPin } from 'lucide-react';

export default function Testimonials() {
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);

  const reviews = [
    {
      id: 'rev-1',
      couple: 'Sneha & Rohan',
      tag: 'NRI / Bangalore Destination',
      location: 'Taj West End, Bangalore (Bride based in San Francisco)',
      rating: 5,
      quote:
        'Planning our Bangalore wedding remotely from California felt overwhelming until we spoke to M2 Studio. They set up Zoom timeline walk-throughs and coordinated directly with our decor team. When we got our 4K film, our parents in the US cried watching the vows. Worth every rupee.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    },
    {
      id: 'rev-2',
      couple: 'Zoya & Tariq',
      tag: 'Muslim Nikah & Walima',
      location: 'The Leela Palace, Bangalore',
      rating: 5,
      quote:
        'Finding a studio that truly understood Nikah customs without imposing generic poses was so rare in Bangalore. M2 captured every delicate gesture behind the pardah and the grandeur of our Walima evening. The editorial color grading is breathtaking.',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    },
    {
      id: 'rev-3',
      couple: 'Ananya & Vikram',
      tag: 'Palace / Mysore',
      location: 'Lalitha Mahal Palace, Mysore',
      rating: 5,
      quote:
        'Our families wanted traditional coverage while we wanted a modern editorial magazine aesthetic. M2 managed both effortlessly. They didn\'t block guests or disrupt rituals, yet every single frame looks like a cinema poster.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    },
    {
      id: 'rev-4',
      couple: 'Dr. Meera & Kariappa',
      tag: 'Estate / Coorg',
      location: 'Coffee Plantation Estate, Coorg',
      rating: 5,
      quote:
        'We had an intimate 120-person estate wedding in Coorg. The team felt like trusted friends who happened to carry world-class cameras. The heirloom leather album has become the prized centerpiece of our coffee table.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    },
    {
      id: 'rev-5',
      couple: 'Aditi & Siddarth',
      tag: 'Temple & Rituals / Udupi',
      location: 'Udupi Heritage Temple & Bangalore',
      rating: 5,
      quote:
        'My mother was initially anxious if candid photographers would understand traditional Kudla temple rituals. M2 knew every ritual cue beforehand! They captured sacred moments with zero interference.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-brand-card/60 border-t border-brand-border/60 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1 text-brand-gold mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-brand-gold" />
            ))}
            <span className="text-xs text-brand-cream ml-2 font-semibold">4.9 / 5.0 (184+ Verified Reviews)</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal text-brand-cream mb-6">
            Words From Couples Who <span className="italic text-gold-gradient font-light">Valued Legacy</span>
          </h2>
          <p className="text-brand-muted text-base sm:text-lg font-light leading-relaxed">
            Read authentic experiences from brides, grooms, and remote planners across South India.
          </p>
        </div>

        <div className="mb-16 bg-brand-bg border border-brand-gold/40 rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 relative aspect-video rounded-md overflow-hidden bg-brand-card border border-brand-border group cursor-pointer"
               onClick={() => setIsPlayingVideo(!isPlayingVideo)}>
            <img
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
              alt="Video testimonial cover showing couple laughing during Bangalore garden reception"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gold-gradient flex items-center justify-center shadow-gold-glow group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-brand-bg fill-brand-bg ml-1" />
              </div>
            </div>
            <span className="absolute bottom-3 left-3 text-[11px] font-mono text-brand-cream bg-black/70 px-2.5 py-1 rounded backdrop-blur-sm">
              Featured Film Story • 02:45 Min
            </span>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-widest text-brand-gold mb-2 font-semibold">
              Featured Couple Story
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-brand-cream mb-4">
              "They made our wedding feel like a timeless masterpiece."
            </h3>
            <p className="text-xs text-brand-muted leading-relaxed font-light mb-6">
              Watch Sneha & Rohan share why choosing M2 Creative Studio was the single best vendor decision of their Bangalore wedding.
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-brand-border/40">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                alt="Sneha profile"
                className="w-10 h-10 rounded-full object-cover border border-brand-gold"
              />
              <div>
                <h4 className="text-sm font-serif text-brand-cream font-semibold">Sneha & Rohan</h4>
                <p className="text-[11px] text-brand-muted">Taj West End • NRI Wedding</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-brand-bg p-8 rounded-md border border-brand-border/60 hover:border-brand-gold/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-brand-gold">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-brand-gold" />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-wider font-semibold text-brand-gold/90 bg-brand-card px-2.5 py-1 rounded">
                    {rev.tag}
                  </span>
                </div>

                <blockquote className="text-xs text-brand-cream/90 leading-relaxed font-light italic mb-6">
                  "{rev.quote}"
                </blockquote>
              </div>

              <div className="pt-4 border-t border-brand-border/40 flex items-center gap-3">
                <img
                  src={rev.avatar}
                  alt={rev.couple}
                  className="w-10 h-10 rounded-full object-cover border border-brand-gold/40"
                  loading="lazy"
                />
                <div>
                  <h4 className="text-sm font-serif text-brand-cream font-semibold">{rev.couple}</h4>
                  <div className="flex items-center gap-1 text-[11px] text-brand-muted">
                    <MapPin className="w-3 h-3 text-brand-gold" />
                    <span className="truncate max-w-[180px]">{rev.location}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
