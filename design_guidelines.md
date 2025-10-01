# Design Guidelines: Same Day Appliance Repair Gainesville

## Design Approach

**Reference-Based Design**: This redesign directly references sjcrr.com's premium appliance repair aesthetic, adapting their successful patterns for the Gainesville market. The design emphasizes professionalism, luxury brand expertise, and emergency service availability.

**Key Design Principles**:
- Premium brand positioning with clean, professional aesthetic
- Trust-building through statistics, guarantees, and certifications
- Emergency service prominence (24/7 availability)
- Clear service hierarchy and easy navigation
- Balanced information density with breathing room

## Color Palette

**Primary Colors**:
- Deep Navy: 220 45% 20% (primary brand, headers, CTAs)
- Rich Blue: 215 70% 45% (secondary actions, accents)
- Clean White: 0 0% 100% (backgrounds, contrast)

**Supporting Colors**:
- Light Gray: 220 15% 96% (section backgrounds, cards)
- Medium Gray: 220 10% 60% (secondary text)
- Dark Text: 220 20% 15% (body copy)
- Success Green: 145 65% 45% (guarantees, certifications)

**Semantic Colors**:
- Emergency Red: 0 75% 50% (emergency service highlights)
- Premium Gold: 45 85% 55% (premium brand badges - use sparingly)

## Typography

**Font Family**: 
- Primary: 'Inter' or 'Manrope' from Google Fonts (clean, professional sans-serif)
- Fallback: system-ui, sans-serif

**Type Scale**:
- Hero Headline: text-5xl to text-6xl, font-bold (48-60px)
- Section Headers: text-3xl to text-4xl, font-bold (30-36px)
- Subsection Headers: text-2xl, font-semibold (24px)
- Card Titles: text-xl, font-semibold (20px)
- Body Text: text-base to text-lg (16-18px)
- Small Text: text-sm (14px)

**Line Height**: Generous spacing - leading-relaxed for body, leading-tight for headlines

## Layout System

**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24, 32 for consistency
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Card padding: p-6 to p-8
- Grid gaps: gap-6 to gap-8
- Element spacing: space-y-4 to space-y-6

**Container Strategy**:
- Full-width sections with inner max-w-7xl
- Content sections: max-w-6xl mx-auto px-4

**Grid Patterns**:
- Service cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Brand showcase: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Stats/features: grid-cols-1 md:grid-cols-2 lg:grid-cols-4

## Component Library

### Hero Section
- Full-width with large background image (modern kitchen/appliances)
- Dark overlay (opacity-60) for text readability
- Centered content with 24/7 badge at top
- H1 headline emphasizing Gainesville service
- Service areas subtext
- Dual CTAs: Primary "Schedule Service" + Secondary "Call (phone)"
- Statistics badges below (years experience, satisfaction rating, reviews)

### Emergency Service Banner
- Prominent section immediately after hero
- Emergency icon/badge
- "24/7 Emergency Service Available" headline
- Same-day service messaging
- Emergency hotline CTA
- Light background with red accent border

### Service Cards Section
- 3-column grid on desktop, stacked mobile
- Individual cards for: Refrigerator, Washer, Dryer, Oven/Range, Emergency Service, Wine Cooler (if applicable)
- Each card includes: Icon/image, service title, brief description, brand logos, "Get Quote" CTA
- White cards with subtle shadow, hover lift effect
- "Premium Brands" or "Specialty Service" badges on applicable cards

### Premium Brands Showcase
- Multi-column grid (3-4 columns)
- Large brand logos with names
- Service specialties listed under each
- Warranty/coverage information
- Premium brands highlighted: Sub-Zero, Wolf, KitchenAid, Viking
- Additional brands: GE, LG, Samsung, Whirlpool, Maytag, Kenmore, Bosch

### Why Choose Us Section
- 4-column stats grid: Years experience, Repairs completed, Satisfaction rate, Service availability
- Large numbers with descriptive text
- Feature cards: Lifetime warranty, Same-day service, Factory certified, Licensed & insured
- Icons with titles and descriptions

### Service Areas Section
- 2-column layout on desktop
- Gainesville and surrounding areas (Alachua, Newberry, High Springs, etc.)
- "Schedule Service" buttons for each area
- Map integration optional

### Footer
- Multi-column layout: Services, Service Areas, Contact, About
- Contact information prominent
- Social proof elements (certifications, reviews)
- Trust badges
- Newsletter signup optional

## Images

**Large Hero Image**: Yes - Professional kitchen with modern appliances, stainless steel finishes, or technician servicing premium appliance. Image should convey professionalism and luxury brand expertise.

**Additional Images**:
- Brand logos (Sub-Zero, Wolf, KitchenAid, Viking, GE, LG, Samsung, Whirlpool, Maytag, etc.) - use actual brand logos
- Service icons for each appliance type
- Emergency service icon/badge
- Certification badges (if applicable)
- Optional: Technician photos for trust-building

**Image Placement**:
- Hero: Full-width background (1920x800px minimum)
- Service cards: Small icons or images (64x64px to 128x128px)
- Brand section: Official brand logos (200x100px approximate)
- Why choose: Feature icons (48x48px)

## Visual Treatments

**Shadows**: Subtle elevation with shadow-md on cards, shadow-lg on modals
**Borders**: Minimal use - border on cards if needed (1px, light gray)
**Rounded Corners**: rounded-lg on cards (8px), rounded-full on badges
**Buttons**: 
- Primary: Deep navy background, white text, medium padding
- Secondary: Outline with navy border, navy text
- Emergency: Red background for emergency CTAs
- Buttons on hero images: backdrop-blur-sm with semi-transparent background

**Animations**: Minimal - subtle hover lifts on cards (translate-y-1), smooth transitions

## Accessibility & Dark Mode

Not implementing dark mode - premium service sites typically maintain consistent light, professional appearance. Focus on high contrast ratios, readable typography, and clear visual hierarchy in light mode.