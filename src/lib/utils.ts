import { type ClassValue, clsx } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPhoneNumber(phone: string): string {
  return phone.replace(/(\d{3})(\d{2})(\d{2})(\d{2})(\d{2})/, '$1 $2 $3 $4 $5');
}

export function generateWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

export function generateReservationMessage(data: {
  name: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  message?: string;
}): string {
  return `🍽️ *Nouvelle demande de réservation - Al Barakhat*

👤 *Nom:* ${data.name}
📞 *Téléphone:* ${data.phone}
👥 *Nombre de personnes:* ${data.guests}
📅 *Date:* ${data.date}
⏰ *Heure:* ${data.time}
${data.message ? `💬 *Message:* ${data.message}` : ''}

---
Cette demande sera confirmée uniquement après réponse du restaurant.`;
}