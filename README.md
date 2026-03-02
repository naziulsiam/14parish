# 14 Parish - Jamaican Restaurant Website

A beautiful, responsive website for 14 Parish - an authentic Jamaican restaurant in Brixton, London.

## 🇯🇲 Features

- **Jamaican Theme**: Green (#009B3A) and Yellow (#FFD100) color scheme
- **Responsive Design**: Works on mobile, tablet, and desktop
- **Interactive Menu**: Breakfast, Mains, Sides & Snacks, Drinks
- **Order Online**: Integration with Uber Eats, Deliveroo, Just Eat
- **Location & Contact**: Google Maps embed, opening hours, phone
- **Reviews Section**: Customer testimonials

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ or Bun installed

### Installation

1. Install dependencies:

```bash
# Using Bun (recommended)
bun install

# Or using npm
npm install
```

2. Run the development server:

```bash
# Using Bun
bun run dev

# Or using npm
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📁 Project Structure

```
14parish-website/
├── public/              # Images and static assets
│   ├── jerk-chicken.jpg
│   ├── oxtail.jpg
│   ├── ackee-saltfish.jpg
│   ├── curry-goat.jpg
│   ├── beef-patty.jpg
│   ├── restaurant-interior.jpg
│   └── logo.png
├── src/
│   ├── app/
│   │   ├── globals.css  # Global styles with Jamaican theme
│   │   ├── layout.tsx   # Root layout with metadata
│   │   └── page.tsx     # Main page with all sections
│   └── components/ui/   # UI components (shadcn/ui)
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

## 🎨 Customization

### Update Menu Items

Edit the `menuCategories` object in `src/app/page.tsx` to update:
- Menu items and prices
- Descriptions
- Popular badges

### Update Contact Info

Update these in `src/app/page.tsx`:
- Phone number
- Address
- Opening hours
- Google Maps embed URL

### Update Social Links

- Instagram: @14parishbrixton
- Delivery partner URLs

## 📱 Delivery Partners

The website links to:
- Uber Eats
- Deliveroo
- Just Eat

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Fonts**: Playfair Display, Poppins

## 📞 Contact

- **Restaurant**: 14 Parish
- **Address**: 424 Coldharbour Lane, Brixton, London SW9 8LF
- **Phone**: 020 7274 2742
- **Instagram**: @14parishbrixton

---

Built with ❤️ for authentic Jamaican cuisine
