# Developer Portfolio

A responsive single-page portfolio built with React, Vite and plain CSS. The design is inspired by a lime-green, black and white editorial portfolio reference. No backend or UI framework is required.

## 1. Run locally

Install Node.js 22 LTS or a newer supported LTS and Git. Extract the ZIP, then open the `developer-portfolio` folder in VS Code. Open Terminal > New Terminal and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`). To check a production build:

```bash
npm run build
npm run preview
```

## 2. Personalize before publishing

Edit `src/profile.js`. Your name, contact details and portfolio links are intentionally not guessed. Replace `firstName` and `lastName`, confirm your location, revise the personal description and add your email and full GitHub/LinkedIn URLs. Empty social links are hidden. Add `profile.jpg` in `public/` and set `photo: 'profile.jpg'` to replace the code illustration with your own photo. To add a résumé, put `resume.pdf` in `public/` and set `resume: 'resume.pdf'`. Only publish information you want to be public.

The projects and tool list are based on academic and learning work: GearGo, React practice and React Native practice. The project artwork is illustrative CSS, not actual screenshots. Review the project descriptions, statuses and skills before publishing. Add actual repository or demo URLs to each project's `url` field when available. Edit `src/App.jsx` if you want to substitute actual project screenshots, and `src/styles.css` to adjust layout and colors.

## 3. Deploy to GitHub Pages

Create a public repository named `developer-portfolio` on GitHub. Do not initialize it with a README, .gitignore or license if you are pushing this existing folder. Open the project folder in VS Code and run the following commands in its terminal, replacing `YOUR_USERNAME` with your actual GitHub username:

```bash
git init
git add .
git commit -m "Create developer portfolio"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/developer-portfolio.git
git push -u origin main
```

Then open the repository in GitHub:

1. Go to **Settings > Pages**.
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Open the **Actions** tab and select **Deploy portfolio to GitHub Pages**. If the initial push occurred before Pages was configured, select **Run workflow**, choose `main`, and run it again.
4. Once the build and deploy jobs have succeeded, open the published URL from the deployment or Settings > Pages. It will normally be `https://YOUR_USERNAME.github.io/developer-portfolio/`.

Alternatively, name your repository `YOUR_USERNAME.github.io` for a root-level personal site. Use that repository name in the remote URL. The Vite configuration uses a relative base (`./`) to support either site layout. The website uses anchor links rather than history-based routing, so no route fallback is required.

The included `.github/workflows/deploy.yml` installs the npm packages, builds the static website into `dist/`, and publishes it to Pages. After your first local install, commit the generated `package-lock.json` for reproducibility. You can then change `npm install` to `npm ci` in the workflow. Do not commit `node_modules/` or `dist/`.

For future updates:

```bash
git add .
git commit -m "Update portfolio"
git push
```

The workflow runs automatically when you push to `main`. GitHub Pages is static hosting; the email link uses your visitor's email client and no personal data is collected or stored by the site itself.

Official documentation:
- https://vite.dev/guide/static-deploy
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Structure

```
developer-portfolio/
  .github/workflows/deploy.yml
  public/favicon.svg
  src/App.jsx
  src/main.jsx
  src/profile.js
  src/styles.css
  .gitignore
  index.html
  package.json
  vite.config.js
  README.md
```

## Verification

JS/JSX syntax was checked locally. Desktop and mobile rendering, the project dialog and mobile menu were tested in Chromium using an available React 18.2 runtime. The npm registry was unreachable in the generation environment, so the normal Vite dependency installation and production build could not be executed here. Run `npm install` and `npm run build` on your computer before publishing. The included GitHub workflow has not been executed against your repository.
