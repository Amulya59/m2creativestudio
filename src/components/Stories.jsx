import React, { useState } from 'react';
import { Eye, MapPin, Sparkles, X } from 'lucide-react';
import ranju from "../images/hindu.webp";
import momtobe from "../images/maternity.webp"
import prewedd from "../images/prewedd.webp"
import nikha from "../images/nikha.webp"

export default function Stories() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedStory, setSelectedStory] = useState(null);

  const categories = [
    'All',
    'Temple & Rituals',
    'Destination & Palace',
    'Maternity Shoot',
    'Muslim Nikah',
    'Pre-Wedding',
  ];

  const storiesData = [
    {
      id: 'stories-1',
      title: 'Ranjitha & Punith',
      category: 'Temple & Rituals',
      faith: 'Hindu Temple Traditional',
      location: 'Bangalore',
      summary: 'Three days of sacred rituals, heartfelt family moments, and timeless traditions captured with honesty and elegance.',
      coverImage: ranju,
      alt: 'Ranjitha & Punith Hindu temple wedding rituals in Banglore, candid photo of bride receiving blessing',
      highlightQuote: '"From the first prayer to the final blessing, every frame reflected the beauty of tradition."',
    },
    {
      id: 'stories-2',
      title: 'Nadeem & Shumaila',
      category: 'Muslim Nikah',
      faith: 'Nikah & Walima',
      location: 'Taj Yeshwantpur, Bangalore',
      summary: 'A timeless Nikah where sacred traditions, heartfelt moments, and an elegant Walima came together in perfect harmony.',
      coverImage: nikha,
      alt: 'Nadeem & Shumaila Muslim Nikah reception portrait in Bangalore, bride in ivory sequin lehenga',
      highlightQuote: '"The camera found beauty in every corner, every glance, and every quiet pause."',
    },
    {
      id: 'stories-3',
      title: 'Mom To Be',
      category: 'Maternity Shoot',
      faith: 'Maternity Shoot',
      location: 'Banglore',
      summary: 'A heartfelt maternity session celebrating the joy, anticipation, and beautiful journey into parenthood with timeless, emotion-filled portraits.',
      coverImage: momtobe,
      alt: 'Elegant maternity photoshoot in Bangalore surrounded by nature',
      highlightQuote: '"Every photo captured this beautiful chapter exactly as we wanted—natural, emotional, and filled with love."',
    },
    {
      id: 'stories-4',
      title: 'Ananya & Vikram',
      category: 'Destination & Palace',
      faith: 'Royal Palace Celebration',
      location: 'Lalitha Mahal Palace, Mysore',
      summary: 'A grand royal celebration featuring sunset sangeet performances, vintage cars, and intimate midnight vows.',
      coverImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      alt: 'Ananya & Vikram luxury destination palace wedding in Mysore, golden hour portrait',
      highlightQuote: '"The film felt like a cinema release. Our families in the US were moved to tears."',
    },
    {
      id: 'stories-5',
      title: 'Dr. Meera & Kariappa',
      category: 'Destination & Palace',
      faith: 'Kodava Estate Wedding',
      location: 'Coorg Coffee Plantation Estate',
      summary: 'Mist-shrouded morning rituals in Coorg coffee hills followed by traditional Valagaga dance under ancient banyan trees.',
      coverImage: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80',
      alt: 'Meera & Kariappa Coorg estate wedding intimate couple portrait',
      highlightQuote: '"They blended seamlessly into our family estate — never intrusive, always capturing magic."',
    },
    {
      id: 'stories-6',
      title: 'Shruti & Varun',
      category: 'Pre-Wedding',
      faith: 'Pre-Wedding',
      location: 'Grasslands, Hesaraghatta',
      summary: 'An unscripted sunrise pre-wedding shoot featuring raw mist, acoustic guitar moments, and editorial style portraits.',
      coverImage: prewedd,
      alt: 'Shruti & Varun cinematic pre-wedding portrait session at Hesaraghatta',
      highlightQuote: '"We hate posing. M2 made it feel like a romantic morning walk with old friends."',
    },
  ];

  const filteredStories =
    activeCategory === 'All'
      ? storiesData
      : storiesData.filter((s) => s.category === activeCategory);

  return (
    <section id="stories" className="py-24 bg-brand-bg relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-card border border-brand-gold/20 text-brand-gold text-xs uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Featured Wedding Stories</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-brand-cream mb-6">
            Weddings we were <span className="italic text-gold-gradient font-light">lucky to witness.</span>
          </h2>
          <p className="text-brand-muted text-base sm:text-lg font-light leading-relaxed">
            Every wedding is unique. Every story deserves to be told beautifully.
            Cinematic memories crafted with authenticity, emotion, and timeless artistry.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12" role="tablist" aria-label="Filter stories by wedding type">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-wider rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand-gold ${
                activeCategory === cat
                  ? 'bg-gold-gradient text-brand-bg font-semibold shadow-gold-glow'
                  : 'bg-brand-card text-brand-muted hover:text-brand-cream hover:bg-brand-elevated border border-brand-border/50'
              }`}
              role="tab"
              aria-selected={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story) => (
            <article
              key={story.id}
              className="bg-brand-card rounded-md border border-brand-border/60 overflow-hidden hover:border-brand-gold/50 transition-all duration-500 group flex flex-col h-full"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-brand-elevated">
                <img
                  src={story.coverImage}
                  alt={story.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                  width="800"
                  height="600"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-card via-transparent to-transparent opacity-80" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-brand-bg/90 backdrop-blur-md border border-brand-gold/30 text-brand-gold text-[10px] uppercase tracking-widest rounded-sm">
                  {story.faith}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-brand-gold text-xs mb-2">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{story.location}</span>
                  </div>

                  <h3 className="text-2xl font-serif text-brand-cream group-hover:text-brand-gold transition-colors mb-3">
                    {story.title}
                  </h3>

                  <p className="text-xs text-brand-muted line-clamp-3 leading-relaxed mb-4">
                    {story.summary}
                  </p>

                  <blockquote className="border-l-2 border-brand-gold/40 pl-3 py-1 my-3 text-xs italic text-brand-cream/90 font-serif">
                    {story.highlightQuote}
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-brand-border/40 flex items-center justify-between mt-4">
                  <button
                    onClick={() => setSelectedStory(story)}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-gold hover:text-brand-cream transition-colors focus:outline-none"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Read Story</span>
                  </button>
                  <a
                    href="#enquire"
                    className="text-[11px] text-brand-muted hover:text-brand-cream underline decoration-brand-border underline-offset-4"
                  >
                    Check Similar Dates
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {selectedStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fade-in">
            <div className="bg-brand-card border border-brand-gold/40 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 relative">
              <button
                onClick={() => setSelectedStory(null)}
                className="absolute top-4 right-4 p-2 text-brand-muted hover:text-brand-cream rounded-full hover:bg-brand-elevated"
                aria-label="Close story modal"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="inline-block text-xs uppercase tracking-widest text-brand-gold mb-2">
                {selectedStory.faith} • {selectedStory.location}
              </span>
              
              <h3 className="text-3xl font-serif text-brand-cream mb-4">
                {selectedStory.title}
              </h3>

              <img
                src={selectedStory.coverImage}
                alt={selectedStory.alt}
                className="w-full aspect-video object-cover rounded-md mb-6 border border-brand-border"
              />

              <p className="text-brand-cream/90 text-sm leading-relaxed mb-6 font-light">
                {selectedStory.summary}
              </p>

              <blockquote className="p-4 bg-brand-bg/80 border-l-4 border-brand-gold rounded-r text-sm italic font-serif text-brand-gold mb-6">
                {selectedStory.highlightQuote}
              </blockquote>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-brand-border">
                <span className="text-xs text-brand-muted">
                  Planning a similar ceremony in {selectedStory.location.split('&')[0]}?
                </span>
                <a
                  href="#enquire"
                  onClick={() => setSelectedStory(null)}
                  className="w-full sm:w-auto text-center px-6 py-2.5 text-xs uppercase tracking-wider font-semibold rounded bg-gold-gradient text-brand-bg"
                >
                  Check Your Date
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
