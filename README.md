# Osumare Real Estate Landing Page

**Live:** https://osumare-landing-page-teal.vercel.app

A responsive landing page built with React and Vite, based on a Figma design.

## Setup

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build in `dist` |
| `npm run preview` | Serve the production build |
| `npm run lint` | Check the code with ESLint |

## Folder structure

```text
src/
  assets/            Images
  components/        One component and one CSS file per section or shared part
  data/content.js    All page text and lists
  data/images.js     Finds images in src/assets by file name
  styles/            Fonts, design tokens and global styles
  App.jsx            Section order
```

## Images

Images are in `src/assets` and are found by file name. To replace one, save the new file under the same name (WebP, PNG, JPG or SVG) and delete the old file. No code change is needed. If a file is missing, a grey box is shown in its place.

| Images | Source |
|---|---|
| `hero-background` | Exported from Figma |
| `logo` | Osumare website |
| `insights-expert`, `property-path-house`, `testimonial-photo`, `testimonial-avatar`, all `feature-*` and `expertise-*` files | Cropped from screenshots of the Figma design, so slightly softer than a direct export |
| `hero-house`, `mastery-arrow` | Demo illustrations drawn for this project in the style of the design. They are not the original Figma artwork. |

## Responsive approach

The Figma file has a desktop frame only, so the smaller layouts are my own design choices.

| Width | Changes |
|---|---|
| Above 1024px | Desktop layout, 1280px content width |
| 1024px and below | Services in 2 columns, smaller headings and spacing |
| 768px and below | Two-column sections stack with the image first; insight cards move below the panel |
| 480px and below | One column, 30px main heading, full-width buttons up to 408px |

Font sizes and spacing are CSS variables, so most breakpoint changes are in `src/styles/variables.css`.

## Performance

- Fonts are self-hosted, and only the Latin files that are used are loaded. The three fonts in the hero are preloaded to avoid text jumps.
- Hero images and the logo load first. All other images use `loading="lazy"`.
- Every image has a width and height, which prevents layout shift.
- `React.lazy` is not used. The page is small, and splitting it could cause layout jumps when a menu link scrolls to a section that has not loaded.

## Accessibility

- Semantic landmarks, one `h1`, ordered headings and a skip link
- Labelled form fields, with errors linked by `aria-describedby` and focus moved to the first invalid field
- FAQ built with buttons that use `aria-expanded` and `aria-controls`
- Visible focus styles and support for `prefers-reduced-motion`
- White text on the design's `#0078FF` has a contrast of about 4.1:1, below the 4.5:1 required for small text. Medium buttons and the open FAQ row use `#006FEB` instead. The large buttons keep `#0078FF` because their 24px bold text counts as large text.

## Design notes

These details look unusual but are kept as they appear in Figma:

- The same FAQ question, numbered 3, appears in all three rows.
- The testimonials heading says "Pharma Partners" on a real estate page.
- Some service cards mention "Automotive".
- The Email field placeholder says "Enter your Total No of Vehicles:".
- "Mobile-First Success:" ends with a colon.

Other notes:

- The design has one testimonial, so the arrow buttons are disabled. The play button is decorative because there is no video.
- The form has no backend. It validates the fields and shows a message, but sends nothing.
- Icons come from the Remix Icon set in `react-icons`, which closely matches the Figma icons.
- Input borders and placeholder text are darker than in the design, for better contrast.
- "Blog" and "Career" in the footer have no page to link to. The X, YouTube and Pinterest icons link to each platform's home page because the company's profile addresses are not known.

## AI usage

Claude, an AI assistant by Anthropic, was used to write the code and documentation in this project, and to test the page.
