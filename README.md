# Alt Vue Migration

This repository is an automated migration scaffold converting the provided React Vite project into a Vue 3 + Vite project.

What was converted:
- Core pages and components for the Todo app
- Routing with vue-router
- TanStack Query (vue-query) setup in main.js
- TailwindCSS base configuration
- Toast system using vue-toastification

Limitations:
- shadcn/ui is React-only; I replaced the UI with Tailwind + simple components. If you rely heavily on shadcn components, we'll need to recreate them in Vue.
- Styles were migrated as Tailwind utility classes; CSS modules from the React app were not all ported verbatim — copy any CSS files you need from the original and integrate them.

How to run:
1. cd to the project folder
2. npm install
3. npm run dev

Files were written to `/mnt/data/alt-vue-migration` and a zip is available at `/mnt/data/alt-vue-migration.zip`
