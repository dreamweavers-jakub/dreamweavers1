'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

// Magical floating particles
function MagicParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(50)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-[var(--gold-primary)]"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.5 + 0.2,
            animation: `twinkle ${3 + Math.random() * 4}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}
    </div>
  );
}

// Floating magical orbs
function MagicOrbs() {
  return (
    <>
      {/* Large ambient orb - top right */}
      <div
        className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full opacity-30 animate-orb-float"
        style={{
          background: 'radial-gradient(circle, rgba(124, 58, 237, 0.4) 0%, rgba(59, 130, 246, 0.2) 40%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />

      {/* Medium orb - left side */}
      <div
        className="absolute top-1/3 -left-32 w-[400px] h-[400px] rounded-full opacity-25"
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.4) 0%, rgba(139, 105, 20, 0.2) 40%, transparent 70%)',
          filter: 'blur(50px)',
          animation: 'orbFloat 20s ease-in-out infinite reverse',
        }}
      />

      {/* Small accent orb - bottom */}
      <div
        className="absolute bottom-20 right-1/4 w-[300px] h-[300px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.4) 0%, rgba(59, 130, 246, 0.2) 40%, transparent 70%)',
          filter: 'blur(40px)',
          animation: 'orbFloat 18s ease-in-out infinite',
          animationDelay: '-5s',
        }}
      />
    </>
  );
}

// Decorative rune symbols
function RuneDecorations() {
  return (
    <>
      {/* Left rune pattern */}
      <svg
        className="absolute left-8 top-1/4 w-16 h-48 opacity-20 hidden lg:block"
        viewBox="0 0 40 120"
        fill="none"
        stroke="var(--gold-primary)"
        strokeWidth="1"
      >
        <path d="M20 0 L20 120" className="animate-pulse-glow" />
        <path d="M10 20 L30 20 M10 40 L30 40 M10 80 L30 80 M10 100 L30 100" />
        <circle cx="20" cy="60" r="8" />
        <path d="M12 52 L28 68 M28 52 L12 68" />
      </svg>

      {/* Right rune pattern */}
      <svg
        className="absolute right-8 top-1/4 w-16 h-48 opacity-20 hidden lg:block"
        viewBox="0 0 40 120"
        fill="none"
        stroke="var(--gold-primary)"
        strokeWidth="1"
      >
        <path d="M20 0 L20 120" className="animate-pulse-glow" />
        <path d="M10 20 L30 20 M10 40 L30 40 M10 80 L30 80 M10 100 L30 100" />
        <path d="M20 50 L30 60 L20 70 L10 60 Z" />
      </svg>
    </>
  );
}

// Starfield background
function Starfield() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(100)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width: Math.random() > 0.8 ? '2px' : '1px',
            height: Math.random() > 0.8 ? '2px' : '1px',
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            opacity: Math.random() * 0.7 + 0.1,
            animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;

      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;

      heroRef.current.style.setProperty('--mouse-x', `${x}`);
      heroRef.current.style.setProperty('--mouse-y', `${y}`);
    };

    const hero = heroRef.current;
    if (hero) {
      hero.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (hero) {
        hero.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 80% 50% at calc(var(--mouse-x, 0.5) * 100%) calc(var(--mouse-y, 0.5) * 100%), rgba(42, 42, 126, 0.3) 0%, transparent 50%),
          linear-gradient(180deg, var(--navy-deepest) 0%, var(--navy-deep) 50%, var(--navy-primary) 100%)
        `,
      }}
    >
      {/* Background layers */}
      <Starfield />
      <MagicOrbs />
      <MagicParticles />
      <RuneDecorations />

      {/* Noise overlay */}
      <div className="absolute inset-0 noise-overlay pointer-events-none" />

      {/* Vignette effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, var(--navy-deepest) 100%)',
          opacity: 0.4,
        }}
      />

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        {/* Pre-title badge */}
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-[var(--gold-primary)] text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-[var(--gold-primary)] animate-pulse" />
            Fantasy tábor pro kluky
          </span>
        </div>

        {/* Main title */}
        <h1 className="animate-fade-in-up delay-200">
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-4">
            <span className="text-[var(--text-primary)]">Staň se</span>
          </span>
          <span className="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-gradient-gold text-glow-gold">
            Hrdinou
          </span>
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up delay-400 mt-8 text-lg sm:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto leading-relaxed">
          Vstup do světa fantasy dobrodružství. Pokémon turnaje, Magic: The Gathering,
          historické bitvy a nezapomenutelná přátelství čekají.
        </p>

        {/* Stats row */}
        <div className="animate-fade-in-up delay-500 flex flex-wrap justify-center gap-8 sm:gap-12 mt-10 mb-12">
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[var(--gold-primary)]">60+</div>
            <div className="text-sm text-[var(--text-muted)]">Účastníků</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[var(--gold-primary)]">30</div>
            <div className="text-sm text-[var(--text-muted)]">Vedoucích</div>
          </div>
          <div className="text-center">
            <div className="text-3xl sm:text-4xl font-bold text-[var(--gold-primary)]">14</div>
            <div className="text-sm text-[var(--text-muted)]">Dní dobrodružství</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up delay-600 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="#prihlaska" className="btn-primary">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
            Přihlásit se na tábor
          </Link>
          <Link href="#o-nas" className="btn-secondary">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Zjistit více
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in delay-1000 absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="flex flex-col items-center gap-2 text-[var(--text-muted)]">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <div className="w-6 h-10 rounded-full border-2 border-[var(--text-muted)] flex items-start justify-center p-1">
              <div className="w-1.5 h-3 rounded-full bg-[var(--gold-primary)] animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, var(--navy-deepest), transparent)',
        }}
      />
    </section>
  );
}
