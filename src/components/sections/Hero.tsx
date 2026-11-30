'use client';

import { useLanguage } from '@/context/LanguageContext';
import { Button } from '@/components/ui/Button';
import { ArrowRight, MapPin, Star, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Hero() {
  const { translations, direction } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      dir={direction}
      aria-labelledby="hero-title"
    >
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-background-primary/90 via-brand-background-primary/70 to-brand-background-primary/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(245,185,0,0.08)_0%,_transparent_70%)]" />
      </div>

      {/* Floating Gold Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-brand-accent-primary/30 rounded-full"
            style={{
              left: `${10 + i * 15}%`,
              top: `${20 + i * 10}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              x: [-10, 10, -10],
              opacity: [0.1, 0.4, 0.1],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container-custom relative z-10 pt-16 lg:pt-20 pb-20">
        <motion.div
          className="max-w-4xl mx-auto text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-8">
            <span className="inline-flex items-center space-x-2 rtl:space-x-reverse px-5 py-2.5 bg-brand-accent-primary/10 border border-brand-accent-primary/30 rounded-full text-sm font-medium">
              <Star className="w-4 h-4 text-brand-accent-primary" aria-hidden="true" />
              <span className="text-brand-accent-primary">5.0 ★ Google · 4 avis</span>
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            id="hero-title"
            variants={itemVariants}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium leading-tight mb-6 text-balance"
          >
            <span className="block text-brand-text-primary">
              {translations.hero.headline.split(' ').slice(0, -1).join(' ')}
            </span>
            <span className="block gold-gradient-text">
              {translations.hero.headline.split(' ').pop()}
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl lg:text-2xl text-brand-text-secondary max-w-3xl mx-auto mb-10 leading-relaxed text-balance"
          >
            {translations.hero.subheadline}
          </motion.p>

          {/* Info Bar */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center space-x-8 rtl:space-x-reverse mb-12 text-sm text-brand-text-secondary/80"
          >
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <MapPin className="w-4 h-4 text-brand-accent-primary" aria-hidden="true" />
              <span>Settat 26000, Maroc</span>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Clock className="w-4 h-4 text-brand-accent-primary" aria-hidden="true" />
              <span>Ouvert à 10:00</span>
            </div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse">
              <Star className="w-4 h-4 text-brand-accent-primary" aria-hidden="true" />
              <span>5.0 ★ (4 avis)</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
          >
            <Link href="#menu" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto group">
                {translations.hero.exploreMenu}
                <ArrowRight className="w-5 h-5 ml-2 rtl:mr-2 rtl:-ml-2 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform duration-300" aria-hidden="true" />
              </Button>
            </Link>
            <a
              href="https://wa.me/212787571314"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto"
            >
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                {translations.hero.reserve}
              </Button>
            </a>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            variants={itemVariants}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
            aria-hidden="true"
          >
            <motion.div
              className="w-6 h-10 border-2 border-brand-text-secondary/30 rounded-full flex justify-center pt-2"
            >
              <motion.div
                className="w-1.5 h-1.5 bg-brand-accent-primary rounded-full"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}