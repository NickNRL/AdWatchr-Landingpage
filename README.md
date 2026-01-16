# AdsTracker Landing Page

A modern, dark-themed waitlist landing page for AdsTracker - your automated competitor ad monitoring SaaS platform.

## Design Inspiration

This landing page combines the best elements from multiple modern SaaS designs:
- **Dark theme** with purple accents and gradient overlays
- **Grid background pattern** for a tech-forward aesthetic
- **Animated sparkle effects** for visual interest
- **Dashboard preview mockup** showcasing the product
- **Hero section** with compelling headline and value proposition
- **Stats/metrics section** to build trust
- **Clean navigation** with mobile responsiveness

## Features

✨ **Modern Design**
- Dark purple/black gradient background
- Subtle grid pattern overlay
- Animated sparkle decorations
- Smooth transitions and hover effects

🎯 **Hero Section**
- Compelling headline: "Never Miss a Competitor Ad"
- Clear value proposition
- Prominent waitlist form (name + email)
- Dashboard preview mockup

📊 **Dashboard Preview**
- Interactive-looking dashboard mockup
- Stats cards showing key metrics
- Recent changes timeline
- Realistic UI elements

📈 **Stats Section**
- Key metrics: Uptime, Ads Tracked, Active Users, Monitoring
- Builds credibility and trust

🎨 **Features Section**
- Three key features highlighted
- Automated Monitoring
- Change Detection
- Historical Archive

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
npm start
```

## Customization

### Update Waitlist Form API

Edit `components/WaitlistForm.tsx` to connect to your backend:

```typescript
const response = await fetch('/api/waitlist', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(formData),
})
```

### Update Branding

- Change logo/text in `app/page.tsx` (search for "AdsTracker")
- Update colors in `tailwind.config.js`
- Modify headlines and descriptions in `app/page.tsx`

### Update Stats

Edit the stats array in `components/StatsSection.tsx` to reflect your actual metrics.

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React (icons)

## Next Steps

1. **Connect Backend**: Update the waitlist form to save submissions to your database
2. **Add Analytics**: Integrate tracking (Google Analytics, etc.)
3. **Email Integration**: Set up email notifications for waitlist signups
4. **A/B Testing**: Test different headlines and CTAs
5. **Conversion**: When ready, convert waitlist form to login/registration

## Notes

- The form currently simulates submission (1 second delay)
- All styling uses Tailwind CSS utility classes
- Fully responsive design (mobile, tablet, desktop)
- Dark theme optimized for readability

