# Maxsales F&B Wholesalers CMS

A modern wholesale website and content management system (CMS) built with **Next.js 16**, **Supabase**, **TypeScript**, and **Tailwind CSS**.

The project was developed to provide a complete digital solution for wholesalers to manage products, categories, company information, and website content through an integrated admin dashboard.

---

## Live Demo

> Coming Soon

*(The live website will be deployed on Vercel.)*

---

## Screenshots

### Home Page

> *(Add screenshot after deployment)*

### Product Catalogue

> *(Add screenshot after deployment)*

### Product Details

> *(Add screenshot after deployment)*

### Admin Dashboard

> *(Add screenshot after deployment)*

### Settings Management

> *(Add screenshot after deployment)*

---

# Features

## Public Website

- Responsive homepage
- Dynamic hero banner
- Featured products
- Featured categories
- Product catalogue
- Product detail page
- Product search
- Category filtering
- Product sorting
- Contact page
- Responsive design for desktop, tablet and mobile

---

## Admin Dashboard

### Product Management

- Create product
- Edit product
- Soft delete product
- Restore hidden product
- Product image upload
- Auto product slug generation
- Auto product code generation
- Featured product management
- Product status management

### Category Management

- Create category
- Edit category
- Soft delete category
- Restore category
- Category image upload

### Website Settings

- Company information
- Company logo
- Hero banner
- Phone number
- WhatsApp
- Email
- Address
- Facebook
- Instagram
- Google Maps URL

---

## Dashboard

- Total products
- Total categories
- Featured products
- Hidden products
- Products by category
- Recent products
- Empty state handling

---

## SEO

- Dynamic metadata
- Dynamic product metadata
- Open Graph support
- Twitter Card support
- robots.txt
- sitemap.xml
- Browser title optimisation

---

## Performance

- Next.js Image Optimization
- Lazy loading
- Largest Contentful Paint optimisation
- Server Components
- App Router architecture

---

# Tech Stack

| Technology | Description |
|------------|-------------|
| Next.js 16 | React Framework |
| TypeScript | Type Safety |
| Tailwind CSS | Styling |
| Supabase | Backend as a Service |
| PostgreSQL | Database |
| Supabase Storage | Image Storage |
| Vercel | Deployment |

---

# Folder Structure

```
app/
│
├── (website)
│   ├── about
│   ├── contact
│   ├── products
│   ├── page.tsx
│   └── layout.tsx
│
├── admin
│   ├── products
│   ├── categories
│   ├── settings
│   ├── layout.tsx
│   └── page.tsx
│
actions/
│
components/
│
lib/
```

---

# Getting Started

## Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/whs-wholesaler.git

cd whs-wholesaler
```

---

## Install Dependencies

```bash
npm install
```

---

## Environment Variables

Create a `.env.local` file.

```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL

NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_ANON_KEY
```

---

## Run Development Server

```bash
npm run dev
```

Visit

```
http://localhost:3000
```

---

## Production Build

```bash
npm run build
```

---

# Deployment

The project is configured for deployment using **Vercel**.

Simply connect the GitHub repository and configure the required environment variables.

---

# Project Highlights

- Full-stack CMS built using Next.js App Router
- Authentication protected admin panel
- Complete CRUD operations
- Dynamic SEO implementation
- Image upload using Supabase Storage
- Soft delete functionality
- Responsive UI
- Production-ready architecture

---

# Future Improvements

- Inquiry Management
- Brand Management
- Pagination
- Product Analytics
- Customer Management
- Multi-language Support
- Dark Mode
- Email Notification

---

# Author

**Justin Khor**

Bachelor of Data Science Student

Developed as a portfolio project to demonstrate modern full-stack web development using Next.js and Supabase.

---

# License

This project is intended for educational and portfolio purposes.