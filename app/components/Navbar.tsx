'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-50 bg-[#07090a]/85 backdrop-blur-md border-b border-gray-800">
      <div className="container mx-auto px-8 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="font-semibold text-white hover:text-green-400 transition-colors"
        >
          <span className="text-green-500">~/</span>lukas
        </Link>
        <div className="flex gap-6 text-sm">
          {links.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition-colors ${
                  active ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
