# DNV Likhitha Chittineedi

A static React portfolio built with Vite, JavaScript, Framer Motion and Lucide. The application is in [frontend](frontend). It requires no backend, database or API keys.

## Deploy to Vercel

### 1. Check the GitHub connection

Open the [Vercel dashboard](https://vercel.com/dashboard). To keep the current URL, select the project that owns `dnv-likhitha-portfolio-g4gm.vercel.app`. Under **Settings → Git**, confirm that the connected repository is [DnvLikhitha/DnvLikhitha_portfolio](https://github.com/DnvLikhitha/DnvLikhitha_portfolio). The commands below assume `main` is the production branch.

If you do not have a Vercel project yet, push the code in step 3 first. Then [import the repository](https://vercel.com/new), select the settings in step 2 and click **Deploy**.

### 2. Configure the build

In **Settings → Build and Deployment**, set the following values and save. Clear any old Create React App or CRACO overrides.

| Setting | Value |
| --- | --- |
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Install Command | `npm ci` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Node.js | 22.x or 24.x |

The [Vercel configuration](frontend/vercel.json) already defines the framework, build command and output directory. The output path is relative to the root directory. Leave environment variables empty.

### 3. Publish the changes

From the repository folder that contains this README, run these commands in PowerShell. Check the staged file list before committing.

```powershell
git status --short --branch
git add -A
git diff --cached --stat
git commit -m "Redesign portfolio and remove unused templates and resume download"
git push origin main
```

When GitHub is connected, a push to the production branch starts a production deployment. To review a preview first, create a branch with `git switch -c portfolio-redesign` before committing. Push with `git push -u origin portfolio-redesign` instead of the last command above. Check the preview, then merge the pull request into `main`.

### 4. Verify the deployment

Open **Deployments**, select the latest commit, wait for **Ready** and click **Visit**. Check the mobile menu, theme switch, project dialogs, and contact links. The hero should have one **View Projects** button. The former PDF path should no longer return a PDF.

If the production domain changes, update the URLs in `frontend/index.html`, `frontend/public/robots.txt` and `frontend/public/sitemap.xml`, then commit and push those changes.

See Vercel’s [build settings](https://vercel.com/docs/builds/configure-a-build) and [GitHub integration guide](https://vercel.com/docs/git/vercel-for-github).

## Local development

Use Node.js 22.12 or later in the 22.x series, or Node.js 24. In PowerShell, run these commands from the repository root.

```powershell
Set-Location frontend
npm.cmd ci
npm.cmd run dev
```

Stop the development server with Ctrl+C. To check the production site locally, run `npm.cmd run build` and `npm.cmd run preview` in the same folder. The build prerenders the page into `dist/index.html`.

## Editing

- [Profile and experience](frontend/src/data/portfolio.js) contains contact details, education, skills, internships, achievements and links.
- [Projects](frontend/src/data/projects.js) contains the case studies and repository URLs. [ProjectArt.jsx](frontend/src/components/ProjectArt.jsx) contains the illustrations.
- [Components](frontend/src/components) and [styles](frontend/src/styles) control the layout and themes.
- The original portrait is in `frontend/assets`. The web versions and social preview are in `frontend/public`. Keep private documents outside the repository.
- The scroll indicator adapts Magic UI’s MIT-licensed Scroll Progress. See [credits](frontend/public/credits.txt).
