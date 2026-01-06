'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

// Placeholder images with descriptions
const galleryImages = [
  {
    id: 1,
    src: '/images/gallery-1.jpg',
    alt: 'Pokémon turnaj',
    category: 'Turnaje',
    aspect: 'landscape',
  },
  {
    id: 2,
    src: '/images/gallery-2.jpg',
    alt: 'Magic: The Gathering',
    category: 'Hry',
    aspect: 'portrait',
  },
  {
    id: 3,
    src: '/images/gallery-3.jpg',
    alt: 'LARP bitva',
    category: 'LARP',
    aspect: 'landscape',
  },
  {
    id: 4,
    src: '/images/gallery-4.jpg',
    alt: 'Noční táborák',
    category: 'Večery',
    aspect: 'square',
  },
  {
    id: 5,
    src: '/images/gallery-5.jpg',
    alt: 'Týmová soutěž',
    category: 'Soutěže',
    aspect: 'landscape',
  },
  {
    id: 6,
    src: '/images/gallery-6.jpg',
    alt: 'Kamarádi na táboře',
    category: 'Přátelství',
    aspect: 'portrait',
  },
];

// Placeholder component for images
function ImagePlaceholder({
  alt,
  category,
  index
}: {
  alt: string;
  category: string;
  index: number;
}) {
  // Generate a unique gradient for each placeholder
  const gradients = [
    'from-purple-900 via-indigo-800 to-blue-900',
    'from-blue-900 via-cyan-800 to-teal-900',
    'from-amber-900 via-orange-800 to-red-900',
    'from-emerald-900 via-green-800 to-teal-900',
    'from-rose-900 via-pink-800 to-purple-900',
    'from-slate-900 via-gray-800 to-zinc-900',
  ];

  return (
    <div
      className={`absolute inset-0 bg-gradient-to-br ${gradients[index % gradients.length]} flex items-center justify-center`}
    >
      <div className="text-center p-4">
        <div className="text-4xl mb-2">
          {category === 'Turnaje' && '🏆'}
          {category === 'Hry' && '🎴'}
          {category === 'LARP' && '⚔️'}
          {category === 'Večery' && '🔥'}
          {category === 'Soutěže' && '🎯'}
          {category === 'Přátelství' && '🤝'}
        </div>
        <div className="text-white/70 text-sm font-medium">{alt}</div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Close modal on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <section
      id="galerie"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, var(--navy-deep) 0%, var(--navy-deepest) 100%)',
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-0 w-[600px] h-[600px] opacity-10 -translate-y-1/2"
          style={{
            background: 'radial-gradient(circle, var(--magic-cyan) 0%, transparent 60%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="text-[var(--gold-primary)] text-sm font-semibold tracking-widest uppercase">
            Galerie
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-[var(--text-primary)]">
            Záblesky <span className="text-gradient-gold">Dobrodružství</span>
          </h2>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-transparent via-[var(--gold-primary)] to-transparent mx-auto" />
          <p className="mt-6 text-[var(--text-secondary)] max-w-2xl mx-auto">
            Podívejte se, jak vypadá fantasy tábor v akci. Turnaje, bitvy, přátelství a nezapomenutelné chvíle.
          </p>
        </div>

        {/* Gallery grid - Masonry-style layout */}
        <div className={`grid grid-cols-2 md:grid-cols-3 gap-4 ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-lg cursor-pointer card-hover ${
                image.aspect === 'portrait' ? 'row-span-2' : ''
              } ${image.aspect === 'landscape' && index === 0 ? 'md:col-span-2' : ''}`}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
              onClick={() => setSelectedImage(index)}
            >
              <div className={`relative ${image.aspect === 'portrait' ? 'aspect-[3/4]' : 'aspect-video'} ${image.aspect === 'square' ? 'aspect-square' : ''}`}>
                {/* Placeholder - replace with actual images */}
                <ImagePlaceholder alt={image.alt} category={image.category} index={index} />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--navy-deepest)] via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Category badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass text-xs font-medium text-[var(--gold-primary)]">
                  {image.category}
                </div>

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)] group-hover:text-[var(--gold-primary)] transition-colors">
                    {image.alt}
                  </h3>
                </div>

                {/* Hover effect border */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[var(--gold-primary)]/50 rounded-lg transition-colors" />

                {/* Zoom icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full glass-dark flex items-center justify-center text-[var(--gold-primary)]">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View more button */}
        <div className={`text-center mt-12 ${isVisible ? 'animate-fade-in-up delay-600' : 'opacity-0'}`}>
          <a
            href="https://instagram.com/dreamweavers"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
            Více fotek na Instagramu
          </a>
        </div>
      </div>

      {/* Lightbox modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--navy-deepest)]/95 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--gold-primary)] hover:bg-[var(--gold-primary)] hover:text-[var(--navy-deepest)] transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="max-w-4xl max-h-[80vh] mx-4">
            <div className="relative aspect-video rounded-lg overflow-hidden">
              <ImagePlaceholder
                alt={galleryImages[selectedImage].alt}
                category={galleryImages[selectedImage].category}
                index={selectedImage}
              />
            </div>
            <div className="text-center mt-4">
              <h3 className="text-xl font-semibold text-[var(--text-primary)]">
                {galleryImages[selectedImage].alt}
              </h3>
              <p className="text-[var(--text-muted)]">
                {galleryImages[selectedImage].category}
              </p>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--gold-primary)] hover:bg-[var(--gold-primary)] hover:text-[var(--navy-deepest)] transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((prev) => (prev === 0 ? galleryImages.length - 1 : (prev ?? 0) - 1));
            }}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full glass flex items-center justify-center text-[var(--gold-primary)] hover:bg-[var(--gold-primary)] hover:text-[var(--navy-deepest)] transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage((prev) => ((prev ?? 0) + 1) % galleryImages.length);
            }}
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}
