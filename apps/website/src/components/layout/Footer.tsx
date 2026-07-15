// @reloop/website — Website footer
import React from 'react';
import Link from 'next/link';

const FOOTER_LINKS: Record<string, { label: string; href: string }[]> = {
  Company: [
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  Portals: [
    { label: 'Admin Portal', href: 'http://localhost:3000' },
    { label: 'Partner Portal', href: 'http://localhost:3001' },
    { label: 'Company Portal', href: 'http://localhost:3002' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
};

// TODO: Replace localhost URLs with env vars in production
// TODO: Add social media links (LinkedIn, Twitter, Instagram)
// TODO: Add newsletter signup form

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Top: brand + links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center">
                <span className="text-white text-sm font-bold">R</span>
              </div>
              <span className="font-bold text-white text-lg font-poppins">ReLoop</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              Transforming waste into value through AI-powered smart recycling solutions for a sustainable future.
            </p>
            {/* TODO: Social media icons */}
          </div>

          {/* Links */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-500 hover:text-emerald-400 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            &copy; {currentYear} ReLoop Technologies. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Built with ♻️ for a sustainable future
          </p>
        </div>
      </div>
    </footer>
  );
}
