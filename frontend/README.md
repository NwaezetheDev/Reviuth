# Reviuth Landing Page

A modern, responsive landing page for Reviuth - a B2B trust verification platform. Built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Responsive Design**: Mobile-first approach with optimized layouts for all screen sizes
- **Smooth Animations**: Subtle entrance animations and micro-interactions using Framer Motion
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation, and high contrast colors
- **Modern Typography**: Inter for body text and Space Grotesk for headings
- **Performance Optimized**: Lazy loading, optimized fonts, and efficient animations

## Tech Stack

- [Next.js 15](https://nextjs.org/) - React framework with App Router
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first styling
- [Framer Motion](https://www.framer.com/motion/) - Animation library

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm, yarn, or pnpm

### Installation

1. Navigate to the project directory:

```bash
cd reviuth
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
reviuth/
├── src/
│   ├── app/
│   │   ├── globals.css      # Global styles and Tailwind directives
│   │   ├── layout.tsx       # Root layout with fonts and metadata
│   │   └── page.tsx         # Main landing page
│   └── components/
│       ├── Header.tsx       # Navigation header with mobile menu
│       ├── HeroSection.tsx  # Hero with CTAs and dashboard visual
│       ├── FeatureSection.tsx # 6 feature cards with icons
│       ├── HowItWorks.tsx   # 4-step integration process
│       ├── Comparison.tsx   # Benefits and comparison table
│       ├── Testimonials.tsx # Stats, quotes, and company logos
│       ├── CTASection.tsx   # Final call-to-action banner
│       ├── Footer.tsx       # Navigation, newsletter, socials
│       └── index.ts         # Component exports
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration with custom theme
├── tsconfig.json            # TypeScript configuration
└── package.json             # Dependencies and scripts
```

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Green | `#0E947A` | Primary accents, buttons, CTAs |
| Navy Blue | `#0F2E54` | Headings, dark backgrounds |
| Medium Blue | `#3C91E6` | Secondary accents |
| Dark Green | `#0A4232` | Footer background |
| White | `#FFFFFF` | Base background |

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Customization

### Fonts
Fonts are imported via Google Fonts in `layout.tsx`. Change the imports and CSS variables to use different fonts.

### Colors
Modify the color palette in `tailwind.config.ts` under `theme.extend.colors`.

### Components
Each component is self-contained and can be modified independently. Add new sections by creating components in `/src/components` and importing them in `page.tsx`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
