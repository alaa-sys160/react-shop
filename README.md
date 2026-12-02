# React Shop

A small shopping app built with React, Redux Toolkit, React Router and Vite.

## Concepts used
- JSX, reusable components (Navbar, ProductCard, CartItem, CheckoutForm) and props
- useState, useEffect, useContext (dark mode theme)
- Redux Toolkit for the shopping cart (persisted in localStorage)
- React Router: `/`, `/products`, `/cart`, and a 404 page
- Data from https://fakestoreapi.com/products
- `.map()` lists, onClick/onChange events, conditional rendering, a checkout form
- Responsive CSS

## Run locally
```
npm install
npm run dev
```

## Deploy to Netlify
Build command `npm run build`, publish directory `dist` (set in `netlify.toml`).
`public/_redirects` makes React Router routes work after a refresh.
