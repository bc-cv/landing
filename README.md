# AI4Neuroscience Lab at Boston College

A small, data-driven lab website with sections for research, the team, and publications.

## Updating a paper

All papers live in [`content/publications.json`](content/publications.json). To add one, copy an existing paper object, keep the surrounding commas valid, and edit these fields:

- `title`: paper title
- `authors`: display-ready author list
- `venue`: journal or conference
- `year`: four-digit year, without quotes
- `type`: `Data`, `Models`, `Science`, or `Human–AI`
- `links`: one or more labeled URLs

The publications page groups papers by year automatically. No page code needs to change.

To refresh the full publication list from Donglai Wei's personal website checkout, run:

```bash
python3 scripts/import_publications.py \
  --source /Users/weidf/Desktop/dw-os/coding/donglaiw.github.io/index.html \
  --output content/publications.json \
  --image-source /Users/weidf/Desktop/dw-os/coding/donglaiw.github.io/teaser \
  --image-destination public/publication-images
```

## Updating the team

People live in [`content/team.json`](content/team.json). The lab name and short homepage text live in [`content/site.json`](content/site.json).

## Local preview

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Design reference

The content separation is inspired by the MIT-licensed [Minimal Academic Website Template](https://github.com/yuhui-zh15/Minimal-Academic-Website), which also keeps publications in a standalone JSON file. The team layout takes cues from the [Harvard Visual Computing Group](https://vcg.seas.harvard.edu/people). This implementation was built specifically for the AI4Neuroscience Lab at Boston College.
