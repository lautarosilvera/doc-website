# bb84 docs

Live at [docs.bb84.live](https://docs.bb84.live/#/getting-started). Pages are markdown in `content/`.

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
