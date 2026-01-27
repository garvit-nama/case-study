# UI Components & Styling Documentation

## 📌 Important Note: Custom CSS Only

This project **DOES NOT** use Material UI or Bootstrap. All components are built with **pure custom CSS** providing complete design control and a lightweight approach.

---

## 🎯 Design Philosophy

- **Custom CSS-only** - No external UI framework dependencies
- **Lightweight** - No bloated libraries, optimized bundle size
- **Brand control** - 100% customization for the Earthly Liquids brand
- **Modern techniques** - CSS Grid, Flexbox, CSS Variables, and animations
- **Responsive** - Mobile-first approach for all screen sizes
- **Accessible** - Semantic HTML and proper ARIA attributes

---

## 🏗️ Component Structure

### Component Architecture

```
src/
├── components/                 # Reusable UI components
│   ├── Header.jsx             # Top navigation component
│   ├── Header.css             # Header styling
│   ├── Footer.jsx             # Footer component
│   ├── Footer.css             # Footer styling
│   ├── ProductCard.jsx        # Individual product card
│   └── ProductCard.css        # Product card styling
│
├── pages/                      # Full page components
│   ├── Home.jsx               # Landing page
│   ├── Home.css               # Home page styles
│   ├── Products.jsx           # Product catalog
│   ├── Products.css           # Catalog styles
│   ├── ProductDetail.jsx      # Modal product details
│   ├── ProductDetail.css      # Detail modal styles
│   ├── Cart.jsx               # Shopping cart
│   ├── Cart.css               # Cart styles
│   ├── Checkout.jsx           # Checkout form
│   ├── Checkout.css           # Checkout styles
│   ├── About.jsx              # About page
│   ├── About.css              # About page styles
│   ├── Contact.jsx            # Contact page
│   └── Contact.css            # Contact page styles
```

---

## 🎨 Custom Components Details

### 1. Header Component (`Header.jsx` / `Header.css`)

**Features:**
- Responsive navigation bar
- Logo with company branding
- Cart icon with item count badge
- Mobile hamburger menu
- Active page indicator
- Smooth transitions

**Key CSS Classes:**
- `.header` - Main header container
- `.header-container` - Content wrapper
- `.logo` - Logo section with cursor pointer
- `.logo-image` - SVG logo styling
- `.nav-menu` - Navigation menu list
- `.nav-item` - Individual navigation links
- `.nav-item.active` - Active page indicator
- `.cart-icon` - Cart link styling
- `.cart-badge` - Item count badge
- `.menu-toggle` - Mobile hamburger button

**Responsive Breakpoints:**
- Desktop (1024px+) - Full horizontal menu
- Tablet/Mobile (<1024px) - Hamburger menu

---

### 2. Footer Component (`Footer.jsx` / `Footer.css`)

**Features:**
- Multi-column layout
- Quick links section
- Company information
- Social media links
- Newsletter subscription (placeholder)
- Copyright notice

**Key CSS Classes:**
- `.footer` - Main footer container
- `.footer-container` - Content wrapper
- `.footer-section` - Column sections
- `.footer-section h3` - Section headings
- `.footer-links` - Link lists
- `.footer-links a` - Footer links with hover effects
- `.social-links` - Social media icon container
- `.newsletter-form` - Newsletter subscription form
- `.newsletter-input` - Email input field
- `.newsletter-btn` - Subscribe button

**Design Elements:**
- Green gradient background matching brand
- White text for contrast
- Hover effects on links
- Mobile responsive grid

---

### 3. ProductCard Component (`ProductCard.jsx` / `ProductCard.css`)

**Features:**
- Individual product display
- Product image with emoji icon
- Product name and category
- Price display
- Add to cart button
- Quick view button
- Hover animations

**Key CSS Classes:**
- `.product-card` - Card container
- `.product-image` - Image/icon section
- `.product-info` - Text content section
- `.product-name` - Product title
- `.product-category` - Category label
- `.product-price` - Price display
- `.product-actions` - Button container
- `.btn-add-cart` - Add to cart button
- `.btn-quick-view` - Quick view button
- `.product-card:hover` - Hover state with shadow and scale

**Animations:**
- Card lift on hover (transform: translateY)
- Shadow depth increase
- Button scale on hover

---

## 📄 Page Component Styling

### Home Page (`Home.jsx` / `Home.css`)

**Sections:**
- Hero banner with gradient background
- Feature highlights (quality, eco-friendly, effective)
- Featured products grid
- Call-to-action sections
- Statistics section

**Key CSS Classes:**
- `.home-hero` - Hero section with gradient
- `.hero-content` - Hero text content
- `.features-section` - Feature cards grid
- `.feature-card` - Individual feature card
- `.products-section` - Featured products display
- `.cta-section` - Call-to-action section
- `.stats-section` - Statistics display

---

### Products Page (`Products.jsx` / `Products.css`)

**Features:**
- Product catalog with filtering
- Sidebar with search and category filters
- Price range display
- Product grid layout
- Results counter
- No products message when filtered

**Key CSS Classes:**
- `.products-page` - Page container
- `.products-header` - Page title section
- `.products-container` - Main content wrapper
- `.sidebar` - Filter sidebar
- `.filter-section` - Filter group
- `.search-input` - Search field
- `.category-list` - Category checkboxes
- `.category-item` - Category label
- `.products-main` - Products display area
- `.products-grid` - Grid layout for products
- `.products-count` - Result counter

**Layout:**
- Desktop: Two-column (sidebar + products)
- Mobile: Single column, stacked filters

---

### Product Detail Modal (`ProductDetail.jsx` / `ProductDetail.css`)

**Features:**
- Modal overlay for product details
- Product image display
- Detailed description
- Features list
- Price and quantity selector
- Add to cart button
- Close button

**Key CSS Classes:**
- `.modal-overlay` - Backdrop with opacity
- `.modal-content` - Modal container
- `.close-btn` - Close button
- `.product-detail-container` - Content wrapper
- `.detail-image` - Product image section
- `.detail-info` - Product information
- `.detail-header` - Name and category
- `.detail-category` - Category badge
- `.detail-price` - Price display
- `.detail-description` - Description text
- `.detail-features` - Features list
- `.feature-item` - Individual feature
- `.quantity-selector` - Quantity controls
- `.quantity-btn` - Plus/minus buttons
- `.quantity-input` - Quantity display

**Modal Behavior:**
- Click overlay to close
- Prevent bubble propagation on modal
- Smooth animations

---

### Shopping Cart (`Cart.jsx` / `Cart.css`)

**Features:**
- Cart items list
- Item quantity controls
- Remove item button
- Subtotal calculation
- Tax calculation
- Total with shipping
- Continue shopping button
- Checkout button
- Empty cart message

**Key CSS Classes:**
- `.cart-page` - Page container
- `.cart-container` - Content wrapper
- `.cart-items` - Items list section
- `.cart-item` - Individual item row
- `.item-image` - Product image
- `.item-details` - Item information
- `.item-quantity-control` - Quantity buttons
- `.item-remove` - Remove button
- `.cart-summary` - Summary box
- `.summary-row` - Summary line item
- `.summary-total` - Total line
- `.empty-cart` - Empty state message
- `.btn-continue-shopping` - Continue button
- `.btn-checkout` - Checkout button

**Styling:**
- Clean list layout
- Border separators
- Right-aligned totals
- Button state management

---

### Checkout Page (`Checkout.jsx` / `Checkout.css`)

**Features:**
- Shipping information form
- Billing information form
- Payment method selection
- Order summary review
- Submit button
- Success message display

**Key CSS Classes:**
- `.checkout-page` - Page container
- `.checkout-container` - Content wrapper
- `.checkout-header` - Page title
- `.form-section` - Form group section
- `.form-section h2` - Section heading
- `.form-row` - Form row with two columns
- `.form-group` - Individual form field
- `.form-group label` - Field label
- `.form-group input` - Text input styling
- `.form-group select` - Dropdown styling
- `.form-group textarea` - Textarea styling
- `.payment-options` - Payment method list
- `.payment-option` - Radio button option
- `.order-summary` - Summary section
- `.summary-item` - Summary line item
- `.summary-total` - Grand total
- `.btn-submit` - Submit button
- `.success-message` - Success notification

**Responsive:**
- Desktop: Two-column form layout
- Mobile: Single-column stacked layout

---

### About Page (`About.jsx` / `About.css`)

**Sections:**
- Hero banner
- Company mission and story
- Values and principles
- Team/founder section
- Statistics section
- FAQ section
- Call-to-action

**Key CSS Classes:**
- `.about-page` - Page container
- `.about-hero` - Hero section
- `.about-container` - Content wrapper
- `.about-section` - Content section with image
- `.about-section.reverse` - Reversed layout for alternating sections
- `.section-content` - Text content area
- `.section-image` - Image/icon area
- `.stats` - Statistics container
- `.stats-grid` - Stats grid layout
- `.stat` - Individual statistic
- `.stat-number` - Number display
- `.stat-label` - Label text
- `.team-section` - Team/values section
- `.values-grid` - Values grid layout
- `.value` - Individual value card
- `.value-icon` - Icon display
- `.value h3` - Value name
- `.value p` - Value description
- `.faq-section` - FAQ container
- `.faq-grid` - FAQ grid layout
- `.faq-item` - Individual FAQ item
- `.faq-item h3` - Question heading
- `.faq-item p` - Answer text
- `.cta-section` - Call-to-action section

---

### Contact Page (`Contact.jsx` / `Contact.css`)

**Features:**
- Contact hero section
- Contact information cards (email, phone, address)
- Contact form
- Founder section
- Hover animations on cards

**Key CSS Classes:**
- `.contact-page` - Page container
- `.contact-hero` - Hero section
- `.contact-container` - Content wrapper
- `.contact-info` - Info cards grid
- `.info-card` - Individual info card
- `.info-icon` - Icon display
- `.info-card h3` - Card title
- `.info-card p` - Card text
- `.contact-form` - Form container
- `.contact-form h2` - Form title
- `.form-group` - Form field
- `.form-group label` - Field label
- `.form-group input` - Input field
- `.form-group textarea` - Textarea field
- `.btn-submit` - Submit button
- `.success-message` - Success notification

**Styling:**
- Grid layout for info cards
- Card hover animations
- Form validation styling
- Responsive design

---

## 🎨 Global Styling

### Color Scheme (`index.css` / `App.css`)

**Primary Colors:**
- **Main Green:** `#2d5a2d` - Brand primary color
- **Dark Green:** `#1a3a1a` - Brand dark shade
- **Light Green:** `#a8d5a8` - Brand light shade
- **Background:** `#f5f5f5` - Light gray background
- **Text:** `#333` - Dark text
- **Light Text:** `#555` - Medium gray text
- **Light Gray:** `#ddd` - Border color

**Gradients:**
- Hero gradient: `linear-gradient(135deg, #2d5a2d 0%, #1a3a1a 100%)`
- Card hover shadows: `rgba(0, 0, 0, 0.1)`

### Typography

- **Font Family:** System fonts (sans-serif)
- **Heading sizes:** 2.5rem (h1), 2rem (h2), 1.5rem (h3), 1.1rem (h4)
- **Body text:** 1rem base, 0.95rem for labels and small text
- **Font weights:** 400 (normal), 600 (labels), 700 (buttons/strong)

### Spacing System

- **Base unit:** 0.5rem
- **Common values:** 1rem, 1.5rem, 2rem, 3rem, 4rem
- **Gaps in grids:** 1.5rem, 2rem, 3rem

### Responsive Breakpoints

```css
/* Desktop */
/* max-width: 1200px+ */

/* Tablet */
@media (max-width: 1024px) {
  /* Tablet adjustments */
}

/* Mobile */
@media (max-width: 768px) {
  /* Mobile adjustments */
  /* Single column layouts */
  /* Smaller font sizes */
  /* Touch-friendly buttons */
}
```

---

## 📦 CSS Features Used

### Modern CSS Techniques

1. **CSS Grid**
   - Multi-column layouts
   - Auto-fit responsive grids
   - Grid gap spacing

2. **Flexbox**
   - Navigation bars
   - Form layouts
   - Card components
   - Alignment and spacing

3. **CSS Variables** (in select files)
   - Color consistency
   - Easy theme updates
   - Dynamic values

4. **Transitions & Animations**
   - Smooth hover effects
   - Transform animations
   - Box-shadow depth changes
   - Button state transitions

5. **Box Model**
   - Box-sizing: border-box
   - Padding and margin controls
   - Border styling

6. **Pseudo-classes**
   - `:hover` - Interactive states
   - `:active` - Button press states
   - `:focus` - Form input focus states
   - `:not()` - Negation selectors

7. **Media Queries**
   - Responsive design
   - Mobile-first approach
   - Breakpoint management

---

## 🔄 Component Reusability

### Shared CSS Patterns

**Buttons:**
- Primary buttons: `.btn-primary`, `.btn-submit`, `.btn-checkout`
- Secondary buttons: `.btn-secondary`, `.btn-quick-view`
- Danger buttons: `.btn-remove`, `.item-remove`

**Cards:**
- Product cards: `.product-card`
- Info cards: `.info-card`
- Value cards: `.value`
- Feature cards: `.feature-card`

**Forms:**
- Input fields: `.form-group input`
- Textarea fields: `.form-group textarea`
- Labels: `.form-group label`
- Focus states: `:focus` pseudo-class

**Layout Containers:**
- Page containers: `.{page}-page`
- Content wrappers: `.{page}-container`
- Sections: `.{section}-section`
- Grids: `.{item}-grid`

---

## ✨ Key Design Principles

1. **Consistency** - Same styling patterns across all pages
2. **Simplicity** - Clean, minimal designs without clutter
3. **Accessibility** - Sufficient color contrast, readable fonts
4. **Performance** - No external dependencies, fast loading
5. **Maintainability** - Well-organized CSS with clear naming
6. **Scalability** - Easy to add new components and pages

---

## 🚀 Performance Benefits

### Why Custom CSS?

✅ **Smaller Bundle Size** - No framework overhead
✅ **Faster Load Times** - Pure CSS, no JavaScript parsing for UI
✅ **Better Control** - Every style is explicitly defined
✅ **Brand Consistency** - Complete design ownership
✅ **Easy Maintenance** - Clear CSS without framework conventions
✅ **Learning Resource** - Great for understanding CSS best practices

---

## 🔗 Related Files

- Global styles: [`App.css`](src/App.css), [`index.css`](src/index.css)
- Component styles: Each component has its own `.css` file
- Configuration: [`vite.config.js`](vite.config.js)
- Dependencies: [`package.json`](package.json)

---

## 📝 Notes

- All colors are hex values for consistency
- All animations use `transition: all 0.3s ease` for consistency
- Media queries follow a mobile-first approach
- Box shadows use rgba(0, 0, 0, 0.05) to 0.1 for subtle depth
- Border radius is 6px for inputs, 12px for cards

---

**Last Updated:** January 2026
**Project:** Earthly Liquids - Natural Cleaning Solutions
**Version:** 1.0.0
