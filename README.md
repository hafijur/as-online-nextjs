# AS Online - Next.js ISP Website

A modern Internet Service Provider (ISP) website built with Next.js 14, TypeScript, and Tailwind CSS. This is a replica of the AS Online Laravel-React application, redesigned with Next.js and Tailwind CSS.

## Features

- 🌐 Modern, responsive ISP website design
- 📦 Internet package listings with pricing
- 📞 Contact information and customer support
- 🎨 Smooth animations and transitions
- ⚡ Fast performance with Next.js App Router
- 📱 Mobile-friendly interface
- 🖼️ Image slider for promotional banners

## Pages

- **Home** - Hero slider with services overview
- **Packages** - Internet package offerings with bandwidth and pricing
- **Contact** - Multiple contact channels (phone, email, messenger)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
as-online-nextjs/
├── app/
│   ├── contact/        # Contact page
│   ├── packages/       # Package listings
│   ├── globals.css     # Global styles with Font Awesome
│   ├── layout.tsx      # Root layout with Header/Footer
│   └── page.tsx        # Homepage with slider & services
├── components/
│   ├── Footer.tsx      # Footer component
│   ├── GoToTop.tsx     # Scroll to top button
│   ├── Header.tsx      # Navigation header
│   └── PackageCard.tsx # Package display card
├── public/
│   └── images/         # Images from original project
├── next.config.js      # Next.js configuration
├── tailwind.config.ts  # Tailwind CSS configuration
└── tsconfig.json       # TypeScript configuration
```

## Design Elements

The website design replicates the original Laravel-React application with:

- **Color Scheme**:
  - Primary Orange: `#fd5602`
  - Secondary Orange: `#ffaf42`
  - Green: `#1b8633`
  - Hover Red: `#e84c3d`

- **Services Section**: Grid layout with icon boxes featuring hover effects
- **Package Cards**: Professional pricing cards with bandwidth and monthly rates
- **Contact Options**: Multiple communication channels with visual emphasis
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Font Awesome** - Icon library
- **React 18** - UI library

## Original Design

This project is a Next.js/Tailwind CSS replica of the AS Online Laravel-React application. All design elements, images, and content have been migrated from the original project.

## Contact Information

- **Phone**: 01732520606
- **Email**: asonlinesherpur@gmail.com
- **Location**: Munshi bazar, Sherpur Town, Sherpur-2100
- **Facebook**: [FB/support.asonline](https://www.facebook.com/support.asonline)

## License

MIT

## Author

AS Online Team

