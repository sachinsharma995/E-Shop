# ecommerce-app

This is a starter React + Vite e-commerce app scaffold with Tailwind CSS and Firebase placeholders.

Quick start

1. Install dependencies:

```bash
npm install
```

2. Start dev server:

```bash
npm run dev
```

Firebase setup

1. Create a Firebase project at https://console.firebase.google.com/
2. Enable Authentication providers (Google, Email/Password) in the Authentication panel.
3. Create a Firestore database to store products, users and orders (optional for initial demo).
4. Replace the placeholders in `src/firebase/firebaseConfig.js` with your config values from Firebase console.

Notes

- This project uses local dummy product data in `src/data/products.js` by default.
- To use Firestore for products, replace the data fetch in `ProductsContext.jsx` with Firestore queries.
