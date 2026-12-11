# Webster Robotics & AI

A responsive, single-page website for a company setting up school robotics labs for Classes 3–8. Built with semantic HTML, CSS, vanilla JavaScript, and Vite.

## Run locally

Use Node.js 22 or later and npm.

```powershell
npm install
npm run dev
```

Open the localhost URL printed by Vite.

```powershell
npm run build
npm run preview
```

The production website is generated in `dist`. Deploy that directory to any static web host.

## GitHub Pages

Live website: <https://angaddubey10.github.io/webster-robotics-ai/>

Pushes to `main` automatically build and publish the site using the [Pages workflow](.github/workflows/deploy-pages.yml). The workflow can also be started manually from the repository's Actions tab.

GitHub Pages must use **GitHub Actions** as its deployment source in the repository's **Settings > Pages**.

The [Vite configuration](vite.config.js) sets the base path to `/webster-robotics-ai/` so scripts, styles, and illustrations load correctly on the project site. The same path appears in the local development and preview URLs. Update it if the repository name or hosting path changes.

## Included

- Responsive desktop and mobile layouts, with a mobile navigation menu.
- High-contrast reading text, 16px minimum body copy, and larger controls on every screen size.
- A white, near-black, and blue palette shared by the interface, illustrations, and favicon. Keep normal text contrast at least 4.5:1 when changing these colours.
- Original SVG robot and project illustrations.
- Age-group tabs with keyboard navigation and tailored project content.
- Expandable FAQs and a keyboard-accessible lab planner.
- A downloadable school lab brief, generated entirely in the browser.
- Reduced-motion support and visible keyboard focus states.

## Lab planner and contact details

The planner downloads a plain-text brief to the visitor's device. It does **not** store personal data, submit an enquiry, or send an email. The interface states this explicitly. To accept live enquiries, connect a real submission service and add the company's verified contact details before publishing.

Company branding and service descriptions are starter copy; confirm the actual offerings before launch. No school endorsements, client counts, or outcome statistics are implied.

Fonts are served by Google Fonts, with local sans-serif fallbacks. All illustrations are local assets.
