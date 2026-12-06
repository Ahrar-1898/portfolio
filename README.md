# Ahrar Ahmad — Responsive Portfolio

A responsive static portfolio built with vanilla HTML, CSS, and JavaScript. It includes the original deep navy neon dark theme plus a selectable light/day theme; the theme toggle remembers your choice. No framework or build step is required.

## Project structure

```text
portfolio/
├── index.html
├── assets/
│   ├── images/       Original profile or portfolio images, when supplied
│   ├── icons/        Original icon assets, when supplied
│   ├── projects/     Original project thumbnails, when supplied
│   └── resume.pdf    Downloadable resume
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── data.js
│   ├── main.js
│   ├── theme.js
│   ├── navigation.js
│   ├── animations.js
│   └── contact.js
└── portfolio.zip
```

## Run locally

In PowerShell, from the portfolio directory:

```powershell
python -m http.server 8000
```

Open <http://localhost:8000>. Stop the server with `Ctrl+C`.

Use the sun/moon button in the header to switch between dark and light themes. Your selection is saved in the browser.

## Deploy on Vercel

This is a static HTML/CSS/JavaScript site and does not need a Python entrypoint. Set the Vercel project root to this folder (the one containing `index.html`), choose the **Other** framework preset, and leave the build command empty. If Vercel asks for an output directory, use `.`.

## Content and assets

Edit `js/data.js` to update portfolio content and links. Project repository/demo links are rendered only when real URLs are provided.

The supplied profile photo has its background removed locally and is displayed in the hero as `assets/images/profile-photo.png`; the original attachment was left unchanged. The source project contained no project-thumbnail or icon files. The work/resume actions use inline vector icons. The supplied resume is stored at `assets/resume.pdf`; its download link is configured with `resumePath` in `js/data.js`.

The supplied dashboard PNG is a visual reference and is not embedded as portfolio artwork.

The contact form opens the visitor's default email application by default. To use a form provider, set `contact.formEndpoint` in `js/data.js`.
