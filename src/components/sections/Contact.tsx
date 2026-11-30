'use client';

import { useLanguage } from '@/context/LanguageContext';
import { motion } from 'framer-motion';
import { MapPin, Phone, MessageSquare, Clock, Navigation, Mail } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export function Contact() {
  const { translations, direction } = useLanguage();

  const contactInfo = [
    {
      icon: MapPin,
      title: translations.contact.address,
      value: 'Settat 26000, Maroc',
      subValue: 'Plus Code: 293C+9C',
      href: 'https://maps.google.com/?cid=293C+9C+Settat,+Morocco',
    },
    {
      icon: Phone,
      title: translations.contact.phone,
      value: '+212 787 571 314',
      subValue: 'Appel gratuit',
      href: 'tel:+212787571314',
    },
    {
      icon: MessageSquare,
      title: translations.contact.whatsapp,
      value: '+212 787 571 314',
      subValue: 'Réponse rapide',
      href: 'https://wa.me/212787571314',
    },
  ];

  const openingHours = [
    { day: 'Lundi - Vendredi', hours: '10:00 - 22:00' },
    { day: 'Samedi', hours: '10:00 - 23:00' },
    { day: 'Dimanche', hours: '10:00 - 22:00' },
  ];

  return (
    <section
      id="contact"
      className="section-padding relative overflow-hidden"
      dir={direction}
      aria-labelledby="contact-title"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(245,185,0,0.04)_0%,transparent_50%),radial-gradient(circle_at_80%_20%,rgba(245,185,0,0.04)_0%,transparent_50%)]" aria-hidden="true" />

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
            {translations.contact.subtitle}
          </span>
          <h2 id="contact-title" className="section-title">
            {translations.contact.title}
          </h2>
          <div className="gold-divider" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.title}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-base p-6 group flex items-start space-x-5 rtl:space-x-reverse hover:border-brand-accent-primary/30 transition-all duration-300"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <div className="flex-shrink-0 w-14 h-14 bg-brand-accent-primary/10 border border-brand-accent-primary/20 rounded-2xl flex items-center justify-center group-hover:border-brand-accent-primary/50 group-hover:bg-brand-accent-primary/20 transition-all duration-300">
                    <item.icon className="w-7 h-7 text-brand-accent-primary" aria-hidden="true" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-brand-text-primary group-hover:text-brand-accent-primary transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-brand-text-secondary">{item.value}</p>
                    <p className="text-sm text-brand-text-secondary/60">{item.subValue}</p>
                  </div>
                  <Navigation className="w-5 h-5 text-brand-text-secondary/50 group-hover:text-brand-accent-primary group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-all duration-300" aria-hidden="true" />
                </motion.a>
              ))}

              {/* Action Buttons */}
              <motion.div
                className="flex flex-wrap space-x-4 rtl:space-x-reverse pt-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                <a
                  href="https://wa.me/212787571314"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 sm:flex-none text-center"
                >
                  <Button className="w-full sm:w-auto">
                    <MessageSquare className="w-5 h-5 mr-2 rtl:ml-2" aria-hidden="true" />
                    {translations.contact.messageWhatsApp}
                  </Button>
                </a>
                <a
                  href="tel:+212787571314"
                  className="btn-secondary flex-1 sm:flex-none text-center"
                >
                  <Button className="w-full sm:w-auto">
                    <Phone className="w-5 h-5 mr-2 rtl:ml-2" aria-hidden="true" />
                    {translations.contact.callNow}
                  </Button>
                </a>
                <a
                  href="https://maps.google.com/?cid=293C+9C+Settat,+Morocco"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary flex-1 sm:flex-none text-center"
                >
                  <Button className="w-full sm:w-auto">
                    <MapPin className="w-5 h-5 mr-2 rtl:ml-2" aria-hidden="true" />
                    {translations.contact.getDirections}
                  </Button>
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* Map & Hours */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          >
            {/* Map Placeholder */}
            <div className="card-base overflow-hidden mb-8">
              <div className="aspect-video relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3314.5!2d-7.62!3d33.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDAwJzAwLjAiTiA3wrAzNycwMC4wIlc!5e0!3m2!1sfr!2sma!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 w-full h-full"
                  title="Localisation Al Barakat - Settat"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-background-primary/60 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            {/* Opening Hours */}
            <div className="card-base p-6">
              <h3 className="font-display text-xl font-medium text-brand-text-primary mb-6 flex items-center space-x-3 rtl:space-x-reverse">
                <Clock className="w-6 h-6 text-brand-accent-primary" aria-hidden="true" />
                <span>{translations.contact.hours}</span>
              </h3>

              <div className="space-y-4 mb-6">
                {openingHours.map((hour, index) => (
                  <motion.div
                    key={hour.day}
                    className="flex items-center justify-between py-3 px-4 bg-brand-background-primary/50 rounded-xl border border-brand-text-secondary/10"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + index * 0.05 }}
                  >
                    <span className="text-brand-text-secondary">{hour.day}</span>
                    <span className="font-medium text-brand-text-primary">{hour.hours}</span>
                  </motion.div>
                ))}
              </div>

              <p className="text-sm text-brand-text-secondary/60 flex items-center space-x-2 rtl:space-x-reverse">
                <Clock className="w-4 h-4" aria-hidden="true" />
                <span>{translations.contact.hoursNote}</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}