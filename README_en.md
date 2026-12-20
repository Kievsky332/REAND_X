# REAND_X

<p align="right">
  <a href="README.md">🇷🇺 RU</a> | <b>🇺🇸 EN</b>
</p>

![Static Badge](https://img.shields.io/badge/Kievsky332-REAND_X-pink)
![GitHub top language](https://img.shields.io/github/languages/top/Kievsky332/REAND_X)
![GitHub license](https://img.shields.io/github/license/Kievsky332/REAND_X)

REAND_X is a web application for generating random coordinates within a specified radius from a chosen point.

> A neural network assistant was used during development.

## Features

- Selecting the search center by clicking on the interactive map.
- Setting the search radius from 1 to 100 km.
- Generating a random point inside the selected radius.
- Viewing coordinates on the map and copying them to the clipboard.
- Regenerating the point.

## Technologies

- **Vue 3** — application interface.
- **Vue Router** — navigation between pages.
- **MapLibre GL JS** — interactive map and radius display.
- **OpenStreetMap** — map tiles.
- **Vite** — development server and build tool.
- Google Maps Embed is also used to display the generated point.

## Requirements

- Node.js `^22.18.0` or `>=24.12.0`.
- npm.

## Running Locally

1. Clone the repository and navigate to its folder:
   ```sh
   git clone https://github.com/Kievsky332/REAND_X.git
   cd REAND_X
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```
   Vite will output the local address of the application to the terminal.

## Build

Create a production build:
```sh
npm run build
```

Preview the built version locally:
```sh
npm run preview
```

Deploy to GitHub Pages:
```sh
npm run deploy
```
The script builds the application, creates `dist/404.html` for Vue Router routes, and publishes `dist/` to the `gh-pages` branch.

## Project Structure

```text
REAND_X/
├── public/          # Static files
├── scripts/         # Helper scripts
├── src/
│   ├── assets/      # Styles and resources
│   ├── components/  # Vue components
│   ├── layouts/     # Shared page layouts
│   ├── pages/       # Application pages
│   ├── router/      # Vue Router configuration
│   ├── App.vue
│   └── main.js      # Entry point
├── index.html
├── package.json
└── vite.config.js
```

<p align="center">
  <sub>© 2026 kievsky332.<br> Made with ❤️</sub>
</p>
