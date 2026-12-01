# Tint & Orange - Car Catalog Application    

## ⚠️ READ FIRST: Who sees what (Dealer vs Distributor)

This repo is the **DEALER app** (`tnocatalog`). There are two near-identical apps; only pricing visibility differs.

| | Interior Pre-Cut / Screen Guard tabs | Pricing shown on each tab |
|---|---|---|
| **Distributor app** (`tno-catalog-distributor`, port 3000) | ✅ Both tabs | Dealer price **and** Distributor price (two boxes) |
| **Dealer app** (`tnocatalog`, port 3001) | ✅ Both tabs | Dealer price **only** (one box) |

**Both apps always show both tabs (Interior Pre-Cut and Screen Guard).** The tabs are the same; what changes is the number of price boxes inside each tab.

**This app (dealer) shows:** Dealer price **only** (one price box per tab).
Distributor app (`tno-catalog-distributor`, port 3000) shows both prices.

### Where this is controlled (check these when changing pricing/visibility)

| File | Distributor app | Dealer app |
|---|---|---|
| `app/brand/[brandSlug]/sub-brand/[subBrandSlug]/model/[modelSlug]/model-page-client.tsx`: `SHOW_DISTRIBUTOR_PRICING` | `true` | `false` |
| `app/brand/[brandSlug]/sub-brand/[subBrandSlug]/model/[modelSlug]/page.tsx`: `interiorDistributorPricing` passed to the client | passed | **not passed** (so it never reaches the dealer's browser) |
| `components/model-card.tsx`: "Dist" / "Screen Guard Dist" badges | enabled | commented out |

In this app: `SHOW_DISTRIBUTOR_PRICING = false`; model card: Distributor badge is **commented out** (dealer price only).

> **When you change anything about the model page, pricing or tabs, make the same change in BOTH repos and keep the three rows above different.**
> Do not copy `model-page-client.tsx`, `page.tsx` or `model-card.tsx` wholesale from one repo to the other, or you will overwrite the visibility setting.
> If dealers must never see a distributor price, do not send it to the client at all (as `page.tsx` does for the interior price). Hiding it in the UI only is not enough.

### Tab names and data fields (shared)

The tab names changed, but the database field names did **not**. Note that the `interior*` fields hold **Screen Guard** data.

| Tab shown to users | Data fields |
|---|---|
| **Interior Pre-Cut** (first tab) | `images`, `dealerPricing`, `distributorPricing` |
| **Screen Guard** (second tab) | `interiorImages`, `interiorDealerPricing`, `interiorDistributorPricing` |

Both apps share the same MongoDB and the same admin form, which edits all of them.

---

A modern, production-grade car catalog application built with Next.js 14, TypeScript, and Tailwind CSS.

## ✨ Recent Improvements

### 🎨 Modern UI/UX
- **Dark/Light Theme Support**: Complete theme system with automatic system detection
- **Modern Design**: Clean, professional interface using shadcn/ui components
- **Lucide Icons**: Consistent icon system throughout the application
- **Responsive Design**: Optimized for all device sizes

### 🚀 Production-Grade Features
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Elegant loading spinners and skeleton states
- **Search Functionality**: Real-time search across brands, sub-brands, and models
- **Toast Notifications**: User feedback for all actions
- **Form Validation**: Client-side validation with proper error messages

### 📱 Enhanced User Experience
- **Improved Navigation**: Breadcrumbs and clear navigation paths
- **Better Admin Panel**: Modern dashboard with stats and improved management
- **Mobile Optimization**: Touch-friendly interface and mobile-first design
- **Accessibility**: Proper ARIA labels, keyboard navigation, and screen reader support

### 🛠️ Technical Improvements
- **Type Safety**: Improved TypeScript implementations
- **Error Boundaries**: Global error handling with fallback UI
- **Performance**: Optimized images and lazy loading
- **SEO**: Better meta tags and structured data

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   # Add your MongoDB URI and other required variables
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Key Components

### Public Pages
- **Home Page**: Brand grid with search functionality
- **Brand Pages**: Sub-brand listings with modern cards
- **Model Pages**: Detailed model information with image galleries

### Admin Panel
- **Dashboard**: Overview with statistics and quick actions
- **Brand Management**: Create, edit, and delete car brands
- **Sub-Brand Management**: Organize brands into categories
- **Model Management**: Manage car models with images and descriptions

### Features
- **Search**: Real-time search across all content
- **Theme Toggle**: Switch between light and dark modes
- **Responsive Design**: Works on all devices
- **Error Handling**: Graceful error states and recovery

## 🎯 Key Features

- ✅ **Dark/Light Theme**: Complete theme system
- ✅ **Search Functionality**: Find brands, models, and categories
- ✅ **Responsive Design**: Mobile-first approach
- ✅ **Error Handling**: Production-grade error states
- ✅ **Loading States**: Smooth loading experiences
- ✅ **Modern Icons**: Lucide React icons throughout
- ✅ **Toast Notifications**: User feedback system
- ✅ **Admin Dashboard**: Complete management interface
- ✅ **Form Validation**: Client-side validation
- ✅ **Accessibility**: WCAG compliant interface

## 🔧 Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: MongoDB with Mongoose
- **Icons**: Lucide React
- **Theme**: next-themes
- **Forms**: React Hook Form + Zod
- **Notifications**: Sonner

## 📱 Mobile Features

- Touch-friendly interface
- Optimized search for mobile
- Responsive navigation
- Mobile-specific layouts
- Gesture support

## 🚀 Deployment Ready

The application is production-ready with:
- Proper error boundaries
- SEO optimization
- Performance optimizations
- Security best practices
- Environment configuration

## 🎨 Design System

The application uses a consistent design system with:
- Color-coded component types
- Consistent spacing and typography
- Accessible color contrasts
- Modern shadows and borders
- Smooth animations and transitions

---

Built with ❤️ for modern car catalog management.
