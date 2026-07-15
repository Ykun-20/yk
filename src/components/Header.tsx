import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Film } from 'lucide-react';
import { cn } from '@/lib/utils';
import { siteConfig } from '@/data/portfolio';

const navLinks = [
  { to: '/', label: '首页' },
  { to: '/about', label: '简历' },
  { to: '/contact', label: '联系' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-background/80 backdrop-blur-lg border-b border-white/10 py-3'
          : 'bg-transparent py-5'
      )}
    >
      <div className="container flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 group"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <Film className="w-5 h-5 text-background" />
          </div>
          <span className="font-display text-xl font-semibold text-white group-hover:text-gold-400 transition-colors duration-300">
            {siteConfig.name}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                cn(
                  'text-sm font-medium transition-all duration-300 relative py-1',
                  isActive
                    ? 'text-gold-400'
                    : 'text-white/70 hover:text-white'
                )
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={cn(
                      'absolute -bottom-1 left-0 h-0.5 bg-gold-500 transition-all duration-300',
                      isActive ? 'w-full' : 'w-0'
                    )}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <button
          className="md:hidden p-2 text-white/80 hover:text-gold-400 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="切换菜单"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <div
        className={cn(
          'md:hidden overflow-hidden transition-all duration-300 border-b border-white/10',
          isMobileMenuOpen ? 'max-h-64 bg-background/95 backdrop-blur-lg' : 'max-h-0'
        )}
      >
        <nav className="container py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setIsMobileMenuOpen(false)}
              className={({ isActive }) =>
                cn(
                  'py-2 px-4 rounded-lg text-base font-medium transition-all duration-300',
                  isActive
                    ? 'bg-gold-500/10 text-gold-400'
                    : 'text-white/70 hover:bg-white/5 hover:text-white'
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
