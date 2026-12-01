# GTA Tracker

A small web app for tracking what you find in GTA 6. Tap anywhere on the map to drop a
**Car**, **Bike** or **Event** marker with your own notes. It installs on your phone like an app
and works offline.

## Put it on GitHub Pages

1. Create a new repository on GitHub (for example `gta-tracker`). It can be public or private
   (private repos need a paid GitHub plan for Pages).
2. Upload **everything in this folder** to the repository, keeping the folder structure
   (`index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`, `icons/`, `tiles/`).
   - Easiest: on the repo page choose **Add file → Upload files** and drag the folder contents in.
     The whole app is under 100 files, so it fits in one upload. If `.nojekyll` doesn't show up
     (some computers hide files starting with a dot), it's fine to skip it.
   - Or with git:
     ```bash
     git init
     git add .
     git commit -m "GTA Tracker"
     git branch -M main
     git remote add origin https://github.com/YOUR-NAME/gta-tracker.git
     git push -u origin main
     ```
3. In the repository go to **Settings → Pages**. Under *Build and deployment* pick
   **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute your app is live at `https://YOUR-NAME.github.io/gta-tracker/`.

## Install it on your phone

- **iPhone (Safari):** open the link, tap **Share → Add to Home Screen**.
- **Android (Chrome):** open the link, tap **⋮ → Add to Home screen** (or **Install app**).

It opens full screen with the VI icon, like a normal app.

## Using it

- **Add a marker:** tap the map, pick Car, Bike or Event, write a note and save.
- **Photos:** in the marker window, tap **Take photo** to use the camera, or **From gallery** to pick
  existing pictures (up to 6 per marker). Tap a thumbnail to see it full screen.
- **Move a marker:** press and hold it, then drag (on a computer, just drag it).
- **Edit or delete:** tap the marker.

## Your markers and photos

Markers and photos are saved on the device you add them on (on iPhone, the home-screen app keeps
its own copy, separate from Safari). Use **Log → Export backup** now and then to save a backup file
with all your markers and photos, and **Import backup** to restore it or move everything to another
phone.

## Updating the app

If you change `index.html`, also change `VERSION` at the top of `sw.js` (for example `v1` → `v2`)
so phones that already installed the app pick up the new version.

## Credits

Map tiles: GTA VI Map Tiles by gtadb.org and contributors, CC BY 4.0 — see `tiles/ATTRIBUTION.md`.
This is a fan project and is not affiliated with Rockstar Games.
