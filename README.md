# Sana – React Template

React 18 + Vite port of the **Sana Creative Multipurpose HTML5 Template** (FlaTheme).
All 34 HTML pages (17 layouts × light/dark) are now 17 React pages that share one
theme switcher.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in /dist
npm run preview   # serve the build locally
```

## Routes

| Page | Route | Original file |
|---|---|---|
| Home – Agency | `/` | index-agency-*.html |
| Home – Business | `/home/business` | index-business-*.html |
| Home – Corporate | `/home/corporate` | index-corporate-*.html |
| Home – Marketing | `/home/marketing` | index-marketing-*.html |
| Home – Portfolio | `/home/portfolio` | index-portfolio-*.html |
| Home – Startup | `/home/startup` | index-startup-*.html |
| About Us | `/about-us` | pages/about-us-*.html |
| Services | `/services` | pages/services-*.html |
| Pricing | `/pricing` | pages/pricing-*.html |
| Team | `/team` | pages/team-*.html |
| Contact | `/contact` | pages/contact-*.html |
| 404 | `/404` and any unknown URL | pages/404-*.html |
| Blog list (sidebar) | `/blog/list-sidebar` | blog/blog-list-sidebar-*.html |
| Blog list (fullwidth) | `/blog/list-fullwidth` | blog/blog-list-fullwidth-*.html |
| Blog single | `/blog/single` | blog/blog-single-*.html |
| Portfolio list | `/portfolio/list` | portfolio/portfolio-list-*.html |
| Portfolio single | `/portfolio/single` | portfolio/portfolio-single-*.html |

## KPRS pages

| Page | Route | Source on kprs.in |
|---|---|---|
| Home | `/` | index.php |
| About us | `/about-us` | about.php |
| Infrastructure & Facility | `/infrastructure` | infrastructure.php |
| Certificates | `/certificates` | certificate.php |
| Power / Furnace Duty / Dry Type / Distribution Transformer | `/power-transformer`, `/furnace-duty-transformer`, `/dry-type-transformer`, `/distribution-transformer` | power / furnace / dry / distribution.php |
| Standard and Guidelines | `/standards-and-guidelines` | guidelines.php |
| Process · Services · Clients | `/process`, `/services`, `/clients` | process / services / clients.php |
| Product Gallery · Events | `/gallery`, `/events` | gallery / events.php |
| Contact us · Careers | `/contact`, `/careers` | contact / careers.php |

Content for the newer pages lives in `src/data/morePages.js`. Certificate, gallery, event and some
product photos are still loaded from kprs.in (see `kp()` in that file) – copy them into
`src/assets/images/kprs/` before the old site goes offline.

## Light / dark theme

The original shipped a `-light` and a `-dark` copy of every page. Here the theme is
global state (`src/context/ThemeContext.jsx`):

* the sun/moon button in the header toggles it (the choice is saved in localStorage)
* `?theme=light` or `?theme=dark` in the URL forces it (handy for demos)
* the default is set in `src/config/site.js` (`defaultTheme`)

Inside a component: `const { isLight, toggleTheme } = useTheme();`

## Project structure

```
src/
├── App.jsx                  Providers + router
├── routes.jsx               All routes (lazy-loaded pages, page titles)
├── config/site.js           Brand name, contact details, default theme, form endpoint
├── context/ThemeContext.jsx Light/dark theme
├── layouts/MainLayout.jsx   Header, footer, preloader, scroll-to-top, background lines
├── components/
│   ├── layout/              Header (dropdown/sub-dropdown nav), Footer, ThemeSwitcher, ScrollToTop, Preloader, BgLines
│   ├── ui/                  Slider (Swiper), Counter, ProgressBar, Accordion, Lightbox, PortfolioGrid,
│   │                        GoogleMap, ContactForm, SmartLink
│   ├── cards/               PortfolioBox, BlogPostBox, TeamBox, TestimonialBox, PricingBox,
│   │                        ClientBox, OrderBox, ProgressBox, AwardBox
│   └── sections/            Sections reused by several pages (Clients, Pricing, Team, Testimonial…)
├── pages/                   One file per page; page-only sections are defined inside it
├── data/                    Content as JS arrays (projects, posts, team, pricing, faqs…) + navigation
├── hooks/                   useInView, useScrollCue, useDocumentTitle
├── assets/
│   ├── images/              Images + index.js registry (import { col2 } from '@/assets/images')
│   └── scss/                Original Sana SCSS source (edit helpers/_variables.scss for colors/fonts)
└── styles/                  main.scss (vendor + theme imports) and React-specific additions
```

**Editing content:** most repeated content (projects, blog posts, team members,
testimonials, pricing plans, client logos, FAQs, services) lives in `src/data/*.js`.
Pages render it with `.map()`, so you can add or remove items there.
**Menu:** `src/data/navigation.js`.

## jQuery plugins replaced

| Original (functions.js) | React version |
|---|---|
| Swiper sliders | `swiper/react` via `<Slider variant="portfolio|blog|clients|testimonial">` (same settings) |
| MixItUp filter | `<PortfolioGrid>` (state-based filtering) |
| Magnific Popup | `<LightboxProvider>`, `<LightboxLink>`, `<LightboxBox>` (same `.mfp-*` styles) |
| jQuery appear counters / progress bars | `<Counter>` and `<ProgressBar>` (IntersectionObserver) |
| Accordion script | `<Accordion items defaultActive singleOpen>` |
| scrollCue.js | `useScrollCue` hook – `data-cue="fadeIn"` etc. still works on any element |
| GMaps.js (needed an API key) | `<GoogleMap latitude longitude>` – embed iframe, no key needed |
| jQuery AJAX contact form | `<ContactForm>` (fetch POST, same validation and success/error messages) |
| Preloader, header menu, scroll-to-top, bg images | React components / inline styles |

jQuery and Bootstrap JS are no longer used. The Bootstrap CSS, Bootstrap Icons
and Font Awesome are installed from npm.

## Contact form

The form posts to `site.contactFormEndpoint` (default `/assets/php/contact-form.php`).
The original PHP script is in `public/assets/php/contact-form.php`, so it is copied
into `dist/` on build. Set your e-mail address in it and host the site on a PHP
server, or point the endpoint at any other form backend (Formspree, a serverless
function…).

## Deploying

This is a single-page app with client-side routing. Configure your host to serve
`index.html` for unknown paths (Netlify: `_redirects` → `/* /index.html 200`;
Vercel: a rewrite; Apache: `FallbackResource /index.html`). To deploy to a sub-folder,
set `base` in `vite.config.js`; the router picks it up automatically.
