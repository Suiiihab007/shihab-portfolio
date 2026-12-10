# Shihab — A Developer Story

A responsive, orange-and-cream editorial-inspired personal portfolio built with React, Vite, Tailwind CSS v4, Framer Motion and Lucide icons.

## 1. Install Node.js
Install the current LTS version of Node.js from https://nodejs.org/ . Then open a new terminal and check:

```bash
node -v
npm -v
```

## 2. Open the project
Extract this ZIP. Open the `shihab-portfolio` folder in VS Code.

## 3. Install dependencies
Open VS Code Terminal (Terminal → New Terminal) and run:

```bash
npm install
```

## 4. Start the website

```bash
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173) in your browser.

## 5. Build for publishing

```bash
npm run build
```

The production website is generated in the `dist` folder.

## Personalize before publishing

1. In `src/data.js`, replace the email in `contact`.
2. GitHub is set to the repository owner; replace the LinkedIn placeholder with your real profile URL.
3. Edit project names, descriptions, tags and image URLs in `src/data.js`.
4. Add or remove skills in `src/data.js` so the list accurately reflects your current experience.
5. Replace the sample project images with your own screenshots when available.

## Project structure

```text
shihab-portfolio/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data.js
    ├── styles.css
    └── components/
        ├── Intro.jsx
        ├── ProfileSelect.jsx
        └── ProjectModal.jsx
```

The OS LAB illustration and personal portrait are local; other project images currently load from Unsplash, and the font loads from Google Fonts, so an internet connection is needed for those assets. All main layouts and interactions are implemented locally.

## OS LAB
The latest project is featured first. Its SVG cover is a conceptual illustration; replace it with an actual screenshot if desired. No download or source link was provided.

## Publish on GitHub Pages
Upload the contents of this folder (including `.github`) to the root of a repository named `shihab-portfolio`, on the `main` branch. In Settings → Pages, set Source to GitHub Actions. If the repository has another name, change `base` in `vite.config.js`.

The hero illustration is `public/shihab-profile.webp`; your photograph `public/shihab.jpg` is used in About.
