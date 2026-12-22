# 🛍️ Zay Shop

A responsive e-commerce web application built with **React** and **Vite**.

Users can browse products, filter and sort them, view product details, manage their shopping cart and favorites, and complete checkout with form validation and discount coupons.

**This project was developed as my graduation project.**

<!-- Add your deployed project link here -->
<!-- **Live Demo:** https://your-project.vercel.app -->

## ✨ Features

- **Shop Page:** Browse products with category filtering, sorting (Featured, A–Z, Price), and pagination.
- **Quick Search:** Search for products directly from the navigation bar.
- **Product Details:** View product information, image gallery using Swiper, ratings, stock availability, and related products.
- **Shopping Cart:** Add, remove, and update product quantities with persistent cart data.
- **Favorites:** Save and manage favorite products using localStorage.
- **Checkout:** Complete checkout with form validation, discount coupons, and an order summary.
- **Order Confirmation:** Display a confirmation screen and save orders in localStorage.
- **Customer Reviews:** Dedicated page for customer reviews.
- **Home Page:** Banner carousel, featured products, and categories of the month.
- **About & Contact:** Dedicated About and Contact pages.
- **404 Page:** Custom not-found page.
- **Lazy Loading:** Lazy-loaded routes for improved loading performance.
- **Toast Notifications:** Instant feedback for cart and favorites actions.
- **Responsive Design:** Optimized for desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

| Area | Technologies |
|---|---|
| Framework | React 19, Vite |
| Routing | React Router 7 |
| Data Fetching | Axios |
| Cart Management | react-use-cart |
| UI & Styling | Bootstrap 5, Font Awesome |
| Image Gallery | Swiper |
| Pagination | react-paginate |
| Notifications | react-hot-toast |
| Scroll to Top | react-scroll-to-top |
| Tooling | ESLint, React Compiler |

## 🚀 Getting Started

### Prerequisites

- Node.js 18 or later
- npm

### Installation

Clone the repository:

```bash
git clone https://github.com/hebaelnahal18/final-project-instant.git
```

Navigate to the project directory:

```bash
cd final-project-instant
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided in your terminal (usually `http://localhost:5173`).

### Environment Variables

The project reads the API base URL from the `.env` file in the project root, which is already included in this repository so the project runs without extra setup:

```env
VITE_API_URL=https://dummyjson.com
```

The project uses DummyJSON as its public API data source. This file contains only a public URL and no private credentials.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## 📡 Data Source

Product data, categories, and reviews are fetched from the free [DummyJSON API](https://dummyjson.com).

The shopping cart, favorites, and orders are stored in the browser using `localStorage`.

**Note:** This project does not use a custom backend or database.

## 📁 Project Structure

```text
src/
├── About/        About page sections
├── Components/   Reusable components
├── Contact/      Contact page sections
├── Data/         Axios instance and API configuration
├── Hooks/        Context providers and custom hooks
├── Home/         Banner, featured products, categories
├── Layout/       Navbar, top bar, and footer
├── Pages/        Main application pages
├── Products/     Product details and image gallery
└── Styles/       Page-specific CSS files
```

## 📝 Notes

- **Payment:** Checkout is for demonstration purposes only. No real payments are processed, and no card information is collected.
- **Discount Coupons:** Coupons are validated on the client side for demonstration purposes. Try `ENG` or `HEBA` at checkout.
- **Storage:** Cart, favorites, and order data are stored locally in the browser.

## 🙏 Credits

- **UI Template:** [Zay Shop eCommerce](https://templatemo.com/tm-559-zay-shop) by [TemplateMo](https://templatemo.com).
- **Product Data:** [DummyJSON](https://dummyjson.com).

## 👩‍💻 Author

**Heba Elnahal**

- GitHub: [@hebaelnahal18](https://github.com/hebaelnahal18)