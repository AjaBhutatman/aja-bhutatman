# Aja Bhūtātman — Cloudflare-ready website

This is a responsive, static website with the six visual reference images supplied for the Aja Bhūtātman design. It includes responsive navigation, offering cards, an interactive “Find Your Path” selector, and enquiry links.

## Preview
Open `index.html` in a browser. Keep the `assets` folder beside it; the six images are loaded from that folder.

## Deploy to Cloudflare
Use **Workers & Pages → Create application → Pages → Connect to Git** (not the Workers `wrangler deploy` flow). Select your GitHub repository, choose **None** as the framework preset, leave the build command blank, and set the build output directory to `/`.

## Before going live
- Replace `hello@ajabhutatman.com` in `index.html` with the correct enquiry email.
- Add your confirmed booking URL, social links, pricing, policies, and any practitioner/about details you want published.
- The six supplied images are the page-design references; replace them with original service photography or artwork if you want visitors to see photographic content rather than design previews.

No build step or paid dependency is required.
