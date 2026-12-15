# 365 Evergreen Projects

A lightweight GitHub Pages site showcasing selected projects from the
[365 Evergreen organization](https://github.com/365-Evergreen).

## Updating the showcase

The site is static and has no build step or external JavaScript dependencies.
Project cards live in `index.html`; each card links directly to its GitHub
repository and has a `data-category` and `data-search` attribute used by the
filters in `script.js`. Keep the searchable terms in sync when editing a card.
Visual styles are in `styles.css`.

The repository is named `365-evergreen.github.io`, so GitHub Pages can serve the
site from the repository's root on its default branch.