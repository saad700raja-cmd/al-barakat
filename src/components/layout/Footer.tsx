'use client';

import { useLanguage } from '@/context/LanguageContext';
import Link from 'next/link';
import { MapPin, Phone, MessageSquare, Facebook, Instagram, Twitter, Youtube, ChevronUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function Footer() {
  const { translations, direction, locale } = useLanguage();

  const footerLinks = [
    { href: '#home', label: translations.nav.home },
    { href: '#about', label: translations.nav.about },
    { href: '#menu', label: translations.nav.menu },
    { href: '#why', label: translations.nav.why },
    { href: '#gallery', label: translations.nav.gallery },
    { href: '#reviews', label: translations.nav.reviews },
    { href: '#reservation', label: translations.nav.reservation },
    { href: '#contact', label: translations.nav.contact },
  ];

  const socialLinks = [
    { href: '#', icon: Facebook, label: 'Facebook', ariaLabel: 'Facebook' },
    { href: '#', icon: Instagram, label: 'Instagram', ariaLabel: 'Instagram' },
    { href: '#', icon: Twitter, label: 'Twitter', ariaLabel: 'Twitter' },
    { href: '#', icon: Youtube, label: 'YouTube', ariaLabel: 'YouTube' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative overflow-hidden bg-brand-background-secondary border-t border-brand-text-secondary/10"
      dir={direction}
      role="contentinfo"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,185,0,0.03)_0%,transparent_50%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23F5B900' fill-opacity='0.01'%3E%3Cpath d='M30 0h30v30H30V0zm30 30h30v30H60V30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]" aria-hidden="true" />

      <div className="container-custom relative py-16 lg:py-24">
        <div className="grid lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand Column */}
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            <Link href="#home" className="flex items-center space-x-3 rtl:space-x-reverse mb-6" aria-label="Al Barakat - Home">
              <div className="relative w-10 h-10">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-primary to-brand-accent-secondary rounded-xl flex items-center justify-center">
                  <span className="text-brand-background-primary font-display font-bold text-xl">
                    البركات
                  </span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-primary to-brand-accent-secondary rounded-xl opacity-20 blur-xl" />
              </div>
              <span className="font-display text-xl font-medium gold-gradient-text">
                www.albarakat1.com
              </span>
            </Link>

            <p className="text-brand-text-secondary leading-relaxed mb-8 max-w-xs">
              {translations.footer.description}
            </p>

            {/* Contact Info */}
            <div className="space-y-4">
              <a
                href="https://maps.google.com/?cid=293C+9C+Settat,+Morocco"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 rtl:space-x-reverse text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300 group"
              >
                <MapPin className="w-5 h-5 text-brand-accent-primary/70 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm">Settat 26000, Maroc</span>
              </a>
              <a
                href="tel:+212787571314"
                className="flex items-center space-x-3 rtl:space-x-reverse text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300 group"
              >
                <Phone className="w-5 h-5 text-brand-accent-primary/70 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm">+212 787 571 314</span>
              </a>
              <a
                href="https://wa.me/212787571314"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 rtl:space-x-reverse text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300 group"
              >
                <MessageSquare className="w-5 h-5 text-brand-accent-primary/70 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm">WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="font-medium text-brand-text-primary mb-6">{translations.footer.quickLinks}</h3>
            <nav aria-label="Footer navigation">
              <ul className="space-y-3" role="list">
                {footerLinks.map((link, index) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + index * 0.03 }}
                  >
                    <Link
                      href={link.href}
                      className="text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300 text-sm flex items-center space-x-2 rtl:space-x-reverse group"
                    >
                      <span>{link.label}</span>
                      <ChevronUp className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-all duration-300" aria-hidden="true" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="font-medium text-brand-text-primary mb-6">{translations.footer.contactUs}</h3>
            <div className="space-y-4">
              <a
                href="tel:+212787571314"
                className="flex items-center space-x-3 rtl:space-x-reverse text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300 group"
              >
                <Phone className="w-5 h-5 text-brand-accent-primary/70 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm">+212 787 571 314</span>
              </a>
              <a
                href="https://wa.me/212787571314"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 rtl:space-x-reverse text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300 group"
              >
                <MessageSquare className="w-5 h-5 text-brand-accent-primary/70 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm">WhatsApp</span>
              </a>
              <a
                href="https://maps.google.com/?cid=293C+9C+Settat,+Morocco"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 rtl:space-x-reverse text-brand-text-secondary hover:text-brand-accent-primary transition-colors duration-300 group"
              >
                <MapPin className="w-5 h-5 text-brand-accent-primary/70 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm">Settat 26000, Maroc</span>
              </a>
            </div>
          </motion.div>

          {/* Social & Legal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="font-medium text-brand-text-primary mb-6">{translations.footer.followUs}</h3>
            <div className="flex space-x-4 rtl:space-x-reverse mb-8" role="list" aria-label="Social media links">
              {socialLinks.map((social, index) => (
                <motion.li
                  key={social.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                    className="w-10 h-10 bg-brand-background-primary/50 border border-brand-text-secondary/20 rounded-xl flex items-center justify-center text-brand-text-secondary hover:text-brand-accent-primary hover:border-brand-accent-primary/50 transition-all duration-300 group"
                  >
                    <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />
                  </a>
                </motion.li>
              ))}
            </div>

            <div className="pt-6 border-t border-brand-text-secondary/10 space-y-2 text-sm text-brand-text-secondary/60">
              <p>{translations.footer.rights}</p>
              <div className="flex flex-wrap space-x-4 rtl:space-x-reverse">
                <Link href="#" className="hover:text-brand-accent-primary transition-colors duration-300">
                  {translations.footer.privacy}
                </Link>
                <Link href="#" className="hover:text-brand-accent-primary transition-colors duration-300">
                  {translations.footer.terms}
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="mt-12 pt-8 border-t border-brand-text-secondary/10 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-sm text-brand-text-secondary/60 text-center sm:text-left">
            © 2024 Al Barakat. {translations.footer.rights}
          </p>

          <div className="flex items-center space-x-4 rtl:space-x-reverse">
            <span className="text-xs text-brand-text-secondary/50 hidden sm:block">
              Made with ❤️ for Settat
            </span>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 bg-brand-accent-primary/10 border border-brand-accent-primary/30 rounded-xl flex items-center justify-center text-brand-accent-primary hover:bg-brand-accent-primary/20 hover:border-brand-accent-primary/50 transition-all duration-300"
              aria-label="Retour en haut"
            >
              <ChevronUp className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}