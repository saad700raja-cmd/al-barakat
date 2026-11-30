'use client';

import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { MapPin, Users, Star, MessageCircle } from 'lucide-react';

export function WhyChoose() {
  const { translations, direction } = useLanguage();

  const items = translations.why.items;

  const icons = {
    'Emplacement Idéal': MapPin,
    'Service Attentionné': Users,
    'Ingrédients Frais': Star,
    'Communication Directe': MessageCircle,
    'Prime Location': MapPin,
    'Attentive Service': Users,
    'Fresh Ingredients': Star,
    'Direct Communication': MessageCircle,
    'موقع مثالي': MapPin,
    'خدمة مهتمة': Users,
    'مكونات طازجة': Star,
    'تواصل مباشر': MessageCircle,
  };

  return (
    <section
      id="why"
      className="section-padding relative overflow-hidden"
      dir={direction}
      aria-labelledby="why-title"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(245,185,0,0.04)_0%,transparent_50%),radial-gradient(circle_at_20%_80%,rgba(245,185,0,0.04)_0%,transparent_50%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width=%2260%22%20height=%2260%22%20viewBox=%220%200%2060%2060%22%20xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg%20fill=%27none%27%20fill-rule=%27evenodd%27%3E%3Cg%20fill=%27%23F5B900%27%20fill-opacity=%270.015%27%3E%3Cpath%20d=%27M30%200h30v30H30V0zm30%2030h30v30H60V30z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%27)]" aria-hidden="true" />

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
            {translations.why.subtitle}
          </span>
          <h2 id="why-title" className="section-title">
            {translations.why.title}
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => {
            const IconComponent = icons[item.title as keyof typeof icons] || Star;
            return (
              <motion.article
                key={item.title}
                className="card-base p-6 text-center group relative overflow-hidden"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                {/* Gold accent line at top */}
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-accent-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" aria-hidden="true" />

                <div className="relative z-10">
                  <div className="w-16 h-16 mx-auto mb-6 bg-gradient-to-br from-brand-accent-primary/10 to-brand-accent-secondary/10 border border-brand-accent-primary/20 rounded-2xl flex items-center justify-center group-hover:border-brand-accent-primary/50 group-hover:shadow-[0_0_30px_rgba(245,185,0,0.2)] transition-all duration-500">
                    <IconComponent className="w-8 h-8 text-brand-accent-primary" aria-hidden="true" />
                  </div>

                  <h3 className="font-display text-xl font-medium text-brand-text-primary mb-3 group-hover:text-brand-accent-primary transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-brand-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Subtle glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-accent-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" aria-hidden="true" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}