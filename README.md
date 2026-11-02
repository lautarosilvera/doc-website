# bb84 docs

Source recovered from [docs.bb84.sh](https://docs.bb84.sh/docs/getting-started). That host is ReadMe, not a Git repository, so there was nothing to fork. Every published page was saved as markdown.

| Path | What it is |
| --- | --- |
| `content/` | The 25 doc pages, markdown, from the live docs |
| `public/images/` | Screenshots those pages embed |
| `src/main.js` | Local reader for the markdown |
| `src/nav.js` | Sidebar, same grouping as the live docs |
| `src/styles.css` | Reader styles |
| `index.html` | Reader shell |

```bash
npm install
npm run dev
```

Opens at http://localhost:5175. The first page is the Welcome doc: `#/getting-started`.
