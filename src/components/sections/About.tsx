'use client';

import { useEffect, useRef, useState } from 'react';

const values = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Komunita',
    description: 'Budujeme přátelství, která přetrvají. Každý účastník je součástí naší velké rodiny dobrodružných duší.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    title: 'Kreativita',
    description: 'Podporujeme imaginaci a tvůrčí myšlení. Od vymýšlení příběhů po stavbu vlastních světů.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: 'Kvalita',
    description: 'Zkušený tým 30 vedoucích garantuje bezpečnost, profesionalitu a nezapomenutelný zážitek.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Zábava',
    description: 'Hry, soutěže, dobrodružství. Každý den přináší nové výzvy a příležitosti k radosti.',
  },
];

const activities = [
  { name: 'Pokémon', icon: '⚡' },
  { name: 'Magic: The Gathering', icon: '🎴' },
  { name: 'Kingdom Come', icon: '⚔️' },
  { name: 'Deskové hry', icon: '🎲' },
  { name: 'LARP', icon: '🗡️' },
  { name: 'Noční hry', icon: '🌙' },
];

export default function About() {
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
      id="o-nas"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, var(--navy-deepest) 0%, var(--navy-deep) 100%)',
      }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full opacity-10"
          style={{
            background: 'radial-gradient(circle, var(--magic-purple) 0%, transparent 70%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="text-[var(--gold-primary)] text-sm font-semibold tracking-widest uppercase">
            O nás
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-[var(--text-primary)]">
            Kdo jsou <span className="text-gradient-gold">Dream Weavers</span>?
          </h2>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-transparent via-[var(--gold-primary)] to-transparent mx-auto" />
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Text content */}
          <div className={`${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-6">
              Jsme parta nadšenců, kteří milují fantasy svět stejně jako vy. Od roku 2015 vytváříme
              nezapomenutelné zážitky pro kluky, kteří chtějí zažít dobrodružství jako z jejich
              oblíbených her a příběhů.
            </p>
            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-8">
              Náš tábor není jen o hraní her – je to vstup do jiného světa, kde se každý může stát
              hrdinou své vlastní epické ságy. S 30 zkušenými vedoucími garantujeme bezpečnost,
              profesionalitu a hlavně spoustu zábavy.
            </p>

            {/* Activity tags */}
            <div className="flex flex-wrap gap-3">
              {activities.map((activity, index) => (
                <span
                  key={activity.name}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-[var(--text-secondary)] hover:text-[var(--gold-primary)] hover:border-[var(--gold-primary)]/30 transition-colors cursor-default"
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  <span>{activity.icon}</span>
                  {activity.name}
                </span>
              ))}
            </div>
          </div>

          {/* Visual element */}
          <div className={`relative ${isVisible ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Decorative frame */}
              <div className="absolute inset-4 border-2 border-[var(--gold-primary)]/30 rounded-lg" />
              <div className="absolute inset-8 border border-[var(--gold-primary)]/20 rounded-lg" />

              {/* Central emblem */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Outer ring */}
                  <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-full border-2 border-[var(--gold-primary)]/40 flex items-center justify-center animate-pulse-glow">
                    {/* Inner ring */}
                    <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-[var(--gold-primary)]/60 flex items-center justify-center">
                      {/* Core */}
                      <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[var(--navy-primary)] to-[var(--navy-deep)] flex items-center justify-center border border-[var(--gold-primary)]/80 shadow-lg">
                        <span className="text-3xl sm:text-4xl font-bold text-gradient-gold">DW</span>
                      </div>
                    </div>
                  </div>

                  {/* Floating elements */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-[var(--magic-purple)]/30 animate-float" />
                  <div className="absolute -bottom-2 -left-6 w-6 h-6 rounded-full bg-[var(--gold-primary)]/30 animate-float" style={{ animationDelay: '-2s' }} />
                  <div className="absolute top-1/2 -right-8 w-4 h-4 rounded-full bg-[var(--magic-cyan)]/30 animate-float" style={{ animationDelay: '-4s' }} />
                </div>
              </div>

              {/* Corner decorations */}
              <svg className="absolute top-0 left-0 w-12 h-12 text-[var(--gold-primary)]/40" viewBox="0 0 48 48" fill="none" stroke="currentColor">
                <path d="M0 16 L0 0 L16 0" strokeWidth="2" />
              </svg>
              <svg className="absolute top-0 right-0 w-12 h-12 text-[var(--gold-primary)]/40" viewBox="0 0 48 48" fill="none" stroke="currentColor">
                <path d="M32 0 L48 0 L48 16" strokeWidth="2" />
              </svg>
              <svg className="absolute bottom-0 left-0 w-12 h-12 text-[var(--gold-primary)]/40" viewBox="0 0 48 48" fill="none" stroke="currentColor">
                <path d="M0 32 L0 48 L16 48" strokeWidth="2" />
              </svg>
              <svg className="absolute bottom-0 right-0 w-12 h-12 text-[var(--gold-primary)]/40" viewBox="0 0 48 48" fill="none" stroke="currentColor">
                <path d="M32 48 L48 48 L48 32" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div
              key={value.title}
              className={`group relative p-6 rounded-lg glass card-hover ${
                isVisible ? 'animate-fade-in-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${500 + index * 100}ms` }}
            >
              {/* Icon */}
              <div className="w-14 h-14 rounded-lg bg-[var(--navy-primary)] flex items-center justify-center text-[var(--gold-primary)] mb-4 group-hover:bg-[var(--gold-primary)] group-hover:text-[var(--navy-deepest)] transition-colors duration-300">
                {value.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                {value.title}
              </h3>
              <p className="text-[var(--text-muted)] text-sm leading-relaxed">
                {value.description}
              </p>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[var(--gold-primary)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
