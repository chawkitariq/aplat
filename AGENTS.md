# Aplat

Standalone design system. Rules are in `README.md`, values and components in `aplat.css`.

- The style serves any subject: a new part must work on a page that has nothing to do with the examples.
- The whole project is in English: text, file names, classes, variables, comments and commits.
- A value exists in one place only: `aplat.css`. A page never adds a colour; only SVGs use a few neighbouring tints.
- A new component goes into `aplat.css` and `index.html`, in both themes.
- No name of a person, client or account in this repository, except in `LICENSE`.
- Done when `node scripts/check.mjs` exits with 0 and the page has been looked at.
