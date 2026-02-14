# Earthly Liquids - Natural Cleaning Solutions Ecommerce Website

## 🌿 Project Overview

**Earthly Liquids** is a professional ecommerce website for a natural cleaning brand specializing in eco-friendly, non-toxic cleaning products. This is a full-featured case study project demonstrating a modern React-based ecommerce platform with complete shopping functionality, responsive design, and professional branding.

### Mission
To provide effective natural cleaning solutions that are safe for families and the environment, without compromising on cleaning power.

---

## 🎯 Website Purpose & Features

### Core Features
- **Product Catalog** - 12+ natural cleaning products across multiple categories
- **Shopping Cart** - Full cart management with add/remove/quantity control
- **Product Details** - Modal-based detailed product information with features
- **Checkout System** - Complete checkout flow with order confirmation
- **About Page** - Company mission, values, and founder story
- **Contact Page** - Contact information with founder's section and FAQ
- **Responsive Design** - Mobile-first design that works on all devices
- **Professional Branding** - Custom logo and consistent green color scheme

### Product Categories
- Cleaners (All-Purpose, Window, Kitchen)
- Laundry (Detergent, Fabric Softener, Stain Remover)
- Specialty (Bathroom Scrub, Floor Polish, Surface Disinfectant)
- Kitchen (Dish Soap)
- Accessories (Essential Oil Sets, Microfiber Cloths)

---

## 🛠️ Tech Stack

### Framework & Build Tools
- **React 19.1.1** - UI component library
- **Vite 7.1.2** - Fast build tool and dev server
- **JavaScript (ES6+)** - Core language

### State Management
- **React Context API** - Cart state management via `CartContext`
- **React Hooks** - `useState` for component state

### Styling
- **Custom CSS** - Pure CSS3 with no external UI libraries
- **CSS Grid & Flexbox** - Modern responsive layouts
- **CSS Variables** - Consistent theming and color management

### Important Note on UI Libraries
⚠️ **This project does NOT use Material UI or Bootstrap**. Instead, it features:
- **Custom CSS-only styling** - All components are built from scratch
- **Professional design system** - Custom color palette, typography, spacing
- **Lightweight approach** - No heavy UI framework dependencies
- **Full design control** - Every pixel is customized for the brand

---

##Screenshots
<img width="1481" height="755" alt="Screenshot 2026-02-14 143348" src="https://github.com/user-attachments/assets/5ae6551f-49e7-4b0e-9010-c406856aba86" />
<img width="1738" height="910" alt="Screenshot 2026-02-14 143408" src="https://github.com/user-attachments/assets/4cf38131-e8ec-429d-8640-4dc95c9a52be" />
<img width="1911" height="926" alt="Screenshot 2026-02-14 143206" src="https://github.com/user-attachments/assets/6183479f-b854-4d7b-8208-8fcf20d37f56" />
<img width="1918" height="923" alt="Screenshot 2026-02-14 143225" src="https://github.com/user-attachments/assets/943d702c-24ab-4f7e-8437-92ab3709a1aa" />


---

## 📁 Project Structure

```
earthly/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Header.jsx       # Navigation header with logo
│   │   ├── Footer.jsx       # Footer with links & contact info
│   │   └── ProductCard.jsx  # Individual product card component
│   │
│   ├── pages/               # Full page components
│   │   ├── Home.jsx         # Landing page with hero & featured products
│   │   ├── Products.jsx     # Product catalog with filters
│   │   ├── ProductDetail.jsx # Modal product details
│   │   ├── Cart.jsx         # Shopping cart & order summary
│   │   ├── Checkout.jsx     # Payment & shipping form
│   │   ├── About.jsx        # Company story & values
│   │   └── Contact.jsx      # Contact form & founder section
│   │
│   ├── context/
│   │   └── CartContext.jsx  # Global cart state management
│   │
│   ├── data/
│   │   └── products.js      # Product database (12 items)
│   │
│   ├── assets/              # Images & static files
│   │   ├── earthly-logo.svg # Brand logo
│   │   └── jj.jpeg          # Founder photo
│   │
│   ├── App.jsx              # Main app router & layout
│   ├── App.css              # Global styles
│   └── index.css            # Base styles
│
├── index.html               # HTML entry point
├── package.json             # Dependencies & scripts
├── vite.config.js          # Vite configuration
└── README.md               # This file
```

---

## 🎨 Custom CSS Components

All UI components are built with pure CSS3, featuring:

### Header Component
- Sticky navigation with brand logo
- Mobile hamburger menu
- Shopping cart indicator
- Responsive flexbox layout

### Product Card
- Product image (emoji-based for demo)
- Description & pricing
- Feature tags
- Add to cart button with hover effects

### Cart System
- Item quantity controls
- Price calculations
- Order summary sidebar
- Responsive table layout

### Forms
- Contact form with validation
- Checkout form with multi-step layout
- Clean input styling with focus states

### Color Scheme
- Primary Green: `#2d5a2d` (Forest Green)
- Secondary: `#1a3a1a` (Dark Green)
- Accent: `#a8d5a8` (Light Green)
- Backgrounds: `#f8f8f8` (Light Gray)

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd earthly

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Available Scripts
- `npm run dev` - Start Vite dev server (http://localhost:5173)
- `npm run build` - Create optimized production build
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint code quality checks

---

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Desktop**: Full-featured layout (768px+)
- **Tablet**: Adjusted grid and navigation
- **Mobile**: Single column layout, hamburger menu, optimized touch targets

---

## 💚 Key Features Highlight

### State Management
- **CartContext** provides centralized cart state
- Functions: `addToCart`, `removeFromCart`, `updateQuantity`, `getTotalPrice`
- Seamless integration across all pages

### Product Management
- 12 pre-populated products with categories
- Each product includes: name, price, description, features, category
- Easy to extend with new products

### User Experience
- Single Page Application (SPA) - No page reloads
- Smooth transitions and hover effects
- Modal dialogs for product details
- Success messages & validation feedback

---

## 👨‍💼 Founder Information

**Garvit Nama** - Founder & CEO
- Email: garvti.nama18@gmail.com
- Phone: 9024478355
- Location: 1212, GBP Road, Kharar, Punjab
- Award: Idea-a-thon Winner - Emerging Disruptors (₹10,000)

---

## 📝 Contact & Support

- **Email**: garvti.nama18@gmail.com
- **Phone**: 9024478355
- **Address**: 1212, GBP Road, Kharar, Punjab
- **Hours**: Mon-Fri 9am-5pm EST

---

## 📄 License

This project is part of a case study for the natural cleaning products industry.

---

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ React component architecture & composition
- ✅ State management with Context API
- ✅ Modern CSS3 (Grid, Flexbox, Variables)
- ✅ Responsive web design principles
- ✅ Full ecommerce workflow (browse → select → checkout)
- ✅ Professional UI/UX design without UI frameworks
- ✅ Vite build tools & optimization

---

**Built with ❤️ for Earthly Liquids - Making cleaning natural again.**
