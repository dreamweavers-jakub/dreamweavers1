'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const programItems = [
  {
    time: 'Ráno',
    title: 'Probuzení hrdinů',
    description: 'Snídaně, ranní rozcvička a příprava na dobrodružství dne',
    icon: '🌅',
  },
  {
    time: 'Dopoledne',
    title: 'Hlavní aktivity',
    description: 'Turnaje, strategické hry, LARP a týmové soutěže',
    icon: '⚔️',
  },
  {
    time: 'Odpoledne',
    title: 'Workshopy',
    description: 'Tvorba vlastních karet, příběhů a herních strategií',
    icon: '🎨',
  },
  {
    time: 'Večer',
    title: 'Noční mise',
    description: 'Táborák, noční hry a epické příběhy pod hvězdami',
    icon: '🌙',
  },
];

const features = [
  { icon: '🏕️', text: 'Ubytování v chatkách' },
  { icon: '🍽️', text: 'Plná penze (5x denně)' },
  { icon: '👥', text: '30 zkušených vedoucích' },
  { icon: '🎮', text: 'Herní vybavení' },
  { icon: '🏥', text: 'Zdravotník 24/7' },
  { icon: '🚌', text: 'Možnost dopravy' },
];

export default function Camp() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  return (
    <section
      id="tabor"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden section-dark"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute bottom-0 right-0 w-[800px] h-[800px] opacity-10"
          style={{
            background: 'radial-gradient(circle, var(--gold-primary) 0%, transparent 60%)',
            filter: 'blur(100px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="text-[var(--gold-primary)] text-sm font-semibold tracking-widest uppercase">
            Letní tábor 2025
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-[var(--text-primary)]">
            Tvoje <span className="text-gradient-gold">Dobrodružství</span> začíná
          </h2>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-transparent via-[var(--gold-primary)] to-transparent mx-auto" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left column - Info card */}
          <div className={`${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
            <div className="relative rounded-2xl overflow-hidden glass-dark">
              {/* Header */}
              <div className="relative p-8 pb-6 border-b border-[var(--gold-primary)]/20">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--gold-dark)] via-[var(--gold-primary)] to-[var(--gold-dark)]" />

                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-[var(--text-primary)]">
                      Fantasy Tábor
                    </h3>
                    <p className="text-[var(--text-muted)] mt-1">14 dní plných magie</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-gradient-gold">12 900 Kč</div>
                    <div className="text-sm text-[var(--text-muted)]">za celý pobyt</div>
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="p-8 border-b border-[var(--gold-primary)]/20">
                <h4 className="text-sm font-semibold text-[var(--gold-primary)] uppercase tracking-wider mb-4">
                  Termíny 2025
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-[var(--navy-primary)]/50">
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">1. turnus</div>
                      <div className="text-sm text-[var(--text-muted)]">5. - 18. července</div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                      Volná místa
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg bg-[var(--navy-primary)]/50">
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">2. turnus</div>
                      <div className="text-sm text-[var(--text-muted)]">19. července - 1. srpna</div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-yellow-500/20 text-yellow-400">
                      Posledních 10 míst
                    </span>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="p-8">
                <h4 className="text-sm font-semibold text-[var(--gold-primary)] uppercase tracking-wider mb-4">
                  V ceně zahrnuto
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {features.map((feature) => (
                    <div
                      key={feature.text}
                      className="flex items-center gap-3 text-[var(--text-secondary)] text-sm"
                    >
                      <span className="text-lg">{feature.icon}</span>
                      {feature.text}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="p-8 pt-0">
                <Link href="#prihlaska" className="btn-primary w-full justify-center">
                  Rezervovat místo
                </Link>
              </div>
            </div>
          </div>

          {/* Right column - Program */}
          <div className={`${isVisible ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
            <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-8">
              Denní program
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--gold-primary)] via-[var(--gold-primary)]/50 to-transparent" />

              {/* Program items */}
              <div className="space-y-6">
                {programItems.map((item, index) => (
                  <div
                    key={item.time}
                    className="relative pl-16 group"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-4 top-2 w-5 h-5 rounded-full border-2 border-[var(--gold-primary)] bg-[var(--navy-deepest)] group-hover:bg-[var(--gold-primary)] transition-colors flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-[var(--gold-primary)] group-hover:bg-[var(--navy-deepest)] transition-colors" />
                    </div>

                    {/* Content */}
                    <div className="p-5 rounded-lg glass group-hover:border-[var(--gold-primary)]/30 transition-colors">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-2xl">{item.icon}</span>
                        <div>
                          <span className="text-xs text-[var(--gold-primary)] font-medium uppercase tracking-wider">
                            {item.time}
                          </span>
                          <h4 className="text-lg font-semibold text-[var(--text-primary)]">
                            {item.title}
                          </h4>
                        </div>
                      </div>
                      <p className="text-[var(--text-muted)] text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Location info */}
            <div className="mt-10 p-6 rounded-lg glass">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-[var(--navy-primary)] flex items-center justify-center text-2xl flex-shrink-0">
                  📍
                </div>
                <div>
                  <h4 className="font-semibold text-[var(--text-primary)] mb-1">
                    Lokalita
                  </h4>
                  <p className="text-[var(--text-secondary)] text-sm">
                    Táborová základna v srdci české přírody. Lesy, louky a čistý vzduch - ideální prostředí pro dobrodružství.
                  </p>
                  <p className="text-[var(--gold-primary)] text-sm mt-2 font-medium">
                    Přesná adresa bude zaslána po přihlášení
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
