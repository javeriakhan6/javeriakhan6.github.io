# Javeria Khan — Creative portfolio

This is a static HTML/CSS/JavaScript website. No framework, npm install, dependencies, API keys or build command are needed.

## Launch from GitHub and Vercel (no terminal)

1. Unzip the download. Open the folder containing `index.html`.
2. Go to https://github.com/new and create a repository named `javeria-portfolio`. Private is fine if Vercel has permission; public is also fine if you are comfortable sharing source and photos. Initialize with a README if desired.
3. In the repository, choose **Add file → Upload files** (or **uploading an existing file** on an empty repository). Drag in the *contents* of the extracted folder, including `assets/`. Do not upload the ZIP itself or nest the project in an extra folder. Commit to `main`. Check that `index.html`, `styles.css`, `app.js`, `site.js`, `projects.js`, `experience.js`, and `assets/` appear at the repository root.
4. Go to https://vercel.com/new and sign in with GitHub. Allow Vercel access to the repository. Import `javeria-portfolio`.
5. Set Framework Preset to **Other**, Root Directory to the repository root, Build Command and Install Command to empty/default (no build required), Output Directory to `.` (repository root), and leave environment variables empty. Click Deploy.
6. Open the production `.vercel.app` address, not a private preview URL. Check on desktop and phone, test the filters, video playback, Instagram links and email. Share the production link after review.

Vercel automatically redeploys when the connected production branch changes. Hobby is intended for personal non-commercial use; check plan eligibility for professional/commercial use. GitHub Pages is also an option for this static site if its terms and your repository visibility fit.

## Update content later

Open the repository on GitHub, select the relevant file, click the pencil icon, make your changes, then **Commit changes**. For your own repository you may commit directly to main. Otherwise use a pull request and merge it. Vercel will create a new production deployment when main is updated. No need to re-upload the entire website.

| File | What to edit |
|---|---|
| `projects.js` | Films, podcasts, reels, descriptions, roles, credits, links and cover paths |
| `experience.js` | Job titles, organisations, dates, responsibilities |
| `site.js` | Hero wording, About paragraphs, social and contact links |
| `assets/` | Photos and approved thumbnails |
| `styles.css` | Visual design, colors, spacing, mobile layout |
| `index.html` | Page structure and static headings |
| `app.js` | Gallery filters and video modal logic |

### Example: edit a film

In `projects.js`, find the relevant title and replace its `description`, `role` or `credits` value. Keep the quotes and commas. Use `\n` inside a string for a new line. For a YouTube video, use its ID (the part after `youtu.be/` or `v=`), not the entire link. To add a film, duplicate a film object, separate it with a comma and change the values. To add a custom cover, upload the image in `assets/` and set `thumbnail` to `assets/filename.webp`. An empty thumbnail uses YouTube's thumbnail for films and designed covers for reels. Use original or authorized images only.

### Preview locally

Open `index.html` in a browser. For more accurate playback testing, use a local HTTP server (optional): from the extracted folder run `python -m http.server 8000` (or `python3 -m http.server 8000`) and open http://localhost:8000. External playback may still require a hosted HTTPS URL.

### Before sharing

The hero recreates the approved reference using the original photos. Instagram links are direct to the original posts; their covers are placeholders until you upload approved thumbnails. YouTube thumbnails and video playback depend on external services and video permissions. Review film descriptions/credits and confirm the Not on the Record link. The university email is public in the contact section; no phone number or CV PDF is published. You can replace it with a professional email in site.js. A dedicated media CV is not included.
