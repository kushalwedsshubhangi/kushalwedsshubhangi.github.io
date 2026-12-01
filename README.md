# Shubhangi & Kushal · Wedding Website

Static site for the wedding, built to be hosted free on GitHub Pages at
`https://kushalsangshubhangi.github.io/`.

## Publish it

1. Create an **empty** repository on GitHub named exactly `kushalsangshubhangi.github.io`
   (no README/license, this folder already has files).
2. From this folder, push it:
   ```
   git remote add origin https://github.com/<your-username>/kushalsangshubhangi.github.io.git
   git branch -M main
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source → Deploy from branch → `main` / `(root)`**.
4. Wait a minute, then visit `https://kushalsangshubhangi.github.io/`.

## Things to fill in before sharing

- **RSVP Google Form**: already embedded (`forms.gle/2Wawn3dK2KqvDhzW6`). To
  swap it for a different form later, replace the `iframe src` in the RSVP
  section with your new form's embed URL (Send → the `<>` tab → embed link).
- **Wedding playlist**: in `index.html`, find `PLACEHOLDER_PLAYLIST_ID`
  and replace it with your YouTube playlist's ID (from the `list=` part of
  its URL).
- **Gallery photo**: the Gallery section shows one photo
  (`photos/couple-1.jpg`, referenced via `.gallery-single` in `index.html`).
  Replace that file, or add more `<div class="gallery-single"><img ...></div>`
  blocks, once you have final photos.
- **Venue map**: the embedded Google Map searches for "Kalwar Hills Resort
  Jaipur" by name. If you have the exact Google Maps share link for the
  venue, swap it into the `iframe src` in the Venue section for a more
  precise pin.

## Local preview

Just open `index.html` in a browser, no build step needed.
