'use client';

import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronDown, Utensils, Flame, IceCream, Coffee, Wheat } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const menuCategories = [
  { id: 'appetizers', icon: Utensils, labelKey: 'appetizers' },
  { id: 'mains', icon: Flame, labelKey: 'mains' },
  { id: 'grillades', icon: Flame, labelKey: 'grillades' },
  { id: 'desserts', icon: IceCream, labelKey: 'desserts' },
  { id: 'drinks', icon: Coffee, labelKey: 'drinks' },
];

const menuData = {
  appetizers: [
    { name: 'Salade Marocaine', description: 'Tomates, concombres, oignons, olives, huile d\'olive, citron', price: '45' },
    { name: 'Harira Traditionnelle', description: 'Soupe marocaine aux lentilles, pois chiches, tomates, épices', price: '55' },
    { name: 'Briouates au Fromage', description: 'Feuilles de brick, fromage frais, herbes, miel', price: '65' },
    { name: 'Zaâlouk', description: 'Caviar d\'aubergines, tomates, ail, cumin, paprika', price: '50' },
  ],
  mains: [
    { name: 'Tagine de Poulet', description: 'Poulet, citron confit, olives, oignons, safran, gingembre', price: '120' },
    { name: 'Couscous Royal', description: 'Semoule, sept légumes, poulet, merguez, pois chiches', price: '140' },
    { name: 'Tanjia Marrakchia', description: 'Viande de bœuf, ail, cumin, safran, citron confit, cuisson lente', price: '135' },
    { name: 'Pastilla au Pigeon', description: 'Pigeon, amandes, œufs, cannelle, sucre glace, feuilles de brick', price: '150' },
  ],
  grillades: [
    { name: 'Brochettes de Kefta', description: 'Viande hachée, oignons, persil, cumin, paprika, grillées', price: '95' },
    { name: 'Côtes d\'Agneau', description: 'Agneau mariné aux herbes, grillées, sauce chermoula', price: '160' },
    { name: 'Poulet Grillé', description: 'Poulet fermier, marinade épicée, citron, herbes fraîches', price: '110' },
    { name: 'Mixte Grillade', description: 'Assortiment de kefta, poulet, agneau, merguez', price: '175' },
  ],
  desserts: [
    { name: 'Cornes de Gazelle', description: 'Pâte fine, amandes, fleur d\'oranger, sucre glace', price: '45' },
    { name: 'Chebakia', description: 'Pâte frite, miel, sésame, anis, cannelle', price: '40' },
    { name: 'Gâteau au Miel', description: 'Miel, amandes, beurre, farine, levure, fleur d\'oranger', price: '55' },
    { name: 'Salade de Fruits', description: 'Fruits de saison, jus d\'orange, fleur d\'oranger, menthe', price: '50' },
  ],
  drinks: [
    { name: 'Thé à la Menthe', description: 'Thé vert, menthe fraîche, sucre', price: '20' },
    { name: 'Café Noir', description: 'Café arabica fraîchement moulu', price: '18' },
    { name: 'Jus d\'Orange Pressé', description: 'Oranges fraîches pressées minute', price: '30' },
    { name: 'Eau Minérale', description: 'Grande bouteille 1.5L', price: '15' },
  ],
};

export function Menu() {
  const { translations, direction } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('appetizers');

  const category = menuCategories.find(c => c.id === activeCategory);
  const dishes = menuData[activeCategory as keyof typeof menuData] || [];

  return (
    <section
      id="menu"
      className="section-padding relative overflow-hidden"
      dir={direction}
      aria-labelledby="menu-title"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,185,0,0.05)_0%,transparent_60%)]" aria-hidden="true" />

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
            {translations.menu.subtitle}
          </span>
          <h2 id="menu-title" className="section-title">
            {translations.menu.title}
          </h2>
          <div className="gold-divider" />
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="flex flex-wrap items-center justify-center space-x-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.2 }}
          role="tablist"
          aria-label="Menu categories"
        >
          {menuCategories.map((cat, index) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              role="tab"
              aria-selected={activeCategory === cat.id}
              aria-controls={`panel-${cat.id}`}
              id={`tab-${cat.id}`}
              className={cn(
                'relative px-6 py-3 text-sm font-medium rounded-full transition-all duration-300',
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-brand-accent-primary to-brand-accent-secondary text-brand-background-primary shadow-[0_4px_20px_rgba(245,185,0,0.4)]'
                  : 'text-brand-text-secondary hover:text-brand-text-primary bg-brand-background-secondary/50 border border-brand-text-secondary/10 hover:border-brand-accent-primary/30'
              )}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <cat.icon className="w-4 h-4 inline-block mr-2 rtl:ml-2" aria-hidden="true" />
              {translations.menu.categories[cat.labelKey as keyof typeof translations.menu.categories]}
            </motion.button>
          ))}
        </motion.div>

        {/* Menu Items */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            id={`panel-${activeCategory}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeCategory}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6"
          >
            {dishes.map((dish, index) => (
              <motion.article
                key={dish.name}
                className="card-base group p-6 flex flex-col"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.08 }}
                whileHover={{ y: -4 }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-xl font-medium text-brand-text-primary mb-2 group-hover:text-brand-accent-primary transition-colors duration-300">
                      {dish.name}
                    </h3>
                    <p className="text-brand-text-secondary text-sm leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                  <div className="flex-shrink-0 flex items-center space-x-2 rtl:space-x-reverse">
                    <span className="font-display text-xl font-medium gold-gradient-text whitespace-nowrap">
                      {dish.price} <span className="text-sm font-normal text-brand-text-secondary/70">{translations.menu.price}</span>
                    </span>
                    <div className="w-20 h-px bg-gradient-to-r from-brand-accent-primary/50 to-transparent self-center" aria-hidden="true" />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-brand-text-secondary/10">
                  <span className="text-xs text-brand-text-secondary/60">
                    {translations.common.readMore}
                  </span>
                  <ChevronRight className="w-4 h-4 text-brand-accent-primary/50 group-hover:text-brand-accent-primary group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-all duration-300" aria-hidden="true" />
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* View All Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link href="#contact">
            <Button variant="secondary" size="lg">
              {translations.menu.viewAll}
              <ChevronRight className="w-5 h-5 ml-2 rtl:mr-2" aria-hidden="true" />
            </Button>
          </Link>
        </motion.div>

        {/* Placeholder Notice */}
        <motion.div
          className="mt-16 p-6 bg-brand-background-secondary/50 backdrop-blur-sm border border-brand-text-secondary/10 rounded-2xl text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Wheat className="w-8 h-8 text-brand-accent-primary/50 mx-auto mb-3" aria-hidden="true" />
          <p className="text-brand-text-secondary text-sm">
            {translations.common.loading} - Menu placeholder. Contenu à remplacer par le restaurant.
          </p>
        </motion.div>
      </div>
    </section>
  );
}