# CBC — Connectomics at Boston College

A small, data-driven, single-page lab website with sections for research, publications, the team, and contact details.

## Updating a paper

All papers live in [`content/publications.json`](content/publications.json). To add one, copy an existing paper object, keep the surrounding commas valid, and edit these fields:

- `title`: paper title
- `authors`: display-ready author list
- `venue`: journal or conference
- `year`: four-digit year, without quotes
- `type`: `Data`, `Models`, `Science`, or `Human–AI`
- `links`: one or more labeled URLs

The publications page groups papers by year automatically. No page code needs to change.

## Updating the team

People live in [`content/team.json`](content/team.json). The lab name and short homepage text live in [`content/site.json`](content/site.json).

## Local preview

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Design reference

The content separation is inspired by the MIT-licensed [Minimal Academic Website Template](https://github.com/yuhui-zh15/Minimal-Academic-Website), which also keeps publications in a standalone JSON file. This implementation and visual design were built specifically for CBC.
