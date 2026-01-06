'use client';

import { useEffect, useRef, useState } from 'react';

const faqs = [
  {
    question: 'Jaký je věkový limit pro účast na táboře?',
    answer: 'Náš tábor je určen pro kluky ve věku 8-16 let. Rozdělujeme účastníky do věkových skupin, aby aktivity odpovídaly jejich schopnostem a zájmům.',
  },
  {
    question: 'Musí můj syn znát hry jako Pokémon nebo Magic: The Gathering?',
    answer: 'Vůbec ne! Naši vedoucí rádi naučí každého účastníka základy všech her. Tábor je skvělá příležitost objevit nové zájmy a naučit se něco nového.',
  },
  {
    question: 'Jaké je zajištěno stravování?',
    answer: 'Poskytujeme plnou penzi - 5 jídel denně (snídaně, svačina, oběd, svačina, večeře). Vaříme vyváženou stravu a dokážeme se přizpůsobit běžným dietním omezením. Prosím, informujte nás předem o alergiích.',
  },
  {
    question: 'Jak je zajištěna bezpečnost dětí?',
    answer: 'Bezpečnost je naší prioritou. Máme 30 proškolených vedoucích (poměr 2:1), zdravotníka přítomného 24/7, a areál je uzavřený. Všichni vedoucí mají čistý trestní rejstřík a absolvovali kurz první pomoci.',
  },
  {
    question: 'Jak mohu kontaktovat své dítě během tábora?',
    answer: 'Vedoucí jsou k dispozici na táborovém telefonu pro naléhavé případy. Také pravidelně sdílíme fotky a novinky na naší uzavřené Facebook skupině pro rodiče.',
  },
  {
    question: 'Co si má syn vzít s sebou?',
    answer: 'Po přihlášení vám zašleme kompletní seznam věcí. Základem je pohodlné oblečení, spacák, hygienické potřeby a baterka. Herní materiály (karty, kostky) nejsou nutné - vše máme na místě.',
  },
  {
    question: 'Je možná sleva pro sourozence?',
    answer: 'Ano, nabízíme 10% slevu pro sourozence. Také máme early bird slevu 500 Kč při přihlášení do konce února.',
  },
  {
    question: 'Jak probíhá příjezd a odjezd?',
    answer: 'Nabízíme dvě možnosti: vlastní doprava na místo tábora, nebo organizovaný autobus z Prahy za příplatek 800 Kč. Přesné informace o časech a místech setkání zasíláme týden před začátkem tábora.',
  },
];

const trustBadges = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Pojištění',
    description: 'Všichni účastníci jsou pojištěni',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    ),
    title: 'Zdravotník',
    description: 'Přítomen 24 hodin denně',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    title: '30 vedoucích',
    description: 'Poměr vedoucí : dítě je 1:2',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Certifikace',
    description: 'Akreditovaný tábor MŠMT',
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="border-b border-[var(--gold-primary)]/20 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between text-left group"
      >
        <span className="text-[var(--text-primary)] font-medium pr-8 group-hover:text-[var(--gold-primary)] transition-colors">
          {question}
        </span>
        <span className={`flex-shrink-0 w-8 h-8 rounded-full border border-[var(--gold-primary)]/40 flex items-center justify-center text-[var(--gold-primary)] transition-all duration-300 ${isOpen ? 'rotate-180 bg-[var(--gold-primary)] text-[var(--navy-deepest)]' : ''}`}>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-[var(--text-muted)] leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function Parents() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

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
      id="pro-rodice"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden section-dark"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 right-1/4 w-[500px] h-[500px] opacity-10"
          style={{
            background: 'radial-gradient(circle, var(--magic-purple) 0%, transparent 60%)',
            filter: 'blur(80px)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="text-[var(--gold-primary)] text-sm font-semibold tracking-widest uppercase">
            Pro rodiče
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-[var(--text-primary)]">
            Vše co potřebujete <span className="text-gradient-gold">vědět</span>
          </h2>
          <div className="mt-4 w-24 h-1 bg-gradient-to-r from-transparent via-[var(--gold-primary)] to-transparent mx-auto" />
          <p className="mt-6 text-[var(--text-secondary)] max-w-2xl mx-auto">
            Chápeme, že svěřit své dítě na 14 dní vyžaduje důvěru. Zde najdete odpovědi na nejčastější otázky.
          </p>
        </div>

        {/* Trust badges */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16 ${isVisible ? 'animate-fade-in-up delay-200' : 'opacity-0'}`}>
          {trustBadges.map((badge, index) => (
            <div
              key={badge.title}
              className="p-6 rounded-lg glass text-center group hover:border-[var(--gold-primary)]/30 transition-colors"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-[var(--navy-primary)] flex items-center justify-center text-[var(--gold-primary)] mx-auto mb-4 group-hover:bg-[var(--gold-primary)] group-hover:text-[var(--navy-deepest)] transition-colors">
                {badge.icon}
              </div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-1">
                {badge.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)]">
                {badge.description}
              </p>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className={`max-w-3xl mx-auto ${isVisible ? 'animate-fade-in-up delay-400' : 'opacity-0'}`}>
          <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-8 text-center">
            Časté dotazy
          </h3>

          <div className="rounded-xl glass-dark p-6 sm:p-8">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFAQ === index}
                onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
              />
            ))}
          </div>

          {/* Additional info */}
          <div className="mt-8 p-6 rounded-lg glass text-center">
            <p className="text-[var(--text-secondary)] mb-4">
              Nenašli jste odpověď na vaši otázku?
            </p>
            <a
              href="#kontakt"
              className="text-[var(--gold-primary)] font-medium hover:text-[var(--gold-light)] transition-colors inline-flex items-center gap-2"
            >
              Kontaktujte nás
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
