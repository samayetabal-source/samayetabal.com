import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/work', label: 'Work' },
  { href: '/contact', label: 'Contact' }
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 mx-auto w-full max-w-6xl px-4 py-4">
      <nav className="glass flex items-center justify-between rounded-2xl px-6 py-3 shadow-glow">
        <span className="text-sm font-semibold tracking-wide text-white/90">A. K. Rahman</span>
        <ul className="flex gap-5 text-sm text-white/70">
          {links.map((link) => (
            <li key={link.href}>
              <Link className="transition hover:text-accent" href={link.href}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
