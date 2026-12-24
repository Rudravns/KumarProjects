# KumarProjects

A static, multi-page React starter built with Vite. Each page has its own HTML file and React entry point; no client-side router or server-side rendering is required.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Development

```sh
npm install
npm run dev
```

## Build and preview

```sh
npm run build
npm run preview
```

The production-ready static site is written to `dist/`. Deploy that folder to any static host.

## Adding a page

1. Add an HTML file at the project root and point its module script to a React entry in `src/`.
2. Register the HTML file in `build.rollupOptions.input` in `vite.config.js`.
3. Link between pages with normal relative HTML links.

The starter includes `index.html` and `about.html` as examples.
