# AI4Neuroscience group

A small, data-driven lab website with sections for research, the team, and publications.

## Updating a paper

Neuroscience-related papers live in [`content/publications.json`](content/publications.json). To add one, copy an existing paper object, keep the surrounding commas valid, and edit these fields:

- `title`: paper title
- `authors`: display-ready author list
- `venue`: journal or conference
- `year`: four-digit year, without quotes
- `type`: `Data`, `Modeling`, `Discovery`, or `Neuroscience`
- `links`: one or more labeled URLs

The publications page groups papers by year automatically. No page code needs to change. Cross-domain work belongs here when it includes a neuroscience task or dataset; for example, MedMNIST is included because it contains SynapseMNIST.

The importer below extracts the full publication list from Donglai Wei's personal website. Curate its output to neuroscience-related work before replacing the lab's publication file.

```bash
python3 scripts/import_publications.py \
  /Users/weidf/Desktop/dw-os/coding/donglaiw.github.io/index.html \
  content/publications.json \
  /Users/weidf/Desktop/dw-os/coding/donglaiw.github.io/teaser \
  public/publication-images
```

## Updating the team

People live in [`content/team.json`](content/team.json). The lab name and short homepage text live in [`content/site.json`](content/site.json).

## Local preview

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## GitHub Pages

Pushes to `main` automatically build and deploy the static site to
[`https://bc-cv.github.io/landing/`](https://bc-cv.github.io/landing/) through
the GitHub Pages workflow. In the repository's Pages settings, keep the source
set to **GitHub Actions**.

## Design reference

The content separation is inspired by the MIT-licensed [Minimal Academic Website Template](https://github.com/yuhui-zh15/Minimal-Academic-Website), which also keeps publications in a standalone JSON file. The team layout takes cues from the [Harvard Visual Computing Group](https://vcg.seas.harvard.edu/people). This implementation was built specifically for the AI4Neuroscience group at Boston College.
