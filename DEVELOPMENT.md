# Development Guide

This document explains how to set up, run, build, and modify KumarProjects locally.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- Git (optional)

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Rudravns/KumarProjects.git
cd KumarProjects
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Vite will start a local development server, typically available at:

```text
http://localhost:5173/
```

Open the provided URL in your browser.

## Production Build

Generate an optimized production build:

```bash
npm run build
```

The generated static website will be available in the `dist/` directory.

### Preview the Production Build

```bash
npm run preview
```

This starts a local server for testing the production build before deployment.

## Project Architecture

KumarProjects uses a multi-page React architecture powered by Vite.

Each page has its own HTML file and React entry point. Pages are independently rendered without requiring a client-side routing library or server-side rendering.

### Adding a New Page

1. Create an HTML file in the project root.
2. Create a corresponding React entry point inside `src/`.
3. Mount the page's root React component.
4. Register the HTML file in `vite.config.js` under `build.rollupOptions.input`.
5. Link to the page using standard HTML links.

Example:

```jsx
<a href="./new-page.html">New Page</a>
```

## Building and Deployment

The website is designed for static deployment.

1. Run `npm run build`.
2. Verify the generated files inside `dist/`.
3. Deploy the contents of `dist/` to your hosting platform.

The website is currently hosted using Cloudflare Workers.

## Development Notes

- Keep shared UI components reusable.
- Maintain consistent styling across pages.
- Optimize images before adding them to the project.
- Ensure new HTML entry points are registered in the Vite configuration.
- Test production builds before deploying changes.