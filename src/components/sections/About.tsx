'use client';

import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Sparkles, Heart, Leaf, Truck } from 'lucide-react';
import Link from 'next/link';

export function About() {
  const { translations, direction } = useLanguage();

  const features = [
    { icon: Sparkles, title: 'Authenticité', desc: 'Recettes traditionnelles transmises de génération en génération' },
    { icon: Heart, title: 'Passion', desc: 'Chaque plat est préparé avec amour et attention aux détails' },
    { icon: Leaf, title: 'Fraîcheur', desc: 'Ingrédients locaux sélectionnés chaque matin pour vous' },
    { icon: Truck, title: 'Service', desc: 'Équipe dédiée pour une expérience sans égal' },
  ];

  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
      dir={direction}
      aria-labelledby="about-title"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(245,185,0,0.03)_0%,transparent_50%),radial-gradient(circle_at_80%_80%,rgba(245,185,0,0.03)_0%,transparent_50%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2760%27 height=%2760%27 viewBox=%270 0 60 60%27 xmlns=%27http://www.w3.org/2000/svg%27%3E%3Cg fill=%27none%27 fill-rule=%27evenodd%27%3E%3Cg fill=%27%23F5B900%27 fill-opacity=%270.02%27%3E%3Cpath d=%27M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z%27/%3E%3C/g%3E%3C/g%3E%3C/svg%27)]" aria-hidden="true" />

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
                alt="Intérieur du restaurant Al Barakat"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-background-primary/60 via-transparent to-transparent" />
              <div className="absolute inset-0 border-4 border-brand-accent-primary/20 rounded-3xl" />
            </div>

            {/* Floating Badge */}
            <motion.div
              className="absolute -bottom-6 -left-6 lg:-left-8 bg-brand-background-primary border border-brand-accent-primary/30 rounded-2xl p-6 lg:p-8 shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="flex items-center space-x-4 rtl:space-x-reverse">
                <div className="w-14 h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-brand-accent-primary to-brand-accent-secondary rounded-xl flex items-center justify-center">
                  <Sparkles className="w-7 h-7 lg:w-8 lg:h-8 text-brand-background-primary" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xl lg:text-2xl font-medium gold-gradient-text">Depuis 2020</p>
                  <p className="text-sm text-brand-text-secondary">Au service de Settat</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          >
            <div className="space-y-8">
              <div>
                <span className="inline-block px-4 py-1.5 bg-brand-accent-primary/10 border border-brand-accent-primary/30 rounded-full text-sm font-medium text-brand-accent-primary mb-4">
                  {translations.about.subtitle}
                </span>
                <h2 id="about-title" className="section-title text-left rtl:text-right">
                  {translations.about.title}
                </h2>
                <div className="gold-divider mx-auto rtl:mx-auto lg:mx-0" />
              </div>

              <div className="space-y-6 text-brand-text-secondary leading-relaxed text-lg">
                <p>{translations.about.description1}</p>
                <p>{translations.about.description2}</p>
              </div>

              {/* Features */}
              <div className="grid sm:grid-cols-2 gap-4 pt-4">
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="flex items-start space-x-4 rtl:space-x-reverse p-4 bg-brand-background-secondary/30 backdrop-blur-sm border border-brand-text-secondary/10 rounded-xl hover:border-brand-accent-primary/30 transition-all duration-300"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-brand-accent-primary/10 rounded-xl flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-brand-accent-primary" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-medium text-brand-text-primary mb-1">{feature.title}</h3>
                      <p className="text-sm text-brand-text-secondary">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <Link href="#menu">
                <Button variant="secondary" className="w-full sm:w-auto">
                  {translations.about.learnMore}
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}