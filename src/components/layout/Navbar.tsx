'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/Button';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '#home', key: 'home' },
  { href: '#about', key: 'about' },
  { href: '#menu', key: 'menu' },
  { href: '#why', key: 'why' },
  { href: '#gallery', key: 'gallery' },
  { href: '#reviews', key: 'reviews' },
  { href: '#reservation', key: 'reservation' },
  { href: '#contact', key: 'contact' },
];

export function Navbar() {
  const { locale, setLocale, translations, direction } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLanguageChange = (newLocale: typeof locale) => {
    setLocale(newLocale);
    setIsLanguageOpen(false);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-brand-background-primary/95 backdrop-blur-md border-b border-brand-text-secondary/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
          : 'bg-transparent'
      )}
      dir={direction}
    >
      <nav className="container-custom" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="#home"
            className="flex items-center space-x-3 rtl:space-x-reverse z-10"
            aria-label="Al Barakat - Home"
          >
            <div className="relative w-10 h-10 lg:w-12 lg:h-12">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-primary to-brand-accent-secondary rounded-xl flex items-center justify-center">
                <span className="text-brand-background-primary font-display font-bold text-xl lg:text-2xl">
                  البركات
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-primary to-brand-accent-secondary rounded-xl opacity-20 blur-xl animate-pulse-gold" />
            </div>
            <span className="hidden sm:block font-display text-xl lg:text-2xl font-medium gold-gradient-text">
              www.albarakat1.com
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 rtl:space-x-reverse">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="text-sm font-medium text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300 relative after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-0.5 after:bg-gradient-to-r after:from-brand-accent-primary after:to-brand-accent-secondary after:scale-x-0 after:origin-bottom-right hover:after:scale-x-100 hover:after:origin-bottom-left rtl:after:origin-bottom-left rtl:hover:after:origin-bottom-right"
              >
                {translations.nav[item.key as keyof typeof translations.nav]}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4 rtl:space-x-reverse z-10">
            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setIsLanguageOpen(!isLanguageOpen)}
                className="flex items-center space-x-2 rtl:space-x-reverse px-3 py-2 text-sm font-medium text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300 bg-brand-background-secondary/50 backdrop-blur-sm border border-brand-text-secondary/10 rounded-lg"
                aria-expanded={isLanguageOpen}
                aria-haspopup="listbox"
                aria-label="Select language"
              >
                <span className="text-brand-text-primary">{locale.toUpperCase()}</span>
                <ChevronDown className={cn('w-4 h-4 transition-transform', isLanguageOpen && 'rotate-180')} />
              </button>

              {isLanguageOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsLanguageOpen(false)}
                    aria-hidden="true"
                  />
                  <ul
                    className="absolute right-0 mt-2 w-36 bg-brand-background-secondary backdrop-blur-md border border-brand-text-secondary/10 rounded-lg shadow-[0_20px_40px_rgba(0,0,0,0.4)] z-50 animate-in fade-in-100 slide-down-50"
                    role="listbox"
                    aria-label="Languages"
                  >
                    {['fr', 'ar', 'en'].map((lang) => (
                      <li key={lang}>
                        <button
                          onClick={() => handleLanguageChange(lang as typeof locale)}
                          className={cn(
                            'w-full px-4 py-3 text-left rtl:text-right transition-colors duration-200',
                            locale === lang
                              ? 'bg-brand-accent-primary/10 text-brand-accent-primary font-medium'
                              : 'text-brand-text-secondary hover:text-brand-text-primary hover:bg-brand-background-primary'
                          )}
                          role="option"
                          aria-selected={locale === lang}
                        >
                          {['fr', 'ar', 'en'].map(l => l === lang && ({ fr: 'Français', ar: 'العربية', en: 'English' })[l])}
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            {/* CTA Buttons */}
            <div className="hidden sm:flex items-center space-x-3 rtl:space-x-reverse">
              <Link href="#reservation">
                <Button variant="secondary" size="sm">
                  {translations.nav.reservation}
                </Button>
              </Link>
              <a
                href="https://wa.me/212787571314"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <Button size="sm">
                  {translations.nav.contact}
                </Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden overflow-hidden transition-all duration-300 ease-in-out bg-brand-background-primary/95 backdrop-blur-md border-t border-brand-text-secondary/10 animate-in slide-down-50"
            role="navigation"
            aria-label="Mobile menu"
          >
            <div className="py-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={item.href}
                  className="block px-4 py-3 text-base font-medium text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300 rounded-lg hover:bg-brand-background-secondary"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {translations.nav[item.key as keyof typeof translations.nav]}
                </Link>
              ))}
              <div className="pt-4 border-t border-brand-text-secondary/10 space-y-3 px-4">
                <Link
                  href="#reservation"
                  className="block"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button variant="secondary" className="w-full">
                    {translations.nav.reservation}
                  </Button>
                </Link>
                <a
                  href="https://wa.me/212787571314"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Button className="w-full">
                    {translations.nav.contact}
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}