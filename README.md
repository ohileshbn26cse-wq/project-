# Sidekick — Side-Hustle Idea Matcher

A dependency-free static app that ranks practical, low-cost side-hustle ideas by a student's weekly availability, chosen skills, and starter budget. It runs entirely in the browser; it does not collect or save personal data.

## Run locally

From this directory, start Python's built-in static server:

```powershell
python -m http.server 4173
```

Then open <http://localhost:4173>.

## Deploy to GitHub Pages

The included `.github/workflows/pages.yml` publishes this static site on pushes to `main` or when manually started. Before the first deployment, enable Pages in **Settings → Pages → Source → GitHub Actions**.

Keep the app files and `.github` at the repository root. Push to `main` to deploy; the Actions run shows the published URL.

No build step, backend, or environment variables are needed.

The beginner-rate ranges are illustrative examples, not guarantees; actual rates depend on location, experience, and client demand.
