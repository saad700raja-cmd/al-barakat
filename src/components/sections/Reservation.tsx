'use client';

import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Send, CheckCircle, AlertCircle, Loader2, Calendar, Clock, Users, Phone, MessageSquare } from 'lucide-react';
import { generateWhatsAppUrl, generateReservationMessage } from '@/lib/utils';
import { cn } from '@/lib/utils';

const reservationSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  phone: z.string().min(10, 'Numéro de téléphone invalide'),
  guests: z.number().min(1, 'Sélectionnez au moins 1 personne').max(20, 'Maximum 20 personnes'),
  date: z.string().min(1, 'Sélectionnez une date'),
  time: z.string().min(1, 'Sélectionnez une heure'),
  message: z.string().optional(),
});

type ReservationFormData = z.infer<typeof reservationSchema>;

const timeSlots = [
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30', '21:00', '21:30',
];

export function Reservation() {
  const { translations, direction } = useLanguage();
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      guests: 2,
    },
  });

  const onSubmit = async (data: ReservationFormData) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Generate WhatsApp message
      const message = generateReservationMessage(data);
      const whatsappUrl = generateWhatsAppUrl('212787571314', message);

      // Open WhatsApp in new tab
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      setSubmitStatus('success');
      reset();
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Set min date to today
  const today = new Date().toISOString().split('T')[0];

  return (
    <section
      id="reservation"
      className="section-padding relative overflow-hidden"
      dir={direction}
      aria-labelledby="reservation-title"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(245,185,0,0.05)_0%,transparent_50%)]" aria-hidden="true" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=%2260%22 height=%2260%22 viewBox=%220 0 60 60%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cg fill=%22none%22 fill-rule=%22evenodd%22%3E%3Cg fill=%22%23F5B900%22 fill-opacity=%220.02%22%3E%3Cpath d=%22M30 0h30v30H30V0zm30 30h30v30H60V30z%22/%3E%3C/g%3E%3C/g%3E%3C/svg%22)]" aria-hidden="true" />

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Info Side */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="inline-block px-4 py-1.5 bg-brand-accent-primary/10 border border-brand-accent-primary/30 rounded-full text-sm font-medium text-brand-accent-primary mb-4">
              {translations.reservation.subtitle}
            </span>
            <h2 id="reservation-title" className="section-title text-left rtl:text-right mb-4">
              {translations.reservation.title}
            </h2>
            <div className="gold-divider mx-auto rtl:mx-auto lg:mx-0 mb-8" />

            <p className="text-brand-text-secondary leading-relaxed mb-8">
              Réservez votre table en quelques clics. Nous vous contacterons pour confirmer votre réservation.
            </p>

            {/* Info Cards */}
            <div className="space-y-4 mb-8">
              {[
                { icon: Calendar, title: 'Date & Heure', desc: 'Choisissez votre créneau préféré' },
                { icon: Users, title: 'Nombre de personnes', desc: 'De 1 à 20 personnes' },
                { icon: Phone, title: 'Confirmation', desc: 'Par téléphone ou WhatsApp' },
                { icon: MessageSquare, title: 'Demandes spéciales', desc: 'Allergies, occasions, préférences' },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  className="flex items-start space-x-4 rtl:space-x-reverse p-4 bg-brand-background-secondary/30 backdrop-blur-sm border border-brand-text-secondary/10 rounded-xl hover:border-brand-accent-primary/30 transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-brand-accent-primary/10 rounded-xl flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-brand-accent-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-medium text-brand-text-primary">{item.title}</h3>
                    <p className="text-sm text-brand-text-secondary">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* WhatsApp Direct Link */}
            <a
              href="https://wa.me/212787571314"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-3 rtl:space-x-reverse px-6 py-4 bg-brand-accent-primary/10 border border-brand-accent-primary/30 rounded-xl text-brand-accent-primary font-medium hover:bg-brand-accent-primary/20 transition-all duration-300 group"
            >
              <MessageSquare className="w-5 h-5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform duration-300" aria-hidden="true" />
              <span>Contact direct WhatsApp</span>
            </a>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
          >
            <div className="card-base p-6 lg:p-8">
              <AnimatePresence mode="wait">
                {submitStatus === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -20 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 mx-auto mb-6 bg-brand-accent-primary/10 border border-brand-accent-primary/30 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-10 h-10 text-brand-accent-primary" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-2xl font-medium text-brand-text-primary mb-3">
                      {translations.reservation.form.success}
                    </h3>
                    <p className="text-brand-text-secondary mb-6">
                      Votre demande a été envoyée via WhatsApp. Le restaurant vous répondra pour confirmer.
                    </p>
                    <Button variant="secondary" onClick={() => setSubmitStatus('idle')}>
                      Nouvelle réservation
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                  >
                    <div className="grid sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label htmlFor="name" className="label-base">
                          {translations.reservation.form.name}
                        </label>
                        <input
                          id="name"
                          type="text"
                          placeholder={translations.reservation.form.namePlaceholder}
                          className={cn('input-base', errors.name && 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20')}
                          {...register('name')}
                          aria-invalid={errors.name ? 'true' : 'false'}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                        />
                        {errors.name && (
                          <p id="name-error" className="mt-1 text-sm text-red-500" role="alert">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="label-base">
                          {translations.reservation.form.phone}
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          placeholder={translations.reservation.form.phonePlaceholder}
                          className={cn('input-base', errors.phone && 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20')}
                          {...register('phone')}
                          aria-invalid={errors.phone ? 'true' : 'false'}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                        />
                        {errors.phone && (
                          <p id="phone-error" className="mt-1 text-sm text-red-500" role="alert">
                            {errors.phone.message}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                      {/* Guests */}
                      <div>
                        <label htmlFor="guests" className="label-base">
                          {translations.reservation.form.guests}
                        </label>
                        <select
                          id="guests"
                          className={cn('input-base appearance-none', errors.guests && 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20')}
                          {...register('guests', { valueAsNumber: true })}
                          aria-invalid={errors.guests ? 'true' : 'false'}
                          aria-describedby={errors.guests ? 'guests-error' : undefined}
                        >
                          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15, 20].map((num) => (
                            <option key={num} value={num}>
                              {num} {num === 1 ? 'personne' : 'personnes'}
                            </option>
                          ))}
                        </select>
                        {errors.guests && (
                          <p id="guests-error" className="mt-1 text-sm text-red-500" role="alert">
                            {errors.guests.message}
                          </p>
                        )}
                      </div>

                      {/* Date */}
                      <div>
                        <label htmlFor="date" className="label-base">
                          {translations.reservation.form.date}
                        </label>
                        <input
                          id="date"
                          type="date"
                          min={today}
                          className={cn('input-base', errors.date && 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20')}
                          {...register('date')}
                          aria-invalid={errors.date ? 'true' : 'false'}
                          aria-describedby={errors.date ? 'date-error' : undefined}
                        />
                        {errors.date && (
                          <p id="date-error" className="mt-1 text-sm text-red-500" role="alert">
                            {errors.date.message}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Time */}
                    <div>
                      <label htmlFor="time" className="label-base">
                        {translations.reservation.form.time}
                      </label>
                      <select
                        id="time"
                        className={cn('input-base appearance-none', errors.time && 'border-red-500/50 focus:border-red-500 focus:ring-red-500/20')}
                        {...register('time')}
                        aria-invalid={errors.time ? 'true' : 'false'}
                        aria-describedby={errors.time ? 'time-error' : undefined}
                      >
                        <option value="">{translations.reservation.form.time}</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                      {errors.time && (
                        <p id="time-error" className="mt-1 text-sm text-red-500" role="alert">
                          {errors.time.message}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="label-base">
                        {translations.reservation.form.message}
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder={translations.reservation.form.messagePlaceholder}
                        className="input-base resize-none"
                        {...register('message')}
                      />
                    </div>

                    {/* WhatsApp Note */}
                    <div className="flex items-start space-x-3 rtl:space-x-reverse p-4 bg-brand-accent-primary/5 border border-brand-accent-primary/10 rounded-xl">
                      <MessageSquare className="w-5 h-5 text-brand-accent-primary/70 mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <p className="text-sm text-brand-text-secondary">
                        {translations.reservation.form.whatsappNote}
                      </p>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      isLoading={isSubmitting}
                    >
                      {isSubmitting ? translations.reservation.form.submitting : translations.reservation.form.submit}
                      <Send className="w-5 h-5 ml-2 rtl:mr-2" aria-hidden="true" />
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex items-start space-x-3 rtl:space-x-reverse"
                  role="alert"
                >
                  <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-red-500">{translations.reservation.form.error}</p>
                    <p className="text-sm text-brand-text-secondary mt-1">
                      Vous pouvez aussi nous contacter directement au +212 787 571 314
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}