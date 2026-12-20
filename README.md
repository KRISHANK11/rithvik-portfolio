# D. Rithvik Reddy — Portfolio

Plain HTML, CSS and JavaScript. No build step, no paid services.

## Open it
Unzip the folder first, then double-click `index.html`. Keep `index.html`, `style.css`, `script.js` and the `assets` folder together; opening `index.html` alone will look broken.

## Add the photos
1. **Profile photo (square, 1:1):** save as `assets/profile.jpg`, about 800 x 800 px, under 300 KB. Crop it square before saving.
2. Already included: `mahesh-babu`, `marvel`, `cricket`, `cinema`, `technology`, `football`, `graphic-design`, `ideas`, `basketball`, `kho-kho`, `project` (all `.jpg`).
3. Every slot is now filled. To change any photo, save a new file with the same name (card photos: landscape 16:10, about 1100 x 690 px).
Without a file, the card shows a red-black gradient with an icon.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Deploy free with GitHub + Vercel
1. Create a free account at github.com and make a new repository (e.g. `rithvik-portfolio`).
2. Upload everything in this folder (index.html, style.css, script.js, vercel.json, assets/) using "Add file > Upload files", then commit.
3. Create a free account at vercel.com using "Continue with GitHub".
4. Click "Add New > Project", pick the repository, leave all settings as they are (Framework: Other), and click Deploy.
5. In about a minute you get a live link like `your-project.vercel.app`. Every future upload to GitHub redeploys automatically.

## What is in the project
- `index.html`, `style.css`, `script.js`: the whole site, no build step.
- `assets/`: all photos. Replace any photo by saving a new file with the same name.
- Icons are an inline SVG sprite inside `index.html`, so there are no icon downloads.
- Fonts (Bricolage Grotesque, Manrope) load from Google Fonts. If they are blocked, the site falls back to system fonts.

## Background music
- The song lives at `assets/background-music.mp3`. Replace it by saving another MP3 with the same name (a 128 kbps file of 2 to 4 minutes keeps the site fast).
- The player starts at 20% volume and loops. Browsers block sound until a visitor interacts, so the music starts on the first tap, click or key press if autoplay is blocked.
- If a visitor turns music off, it stays off, including on their next visit. If the MP3 is missing, the button hides itself.
- To change the volume, edit `audio.volume = 0.2;` in `script.js`.
