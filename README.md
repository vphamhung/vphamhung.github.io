# Vũ Phạm Hùng — Portfolio

A responsive, single-page portfolio for an Aeronautical Engineering student at the University of Science and Technology of Hanoi (USTH). Built with React, Vite, and a small custom CSS design system.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; Vite writes the static site to `dist/`. Preview it locally with `npm run preview`.

## GitHub Pages

This site is configured for the username-root URL `https://vphamhung.github.io/` (`base: "/"`). Publish this project from a GitHub repository named **`vphamhung.github.io`**:

1. Push the project to the `main` branch of `vphamhung/vphamhung.github.io`.
2. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.
3. The workflow at `.github/workflows/deploy.yml` installs dependencies, builds the site, and deploys `dist/` on pushes to `main`.

If publishing from a project repository with a different name, update the Vite `base` path and the workflow/Pages configuration for that repository before deployment.

## Content notes

- The satellite viewer is described as a prototype based on its repository documentation.
- Physics Olympiad awards are identified as school- and cluster-level achievements.
- Video links, an email address, and a CV file have not been supplied; the page marks those items as pending rather than inventing details.
- D.E.N.N.I.S. is presented without a repository link.
