# Performance & Accessibility Optimization Plan

## 1. Performance (Score: 79 -> 90+)

### A. Image Optimization (Critical)
The biggest impact on your performance score is caused by large image files.
**Action Items:**
1.  **Resize & Compress Files**: The following files are very large and slow down the site:
    *   `src/assets/imgs/back.webp` (4.0 MB) -> Target: < 500KB
    *   `src/assets/imgs/bafck.webp` (2.1 MB) -> Target: < 300KB
    *   `src/assets/imgs/movie/poster.png` (1.5 MB) -> Target: < 200KB
    *   `src/assets/imgs/twinSdtudio.png` (927 KB) -> Target: < 100KB
    *   `src/assets/imgs/poster.png` (857 KB) -> Target: < 200KB
    *   `src/assets/imgs/herobg.jpg` (415 KB) -> Target: < 150KB (WebP format recommended)

**How to fix:**
- Use tools like [Squoosh.app](https://squoosh.app/) or [TinyPNG](https://tinypng.com/).
- Convert PNG/JPG to **WebP** or **AVIF** for better compression.
- Resize images to the maximum display size needed (e.g., if an image is displayed at 500px width, don't use a 4000px width image).

### B. Code Splitting (Implemented)
We have implemented **Lazy Loading** for the components on the Landing Page.
- Components below the fold (like `MovieDetailers`, `GallerySection`, etc.) are now loaded only when needed.
- This reduces the initial JavaScript bundle size significantly.

### C. LCP (Largest Contentful Paint) Optimization (Implemented)
- We added `fetchpriority="high"` and `loading="eager"` to the Hero Section background image.
- This tells the browser to download the most suitable image immediately, improving the LCP score.

---

## 2. Accessibility (Score: 72 -> 90+)

### A. Semantic HTML & ARIA Labels (Implemented Fixes)
1.  **Buttons**: Added `aria-label` to buttons that only have icons (e.g., Close Menu, Mobile Menu, Support Modal).
2.  **Headings**: Fixed the Heading hierarchy.
    - Changed the Logo `<h1>` to a `<span>` to ensure only one main `<h1>` exists on the page (The "Twinverse" title).

### B. Contrast & Colors
- Ensure text has sufficient contrast against its background. The dark overlays you are using help with this, but always verify white text on images.

### C. Image Alt Attributes
- Ensure every `<img>` has an `alt` attribute.
- For decorative images (like background effects), use `alt=""` (Fixed in `AboutGameSection`).
- For content images, describe the image (e.g., "Cairo Metro Game Poster").

---

## 3. SEO (Best Practices)

- **One H1 per page**: We fixed this in `MainLayout`.
- **Meta Tags**: Your `index.html` already has good meta tags.
- **Sitemap**: Generate a `sitemap.xml` if you have multiple pages.
- **Robots.txt**: Ensure you have one.

## 4. Next Steps for You

1.  **Compress the images** listed in section 1A. This is the single most important step.
2.  **Test in Incognito**: Extensions can lower your score. Always test Lighthouse in an Incognito window.
3.  **Run Build**: `npm run build` will produce the optimized production assets. Test performance on the production build, not dev mode.
