# Deploying the SoluLab Construction ERP site

This is a plain static site: HTML, CSS, JS, images, one video and one PDF.
It has no build step, no Node packages and no server code.

## 1. Push to GitHub (run inside this folder)

```powershell
git init
git add .
git commit -m "SoluLab Construction ERP marketing site"
git branch -M main
git remote add origin https://github.com/<your-account>/<your-repo>.git
git push -u origin main
```

The video (`assets/solulab-construction-erp-demo.mp4`) is about 23 MB. That is under GitHub's 100 MB per-file limit, so you don't need Git LFS.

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

## Checks after go-live

- Submit the demo form once and confirm the email reaches sales@solulab.com.
  - The form sends through Web3Forms; its access key is set in `script.js`.
- Open the video and click a few chapters. Jumping between chapters works on Vercel.
- Add a custom domain under **Project → Settings → Domains** if you want one.
