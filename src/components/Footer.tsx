import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Footer() {
  const quickLinks = NAV_ITEMS.filter((item) => item.id !== 'skills');

  return (
    <footer className="bg-surface border-t border-outline-variant py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-outline-variant">
        <div className="md:col-span-5 flex flex-col gap-4">
          <a href="#home" className="inline-flex items-center gap-2.5 w-fit">
            <span className="w-10 h-10 rounded-md bg-surface-container border border-outline-variant flex items-center justify-center font-display text-headline-sm text-on-surface">
              {PROFILE.monogram}
              <span className="text-primary">.</span>
            </span>
            <span className="font-display text-headline-sm text-on-surface">{PROFILE.name}</span>
          </a>
          <p className="font-body text-body-md text-on-surface-variant max-w-sm">
            Creating Digital Experiences That Inspire.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-3">
          <h3 className="font-label text-label-sm text-primary uppercase tracking-wider">
            Quick Links
          </h3>
          <nav className="flex flex-col gap-2" aria-label="Footer Navigation">
            {quickLinks.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors w-fit"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <h3 className="font-label text-label-sm text-primary uppercase tracking-wider">
            Connect
          </h3>
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors w-fit break-all"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.whatsappDefaultUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-on-surface-variant hover:text-on-surface transition-colors w-fit"
          >
            WhatsApp: {PROFILE.whatsappDisplay}
          </a>
          <p className="font-body text-body-sm text-on-surface-variant">{PROFILE.location}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-body text-body-sm text-on-surface-variant">
          © 2026 {PROFILE.name}. All Rights Reserved.
        </p>
        <p className="font-label text-label-sm text-on-surface-variant">
          Crafted with precision in Pune, India
        </p>
      </div>
    </footer>
  );
}
