import React, { useState } from 'react';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';

export default function Portfolio() {
  const [filter, setFilter] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);

  const portfolioItems = [
    {
      id: 'p1',
      title: 'The Sacred Kanyadaan',
      category: 'Ceremonies',
      aspect: 'aspect-[3/4]',
      img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
      alt: 'Traditional Hindu Kanyadaan ritual ceremony in Bangalore palace wedding',
      location: 'Bangalore Palace',
    },
    {
      id: 'p2',
      title: 'Stolen Glance in Ivory',
      category: 'Portraits',
      aspect: 'aspect-[4/5]',
      img: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
      alt: 'Luxury Muslim Nikah bride wearing ivory designer lehenga portrait',
      location: 'The Leela Palace Bangalore',
    },
    {
      id: 'p3',
      title: 'Cathedral Vows Walk',
      category: 'Ceremonies',
      aspect: 'aspect-[16/9]',
      img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
      alt: 'Christian cathedral wedding walking down aisle portrait in Bangalore',
      location: 'St Marks Cathedral',
    },
    {
      id: 'p4',
      title: 'Unseen Parent Tears',
      category: 'Moments',
      aspect: 'aspect-[4/3]',
      img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=80',
      alt: 'Candid emotional moment of father of bride crying during Vidaai ritual',
      location: 'Udupi Heritage Resort',
    },
    {
      id: 'p5',
      title: 'Coorg Plantation Golden Hour',
      category: 'Portraits',
      aspect: 'aspect-[3/4]',
      img: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=1000&q=80',
      alt: 'Coorg coffee estate sunset pre-wedding portrait session',
      location: 'Evolve Back Coorg',
    },
    {
      id: 'p6',
      title: 'Haldi Marigold Splash',
      category: 'Moments',
      aspect: 'aspect-[1/1]',
      img: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80',
      alt: 'Joyful Haldi ritual candid photo with marigold petals flying',
      location: 'Windflower Resort Mysore',
    },
  ];

  const filteredItems =
    filter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-brand-bg relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-card border border-brand-gold/30 text-brand-gold text-xs uppercase tracking-widest mb-3">
              <ImageIcon className="w-3.5 h-3.5" />
              <span>Editorial Gallery</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-normal text-brand-cream">
              Curated Portfolio <span className="italic text-gold-gradient font-light">& Frames</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 mt-6 md:mt-0">
            {['All', 'Ceremonies', 'Portraits', 'Moments'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 text-xs uppercase tracking-wider rounded-sm transition-all focus:outline-none ${
                  filter === cat
                    ? 'bg-brand-gold text-brand-bg font-semibold'
                    : 'bg-brand-card text-brand-muted hover:text-brand-cream border border-brand-border/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative bg-brand-card rounded-sm overflow-hidden border border-brand-border/40 cursor-pointer"
            >
              <div className={`w-full ${item.aspect} bg-brand-elevated overflow-hidden`}>
                <img
                  src={item.img}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                  width="800"
                  height="1000"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] text-brand-gold uppercase tracking-widest mb-1">
                  {item.category} • {item.location}
                </span>
                <h3 className="font-serif text-xl text-brand-cream mb-2">
                  {item.title}
                </h3>
                <div className="inline-flex items-center gap-1 text-xs text-brand-gold font-medium">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Expand Frame</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {lightboxImage && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-4xl w-full flex flex-col items-center">
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute -top-12 right-0 p-2 text-brand-cream hover:text-brand-gold"
                aria-label="Close Lightbox"
              >
                <X className="w-8 h-8" />
              </button>

              <img
                src={lightboxImage.img}
                alt={lightboxImage.alt}
                className="max-h-[80vh] w-auto object-contain rounded border border-brand-border/60 shadow-2xl"
              />

              <div className="mt-4 text-center">
                <h4 className="font-serif text-2xl text-brand-cream mb-1">
                  {lightboxImage.title}
                </h4>
                <p className="text-xs text-brand-gold uppercase tracking-widest">
                  {lightboxImage.location} — {lightboxImage.category}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
