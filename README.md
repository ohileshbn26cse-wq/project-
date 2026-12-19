# Sidekick — Side-Hustle Idea Matcher

A dependency-free static app that ranks practical, low-cost side-hustle ideas by a student's weekly availability, chosen skills, and starter budget. It runs entirely in the browser; it does not collect or save personal data.

## Run locally

From this directory, start Python's built-in static server:

```powershell
python -m http.server 4173
```

Then open <http://localhost:4173>.

## Deploy to GitHub Pages

The included `.github/workflows/pages.yml` publishes this static site on pushes to `main` or when manually started. It assumes this app folder is the **root of its own repository**; a workflow nested inside this folder will not run from the parent `explosion/projects` repository.

1. Create or choose a repository you own, then copy the contents of this folder (including `.github`) to its root.
2. In the repository's **Settings → Pages**, set the source to **GitHub Actions**.
3. Push the files to `main`. The Actions run will publish the site and show its URL.

No build step, backend, or environment variables are needed.

The beginner-rate ranges are illustrative examples, not guarantees; actual rates depend on location, experience, and client demand.
