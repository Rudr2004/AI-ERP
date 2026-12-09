# Deploying the DATUM site (Construction ERP by SoluLab)

This is a plain static site: HTML, CSS, JS, images, two videos and one PDF.
Host it as-is. Do not convert it to WordPress.
It has no build step, no Node packages and no server code.

## 1. Push to GitHub (run inside this folder)

```powershell
git init
git add .
git commit -m "DATUM construction ERP site"
git branch -M main
git remote add origin https://github.com/<your-account>/<your-repo>.git
git push -u origin main
```

The videos are about 23 MB (`assets/solulab-construction-erp-demo.mp4`) and 32 MB (`assets/solulab-erp-avatar-intro.mp4`). Both are under GitHub's 100 MB per-file limit, so you don't need Git LFS.

## 2. Import into Vercel

1. Go to vercel.com, then **Add New → Project**, and import the GitHub repo.
2. Set these values:

   | Setting | Value |
   |---|---|
   | Framework Preset | **Other** (this is the "static" option) |
   | Root Directory | `./` (the folder that contains `index.html`). If you pushed the parent folder instead, choose `construction-erp-v3`. |
   | Build Command | leave empty / Override → empty |
   | Output Directory | leave empty (or `.`) |
   | Install Command | leave empty / Override → empty |
   | Environment Variables | none |

3. Click **Deploy**.

After this first setup, every push to `main` redeploys the site automatically.

## What the support files do

- **`vercel.json`**
  - Keeps the `.html` links exactly as they are.
  - Adds standard security headers.
  - Caches the logo, video, CSS and JS for faster repeat visits.
- **`.vercelignore`**
  - Keeps `README.txt` and this guide in the repo but off the live site.
- **`.gitignore`**
  - Ignores Vercel's local `.vercel` folder and OS junk files.

## After you change CSS or JS

Bump the `?v=` number in the `<link>` and `<script>` tags so visitors get the new file straight away.

## Inquiry form: route to scaling@solulab.com (do this before publishing)

The demo form sends through Web3Forms. Web3Forms delivers to the email address that created the access key, so the key decides where leads go.

1. Go to https://web3forms.com and create an access key using **scaling@solulab.com**. Confirm the key from that inbox.
2. Open `script.js` and replace the value of `WEB3FORMS_ACCESS_KEY` (line 3) with the new key.
3. Bump the `?v=` number on every page (see above), then deploy.
4. Submit one test request on the live site and confirm it arrives at scaling@solulab.com.

The current key is the earlier test configuration. Replace it so no inquiry goes to a personal inbox.
If sending fails, the form shows a fallback email link that already points to scaling@solulab.com. The footer contact links point there too.

## Checks after go-live

- Submit the demo form once and confirm the email reaches scaling@solulab.com.
- Open both videos and click a few chapters on the 5-minute video. Seeking works on Vercel.
- Click through the header menu on desktop and mobile.
- Try the interactive product demo, ROI calculator and readiness assessment.
- Add a custom domain under **Project → Settings → Domains** if you want one.

## Brand assets still to swap in

The header and footer use an interim DATUM wordmark: the `dm-logo` markup in each page, styled by the `DATUM branding` block in `styles.css`.
When the official DATUM logo arrives, replace that markup with an `<img>` of the logo in all 13 pages and update the favicons (`favicon.svg`, `favicon.ico`, `assets/favicon-32.png`, `assets/apple-touch-icon.png`, `assets/icon-192.png`, `assets/icon-512.png`).
