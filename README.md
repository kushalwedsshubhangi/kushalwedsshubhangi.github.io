# Shubhangi & Kushal · Wedding Website

Static site for the wedding, live at `https://kushalsangshubhangi.vercel.app/`.

The GitHub repo (`kushalsangshubhangi/kushalsangshubhangi.github.io`) is
private; Vercel is connected to it via its GitHub App integration and
auto-deploys on every push to `master`.

## Updating the live site

Just commit and push to `master` — Vercel picks up the change and redeploys
automatically within a minute or two. No manual deploy step needed.

## Things to know

- **RSVP Google Form**: embedded in the RSVP section (`forms.gle/2Wawn3dK2KqvDhzW6`).
  To swap it for a different form, replace the `iframe src` in that section
  with your new form's embed URL (Send → the `<>` tab → embed link).
- **Ceremony video**: the "Baat Pakki Ceremony Highlights" section embeds a
  YouTube video (uploaded Unlisted) via its `/embed/<video-id>` iframe URL.
  Google Drive's `/preview` embed was tried first but Drive blocks it for
  files over ~100MB with a virus-scan interstitial for anyone not signed
  into the owner's account; YouTube Unlisted avoids that entirely. To swap
  the video, replace the video ID in the `iframe src`.
- **Gallery photos**: shown via `.gallery-single` blocks in `index.html`,
  backed by files in `photos/`. Add more blocks/files as new photos come in.
- **Venue map**: the embedded Google Map searches for "Kalwar Hills Resort
  Jaipur" by name. If you have the exact Google Maps share link for the
  venue, swap it into the `iframe src` in the Venue section for a more
  precise pin.

## Cache busting

GitHub Pages serves files with `Cache-Control: max-age=600`, so browsers can
show a stale copy for up to 10 minutes (Vercel revalidates every request).
Asset links in `index.html` carry a `?v=<version>` suffix — bump it whenever
`style.css`, `script.js`, the logo, favicons or `og-image.jpg` change.

## Local preview

Just open `index.html` in a browser, no build step needed.

## Live domain

Currently live at `https://kushalwedsshubhangi.vercel.app/`.
# Deploy check Wed, Dec  2, 2026 11:26:26 PM
# Public repo, deploy retry Wed, Dec  2, 2026 11:29:39 PM
# Verified auto-deploy survives org/repo rename Wed, Dec  2, 2026 11:39:03 PM
