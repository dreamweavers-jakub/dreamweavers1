import Link from 'next/link';

const footerLinks = {
  tábor: [
    { label: 'O nás', href: '#o-nas' },
    { label: 'Program', href: '#tabor' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Přihláška', href: '#prihlaska' },
  ],
  info: [
    { label: 'Pro rodiče', href: '#pro-rodice' },
    { label: 'FAQ', href: '#pro-rodice' },
    { label: 'Kontakt', href: '#kontakt' },
  ],
  právní: [
    { label: 'Obchodní podmínky', href: '/podminky' },
    { label: 'Ochrana osobních údajů', href: '/gdpr' },
  ],
};

const socialLinks = [
  {
    name: 'Facebook',
    href: 'https://facebook.com/dreamweavers',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/dreamweavers',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com/dreamweavers',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[var(--navy-deepest)] border-t border-[var(--gold-primary)]/10">
      {/* Decorative top border */}
      <div className="magic-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 border-2 border-[var(--gold-primary)] rounded flex items-center justify-center">
                  <span className="font-[var(--font-heading)] font-bold text-sm text-[var(--gold-primary)]">DW</span>
                </div>
                <span className="font-[var(--font-heading)] font-semibold text-[var(--gold-primary)]">
                  DREAM WEAVERS
                </span>
              </div>
            </Link>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-6">
              Fantasy tábor pro kluky, kteří chtějí zažít dobrodružství jako z jejich oblíbených her.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[var(--navy-primary)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[var(--navy-light)] transition-colors"
                  aria-label={link.name}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          <div>
            <h4 className="text-[var(--text-primary)] font-semibold mb-4">Tábor</h4>
            <ul className="space-y-3">
              {footerLinks.tábor.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-muted)] text-sm hover:text-[var(--gold-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[var(--text-primary)] font-semibold mb-4">Informace</h4>
            <ul className="space-y-3">
              {footerLinks.info.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-muted)] text-sm hover:text-[var(--gold-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[var(--text-primary)] font-semibold mb-4">Právní</h4>
            <ul className="space-y-3">
              {footerLinks.právní.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-muted)] text-sm hover:text-[var(--gold-primary)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-[var(--navy-light)]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[var(--text-muted)] text-sm">
              &copy; {new Date().getFullYear()} Dream Weavers. Všechna práva vyhrazena.
            </p>
            <p className="text-[var(--text-muted)] text-xs">
              Made with <span className="text-[var(--gold-primary)]">magic</span> for adventurers
            </p>
          </div>
        </div>
      </div>

      {/* Decorative bottom gradient */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[var(--gold-primary)] to-transparent opacity-30" />
    </footer>
  );
}
