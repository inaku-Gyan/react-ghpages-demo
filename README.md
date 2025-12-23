# React GitHub Pages Demo

A minimal React + Vite demo application to test deploying a SPA to GitHub Pages using:

- `BrowserRouter` with a `basename`
- Vite `base` configuration for sub-path deployment
- A custom `404.html` copied from `index.html`
- Deployment via the `gh-pages` branch

## Tech Stack

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [React Router DOM](https://reactrouter.com/)
- [pnpm](https://pnpm.io/)
- [gh-pages](https://github.com/tschaub/gh-pages)

## Available Scripts

Install dependencies:

```bash
pnpm install
```

Run the dev server:

```bash
pnpm dev
```

Build for production (also generates `dist/404.html`):

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

Deploy the `dist` folder to the `gh-pages` branch:

```bash
pnpm run deploy
```

## GitHub Pages Setup

This project is intended to be served from:

```text
https://inaku-Gyan.github.io/react-ghpages-demo/
```

Key configuration:

- `BrowserRouter` is used with `basename="/react-ghpages-demo"`.
- Vite `base` is set to `/react-ghpages-demo/` in `vite.config.ts`.
- A `404.html` file is generated from `index.html` so that direct navigation and refresh on nested routes still load the SPA.
