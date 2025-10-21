# VR Mimet Boat — GitHub Pages package

Files included:
- `index.html` — main page (loads `three.js` from CDN and `js/demo.js`)
- `style.css` — site styles
- `js/demo.js` — minimal three.js starter (bobbing boat)
- `sitemap.xml` and `robots.txt`
- `README.md` — this file

## Quick deploy (GitHub Pages)

1. Create a **new repository** on GitHub (name it e.g. `vr-mimet-boat`) and make it **public**.
2. Upload the files from this package to the repository root. Ensure `index.html` is at the root.
   - You can use the web upload or `git`:
     ```bash
     git init
     git add .
     git commit -m "Initial VR Mimet Boat site"
     git branch -M main
     git remote add origin https://github.com/YOUR-USERNAME/vr-mimet-boat.git
     git push -u origin main
     ```
3. On GitHub > Settings > Pages (or `Settings` → `Pages`), choose `main` branch (root) as the source and save.
4. Wait a minute — your site will be available at:
   `https://YOUR-USERNAME.github.io/vr-mimet-boat/`

## Submit to Google Search Console (so Google can index it faster)
1. Go to Google Search Console and add a property using the **URL prefix** option.
2. Enter your Pages URL: `https://YOUR-USERNAME.github.io/vr-mimet-boat/`
3. Verify ownership using the recommended method (HTML file upload or meta tag).
4. After verification, go to **Sitemaps** → submit:
   `https://YOUR-USERNAME.github.io/vr-mimet-boat/sitemap.xml`
5. Use **URL Inspection** → "Request Indexing" for important pages to speed up crawling.

## Notes & next steps
- Replace `your-username` in `sitemap.xml` and `robots.txt` with your GitHub username and correct repo.
- For a true WebXR experience: replace the three.js starter with a WebXR-enabled scene (use `XR` session API or frameworks like `three.js` WebXR examples / WebXR Polyfill).
- If you want a custom domain, add `CNAME` file with the domain and configure DNS to point to GitHub Pages (see GitHub Pages docs).

_Last updated: 2025-10-21_

