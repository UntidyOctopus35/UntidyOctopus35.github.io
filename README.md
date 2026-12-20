# DesignwithaPulse

The portfolio site at <https://untidyoctopus35.github.io>. Plain HTML, CSS and JavaScript:
no build step. GitHub Pages publishes the `main` branch a minute or so after each commit.

## Add or change a project

Everything on the page comes from the list in `projects.js`. The comment at the top of that
file explains each field. Copy a block, change the text, commit.

- A project with `embed` gets a frame with a **Run it live** button. The demo only loads when
  a visitor presses it, so heavy demos do not slow the page.
- `embed` can be a folder in this repository (like `fly-horizon/`) or a full `https://` address
  on another site. Some sites refuse to be framed; a blank frame means that site blocks it.
- A project without `embed` shows its `image` instead.

## Host a demo here

Put the built site (its `index.html` and files) in its own folder at the top of this
repository, for example `my-demo/`, and set `embed: "my-demo/"`. It is then also reachable
on its own at `https://untidyoctopus35.github.io/my-demo/`, which is the address to use
when embedding it somewhere else (each live card has an "Embed this on another site" box
with the code ready to copy).

## Files

| File | What |
| --- | --- |
| `index.html` | The page: heading, About and contact text |
| `projects.js` | The list of projects |
| `app.js` | Builds the project list from the list |
| `style.css` | Colours, type and layout |
| `assets/` | Font (Bricolage Grotesque, SIL Open Font Licence) and pictures |
| `fly-horizon/` | The built Fly Horizon demo |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |
