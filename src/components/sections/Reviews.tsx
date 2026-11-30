'use client';

import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { Star, MapPin, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function Reviews() {
  const { translations, direction } = useLanguage();

  const googleRating = 5.0;
  const totalReviews = 4;

  return (
    <section
      id="reviews"
      className="section-padding relative overflow-hidden"
      dir={direction}
      aria-labelledby="reviews-title"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,185,0,0.03)_0%,transparent_50%),radial-gradient(circle_at_80%_80%,rgba(245,185,0,0.03)_0%,transparent_50%)]" aria-hidden="true" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-brand-accent-primary/10 border border-brand-accent-primary/30 rounded-full text-sm font-medium text-brand-accent-primary mb-4">
            {translations.reviews.subtitle}
          </span>
          <h2 id="reviews-title" className="section-title">
            {translations.reviews.title}
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Rating Summary Card */}
        <motion.div
          className="max-w-2xl mx-auto mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="card-base p-8 lg:p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-accent-primary/5 via-transparent to-transparent" aria-hidden="true" />
            <div className="relative z-10">
              <div className="flex items-center justify-center space-x-1 rtl:space-x-reverse mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-7 h-7 text-brand-accent-primary fill-current" aria-hidden="true" />
                ))}
              </div>
              <div className="flex items-baseline justify-center space-x-2 rtl:space-x-reverse mb-4">
                <span className="font-display text-6xl lg:text-7xl font-medium gold-gradient-text">
                  {googleRating}
                </span>
                <span className="text-brand-text-secondary text-lg self-center pb-2">
                  / 5.0
                </span>
              </div>
              <p className="text-brand-text-secondary mb-8">
                <span className="font-medium text-brand-text-primary">{totalReviews}</span> {translations.reviews.totalReviews}
              </p>

              {/* Google Reviews Link */}
              <a
                href="https://maps.google.com/?cid=293C+9C+Settat,+Morocco"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 rtl:space-x-reverse text-sm font-medium text-brand-accent-primary hover:text-brand-accent-secondary transition-colors duration-300 group"
              >
                <span>{translations.reviews.viewOnGoogle}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform duration-300" aria-hidden="true" />
              </a>

              {/* Location Badge */}
              <div className="mt-8 pt-8 border-t border-brand-text-secondary/10 flex items-center justify-center space-x-4 rtl:space-x-reverse text-sm text-brand-text-secondary">
                <div className="flex items-center space-x-1 rtl:space-x-reverse">
                  <MapPin className="w-4 h-4 text-brand-accent-primary/50" aria-hidden="true" />
                  <span>Settat 26000, Maroc</span>
                </div>
                <div className="flex items-center space-x-1 rtl:space-x-reverse">
                  <Star className="w-4 h-4 text-brand-accent-primary/50" aria-hidden="true" />
                  <span>Plus Code: 293C+9C</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Placeholder for Reviews */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className="card-base p-12">
            <Star className="w-16 h-16 text-brand-accent-primary/30 mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-display text-xl font-medium text-brand-text-primary mb-3">
              {translations.reviews.noReviews}
            </h3>
            <p className="text-brand-text-secondary max-w-md mx-auto mb-6">
              Les avis clients apparaîtront ici une fois que le restaurant aura plus d'avis sur Google Maps.
            </p>
            <a
              href="https://maps.google.com/?cid=293C+9C+Settat,+Morocco"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary">
                {translations.reviews.viewOnGoogle}
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}