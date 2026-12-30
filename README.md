# DayMate

A pastel personal productivity workspace built with Vue 3, TypeScript and Vite.

## Included modules
- Today dashboard: task overview, habits, focus summary, goals and editable note
- Tasks: create, complete, filter and delete tasks
- Calendar: monthly calendar view
- Goals: add goals and adjust progress
- Health: wellness cards and daily checklist
- Finance: income, expenses, savings and transaction list
- Contacts: starter empty state
- Vision Board: inspirational tiles
- Monthly Reset: reflection prompts
- Settings: local data status and reset

## Run locally
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```

## Notes
- DayMate currently stores tasks, goals, habits, finance entries and the Today note in browser localStorage.
- Sample dashboard and finance numbers are illustrative starter data. Replace them with your own information.
- Authentication, cloud sync, recurring notifications, calendar integrations and a production database/API are not connected yet.


## Deploy to GitHub Pages

This repository includes `.github/workflows/deploy.yml`. After pushing the project
to a GitHub repository named `daymate` on the `main` branch:

1. Open **Settings → Pages** in the GitHub repository.
2. Under **Build and deployment**, choose **GitHub Actions** as the source.
3. Push to `main` (or run the workflow manually from the Actions tab).
4. When the `Deploy DayMate to GitHub Pages` workflow succeeds, the site will be
   available at `https://YOUR-GITHUB-USERNAME.github.io/daymate/`.

The Vite `base` is configured for a project repository named `daymate`.
If you choose a different repository name, update `base` in `vite.config.ts`
to `'/YOUR-REPOSITORY-NAME/'` before deploying.
