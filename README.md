# WebLoom® — Digital Studio

A responsive, multi-page React starter for a premium website design, development and branding studio. The visual direction is minimal luxury editorial: deep black, emerald, soft silver, oversized typography, restrained layouts and cinematic motion.

## Included

- React 18 + Vite
- React Router pages: Home, About, Services, Portfolio, Contact
- Reusable project detail route (`/work/:slug`)
- Three.js emerald object with pointer response and GSAP scroll-linked rotation
- GSAP + ScrollTrigger reveal, parallax and pinned horizontal portfolio section
- Lenis smooth scrolling
- Cinematic preloader / logo reveal
- Magnetic CTA wrapper component
- Custom cursor for fine-pointer devices
- Responsive layouts and reduced-motion fallback
- Contact form with validation and `mailto:` fallback
- Editable sample project data

## Requirements

- Node.js 18.18+ (Node 20 LTS recommended)
- npm

## Install and run

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

For Windows PowerShell, if the `npm` PowerShell script is blocked by execution policy, use:

```powershell
npm.cmd install
npm.cmd run dev
```

## Production build

```bash
npm run build
npm run preview
```

The optimized site is generated in `dist/`. Deploy that folder to a static host such as Netlify, Vercel, Cloudflare Pages or your preferred hosting provider. Configure the host to serve `index.html` as the fallback for client-side routes.

## Customize your brand

### 1. Studio details
- Update the page title, description and font imports in `index.html`.
- Replace the sample email `hello@webloom.studio` in `src/App.jsx` with your real contact email.
- Update social links in the `Footer` and `Contact` components.

### 2. Projects
Edit `src/data/projects.js`. Each project supports:
- `slug` — URL segment used at `/work/:slug`
- `name`, `type`, `year`, `description`, `services`
- `tone` — `sage`, `silver` or `olive` visual treatment

Replace the abstract CSS artwork in `src/components/ProjectCard.jsx` and the project detail hero with real photography, video or bespoke art direction when assets are ready.

### 3. Colors and typography
The design tokens are at the top of `src/styles.css` in `:root`. The current palette uses:
- Background: `#080a09`
- Panel: `#101411`
- Main text: `#e7e9e5`
- Emerald: `#0d7c55`
- Silver: `#b8c0ba`

### 4. 3D object
`src/components/EmeraldScene.jsx` contains the Three.js scene. Adjust geometry, physical material properties, lighting and camera position there. The object uses a faceted icosahedron by default to keep the project self-contained and avoid external 3D asset dependencies.

### 5. Motion
`useMotion()` in `src/App.jsx` sets up Lenis, GSAP reveals, parallax and the horizontal work section. Keep animations purposeful and test on mid-range mobile devices. The project respects `prefers-reduced-motion`.

### 6. Contact form — important before launch
The included form validates fields and opens the visitor's default email application with a pre-filled enquiry. It does **not** store or send submissions by itself. For a production launch, connect it to a form backend such as Formspree, Basin, a serverless function, or your own API. Add spam protection and a privacy notice appropriate to your jurisdiction.

## Production checklist

- [ ] Replace sample copy and concept projects with approved WebLoom content.
- [ ] Add real project images/video and descriptive alt text.
- [ ] Replace email and social URLs.
- [ ] Connect the contact form to a real submission endpoint.
- [ ] Add favicon, Open Graph image and social metadata.
- [ ] Add analytics only with appropriate consent and privacy disclosures.
- [ ] Test keyboard navigation, contrast, form errors and reduced-motion mode.
- [ ] Test route refreshes on your chosen hosting provider.
- [ ] Run `npm run build` and inspect the output before deployment.

## Notes

This is a complete, editable front-end starter rather than a finished agency deployment. Sample project names and case-study text are placeholders. The 3D gem and project artwork are generated in code, so no stock image licensing or external 3D downloads are required.