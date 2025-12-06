# 🎨 Component Showcase & Style Guide

## Modern Design System

This document showcases all components and design patterns used in the A.S Online redesign.

---

## 📦 Component Library

### 1. Header Component
**Location:** `components/Header.tsx`

**Features:**
- Sticky navigation bar
- Glassmorphic effect
- Responsive mobile menu
- Gradient CTA button
- Smooth transitions

**Usage:**
```tsx
<Header />
```

**Customization:**
- Change logo path
- Update navigation links
- Modify gradient colors
- Adjust padding

---

### 2. Footer Component
**Location:** `components/Footer.tsx`

**Features:**
- Dark professional design
- Multi-column layout
- Social media links
- Quality policy section
- Footer links

**Customization:**
- Update company info
- Change contact details
- Modify social links
- Add/remove footer sections

---

### 3. PackageCard Component
**Location:** `components/PackageCard.tsx`

**Props:**
```typescript
interface PackageCardProps {
    title: string;      // e.g., "Starter"
    bandwidth: string;  // e.g., "10"
    price: string;      // e.g., "500"
}
```

**Features:**
- Gradient accent bar
- Feature list
- Interactive button
- Hover effects
- Responsive design

**Usage:**
```tsx
<PackageCard 
    title="Starter" 
    bandwidth="10" 
    price="500" 
/>
```

---

### 4. StatsSection Component
**Location:** `components/StatsSection.tsx`

**Props:**
```typescript
interface Stat {
    value: string;
    label: string;
    icon: React.ReactNode;
}
```

**Features:**
- Metric display
- Icon integration
- Hover scale effect
- Responsive grid

**Usage:**
```tsx
<StatsSection stats={statsArray} />
```

---

### 5. TestimonialsSection Component
**Location:** `components/TestimonialsSection.tsx`

**Props:**
```typescript
interface TestimonialProps {
    quote: string;
    author: string;
    role: string;
    avatar: string;
    rating: number;  // 1-5
}
```

**Features:**
- Star ratings
- Author info
- Hover effects
- Responsive grid

---

### 6. FAQSection Component
**Location:** `components/FAQSection.tsx`

**Props:**
```typescript
interface FAQItem {
    question: string;
    answer: string;
}
```

**Features:**
- Accordion functionality
- Smooth animations
- Support CTA
- Interactive UI

---

### 7. CTASection Component
**Location:** `components/CTASection.tsx`

**Props:**
```typescript
interface CTAProps {
    title: string;
    description: string;
    primaryButtonText?: string;
    primaryButtonHref?: string;
    secondaryButtonText?: string;
    secondaryButtonHref?: string;
    variant?: 'gradient' | 'dark' | 'light';
}
```

**Variants:**
- **gradient** - Orange gradient background
- **dark** - Dark gray/black background
- **light** - Light gray background

---

### 8. Badge Component
**Location:** `components/Badge.tsx`

**Props:**
```typescript
interface BadgeProps {
    text: string;
    variant?: 'orange' | 'green' | 'blue' | 'purple';
    size?: 'sm' | 'md' | 'lg';
}
```

**Usage:**
```tsx
<Badge text="New Feature" variant="orange" size="md" />
```

---

### 9. GoToTop Component
**Location:** `components/GoToTop.tsx`

**Features:**
- Floating button
- Smooth scroll animation
- Icon animation on hover
- Auto-hide/show

---

## 🎨 Design Tokens

### Colors

**Primary Orange:**
```
Light:     #fed7aa (bg-orange-100)
Base:      #fd5602 (--orange-primary)
Medium:    #ea580c (hover state)
Dark:      #c2410c (pressed state)
```

**Grays:**
```
50:    #fafafa (bg-gray-50)
100:   #f3f4f6 (bg-gray-100)
600:   #4b5563 (text)
700:   #374151 (text-gray-700)
800:   #1f2937 (text-gray-800)
900:   #111827 (bg-gray-900)
```

### Typography

**Font Family:** Inter
```
- Regular:  400 weight
- Medium:   500 weight
- Semibold: 600 weight
- Bold:     700 weight
- Heavy:    800 weight
```

**Font Sizes (Responsive):**
```
xs:  12px  (0.75rem)
sm:  14px  (0.875rem)
base: 16px (1rem)
lg:  18px  (1.125rem)
xl:  20px  (1.25rem)
2xl: 24px  (1.5rem)
3xl: 30px  (1.875rem)
4xl: 36px  (2.25rem)
5xl: 48px  (3rem)
```

### Spacing Scale
```
4px  (gap-1, p-1)
8px  (gap-2, p-2)
12px (gap-3, p-3)
16px (gap-4, p-4)
20px (gap-5, p-5)
24px (gap-6, p-6)
32px (gap-8, p-8)
40px (gap-10, p-10)
48px (gap-12, p-12)
```

### Border Radius
```
4px   (rounded)
6px   (rounded-md)
8px   (rounded-lg)
12px  (rounded-xl)
9999px (rounded-full)
```

### Shadows
```
md: 0 4px 6px rgba(0,0,0,0.1)
lg: 0 10px 15px rgba(0,0,0,0.1)
xl: 0 20px 25px rgba(0,0,0,0.1)
```

### Transitions
```
Duration: 150ms (fast), 300ms (normal), 500ms (slow)
Timing: ease-in, ease-out, ease-in-out
Properties: all, colors, opacity, transform, box-shadow
```

---

## 🎯 Component Patterns

### Button Patterns

**Primary Button:**
```tsx
className="px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all"
```

**Secondary Button:**
```tsx
className="px-8 py-3 border-2 border-orange-600 text-orange-600 font-semibold rounded-lg hover:bg-orange-50 transition-all"
```

**Icon Button:**
```tsx
className="w-10 h-10 flex items-center justify-center bg-orange-100 rounded-lg hover:bg-orange-200 transition-colors"
```

### Card Patterns

**Basic Card:**
```tsx
className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6"
```

**Modern Card:**
```tsx
className="relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:border-orange-200"
```

**Glass Card:**
```tsx
className="backdrop-blur-md bg-white/10 border border-white/20 rounded-lg p-6"
```

### Text Patterns

**Section Title:**
```tsx
className="text-4xl md:text-5xl font-bold text-gray-900"
```

**Section Subtitle:**
```tsx
className="text-gray-600 text-lg max-w-2xl mx-auto"
```

**Emphasis Text:**
```tsx
className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600"
```

---

## 🔄 Animation Library

### Hover Scale
```tsx
className="transition-transform duration-300 hover:scale-105"
```

### Hover Lift
```tsx
className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
```

### Fade In
```tsx
className="animate-fade-in"
```

### Color Transition
```tsx
className="transition-colors duration-300 hover:text-orange-600"
```

### Icon Animation
```tsx
className="transition-transform group-hover:rotate-180"
```

---

## 📱 Responsive Patterns

### Grid Layouts
```tsx
// Single to 2 columns
className="grid grid-cols-1 md:grid-cols-2 gap-6"

// Single to 3 columns
className="grid grid-cols-1 md:grid-cols-3 gap-6"

// Single to 4 columns
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
```

### Text Responsive
```tsx
className="text-lg md:text-xl lg:text-2xl"
```

### Spacing Responsive
```tsx
className="px-4 md:px-6 lg:px-8"
```

---

## ✨ Visual Effects

### Gradient Backgrounds
```tsx
// Orange gradient
className="bg-gradient-to-r from-orange-500 to-orange-600"

// Diagonal gradient
className="bg-gradient-to-br from-orange-400 to-orange-700"

// Fade gradient
className="bg-gradient-to-b from-gray-50 to-white"
```

### Blur Effects
```tsx
// Glassmorphism
className="backdrop-blur-md"

// Background blur
className="bg-black/20"
```

### Overlay Effects
```tsx
// Overlay effect on images
className="absolute inset-0 bg-black/20"

// Gradient overlay
className="bg-gradient-to-t from-black to-transparent"
```

---

## 📊 Usage Statistics

**Total Components:** 9
**Reusable Utilities:** 5
**Lines of Code:** ~2,000+
**Animation Types:** 8+
**Responsive Breakpoints:** 5

---

## 🎓 Best Practices

1. **Component Reusability**
   - Use CTASection for all calls-to-action
   - Use Badge for highlights
   - Use StatsSection for metrics

2. **Consistency**
   - Always use the same spacing scale
   - Maintain color consistency
   - Follow button patterns

3. **Performance**
   - Use Next.js Image component
   - Lazy load components
   - Optimize animations

4. **Accessibility**
   - Include alt text for images
   - Use semantic HTML
   - Ensure color contrast

5. **Mobile First**
   - Design for mobile first
   - Use responsive utilities
   - Test on multiple devices

---

## 🚀 Quick Component Reference

| Component | Location | Purpose |
|-----------|----------|---------|
| Header | `components/Header.tsx` | Navigation |
| Footer | `components/Footer.tsx` | Footer |
| PackageCard | `components/PackageCard.tsx` | Display packages |
| StatsSection | `components/StatsSection.tsx` | Show metrics |
| TestimonialsSection | `components/TestimonialsSection.tsx` | Display reviews |
| FAQSection | `components/FAQSection.tsx` | FAQ accordion |
| CTASection | `components/CTASection.tsx` | Call-to-action |
| Badge | `components/Badge.tsx` | Highlight text |
| GoToTop | `components/GoToTop.tsx` | Scroll button |

---

**This design system ensures consistency, maintainability, and a professional appearance across all pages.**

*For questions or modifications, refer to the component source files.*
