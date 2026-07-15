import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';

const NAV_LINKS = [
  { label: 'Home', href: '/', kind: 'link' as const },
  { label: 'About', href: '/about', kind: 'link' as const },
  { label: 'Where We Perform', href: '/#locations', kind: 'anchor' as const },
  { label: 'Join Us', href: '/#join', kind: 'anchor' as const },
  { label: 'Testimonials', href: '/testimonials', kind: 'link' as const },
  { label: 'Contact', href: '/contact', kind: 'link' as const },
];

function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

interface NavProps {
  variant?: 'transparent' | 'solid';
}

export default function Nav({ variant = 'solid' }: NavProps) {
  const [location, navigate] = useLocation();
  const [scrolled, setScrolled] = useState(variant === 'solid');

  useEffect(() => {
    if (variant !== 'transparent') return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [variant]);

  const isSolid = variant === 'solid' || scrolled;

  const handleAnchor = (href: string) => {
    const id = href.split('#');
    if (location === '/') {
      scrollToId(id);
    } else {
      navigate('/');
      window.setTimeout(() => scrollToId(id), 300);
    }
  };

  const linkColor = isSolid ? 'text-primary' : 'text-white';
  const navTextShadow = isSolid ? undefined : { textShadow: '0 2px 16px rgba(0,0,0,0.35)' };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${
        isSolid
          ? 'bg-background/95 backdrop-blur-sm border-b border-slate-200/60 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div
        className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center"
        style={navTextShadow}
      >
        <Link
          href="/"
          className={`flex items-center gap-3 font-serif font-semibold text-2xl tracking-wide hover:opacity-80 transition-opacity ${linkColor}`}
        >
          <img
            src="/images/logo-icon.png"
            alt="Notes of Comfort logo"
            className="w-auto h-12 max-w-none object-contain shrink-0"
            style={{ 
              clipPath: 'inset(0% 0% 0% 0% round 12px)',
              borderRadius: '0px'
            }}
          />
          <span>Notes of Comfort</span>
        </Link>

        <div className={`hidden md:flex gap-8 font-sans font-light text-sm tracking-widest normal-case ${linkColor}`} >
          {NAV_LINKS.map((item) => {
            const isActive = location === item.href;
            if (item.kind === 'anchor') {
              return (
                <button
                  key={item.label}
                  onClick={() => handleAnchor(item.href)}
                  className="hover:opacity-70 transition-opacity cursor-pointer"
                >
                  {item.label}
                </button>
              );
            }
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`hover:opacity-70 transition-opacity ${
                  isActive ? 'opacity-100 font-semibold border-b border-current pb-0.5' : ''
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className={`flex md:hidden gap-4 font-sans font-light text-xs tracking-widest normal-case ${linkColor}`} >
          <Link href="/" className="hover:opacity-70">
            Home
          </Link>
          <Link href="/about" className="hover:opacity-70">
            About
          </Link>
          <Link href="/testimonials" className="hover:opacity-70">
            Testimonials
          </Link>
          <Link href="/contact" className="hover:opacity-70">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
