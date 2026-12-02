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
  Google Drive video via its `/preview` iframe URL. To swap it for a new
  video, replace that file's ID in the `iframe src`, or share a new file and
  update the ID.
- **Gallery photos**: shown via `.gallery-single` blocks in `index.html`,
  backed by files in `photos/`. Add more blocks/files as new photos come in.
- **Venue map**: the embedded Google Map searches for "Kalwar Hills Resort
  Jaipur" by name. If you have the exact Google Maps share link for the
  venue, swap it into the `iframe src` in the Venue section for a more
  precise pin.

## Local preview

Just open `index.html` in a browser, no build step needed.
