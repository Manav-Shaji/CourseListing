# CourseListing

CourseListing is a course-catalog practice project built with React and Vite.
It uses Redux Toolkit, React Bootstrap, React Router, Formik, and Yup.

## Run the project

```bash
npm install
npm run dev
```

Open the local address printed by Vite. Check the project with:

```bash
npm run lint
npm run build
```

## Where to find things

| Location | Purpose |
| --- | --- |
| `src/main.jsx` | Starts React, loads Bootstrap styles, and provides Redux. |
| `src/App.jsx` | Connects course, details, cart, profile, and account routes; owns cart state. |
| `src/pages/` | Course details, cart, profile, and admin pages. |
| `src/components/` | Course cards, search, filters, sorting, wishlist, and cart parts. |
| `src/data/courses.js` | Starter course catalog. |
| `src/redux/` | Course, user, and theme state, plus the Redux store. |
| `src/App.css`, `src/index.css` | App and global styles. |

## How the app works

1. `src/main.jsx` makes the Redux store available to the app.
2. `src/App.jsx` connects URLs to pages and keeps the shared cart state.
3. Course and wishlist actions update Redux state; cart actions update the cart and save it in `localStorage`.
4. The Redux store saves the catalog, account-related state, wishlist, enrollment, and theme in `localStorage`.
5. Adding a course checks availability, enrollment, and whether it is already in the cart.

## React concepts to notice

- Components display course cards, page content, and cart items.
- Props pass course data and event handlers to child components.
- Redux shares the catalog, wishlist, and enrollment state.
- Array methods help display and select courses.
- React Router connects URLs to page components.

> Demo only: account information stored in this browser is not real security and must not be used for real accounts.
