# Moonrise Elsewhere

Moonrise Elsewhere is a first-draft static website for an artistic personal virtual-world project. It is designed as a moonlit passage between the real self and the virtual self through avatars, images, symbols, sounds, and fragments of worldbuilding.

This is not a finished portfolio, gallery, or archive. The homepage is an atmospheric entry space, and the gallery/archive are internal areas within the world.

## Open Locally

Open `index.html` directly in a browser:

```text
moonrise-elsewhere/index.html
```

No backend, package install, or build step is required.

## Deploy Later With GitHub Pages

1. Create a GitHub repository for the project.
2. Upload the contents of the `moonrise-elsewhere` folder.
3. In the repository settings, enable GitHub Pages.
4. Choose the branch and folder that contain `index.html`.
5. Save the settings and wait for GitHub Pages to publish the site.

This draft has not been uploaded, pushed, or deployed.

## What To Edit

- `index.html`: edit the page text, sections, map nodes, and placeholders.
- `style.css`: edit the colors, moon image paths, moon glow, layout, animations, and responsive design.
- `script.js`: edit the interactive moon states, image preloading list, and mouse/mobile behavior.
- `assets/images`: add future image or artwork files.
- `assets/images/moons`: original generated moon images.
- `assets/images/moons/processed`: transparent, normalized moon images used by the homepage interaction.
- `assets/audio`: add future sound files.
- `assets/avatar`: add future avatar assets.
- `assets/symbols`: add future symbols and worldbuilding marks.

## Draft Status

Version `v0.1` uses local generated moon images plus placeholder visual elements. The homepage uses processed transparent moon PNGs with matched visual scale. The avatar, gallery tiles, particles, and atmospheric effects are made with HTML and CSS gradients. There are no external images or copyrighted visual assets in this draft.

## Structure

```text
moonrise-elsewhere/
  index.html
  style.css
  script.js
  README.md
  assets/
    images/
      moons/
        processed/
    audio/
    avatar/
    symbols/
```
