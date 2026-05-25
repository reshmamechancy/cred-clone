# CRED Clone — React Frontend Task

Replicating the CRED website. Dark theme, NeoPOP buttons, premium feel.
This was a fun one — spent a good chunk of time getting the shadows right
on the buttons.

## Setup

```bash
npm install
npm run dev
```

Runs on http://localhost:5173 by default.

## Stack
- React 18 + Vite (CRA was taking forever to boot, switched to Vite)
- Tailwind CSS for styling
- Framer Motion for the scroll animations
- React Icons (lucide would also work, kept it simple)

## Project layout

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    About.jsx
    Features.jsx
    NeoPop.jsx
    Testimonials.jsx
    Security.jsx
    Footer.jsx
  data/
    features.js      -> feature list moved here, was getting messy in the component
  App.jsx
  main.jsx
  index.css          -> tailwind + custom neopop button styles
```

## Notes to self

- The NeoPOP button needs a black border + bottom-right offset shadow. Without
  the border it just looks like a regular button with a drop shadow.
- whileInView animations need `viewport={{ once: true }}` otherwise they
  re-trigger every scroll and feel jittery.
- Counter animation — first tried setInterval, looked janky. Switched to
  requestAnimationFrame with an easeOut curve, much smoother.
- Tailwind's `backdrop-blur-xl` doesn't work on Safari < 14 but skipping
  fallback for now.

## TODO (if time permits)
- Add Lenis / Locomotive smooth scroll
- Replace counter component with a tested library if I add more of them
- Actual product images instead of gradient cards in NeoPop section
- Lighthouse audit, currently haven't checked perf

## Build

```bash
npm run build
```

Output in `dist/`. Drop on Netlify or push to Vercel.
