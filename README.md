# edgarjimenez1996.github.io

Interactive CV of Edgar David Jiménez — data leader and hands-on data engineer.

**Live site:** https://edgarjimenez1996.github.io (once GitHub Pages is enabled)

## What the page does
- **One page, both sides of the work:** every case study and project is labeled *Leadership*, *Engineering* or both.
- **Impact in numbers:** animated metrics; each one links to the case study that explains it.
- **Case studies:** context, what I did and the measured result, expandable; filter them by clicking a skill.
- **Project timeline:** projects I built or led from 2019 to today, filterable by area. Clients are described, not named.
- **Experience, skills, side projects, education and certifications** with verification links.
- Dark mode, mobile layout, keyboard navigation, and a print style.

## Stack
Plain HTML, CSS and JavaScript. No build step and no dependencies besides Google Fonts. All content lives in `index.html`, so it is readable without JavaScript and by search engines; `assets/js/app.js` only adds interactivity.

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Publish on GitHub Pages
1. Create the public repository `edgarjimenez1996.github.io` on GitHub and push this folder to `main`.
2. In the repository: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
3. The site appears at `https://edgarjimenez1996.github.io` after a minute or two.

## Updating
Edit the text in `index.html`. Each case study is a `<details class="case">` block with `data-focus` (leadership, engineering) and `data-tags` (the skills that filter it). Each timeline project is an `<li class="tp">` with `data-cat` (the area filter).
