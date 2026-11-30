'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { Image, Maximize, Search } from 'lucide-react';
import { Button } from '@/components/ui/Button';

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80', alt: 'Salle du restaurant', category: 'Intérieur' },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', alt: 'Tagine traditionnel', category: 'Plats' },
  { src: 'images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=800&q=80', alt: 'Couscous royal', category: 'Plats' },
  { src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80', alt: 'Détail de la décoration', category: 'Détails' },
  { src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80', alt: 'Entrée du restaurant', category: 'Extérieur' },
  { src: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80', alt: 'Desserts marocains', category: 'Desserts' },
  { src: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=800&q=80', alt: 'Thé à la menthe', category: 'Boissons' },
  { src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800&q=80', alt: 'Ambiance soirée', category: 'Ambiance' },
];

export function Gallery() {
  const { translations, direction } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section
      id="gallery"
      className="section-padding relative overflow-hidden"
      dir={direction}
      aria-labelledby="gallery-title"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(245,185,0,0.04)_0%,transparent_50%)]" aria-hidden="true" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-brand-accent-primary/10 border border-brand-accent-primary/30 rounded-full text-sm font-medium text-brand-accent-primary mb-4">
            {translations.gallery.subtitle}
          </span>
          <h2 id="gallery-title" className="section-title">
            {translations.gallery.title}
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4" role="list">
          {galleryImages.map((image, index) => (
            <motion.article
              key={image.src}
              className="relative aspect-square group cursor-pointer"
              role="listitem"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="relative w-full h-full rounded-2xl overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-background-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category badge */}
                <div className="absolute top-4 left-4 rtl:right-4 rtl:left-auto opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <span className="px-3 py-1 bg-brand-background-primary/90 backdrop-blur-sm border border-brand-accent-primary/30 rounded-full text-xs font-medium text-brand-accent-primary">
                    {image.category}
                  </span>
                </div>

                {/* View icon */}
                <div className="absolute bottom-4 right-4 rtl:left-4 rtl:right-auto opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <div className="w-10 h-10 bg-brand-background-primary/90 backdrop-blur-sm border border-brand-accent-primary/30 rounded-xl flex items-center justify-center">
                    <Maximize className="w-5 h-5 text-brand-accent-primary" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Button variant="secondary" size="lg">
            {translations.gallery.viewMore}
          </Button>
        </motion.div>

        {/* Modal */}
        {selectedImage && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-background-primary/95 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image agrandie"
          >
            <motion.div
              className="relative max-w-5xl max-h-[90vh] w-full"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 w-10 h-10 bg-brand-background-secondary/80 backdrop-blur-sm border border-brand-text-secondary/20 rounded-full flex items-center justify-center text-brand-text-secondary hover:text-brand-accent-primary hover:border-brand-accent-primary/50 transition-all duration-300 z-10"
                aria-label="Fermer"
              >
                <Search className="w-5 h-5 rotate-45" aria-hidden="true" />
              </button>
              <img
                src={selectedImage}
                alt=""
                className="w-full h-auto rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}