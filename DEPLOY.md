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

The videos are about 23 MB (`assets/solulab-construction-erp-demo.mp4`) and 16 MB (`assets/datum-intro-final.mp4`). Both are under GitHub's 100 MB per-file limit, so you don't need Git LFS.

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

## Brand assets

- The header and the footer use the DATUM mark `assets/datum-logo.svg`, with a white version, `assets/datum-logo-white.svg`, on the dark footer. Next to the mark is the "DATUM / by SoluLab" name.
- The favicons are built from the same mark.
- To use a full logo file that already includes the name, replace the `dm-logo` markup in each page with an `<img>` of that file.

## Use case card photos

`assets/img/uc/uc-01.jpg` to `uc-20.jpg` are free photos from Unsplash (Unsplash License: free for commercial use, no attribution required). Each is cropped to 1200x480 (5:2), the exact shape of the card header, so the browser does not trim them. Source photo IDs, in card order:
1603901622056-0a5bee231395, 1772588627373-729b0f47e5bb, 1504307651254-35680f356dfd, 1757436382135-5cb8e5cbcda5, 1761227447538-f4e1ec0a9df6, 1775049525334-6a797b803823, 1758518730327-98070967caab, 1784644579477-3fa2b0af8ac2, 1758979658225-c833408a2e0b, 1586528116311-ad8dd3c8310d, 1768677903496-becc4be07258, 1778074762022-c33cc42f79ae, 1541888946425-d81bb19240f5, 1764422743505-97c9ea0e43f2, 1621905251189-08b45d6a269e, 1721244654392-9c912a6eb236, 1450101499163-c8848c66ca85, 1788773516953-7f55bb58775a, 1454165804606-c3d57bc86b40, 1551288049-bebda4e38f71 (view any at https://unsplash.com/photos/<id>).

## Official domain: datum.solulab.com/construction (requirement 21)

The pages already carry canonical, Open Graph and sitemap URLs for `https://datum.solulab.com/construction/`.

1. **DNS and routing:** point `datum.solulab.com` at the hosting project. If the site sits under `/construction/`, the parent project needs a rewrite to this project. Redirect `/construction` (no trailing slash) to `/construction/`. See `launch-report/outstanding-dependencies.md` §2 for a ready-made snippet.
2. **Different final URL:** if the final URL is different, run `python -I launch-report/set-base-url.py https://your/final/url/`. Then rebuild the brochure with `python -I launch-report/brochure/build-brochure.py https://your/final/url/`.
3. **Old Vercel address:** keep it live until the new address works. Then add the host redirect from the dependencies file to the old project. Query strings are kept, so UTMs survive.
4. **After deploying:** run these against the live URL and keep the outputs with the release:
   - `python -I launch-report/redirect-check.py https://live/url/`
   - `python -I launch-report/qa-suite.py https://live/url/`
   - `python -I launch-report/lighthouse/run-lighthouse.py https://live/url/`
5. **Search Console:** submit `sitemap.xml` there.

## Settings to fill in before campaigns (assets/config.js)

`bookingCalendarUrl`, `ga4Id`, `clarityId` and `web3formsKey`. Each one is optional: the site works without it and never claims a booking that did not happen.
