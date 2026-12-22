# Pranjal Pandarkar | Developer Portfolio

A responsive, interactive portfolio presenting my software development, machine learning, analytics projects, experience and skills.

## Run locally

Open `index.html` in a browser or VS Code Live Server. No npm install, frameworks, server, or build step is required.

## Features

- Four selectable color palettes: violet, ocean, emerald and coral
- Dark/light mode with saved theme and color preference where localStorage is available
- Animated hero role (with pause), accessible mobile menu, scroll progress and back-to-top
- Project category filters, project search and native project detail dialogs
- Responsive layouts, keyboard focus states and reduced-motion preferences
- Latest ATS-friendly résumé PDF at `assets/resume/Pranjal_Pandarkar_Resume.pdf`

## Project structure

```
index.html
css/
  style.css
  responsive.css
  interactive.css
  final.css
js/
  main.js
assets/
  resume/Pranjal_Pandarkar_Resume.pdf
docs/
README.md
.nojekyll
.gitignore
```

## Publish to GitHub Pages

Create an empty **public** repository named `pranjal-portfolio` (or use your existing portfolio repository). Upload all extracted files and folders **including index.html at the repository root**.

Alternatively, from the extracted folder on your computer:

```bash
git init
git add .
git commit -m "Build professional interactive portfolio"
git branch -M main
git remote add origin https://github.com/pranjalpandarkar15/pranjal-portfolio.git
git push -u origin main
```

For an existing repository, copy the updated files into the local clone and use git add, git commit and git push instead of adding a new remote.

In GitHub Settings → Pages, deploy from the main branch and / (root). Once the deployment succeeds, check the displayed live website URL and pin the repository on your profile.

## Before publishing

Review the résumé details, dates, degree title and skills. Only the supplied GitHub and LinkedIn profile URLs are used; add actual project repository links once you have verified them. The project artwork is illustrative and not actual project screenshots or measured charts. MessMate is not yet released. The updated ATS-friendly résumé includes the Skilled Nexis internship and the expected portfolio URL. It contains personal contact information; review it before publishing to a public repository. The portfolio URL becomes functional only after GitHub Pages deployment succeeds. Never publish API keys.

## Learning notes

The docs folder contains HTML/CSS and JavaScript learning guides. In final.css, CSS custom properties define each palette; main.js toggles data attributes, persists choices to localStorage, and manages the interface.
