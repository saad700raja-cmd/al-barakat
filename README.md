# Al Barakat - Premium Restaurant Website

A modern, elegant, and conversion-focused restaurant website for **Al Barakat** in Settat, Morocco. Built with Next.js 14, React 18, TypeScript, Tailwind CSS, and Framer Motion.

## 🌟 Features

- **Multilingual Support**: Arabic (RTL), French, English with seamless switching
- **Premium Design**: Black & gold aesthetic matching the official brand identity
- **Smooth Animations**: Framer Motion powered scroll-triggered and interaction animations
- **Reservation System**: WhatsApp-integrated booking form
- **SEO Optimized**: Structured data, Open Graph, local business schema
- **Responsive**: Mobile-first design for all screen sizes
- **Accessibility**: WCAG 2.1 compliant with proper ARIA labels

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone or navigate to the project
cd al-barakhat

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the website.

### Build for Production

```bash
# Build the project
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles & Tailwind imports
│   ├── layout.tsx           # Root layout with fonts & metadata
│   └── page.tsx             # Homepage with all sections
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx       # Navigation with language switcher
│   │   └── Footer.tsx       # Footer with links & social
│   ├── sections/
│   │   ├── Hero.tsx         # Hero section with CTA
│   │   ├── About.tsx        # About/restaurant story
│   │   ├── Menu.tsx         # Interactive menu with tabs
│   │   ├── WhyChoose.tsx    # Value propositions
│   │   ├── Gallery.tsx      # Image gallery with modal
│   │   ├── Reviews.tsx      # Google reviews display
│   │   ├── Reservation.tsx  # Booking form with WhatsApp
│   │   └── Contact.tsx      # Contact info & map
│   └── ui/
│       └── Button.tsx       # Reusable button component
├── context/
│   └── LanguageContext.tsx  # i18n state management
├── lib/
│   ├── i18n.ts              # Translations (FR/AR/EN)
│   └── utils.ts             # Helper functions
```

## 🌐 Multilingual Content

The website supports three languages:
- **French** (default) - `fr`
- **Arabic** (RTL) - `ar`  
- **English** - `en`

All translations are in `src/lib/i18n.ts`. To add/modify content:
1. Open `src/lib/i18n.ts`
2. Find the relevant section
3. Update text for all three languages

## 🎨 Design System

### Colors (from Brand Logo)
```css
--background-primary: #050505    /* Deep Black */
--background-secondary: #111111  /* Dark Charcoal */
--accent-primary: #F5B900        /* Premium Gold */
--accent-secondary: #D99A00      /* Warm Gold */
--text-primary: #FFFFFF          /* White */
--text-secondary: #B8B8B8        /* Soft Gray */
```

### Typography
- **Display**: Playfair Display (headlines)
- **Body (Latin)**: Inter
- **Body (Arabic)**: Amiri

### Animations
- Fade in / Slide up / Scale in on scroll
- Hover micro-interactions
- Parallax backgrounds
- Staggered entrance animations
- Respects `prefers-reduced-motion`

## 📝 Content Management

### Placeholder Content (Needs Restaurant Input)

The following sections contain placeholder content marked with comments:

1. **Menu** (`src/components/sections/Menu.tsx`) - All dishes, prices, descriptions
2. **About** (`src/components/sections/About.tsx`) - Restaurant story/history
3. **Gallery** (`src/components/sections/Gallery.tsx`) - Replace Unsplash images with real photos
4. **Opening Hours** (`src/components/sections/Contact.tsx`) - Verify actual hours
5. **Google Maps** - Update iframe src with actual location embed

### Replacing Images

1. Add real photos to `public/images/`
2. Update image sources in components
3. Use Next.js Image component for optimization

### WhatsApp Integration

The reservation form automatically generates a WhatsApp message with all details and opens it in a new tab. The phone number is configured in `src/lib/utils.ts`.

## 🔧 Configuration

### Environment Variables

Create `.env.local` for any environment-specific config:

```env
NEXT_PUBLIC_SITE_URL=https://www.albarakat1.com
NEXT_PUBLIC_WHATSAPP_NUMBER=212787571314
```

### Tailwind Config

Custom design tokens in `tailwind.config.ts`:
- Brand colors
- Custom animations
- Font families
- Spacing scale

## 📱 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

```bash
# Build standalone output
npm run build

# Output in .next/standalone
# Copy .next/standalone + public folder to server
```

## ✅ Pre-Launch Checklist

- [ ] Replace all placeholder menu items with real dishes
- [ ] Add actual restaurant photos to gallery
- [ ] Verify opening hours
- [ ] Update Google Maps embed URL
- [ ] Add real social media links
- [ ] Configure Google Analytics/Tag Manager
- [ ] Test WhatsApp reservation flow
- [ ] Test all three languages
- [ ] Verify RTL layout for Arabic
- [ ] Check mobile responsiveness
- [ ] Validate structured data with Google Rich Results Test
- [ ] Run Lighthouse audit (target 90+ scores)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Fonts**: Next/font (Google Fonts)
- **i18n**: Custom context-based solution

## 📄 License

Proprietary - Al Barakat Restaurant

## 🤝 Support

For technical questions or customization requests, contact the development team.

---

Built with ❤️ for Al Barakat, Settat, Morocco