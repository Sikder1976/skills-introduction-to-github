# Global Legal Heritage

A self-contained, static first edition of a collective archive concept. It preserves the existing **Introduction to GitHub** course at the repository root and lives in this directory as a separate project.

## What is here

- `index.html` — mission-led archive landing page and accessible catalog interface.
- `styles.css` — responsive visual system; no build step required.
- `app.js` — curated starter catalog and client-side search, theme filters, and learning pathways.

## Preview locally

From this directory, run:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

The site uses system fonts and has no external runtime dependencies. The catalog itself is local and does not send search queries to a server.

## Catalog and editorial notes

The first edition is a starting point, not a complete or definitive collection. Each record links to an external repository; it does not redistribute the source document. Availability, accuracy, and reuse rights remain with the linked source. Before expanding the collection, verify links and editions, add item-level citations and rights information, and consult affected communities before publishing sensitive material or testimony.

Keep primary-source descriptions distinct from interpretation. For speeches and historical records with variant transcripts or contested attribution, identify the edition used and note uncertainty rather than implying a single definitive text.
